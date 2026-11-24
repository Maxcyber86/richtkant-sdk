#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Christian Heitzer (www.heitzer.info)
/**
 * richtkant-archivpruefer – prüft ein Exit-Paket von Richtkant ERP ohne Netz und ohne Richtkant-Server.
 *
 * Aufruf:  node richtkant-archivpruefer.mjs <paket.zip | entpacktes Verzeichnis> [--json] [--stichtag JJJJ-MM-TT]
 *
 * Geprüft wird:
 *   1. BagIt (RFC 8493): bagit.txt, bag-info.txt (Payload-Oxum), alle Nutzdateien gegen manifest-sha256.txt und
 *      manifest-sha512.txt, Tag-Dateien gegen tagmanifest-sha256.txt, jede Datei unter data/ ist verzeichnet.
 *   2. Dokumente: jede Datei unter data/dokumente/ trägt als Namen ihre SHA-256-Prüfsumme; jede in
 *      data/dokumente/index.json genannte Datei ist vorhanden und hat die angegebene Prüfsumme.
 *   3. Tabellen: jede in data/paket.json genannte Tabelle ist vorhanden, Zeilenzahl der JSONL-Datei = Angabe.
 *   4. Änderungsprotokoll: die Hash-Kette in data/protokoll/audit_log.jsonl (Spezifikation in data/LIESMICH.md).
 *   5. Fristen: wie viele Dokumente am Stichtag (Standard: heute) noch aufbewahrungspflichtig sind.
 *   6. Modul-Archive (data/modul-archive/index.json, ab Version 1.1.0): jede genannte Datei ist vorhanden, Zeilenzahl der
 *      JSONL-Dateien = Angabe, ein beiliegendes Original-ZIP hat die angegebene Prüfsumme. Archive, deren Datei in der Instanz
 *      fehlte bzw. deren Prüfsumme vom Verzeichnis der Instanz abwich, werden als Kennzahl genannt (Zustand der Instanz, kein Fund
 *      am Paket).
 *
 * Ergebnis: Bericht als Text (bzw. JSON mit --json); Exit-Code 0 = alle Prüfungen bestanden, 1 = Funde (mit Stelle),
 * 2 = Aufruf- bzw. Lesefehler. Keine Abhängigkeiten außer Node.js (ab Version 20).
 */
import { createHash } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { open, readdir, stat } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { createInflateRaw } from 'node:zlib';
import { pathToFileURL } from 'node:url';

export const WERKZEUG_VERSION = '1.1.0';
const MAX_FUNDE_JE_PRUEFUNG = 200;

// ---------------------------------------------------------------------------------------------------------------------
// Quellen: entpacktes Verzeichnis oder ZIP-Datei (eigener Leser: Zentralverzeichnis, ZIP64, gespeichert und Deflate)
// ---------------------------------------------------------------------------------------------------------------------

class Lesefehler extends Error {}

/** Verzeichnis als Quelle: Pfade relativ zur Paketwurzel mit „/“ */
async function verzeichnisQuelle(wurzel) {
  const dateien = new Map();
  const lauf = async (d) => {
    for (const e of await readdir(d, { withFileTypes: true })) {
      const p = join(d, e.name);
      if (e.isDirectory()) await lauf(p);
      else if (e.isFile()) dateien.set(relative(wurzel, p).split(sep).join('/'), p);
    }
  };
  await lauf(wurzel);
  return {
    art: 'verzeichnis',
    namen: () => [...dateien.keys()],
    hat: (n) => dateien.has(n),
    strom: (n) => createReadStream(dateien.get(n)),
    schliessen: async () => undefined,
  };
}

/** Kleines ZIP-Lesen nach APPNOTE 6.3 (nur Lesen; Verschlüsselung wird abgelehnt) */
async function zipQuelle(datei) {
  const fh = await open(datei, 'r');
  const groesse = (await fh.stat()).size;
  const lies = async (pos, n) => {
    const b = Buffer.alloc(n);
    const { bytesRead } = await fh.read(b, 0, n, pos);
    if (bytesRead !== n) throw new Lesefehler('ZIP-Datei ist abgeschnitten.');
    return b;
  };
  // Ende des Zentralverzeichnisses suchen (höchstens 64 KiB Kommentar)
  const ende = Math.min(groesse, 65_557);
  const schwanz = await lies(groesse - ende, ende);
  let eocd = -1;
  for (let i = schwanz.length - 22; i >= 0; i--) if (schwanz.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
  if (eocd < 0) throw new Lesefehler('Keine ZIP-Datei (Ende des Zentralverzeichnisses fehlt).');
  let anzahl = schwanz.readUInt16LE(eocd + 10);
  let cdGroesse = schwanz.readUInt32LE(eocd + 12);
  let cdStart = schwanz.readUInt32LE(eocd + 16);
  if (anzahl === 0xffff || cdGroesse === 0xffffffff || cdStart === 0xffffffff) {
    // ZIP64: Locator steht direkt vor dem EOCD
    const loc = eocd - 20;
    if (loc < 0 || schwanz.readUInt32LE(loc) !== 0x07064b50) throw new Lesefehler('ZIP64-Verzeichnis nicht gefunden.');
    const z64pos = Number(schwanz.readBigUInt64LE(loc + 8));
    const z64 = await lies(z64pos, 56);
    if (z64.readUInt32LE(0) !== 0x06064b50) throw new Lesefehler('ZIP64-Verzeichnis beschädigt.');
    anzahl = Number(z64.readBigUInt64LE(32));
    cdGroesse = Number(z64.readBigUInt64LE(40));
    cdStart = Number(z64.readBigUInt64LE(48));
  }
  const cd = await lies(cdStart, cdGroesse);
  const eintraege = new Map();
  let p = 0;
  for (let i = 0; i < anzahl; i++) {
    if (cd.readUInt32LE(p) !== 0x02014b50) throw new Lesefehler('Zentralverzeichnis beschädigt.');
    const flags = cd.readUInt16LE(p + 8);
    const methode = cd.readUInt16LE(p + 10);
    let komprimiert = cd.readUInt32LE(p + 20);
    let unkomprimiert = cd.readUInt32LE(p + 24);
    const nl = cd.readUInt16LE(p + 28);
    const xl = cd.readUInt16LE(p + 30);
    const kl = cd.readUInt16LE(p + 32);
    let lokal = cd.readUInt32LE(p + 42);
    const name = cd.subarray(p + 46, p + 46 + nl).toString('utf8');
    // ZIP64-Zusatzfeld (ID 0x0001): nur die Felder, die im Haupteintrag auf 0xFFFFFFFF stehen, in dieser Reihenfolge
    let x = p + 46 + nl;
    const xende = x + xl;
    while (x + 4 <= xende) {
      const id = cd.readUInt16LE(x);
      const len = cd.readUInt16LE(x + 2);
      if (id === 0x0001) {
        let q = x + 4;
        if (unkomprimiert === 0xffffffff) { unkomprimiert = Number(cd.readBigUInt64LE(q)); q += 8; }
        if (komprimiert === 0xffffffff) { komprimiert = Number(cd.readBigUInt64LE(q)); q += 8; }
        if (lokal === 0xffffffff) { lokal = Number(cd.readBigUInt64LE(q)); q += 8; }
      }
      x += 4 + len;
    }
    p = xende + kl;
    if (name.endsWith('/')) continue;
    if (flags & 0x1) throw new Lesefehler(`„${name}“ ist im ZIP verschlüsselt; bitte zuerst entschlüsseln (siehe LIESMICH).`);
    if (methode !== 0 && methode !== 8) throw new Lesefehler(`„${name}“: Kompressionsverfahren ${methode} wird nicht unterstützt.`);
    if (name.includes('..') || name.startsWith('/')) throw new Lesefehler(`Unzulässiger Pfad im ZIP: „${name}“.`);
    eintraege.set(name, { methode, komprimiert, unkomprimiert, lokal });
  }
  // Gemeinsame Wurzel (BagIt-Serialisierung: genau ein Verzeichnis der Ebene 1) entfernen
  const alle = [...eintraege.keys()];
  const erste = alle[0]?.split('/')[0];
  const praefix = erste && alle.every((n) => n.startsWith(`${erste}/`)) ? `${erste}/` : '';
  const namen = new Map(alle.map((n) => [n.slice(praefix.length), eintraege.get(n)]));
  return {
    art: 'zip',
    wurzel: praefix.replace(/\/$/, ''),
    namen: () => [...namen.keys()],
    hat: (n) => namen.has(n),
    strom: (n) => {
      const e = namen.get(n);
      const durch = new (class {
        async *[Symbol.asyncIterator]() {
          const kopf = await lies(e.lokal, 30);
          if (kopf.readUInt32LE(0) !== 0x04034b50) throw new Lesefehler(`Lokaler Kopf von „${n}“ beschädigt.`);
          const start = e.lokal + 30 + kopf.readUInt16LE(26) + kopf.readUInt16LE(28);
          if (e.komprimiert === 0) return;
          const roh = createReadStream(null, { fd: fh.fd, start, end: start + e.komprimiert - 1, autoClose: false });
          const s = e.methode === 8 ? roh.pipe(createInflateRaw()) : roh;
          for await (const teil of s) yield teil;
        }
      })();
      return durch;
    },
    schliessen: () => fh.close(),
  };
}

async function quelleOeffnen(pfad) {
  let s;
  try {
    s = await stat(pfad);
  } catch {
    throw new Lesefehler(`„${pfad}“ nicht gefunden.`);
  }
  if (s.isDirectory()) return verzeichnisQuelle(pfad);
  return zipQuelle(pfad);
}

async function hashe(quelle, name, algs = ['sha256']) {
  const h = algs.map((a) => createHash(a));
  let bytes = 0;
  for await (const teil of quelle.strom(name)) {
    bytes += teil.length;
    for (const x of h) x.update(teil);
  }
  return { bytes, ...Object.fromEntries(algs.map((a, i) => [a, h[i].digest('hex')])) };
}

async function text(quelle, name) {
  const teile = [];
  for await (const t of quelle.strom(name)) teile.push(t);
  return Buffer.concat(teile).toString('utf8');
}

/** Zeilen einer Datei als Strom (UTF-8, LF) */
async function* zeilen(quelle, name) {
  let rest = '';
  for await (const teil of quelle.strom(name)) {
    rest += teil.toString('utf8');
    let i;
    while ((i = rest.indexOf('\n')) >= 0) {
      yield rest.slice(0, i);
      rest = rest.slice(i + 1);
    }
  }
  if (rest.length) yield rest;
}

// ---------------------------------------------------------------------------------------------------------------------
// Hash-Kette des Änderungsprotokolls (Spezifikation: data/LIESMICH.md, Abschnitt „Änderungsprotokoll“)
// ---------------------------------------------------------------------------------------------------------------------

/** Kanonische JSON-Darstellung: Objekt-Schlüssel sortiert, Felder mit Wert undefined entfallen, null bleibt */
export function kanonisch(v) {
  if (v === null || v === undefined) return 'null';
  if (Array.isArray(v)) return `[${v.map(kanonisch).join(',')}]`;
  if (typeof v === 'object') {
    return `{${Object.keys(v)
      .sort()
      .filter((k) => v[k] !== undefined)
      .map((k) => `${JSON.stringify(k)}:${kanonisch(v[k])}`)
      .join(',')}}`;
  }
  return JSON.stringify(v);
}

/** hash = SHA-256( prev_hash + "\n" + kanonisch({aktion, benutzername, details, entitaet, entitaetId, ip, zeitpunkt}) ) */
export function protokollHash(prev, z) {
  const inhalt = {
    zeitpunkt: new Date(z.zeitpunkt).toISOString(),
    benutzername: z.benutzername ?? null,
    aktion: z.aktion,
    entitaet: z.entitaet ?? null,
    entitaetId: z.entitaet_id ?? null,
    details: z.details ?? null,
    ip: z.ip ?? null,
  };
  return createHash('sha256').update(prev).update('\n').update(kanonisch(inhalt)).digest('hex');
}

// ---------------------------------------------------------------------------------------------------------------------
// Prüfungen
// ---------------------------------------------------------------------------------------------------------------------

function manifestLesen(t, datei, funde) {
  const m = new Map();
  t.split('\n').forEach((z, i) => {
    if (!z.trim()) return;
    const mm = /^([0-9a-f]+)[ \t]+(.+)$/i.exec(z.replace(/\r$/, ''));
    if (!mm) {
      funde.push({ pruefung: 'bagit', stelle: `${datei}:${i + 1}`, meldung: 'Zeile hat nicht die Form „Prüfsumme Pfad“' });
      return;
    }
    // RFC 8493 2.1.3: CR, LF und % sind prozentkodiert
    const pfad = mm[2].replace(/%0D/gi, '\r').replace(/%0A/gi, '\n').replace(/%25/g, '%');
    m.set(pfad, mm[1].toLowerCase());
  });
  return m;
}

export async function pruefen(pfad, o = {}) {
  const stichtag = o.stichtag ?? new Date().toISOString().slice(0, 10);
  const quelle = await quelleOeffnen(pfad);
  const funde = [];
  const fund = (pruefung, stelle, meldung) => {
    if (funde.filter((f) => f.pruefung === pruefung).length < MAX_FUNDE_JE_PRUEFUNG) funde.push({ pruefung, stelle, meldung });
  };
  const ergebnis = { werkzeug: `richtkant-archivpruefer ${WERKZEUG_VERSION}`, paket: pfad, quelle: quelle.art, stichtag, pruefungen: {}, kennzahlen: {} };
  try {
    // 1. BagIt
    if (!quelle.hat('bagit.txt')) fund('bagit', 'bagit.txt', 'fehlt – kein BagIt-Paket');
    else {
      const b = await text(quelle, 'bagit.txt');
      if (!/^BagIt-Version: 1\.0\r?\n/m.test(b)) fund('bagit', 'bagit.txt', 'BagIt-Version 1.0 erwartet');
      if (!/^Tag-File-Character-Encoding: UTF-8/m.test(b)) fund('bagit', 'bagit.txt', 'Tag-File-Character-Encoding: UTF-8 erwartet');
    }
    const info = quelle.hat('bag-info.txt') ? await text(quelle, 'bag-info.txt') : '';
    if (!info) fund('bagit', 'bag-info.txt', 'fehlt');
    const nutz = quelle.namen().filter((n) => n.startsWith('data/'));
    const manifeste = {};
    for (const alg of ['sha256', 'sha512']) {
      const datei = `manifest-${alg}.txt`;
      if (!quelle.hat(datei)) {
        fund('bagit', datei, 'fehlt');
        continue;
      }
      manifeste[alg] = manifestLesen(await text(quelle, datei), datei, funde);
    }
    const nutzSet = new Set(nutz);
    for (const [alg, m] of Object.entries(manifeste)) {
      for (const n of m.keys()) if (!nutzSet.has(n)) fund('bagit', `manifest-${alg}.txt`, `verzeichnete Datei fehlt: ${n}`);
      for (const n of nutz) if (!m.has(n)) fund('bagit', n, `nicht in manifest-${alg}.txt verzeichnet`);
    }
    let oxumBytes = 0;
    const algs = Object.keys(manifeste);
    const nutzHash = new Map();
    for (const n of nutz) {
      const h = await hashe(quelle, n, algs.length ? algs : ['sha256']);
      oxumBytes += h.bytes;
      nutzHash.set(n, h);
      for (const alg of algs) {
        const soll = manifeste[alg].get(n);
        if (soll && soll !== h[alg]) fund('bagit', n, `${alg.toUpperCase()} weicht ab (Datei verändert): erwartet ${soll}, gefunden ${h[alg]}`);
      }
    }
    const oxum = /^Payload-Oxum:\s*(\d+)\.(\d+)\s*$/m.exec(info);
    if (!oxum) fund('bagit', 'bag-info.txt', 'Payload-Oxum fehlt');
    else if (Number(oxum[1]) !== oxumBytes || Number(oxum[2]) !== nutz.length) fund('bagit', 'bag-info.txt', `Payload-Oxum ${oxum[1]}.${oxum[2]} passt nicht zum Inhalt ${oxumBytes}.${nutz.length}`);
    if (!quelle.hat('tagmanifest-sha256.txt')) fund('bagit', 'tagmanifest-sha256.txt', 'fehlt');
    else {
      const tm = manifestLesen(await text(quelle, 'tagmanifest-sha256.txt'), 'tagmanifest-sha256.txt', funde);
      for (const pflicht of ['bagit.txt', 'bag-info.txt', 'manifest-sha256.txt', 'manifest-sha512.txt']) if (!tm.has(pflicht)) fund('bagit', 'tagmanifest-sha256.txt', `${pflicht} nicht verzeichnet`);
      for (const [n, soll] of tm) {
        if (!quelle.hat(n)) fund('bagit', 'tagmanifest-sha256.txt', `verzeichnete Datei fehlt: ${n}`);
        else if ((await hashe(quelle, n)).sha256 !== soll) fund('bagit', n, 'SHA-256 weicht vom tagmanifest ab (Datei ersetzt oder verändert)');
      }
      for (const n of quelle.namen()) if (!n.startsWith('data/') && n !== 'tagmanifest-sha256.txt' && !tm.has(n)) fund('bagit', n, 'Tag-Datei nicht im tagmanifest verzeichnet');
      ergebnis.paketPruefsumme = (await hashe(quelle, 'tagmanifest-sha256.txt')).sha256;
    }
    ergebnis.kennzahlen.nutzdateien = nutz.length;
    ergebnis.kennzahlen.nutzBytes = oxumBytes;
    ergebnis.pruefungen.bagit = funde.some((f) => f.pruefung === 'bagit') ? 'fehler' : 'bestanden';

    // 2. Dokumente
    let dokDateien = 0;
    for (const n of nutz.filter((x) => x.startsWith('data/dokumente/') && !/\/index\.(json|csv)$/.test(x))) {
      dokDateien++;
      const m = /^data\/dokumente\/([0-9a-f]{2})\/([0-9a-f]{64})(\.[a-z0-9]+)?$/.exec(n);
      if (!m) fund('dokumente', n, 'Dateiname entspricht nicht „<sha256[0:2]>/<sha256>.<endung>“');
      else if (m[1] !== m[2].slice(0, 2)) fund('dokumente', n, 'Unterordner passt nicht zur Prüfsumme');
      else if (nutzHash.get(n)?.sha256 !== m[2]) fund('dokumente', n, 'Inhalt passt nicht zur Prüfsumme im Dateinamen (Datei verändert)');
    }
    let dokumenteNochPflichtig = 0;
    let versionen = 0;
    if (quelle.hat('data/dokumente/index.json')) {
      let idx;
      try {
        idx = JSON.parse(await text(quelle, 'data/dokumente/index.json'));
      } catch {
        fund('dokumente', 'data/dokumente/index.json', 'kein gültiges JSON');
      }
      const pflichtig = new Set();
      for (const [i, e] of (Array.isArray(idx) ? idx : []).entries()) {
        versionen++;
        if (!e || typeof e.pfad !== 'string' || typeof e.sha256 !== 'string') {
          fund('dokumente', `data/dokumente/index.json[${i}]`, 'Eintrag ohne Pfad bzw. Prüfsumme');
          continue;
        }
        if (!nutzSet.has(e.pfad)) fund('dokumente', `data/dokumente/index.json[${i}]`, `Datei fehlt: ${e.pfad} (Dokument ${e.dokument_nummer ?? '?'}, Version ${e.version ?? '?'})`);
        else if (nutzHash.get(e.pfad)?.sha256 !== e.sha256) fund('dokumente', `data/dokumente/index.json[${i}]`, `Prüfsumme von ${e.pfad} passt nicht zum Verzeichnis`);
        if (e.aufbewahrung_bis && e.aufbewahrung_bis >= stichtag && !e.geloescht_am) pflichtig.add(e.dokument_id);
      }
      dokumenteNochPflichtig = pflichtig.size;
    } else fund('dokumente', 'data/dokumente/index.json', 'fehlt');
    ergebnis.kennzahlen.dokumentdateien = dokDateien;
    ergebnis.kennzahlen.dokumentversionen = versionen;
    ergebnis.pruefungen.dokumente = funde.some((f) => f.pruefung === 'dokumente') ? 'fehler' : 'bestanden';

    // 3. Tabellen
    let paket = null;
    if (!quelle.hat('data/paket.json')) fund('tabellen', 'data/paket.json', 'fehlt');
    else {
      try {
        paket = JSON.parse(await text(quelle, 'data/paket.json'));
      } catch {
        fund('tabellen', 'data/paket.json', 'kein gültiges JSON');
      }
    }
    let tabellen = 0;
    let datensaetze = 0;
    for (const t of paket?.tabellen ?? []) {
      tabellen++;
      for (const datei of [t.jsonl, t.csv, t.schema]) if (datei && !nutzSet.has(datei)) fund('tabellen', datei, `Datei der Tabelle ${t.name} fehlt`);
      if (!t.jsonl || !nutzSet.has(t.jsonl)) continue;
      let n = 0;
      for await (const z of zeilen(quelle, t.jsonl)) {
        if (!z) continue;
        n++;
        if (n <= 3 || n % 10_000 === 0) {
          try {
            JSON.parse(z);
          } catch {
            fund('tabellen', `${t.jsonl}:${n}`, 'Zeile ist kein gültiges JSON');
          }
        }
      }
      datensaetze += n;
      if (n !== t.zeilen) fund('tabellen', t.jsonl, `${n} Zeilen, laut paket.json ${t.zeilen} (Datensätze entfernt oder ergänzt)`);
    }
    ergebnis.kennzahlen.tabellen = tabellen;
    ergebnis.kennzahlen.datensaetze = datensaetze;
    ergebnis.pruefungen.tabellen = funde.some((f) => f.pruefung === 'tabellen') ? 'fehler' : 'bestanden';

    // 4. Änderungsprotokoll
    const prot = 'data/protokoll/audit_log.jsonl';
    let geprueft = 0;
    let ohneHash = 0;
    if (!quelle.hat(prot)) fund('protokoll', prot, 'fehlt');
    else {
      let prev = 'GENESIS';
      let nr = 0;
      let letzteId = null;
      for await (const z of zeilen(quelle, prot)) {
        if (!z) continue;
        nr++;
        let r;
        try {
          r = JSON.parse(z);
        } catch {
          fund('protokoll', `${prot}:${nr}`, 'Zeile ist kein gültiges JSON');
          continue;
        }
        // Kennungen sind ganze Zahlen (laufende Nummer); eine andere Kennung ist ein Fund und setzt die Reihenfolgeprüfung nicht aus
        if (!Number.isSafeInteger(Number(r.id))) fund('protokoll', `${prot}:${nr}`, `Kennung ist keine laufende Nummer (id ${String(r.id).slice(0, 40)})`);
        else {
          if (letzteId !== null && Number(r.id) <= letzteId) fund('protokoll', `${prot}:${nr}`, `Reihenfolge verletzt (id ${r.id} nach ${letzteId})`);
          letzteId = Number(r.id);
        }
        if (!r.hash) {
          ohneHash++;
          continue;
        }
        geprueft++;
        if (r.prev_hash !== prev) fund('protokoll', `${prot}:${nr} (id ${r.id})`, 'Verkettung unterbrochen (Eintrag entfernt oder eingefügt)');
        if (protokollHash(r.prev_hash ?? '', r) !== r.hash) fund('protokoll', `${prot}:${nr} (id ${r.id})`, 'Inhalt verändert (Hash passt nicht)');
        prev = r.hash;
      }
      const sollEnde = paket?.protokoll?.letzterHash;
      if (sollEnde !== undefined && sollEnde !== (geprueft ? prev : null)) fund('protokoll', prot, 'letzter Hash weicht von data/paket.json ab (Einträge am Ende entfernt)');
    }
    ergebnis.kennzahlen.protokollGeprueft = geprueft;
    ergebnis.kennzahlen.protokollOhneHash = ohneHash;
    ergebnis.pruefungen.protokoll = funde.some((f) => f.pruefung === 'protokoll') ? 'fehler' : 'bestanden';

    // 6. Modul-Archive (gelöschte bzw. deinstallierte Moduldaten)
    const maIndex = paket?.modulArchive?.index;
    let maVorhanden = 0;
    let maFehlend = 0;
    let maAbweichend = 0;
    if (maIndex) {
      let ma = null;
      if (!nutzSet.has(maIndex)) fund('modularchive', maIndex, 'fehlt');
      else {
        try {
          ma = JSON.parse(await text(quelle, maIndex));
        } catch {
          fund('modularchive', maIndex, 'kein gültiges JSON');
        }
      }
      for (const [i, a] of (Array.isArray(ma?.archive) ? ma.archive : []).entries()) {
        const stelle = `${maIndex}[${i}] (${a?.datei ?? '?'})`;
        if (!a || typeof a.datei !== 'string') {
          fund('modularchive', stelle, 'Eintrag ohne Dateiname');
          continue;
        }
        if (!a.vorhanden) {
          maFehlend++;
          continue;
        }
        maVorhanden++;
        if (a.sha256Datei !== a.sha256Verzeichnis) maAbweichend++;
        for (const d of a.dateien ?? []) if (!nutzSet.has(d.pfad)) fund('modularchive', stelle, `Datei fehlt: ${d.pfad}`);
        for (const t of a.tabellen ?? []) {
          for (const datei of [t.jsonl, t.csv]) if (!nutzSet.has(datei)) fund('modularchive', stelle, `Datei der Tabelle ${t.name} fehlt: ${datei}`);
          if (!nutzSet.has(t.jsonl)) continue;
          let n = 0;
          for await (const z of zeilen(quelle, t.jsonl)) if (z) n++;
          if (n !== t.zeilen) fund('modularchive', t.jsonl, `${n} Zeilen, laut Verzeichnis ${t.zeilen} (Datensätze entfernt oder ergänzt)`);
        }
        if (a.original) {
          if (!nutzSet.has(a.original)) fund('modularchive', stelle, `Original-ZIP fehlt: ${a.original}`);
          else if (nutzHash.get(a.original)?.sha256 !== a.sha256Datei) fund('modularchive', a.original, 'Prüfsumme des Original-ZIP weicht vom Verzeichnis ab (Datei verändert)');
        }
      }
    }
    ergebnis.kennzahlen.modulArchive = maVorhanden;
    ergebnis.kennzahlen.modulArchiveFehlend = maFehlend;
    ergebnis.kennzahlen.modulArchiveAbweichend = maAbweichend;
    if (maIndex) ergebnis.pruefungen.modularchive = funde.some((f) => f.pruefung === 'modularchive') ? 'fehler' : 'bestanden';

    // 5. Fristen (Auskunft, kein Fehler)
    ergebnis.kennzahlen.dokumenteNochAufbewahrungspflichtig = dokumenteNochPflichtig;
  } finally {
    await quelle.schliessen();
  }
  ergebnis.funde = funde;
  ergebnis.ok = funde.length === 0;
  ergebnis.berichtPruefsumme = createHash('sha256').update(kanonisch({ ...ergebnis, berichtPruefsumme: undefined })).digest('hex');
  return ergebnis;
}

export function berichtText(e) {
  const z = [];
  z.push(`Prüfbericht ${e.werkzeug}`);
  z.push(`Paket: ${e.paket}`);
  if (e.paketPruefsumme) z.push(`SHA-256 des tagmanifest: ${e.paketPruefsumme}`);
  z.push(`Stichtag: ${e.stichtag}`);
  z.push('');
  const namen = { bagit: 'BagIt (Manifeste, Vollständigkeit)', dokumente: 'Dokumente (Prüfsummen, Verzeichnis)', tabellen: 'Tabellen (Zeilenzahlen)', protokoll: 'Änderungsprotokoll (Hash-Kette)', modularchive: 'Modul-Archive (Dateien, Zeilenzahlen, Original)' };
  for (const [k, v] of Object.entries(e.pruefungen)) z.push(`${v === 'bestanden' ? '[OK]    ' : '[FEHLER]'} ${namen[k] ?? k}`);
  z.push('');
  const k = e.kennzahlen;
  z.push(`Nutzdateien: ${k.nutzdateien ?? 0} (${k.nutzBytes ?? 0} Bytes), Dokumentdateien: ${k.dokumentdateien ?? 0}, Dokumentversionen: ${k.dokumentversionen ?? 0}`);
  z.push(`Tabellen: ${k.tabellen ?? 0} mit ${k.datensaetze ?? 0} Datensätzen; Protokoll: ${k.protokollGeprueft ?? 0} Einträge geprüft, ${k.protokollOhneHash ?? 0} ohne Hash`);
  if (k.modulArchive !== undefined) z.push(`Modul-Archive: ${k.modulArchive}${k.modulArchiveFehlend ? `, ${k.modulArchiveFehlend} in der Instanz fehlend` : ''}${k.modulArchiveAbweichend ? `, ${k.modulArchiveAbweichend} mit abweichender Prüfsumme in der Instanz` : ''}`);
  z.push(`Am Stichtag noch aufbewahrungspflichtige Dokumente: ${k.dokumenteNochAufbewahrungspflichtig ?? 0}`);
  z.push('');
  if (e.ok) z.push('Ergebnis: ALLE PRÜFUNGEN BESTANDEN.');
  else {
    z.push(`Ergebnis: ${e.funde.length} FUND(E):`);
    for (const f of e.funde) z.push(`  - [${f.pruefung}] ${f.stelle}: ${f.meldung}`);
  }
  z.push('');
  z.push(`Prüfsumme dieses Berichts (SHA-256): ${e.berichtPruefsumme}`);
  return z.join('\n');
}

async function hauptprogramm(argv) {
  const args = argv.slice(2);
  const json = args.includes('--json');
  const st = args.indexOf('--stichtag');
  const stichtag = st >= 0 ? args[st + 1] : undefined;
  const pfad = args.find((a, i) => !a.startsWith('--') && (st < 0 || i !== st + 1));
  if (!pfad || args.includes('--hilfe') || args.includes('-h') || (stichtag !== undefined && !/^\d{4}-\d{2}-\d{2}$/.test(stichtag))) {
    process.stderr.write('Aufruf: node richtkant-archivpruefer.mjs <paket.zip | Verzeichnis> [--json] [--stichtag JJJJ-MM-TT]\n');
    return 2;
  }
  try {
    const e = await pruefen(pfad, { stichtag });
    process.stdout.write(json ? `${JSON.stringify(e, null, 2)}\n` : `${berichtText(e)}\n`);
    return e.ok ? 0 : 1;
  } catch (err) {
    process.stderr.write(`Fehler: ${err instanceof Error ? err.message : String(err)}\n`);
    return 2;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  hauptprogramm(process.argv).then((c) => process.exit(c));
}

import type { FastifyRequest } from 'fastify';
import { type AnyColumn, type SQL } from 'drizzle-orm';
import { type EigeneFelderObjekt, type EigeneFelderWerte } from '../../core/eigene-felder.js';
import type { DbOrTx } from '../db/client.js';
import { type Richtung } from '../lib/liste.js';
/** Spalte `eigene_felder` einer Tabelle (Drizzle-Spalte bzw. SQL mit Tabellenalias) */
export type EigeneFelderSpalte = SQL | AnyColumn;
/**
 * Filter der eigenen Felder einer Listenanfrage (`feld.<schluessel>…`) als SQL-Bedingung über die Spalte `eigene_felder` der Tabelle;
 * undefined ohne solche Parameter. 400 `VALIDIERUNG` bei unbekanntem bzw. archiviertem Feld, unpassendem Operator oder Wert.
 */
export declare function eigeneFelderFilter(db: DbOrTx, req: FastifyRequest, objekt: EigeneFelderObjekt, spalte: EigeneFelderSpalte): Promise<SQL | undefined>;
/**
 * Sortierung nach einem eigenen Feld (Listen mit Seite/Größe bzw. limit/offset): Wert in der Richtung, leere zuletzt, danach die
 * eindeutige Spalte `id` für stabiles Blättern. null, wenn `sort` kein eigenes Feld ist.
 */
export declare function eigeneFelderSortierung(db: DbOrTx, objekt: EigeneFelderObjekt, sort: string | null | undefined, richtung: 'auf' | 'ab' | Richtung, spalte: EigeneFelderSpalte, id: EigeneFelderSpalte): Promise<SQL[] | null>;
/**
 * Listenausgabe: Funktion, die aus den gespeicherten Werten eines Datensatzes nur die angefragten aktiven Felder liefert
 * (`felder=feld.<schluessel>,…` bzw. `feld.*`; ohne Angabe die Felder mit „Spalte in Listen“). Definitionen einmal je Anfrage.
 */
export declare function eigeneFelderListe(db: DbOrTx, req: FastifyRequest, objekt: EigeneFelderObjekt): Promise<(werte: unknown) => EigeneFelderWerte | undefined>;
/** Exportspalten eigener Felder: Kopf (Bezeichnung) und Wert als Text je Datensatz */
export interface EigeneFelderExport {
    /** Spaltenschlüssel (`feld.<schluessel>`), z. B. für das Protokoll */
    schluessel: string[];
    kopf: string[];
    /**
     * Namen der Verweise für alle Zeilen laden (eine Abfrage je Zielobjekt), vor `werte` aufrufen; `req`: nur Zielobjekte mit Leserecht
     * (sonst bleibt die Zelle leer). Ohne Aufruf stehen Verweise leer im Export (nie die interne Kennung).
     */
    namenLaden: (werteListe: readonly unknown[], req?: FastifyRequest) => Promise<void>;
    werte: (werte: unknown) => string[];
}
/**
 * Spalten eigener Felder für einen CSV-Export: aus der Spaltenwahl (`spalten=…,feld.<schluessel>`; `feld.*` = alle aktiven), ohne
 * Einträge `feld.*` die Felder mit „Spalte in Listen“. Werte über `wertAnzeigen` (Sprache der Belege bzw. Deutsch).
 */
export declare function eigeneFelderExportSpalten(db: DbOrTx, objekt: EigeneFelderObjekt, spaltenwahl: string | null | undefined, sprache?: string, 
/** Spaltenköpfe der eingebauten Spalten des Exports (Kollisionsprüfung) */
belegt?: readonly string[]): Promise<EigeneFelderExport>;
/**
 * Suchbedingung der globalen Suche (bzw. der Suche einer Liste) über die durchsuchbaren aktiven Felder eines Objekts: Textarten
 * „enthält“, Auswahl über die Bezeichnung der Werte, Zahlen und Datum (JJJJ-MM-TT bzw. TT.MM.JJJJ) gleich. undefined ohne passendes Feld.
 */
export declare function eigeneFelderSuche(db: DbOrTx, objekt: EigeneFelderObjekt, spalte: EigeneFelderSpalte, q: string): Promise<SQL | undefined>;
/** Details für das Änderungsprotokoll: `{ eigeneFelder: [...] }` mit den geänderten Schlüsseln, sonst ein leeres Objekt */
export declare function eigeneFelderProtokoll(alt: unknown, neu: unknown): {
    eigeneFelder?: string[];
};

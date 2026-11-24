# richtkant-archivpruefer

Prüfwerkzeug für Exit-Pakete von Richtkant ERP. Es läuft ohne Netz, ohne Richtkant-Server und ohne weitere Abhängigkeiten
(nur Node.js ab Version 20). Lizenz: Apache License 2.0 (Datei `LICENSE`).

## Aufruf

```
node richtkant-archivpruefer.mjs <paket.zip | entpacktes Verzeichnis> [--json] [--stichtag JJJJ-MM-TT]
```

- Das Paket kann direkt als ZIP (auch ZIP64) oder entpackt geprüft werden. Ein mit age verschlüsseltes Paket
  (`.zip.age`) zuerst mit dem Werkzeug `age` entschlüsseln: `age -d -o paket.zip paket.zip.age`.
- Exit-Code `0`: alle Prüfungen bestanden; `1`: Funde (jeweils mit Stelle); `2`: Aufruf- oder Lesefehler.
- `--json` gibt den Bericht maschinenlesbar aus; der Bericht trägt eine eigene SHA-256-Prüfsumme und die Prüfsumme des
  `tagmanifest-sha256.txt`, die das Paket eindeutig kennzeichnet.

## Was geprüft wird

1. **BagIt (RFC 8493):** `bagit.txt`, `bag-info.txt` (Payload-Oxum), jede Nutzdatei gegen `manifest-sha256.txt` und
   `manifest-sha512.txt`, jede Tag-Datei gegen `tagmanifest-sha256.txt`, keine unverzeichnete Datei.
2. **Dokumente:** Jede Datei unter `data/dokumente/` heißt nach ihrer SHA-256-Prüfsumme; jede in
   `data/dokumente/index.json` genannte Datei ist vorhanden und hat die angegebene Prüfsumme.
3. **Tabellen:** Jede in `data/paket.json` genannte Tabelle ist mit JSONL, CSV und Schema vorhanden; die Zeilenzahl stimmt.
4. **Änderungsprotokoll:** Die Hash-Kette in `data/protokoll/audit_log.jsonl` (Spezifikation in `data/LIESMICH.md`).
5. **Fristen:** Anzahl der Dokumente, die am Stichtag noch aufzubewahren sind (Auskunft).
6. **Modul-Archive** (ab Version 1.1.0): Archive gelöschter bzw. deinstallierter Moduldaten nach
   `data/modul-archive/index.json` – jede genannte Datei ist vorhanden, die Zeilenzahl jeder JSONL-Datei stimmt, ein
   beiliegendes Original-ZIP hat die angegebene Prüfsumme. In der Instanz fehlende Archive werden als Kennzahl genannt.

## Unabhängig vom Werkzeug

Das Paket ist auch ohne dieses Werkzeug prüfbar, z. B. mit `sha256sum -c manifest-sha256.txt` im entpackten Paket bzw.
mit einem BagIt-Validator eines Dritten. Die Schritte stehen in `data/LIESMICH.md` jedes Pakets.

# Modul-SDK und Modulvertrag 2.8.0

Richtkant ERP 0.17.8 · Modulvertrag 2.8.0 · Stand 2026-12-07
Verantwortlich: Christian Heitzer, www.heitzer.info

Versionierter Vertrag zwischen Richtkant Core und Modulen: Versionierung, Abwärtskompatibilität und Deprecation, die vollständige
Liste der Erweiterungspunkte und die Fehlerisolation. Paketaufbau, Manifest, Lebenszyklus und Migrationen:
[Module.md](Module.md); Typen je Erweiterungspunkt: [Erweiterungspunkte.md](Erweiterungspunkte.md); Entwickeln und Testen:
[Entwicklung-und-Test.md](Entwicklung-und-Test.md) (dort auch, was der Hersteller beim Einbau prüft). Die Nummerierung entspricht
der Dokumentation des Herstellers; Abschnitte zur internen Entwicklung sind nicht enthalten.

**Nicht im Paket enthalten.** Dieses Dokument nennt an einigen Stellen Bausteine, die Richtkant Core selbst nutzt (z. B. Prüfungen beim Laden eines Moduls). Sie gehören nicht zur öffentlichen Erweiterungsschnittstelle und sind aus dem Paket `@richtkant/modul-sdk` nicht importierbar: `aktuellerWert`, `ausblendbareFelder`, `BELEGBILDER_SETTING`, `belegbilderEinstellungenSchema`, `belegbildFolgebeleg`, `belegbildZeichnen`, `belegZeichnungSchema`, `bereichPasst`, `dateiInKundenansicht`, `DatenartAnzeige`, `datenartPruefen`, `datenartRegelSchema`, `DatenartVorschau`, `DATENHAUSHALT_AKTIONEN`, `faelligAm`, `fristAddieren`, `fristGrenze`, `fristPruefen`, `fristText`, `gesetzlichBis`, `GESETZLICHE_FRISTEN`, `interneWertArt`, `interneWerteEntfernen`, `interneWerteFinden`, `istExportRoute`, `KATALOG_MCP`, `kennzeichnungPruefen`, `KennzeichnungsOptionen`, `KERN_KENNZEICHNUNG`, `kostenanteileJeStueckSchema`, `kostenanteilePruefen`, `mitAltwerten`, `modulFehlerStand`, `modulFeldregisterPruefen`, `positionBildEingabeSchema`, `positionBildSchema`, `positionInputSchema`, `rechteInKundenansicht`, `rechtRuhtInKundenansicht`, `seiteInKundenansicht`, `SpeicherberichtZeile`, `werkzeugOhneKundenansicht`, `zeichnungAlsSvg`, `zeichnungElemente`, `zusatzfelderAufloesen`. Alle übrigen als Export genannten Namen sind importierbar; die Erzeugung des Pakets prüft das.

---

## 1. Vertrag und Versionierung

- **Vertragsversion des Core:** `MODUL_VERTRAG_VERSION = '2.8.0'` (ab 0.17.8; 2.7.0 ab 0.17.2; 2.6.0 ab 0.17.1; 2.5.0 ab 0.17.0; 2.4.0 ab 0.16.14; 2.3.0 ab 0.16.13; 2.2.0 ab 0.14.0; `@gm/core`, Semantic Versioning).
- **Anforderung des Moduls:** `manifest.vertrag` ist ein Semver-Bereich, in der Regel `'^2.0.0'` (Minor- und Patch-Versionen des Vertrags 2 sind zulässig). Ein Modul, das einen erst mit 2.1.0 eingeführten Punkt nutzt, erklärt `'^2.1.0'`; ein Core mit 2.0.0 lehnt es dann ab.
- **Prüfung:** `vertragKompatibel(anforderung)` (Registry). Kompatibel, wenn `MODUL_VERTRAG_VERSION` den Bereich erfüllt. Unterstützte ältere Hauptversionen (`MODUL_VERTRAG_UNTERSTUETZT`, derzeit `[1, 2]`) werden zusätzlich angenommen; sie stehen in `MODUL_VERTRAG_VERALTET` und erzeugen einen Hinweis (`VERTRAG_VERALTET`, sichtbar in `GET /module/pakete` als `hinweise`), keinen Fehler.
- **Abbildung der Altform:** Die bis 0.13.0 übliche Zahl `vertrag: 1` gilt als `'^1.0.0'`; eine einfache Version wie `'2.0.0'` gilt als `'^2.0.0'`.
- **Bereichsangaben:** `>=`, `>`, `<=`, `<`, `=`, durch Leerzeichen verknüpft, Alternativen mit `||` sowie die Kurzformen `^x.y.z` und `~x.y.z` (Semver-Regeln, auch für `0.y.z`).
- **Weitere Versionen:** `manifest.version` (Semver des Moduls, gleich der Version in den drei `package.json` des Moduls; Regeln für Patch, Minor und Major in Abschnitt 10), `manifest.core` (benötigte Core-Version, z. B. `'>=0.13.0 <0.14.0'`), `abhaengig[].version` (Version eines anderen Moduls).

| Änderung am Vertrag | Version |
|---|---|
| Neuer Erweiterungspunkt, neues optionales Feld in Manifest, `ServerModul`, `WebModul` oder einem Beitrag, neue optionale Slot-Prop, neuer SDK-Export | Minor (2.x.0) |
| Klarstellung in Dokumentation oder Typkommentar ohne Formänderung | Patch (2.0.x) |
| Entfernen oder Umbenennen eines Punkts, Exports oder Felds, neues Pflichtfeld, geänderte Signatur oder Bedeutung | Major (3.0.0) |

**Was 2.8.0 gegenüber 2.7.0 ändert – Textschicht für Module:** neue Exporte von `@gm/core`: `textbereich`, `Textbereich`, `TextTabelle`, `zahlFormat`, `datumFormat`, `formatSprache`. (1) `textbereich(namensraum, texteDe)` meldet die deutschen Texte eines Namensraums an und liefert die Abruffunktion `$t(schluessel, werte?, sprache?)` (ICU MessageFormat, typgeprüfte Schlüssel; Typ `Textbereich`, Texttabelle `TextTabelle`). Namensräume eines Moduls beginnen mit `modul.<schluessel>.`, die deutschen Texte liegen unter `modules/<m>/texte/de/<namensraum>.json`; Übersetzungen kommen aus Sprachpaketen, fehlt ein Text, gilt Englisch bzw. Deutsch. Bezeichnungen in Manifest, Katalogen und Protokolltexten dürfen Getter sein, damit sie je Zugriff in der Sprache der Anzeige erscheinen. (2) `zahlFormat(optionen?, sprache?)` und `datumFormat(optionen?, sprache?)` liefern zwischengespeicherte Intl-Formate der Anzeigesprache bzw. der Belegsprache, `formatSprache()` deren Code; `formatCent` und `formatNumber` folgen derselben Sprache. Exporte für Steuerberatung und Behörden formatieren Module ausdrücklich deutsch. Wer einen dieser Namen zur Laufzeit aufruft, erklärt `vertrag: '^2.8.0'` und Core `>=0.17.8`; ein Core bis 0.17.7 hat die Textschicht nicht, das Modul ließe sich dort nicht laden. Module ohne diese Namen laufen mit `'^2.0.0'` bis `'^2.7.0'` unverändert.

**Was 2.7.0 gegenüber 2.6.0 ändert (0.17.2, Minor, abwärtskompatibel; Laufzeit unverändert) – Typvertrag nach dem externen Gesamt-Review:** drei Stellen, an denen die Typen enger waren als die Laufzeit bzw. als diese Dokumentation. (1) `WebModul.slots` ist je Slot typisiert: Der Beitrag zu einem Slot ist eine `WebSlotKomponente<S>` mit den Props dieses Slots (`WebSlotProps[S]`); eine Komponente mit Pflichtprops lässt sich ohne Typumwandlung registrieren, eine Komponente mit Props eines anderen Slots wird abgelehnt. Komponenten mit offenen Props (`ComponentType<Record<string, unknown>>`, die Form bis 0.17.1) bleiben zuweisbar. (2) Neuer Typ `ModulPosition` (`@gm/server/sdk`): Belegposition, die ein Modul liefert – wie die Eingabe einer Belegposition des Core, aber `typ` nimmt den eigenen Positionstyp des Moduls (Form `^[a-z][a-z0-9_]{1,39}$`, registriert über `manifest.positionstypen`). `PositionstypErweiterung.positionAusQuelle` und `DemoBeitrag.belegPositionen` liefern `ModulPosition`; Positionen mit einem Typ des Core bleiben zulässig. (3) Die Typdeklarationen des Entwicklerpakets enthalten alle in diesem Dokument als Export genannten Namen, darunter `Tooltip`, `useTooltip` und `TooltipSeite`, die seit 2.3.0 genannten Bausteine für Listen, Eingaben zum Serverstand, Gerätespeicher und Tastaturbedienung (`useNachladeListe`, `NachladenLeiste`, `SuchHinweis`, `useAlleSeiten`, `useServerEntwurf`, `useBeimOeffnen`, `EntwurfKonfliktHinweis`, `lokalerSpeicher`, `sitzungsSpeicher`, `radioTasten`, `radioTabIndex`, `optionTasten`, `menueTasten`, `sperrAttribute`), `kalkulationsSeitenSql` und die Typen der Erweiterungspunkte `datenarten` und `feldregister` im Server-SDK sowie `InterneWerteKennzeichnung`, `InternesFeld`, `AusblendbaresFeld`, `InterneWertArt`, `BelegZeichnung`, `FreigabeRegelZustand`, `DatenartRegel`, `DatenartRegelEingabe`, `VIER_AUGEN_TEXTE` und `abGrenzeText` (`@gm/core`). Bausteine, die der Core nur selbst nutzt, nennt das Entwicklerpaket ausdrücklich als nicht enthalten. Die Erzeugung des Pakets prüft beides bei jedem Release: jede als Export genannte Kennung ist importierbar, und ein Vertragstest verwendet die Importflächen wie ein Modul eines anderen Herausgebers (`strict`, ohne Typumwandlung). (4) Neu in `@gm/core`: `zeichnungGrundstaerke(wunsch, groessterFaktor?)` und `BELEG_ZEICHNUNG_STAERKE_MAX` (größte Linienstärke des Zeichnungsmodells `BelegZeichnung`): Ein Modul, das die Linienstärke aus den Maßen ableitet, begrenzt sie damit, sonst verwirft der Core die Grafik sehr großer Elemente. Neu im Sinn des Vertrags sind `ModulPosition`, `zeichnungGrundstaerke` und `BELEG_ZEICHNUNG_STAERKE_MAX`; die übrigen neu importierbaren Namen waren schon dokumentiert. Ein Modul, das nur `ModulPosition` als Typ benennt, läuft auch auf einem Core mit 2.6.0 (Typen entfallen beim Bau); wer `zeichnungGrundstaerke` aufruft, erklärt `^2.7.0` bzw. Core `>=0.17.2`.

**Was 2.6.0 gegenüber 2.5.0 ändert (0.17.1, Minor, abwärtskompatibel)** – drei Teile.

*Teil Datenhaushalt:* optionaler Server-Erweiterungspunkt `datenarten` (Typ `DatenartBeitrag`, Abschnitt 3b) und neue Exporte von `@gm/core` (`datenartRegelSchema`, `datenartPruefen`, `fristPruefen`, `fristAddieren`, `fristGrenze`, `faelligAm`, `fristText`, `GESETZLICHE_FRISTEN`, `gesetzlichBis`, `DATENHAUSHALT_AKTIONEN`, `DatenartRegel`, `DatenartAnzeige`, `SpeicherberichtZeile`, `DatenartVorschau`) und `@gm/server/sdk` (`DatenartBeitrag`, `DatenartKandidat`, `KandidatenAbfrage`, `AusfuehrKontext`, `AusfuehrErgebnis`, `DatenartStatistik`). Module, die Datenarten beitragen, erklären `vertrag: '^2.6.0'`.

*Teil Kalkulationsstreifen:* (1) Der Rückgabewert der optionalen Methode `kostenanteileJeStueck(db, quelleIds)` an `PositionstypErweiterung` hat den Typ `KostenanteileJeStueck` (`@gm/core`): das bisherige `lohnCent` und neu die optionalen Felder `materialCent` und `fremdleistungCent` (Anteile des EK je Stück; Lohn + Material + Fremdleistung = `ekJeStueck` derselben Quelle – dieselbe Rechnung wie der EK, keine zweite Kalkulation) sowie `fertigungMinuten` (eigene Fertigungszeit je Stück, die **nicht** im EK enthalten ist; der Core bewertet sie mit dem internen Standard-Stundensatz wie Lohnstunden ohne EK). Neue Exporte von `@gm/core`: `KostenanteileJeStueck`, `kostenanteileJeStueckSchema`, `kostenanteilePruefen` (ungültige Angaben eines Moduls entfallen, die Position zählt dann wie ohne Beitrag; ein Fehler des Moduls lässt das Speichern nicht scheitern). Der Core hält die Anteile beim Speichern einer Position fest; Kalkulationsstreifen und Soll-Seite der Nachkalkulation rechnen mit dem festgehaltenen Stand, festgeschriebene Belege fragen das Modul nicht mehr (Abschalten des Moduls, geänderte oder gelöschte Kalkulation ändern ihren Streifen nicht). (2) Web-SDK: neuer Export `useEntprellt(wert, ms = 250)` (verzögert übernommener Wert für Suche und Vorschau; eine Implementierung für Core und Module). Module mit `'^2.5.0'` laufen unverändert: Ein Core mit Vertrag 2.5.0 liest von den Kostenanteilen nur `lohnCent`; Die Konformitätssuite prüft die Kostenanteile an den Belegpositionen der Demodaten (Abschnitt 8).

*Teil Datenübernahme:* `KatalogArtDefinition.datenuebernahme` (Katalogart eines Moduls über die zentrale Datenübernahme), `KiLaufZweckDefinition.nachAusfuehren`/`.vorRueckgaengig`, Web-Slot `datenuebernahme.katalogLauf` und Export `VerlegtHinweis` (`@gm/web/sdk`); Einzelheiten Abschnitt 3 und Slot-Tabelle.

Gespeicherte Aktionen des KI-Assistenten (Bestätigung aus einem Chat vor der Umbenennung eines Moduls) mit einem früheren Namen wirken wie Aufrufe mit `name` (veralteter Alias); der Katalog des Assistenten nennt nur `name`. Der KI-Zugriff (MCP) bietet Modulwerkzeuge nicht an (Katalog `KATALOG_MCP` nur aus dem Core); dort wirken umbenannte Pfade über die generischen Werkzeuge `api_*`. Neue Exporte von `@gm/core`: `InterneWerteKennzeichnung`, `InternesFeld`, `AusblendbaresFeld`, `KERN_KENNZEICHNUNG`, `kennzeichnungPruefen`, `bereichPasst`, `rechtRuhtInKundenansicht`, `rechteInKundenansicht`, `werkzeugOhneKundenansicht`, `dateiInKundenansicht`, `istExportRoute`, `ausblendbareFelder`, `zusatzfelderAufloesen`, `seiteInKundenansicht`; `interneWertArt`, `interneWerteFinden` und `interneWerteEntfernen` nehmen zusätzlich optionale `KennzeichnungsOptionen` (`pfad`, `zusatz`; bisherige Aufrufe gelten unverändert); neue Art `intern` in `InterneWertArt`. Die Registry prüft die Kennzeichnung (Befundcode `KUNDENANSICHT`). (3) Feldregister: optionaler Server-Erweiterungspunkt `feldregister` (Abschnitt 3) mit dem Typ `ModulFeldregisterBeitrag` (`@gm/server/sdk`, Formatversion `version: 1`): Ein Modul beschreibt seine Einstellungen (Schlüssel aus `manifest.einstellungen`) mit denselben Angaben wie der Core (`EinstellungsAngaben`: Bezeichnung genau wie die Beschriftung, Abschnitt, Wirkung, Stichworte, Kennzeichen, Standard bzw. `ohneStandard`, Ausnahmen mit Begründung; `schema` ist Pflicht). Der Core prüft jeden Beitrag beim Laden (`modulFeldregisterPruefen`, `@gm/core/feldregister`): Formatversion bekannt, Einstellung im Manifest des Moduls und nicht dem Core gehörig, jedes Feld des Schemas registriert oder begründet ausgenommen, ausdrückliche Standards gleich dem Schema-Standard; ungültige Einstellungen entfallen, die übrigen gelten. Wirkung: Feldsuche der Administration mit Sprung an das Feld, Fristenübersicht (Kennzeichen `loeschfrist`), lesbare Bezeichnungen im Änderungsprotokoll (`putSetting`). Dazu neue Exporte von `@gm/web/sdk`: `EinstellungStandard` (mit `automatisch`: Felder mit passender Beschriftung zeigen „Abweichend vom Standard“ selbst), `FeldStandard`, `AufStandardKnopf` (mit optionalem `bereich`). Module ohne Beitrag laufen unverändert, ihre Einstellungen erscheinen dann wie bisher nicht im Register. (4) Kalkulationsstreifen: optionale Methode `kostenanteileJeStueck(db, quelleIds)` an `PositionstypErweiterung` (Lohnanteil des EK je Stück einer Modulposition; der Core begrenzt ihn auf den EK, der Rest zählt als Material; ohne Beitrag zählt der EK ganz als Material). (5) Belegbilder: optionaler Server-Erweiterungspunkt `belegbilder` (`BelegbildQuelle`: `positionstyp`, `belegbild(db, quelleId)` → `{ zeichnung: BelegZeichnung, stand }` oder null; `BelegZeichnung` aus `@gm/core`): Grafik einer Kalkulation an Belegpositionen, gezeichnet vom Core (vektoriell im PDF, SVG in Oberfläche und Kundenportal), beim Festschreiben festgehalten. Module, die einen dieser Punkte nutzen, erklären `vertrag: '^2.5.0'`; Module mit `'^2.0.0'` bis `'^2.4.0'` laufen unverändert weiter, bestehen aber die Abnahme nur mit Kennzeichnung ihrer internen Werte. Ebenfalls 2.5.0: optionaler Server-Erweiterungspunkt `belegbilder` (Typ `BelegbildQuelle`, `@gm/server/sdk`) – Grafik zu Belegpositionen eines Positionstyps als neutrales Zeichnungsmodell `BelegZeichnung` (`@gm/core`: `belegZeichnungSchema`, `zeichnungAlsSvg`, `zeichnungElemente`); neue Exporte von `@gm/core` außerdem `positionBildSchema`, `positionBildEingabeSchema`, `belegbilderEinstellungenSchema`, `BELEGBILDER_SETTING`, `belegbildFolgebeleg`; `positionInputSchema` nimmt optional `bild`.

**Was 2.4.0 gegenüber 2.3.0 ändert (0.16.14, Minor, abwärtskompatibel; Modulgrenzen unverändert gültig):** optionaler Server-Erweiterungspunkt `freigabeRegeln` (Abschnitt 3) mit dem Typ `FreigabeRegelQuelle` (`@gm/server/sdk`) und `FreigabeRegelZustand` sowie die einheitlichen Texte `VIER_AUGEN_TEXTE`/`abGrenzeText` (`@gm/core`). Erweiterte Parameter bestehender SDK-Funktionen (nur zusätzliche Formen, bisherige Aufrufe gelten unverändert): `putSetting(db, key, wert, wer)` nimmt als `wer` die Anfrage (Person und IP-Adresse im Protokoll), eine Benutzerkennung, eine Person oder `null` (System) und schreibt jede Änderung mit einem Eintrag `einstellungen.geaendert` (vorher/nachher, Geheimnisse maskiert) in derselben Transaktion; `createDmsDocument` nimmt auch eine Transaktion (`DbOrTx`). Module, die einen dieser Punkte nutzen, erklären `vertrag: '^2.4.0'`; Module mit `'^2.0.0'` bis `'^2.3.0'` laufen unverändert weiter (ihre Einstellungen werden über `putSetting` ebenfalls protokolliert). Das Feldregister der Einstellungen (Feldsuche, „Abweichend vom Standard“, Fristenübersicht) umfasst in 2.4.0 nur Einstellungen des Core; ein Erweiterungspunkt für Felder der Module ist nicht Teil von 2.4.0.

**Was 2.3.0 gegenüber 2.2.0 ändert (0.16.13, Minor, abwärtskompatibel; Modulgrenzen unverändert gültig):** neue Exporte von `@gm/web/sdk` – Listenvertrag, Eingaben zum Serverstand (`useServerEntwurf` mit `sendet()` und `gespeichert(neu?, gesendet?)`, `useBeimOeffnen`, `EntwurfKonfliktHinweis`) und Gerätespeicher, Tastaturbedienung zusammengesetzter Bedienelemente; optionale Eigenschaft `busy` an `SelectInput`, `Checkbox`, `Switch` und `SchalterFeld` (Aktion läuft, Fokus bleibt). Server: Export `kalkulationsSeitenSql` (`@gm/server/sdk`) und die optionalen Punkte `liste.seite`/`liste.anzahl` des Erweiterungspunkts `kalkulationsQuellen` (Abschnitt 3). Module, die einen dieser Punkte nutzen, erklären `vertrag: '^2.3.0'`; Module mit `'^2.0.0'` bis `'^2.2.0'` laufen unverändert weiter.

*Hinweis für Fremdmodule ohne `liste.anzahl`:* Liefert eine Kalkulationsquelle `liste.seite`, aber keine Zählung, zählt der Core über `liste.zeilen` zurück (nur die Menge, die diese liefert). Die Zahl am Reiter („x von N“) kann dann zu klein sein; Module sollten `liste.anzahl` zusammen mit `liste.seite` liefern (keine Änderung am Vertrag).

**Was 2.2.0 gegenüber 2.1.0 ändert (0.14.0, Minor, abwärtskompatibel):** neue SDK-Exporte für die Bestätigung per Passkey: `mitPasskeyBestaetigt` (`@gm/server/sdk`, prüft ein einmaliges Bestätigungstoken je Person, Sitzung und Zweck) sowie `PasskeyBestaetigenKnopf`, `OderKennwort`, `passkeyBestaetigungHolen` und `useBestaetigungsArten` (`@gm/web/sdk`). Außerdem: optionales Feld `unter` an Funktionen im Verzeichnis (Einordnung als Unterpunkt eines Menüeintrags statt `menue: true`, z. B. `unter: 'vertrieb.kalkulationen'`) und der Server-Erweiterungspunkt `aufmassZiele` (Übernahme einer Aufmaßposition aus dem Einsatz in die Kalkulation des Moduls). Module, die einen dieser Punkte nutzen, erklären `vertrag: '^2.2.0'`; Module mit `'^2.0.0'` bzw. `'^2.1.0'` laufen unverändert weiter.

**Was 2.1.0 gegenüber 2.0.0 ändert (0.13.2, Minor, abwärtskompatibel):** neuer Erweiterungspunkt `kiGlossar` (Fachbegriffe für das Glossar des KI-Assistenten, Abschnitt 3); Typen `KiGlossarBeitrag` (Server-SDK) und `KiGlossarEintrag` (`@gm/core`). Module, die den Punkt nutzen, erklären `vertrag: '^2.1.0'`; Module mit `'^2.0.0'` laufen unverändert weiter.

**Was 2.0.0 gegenüber 1 ändert:** `vertrag` als Semver-Bereich (Typ `string | number`), Erweiterungspunkt `fuellungen`, `ServerModul.beiInstallation`, typisierte Slot-Props (`WebSlotProps`), Fehlerisolation (Abschnitt 5), Status `gestoert`, `DemoModulDef.abhaengigOptional`, tolerante Registrierung beim Start. Alle Punkte von Vertrag 1 bestehen unverändert; Module mit Vertrag 1 laufen daher weiter (veraltet).

## 2. Abwärtskompatibilität und Deprecation

1. **Additiv innerhalb einer Hauptversion.** Bestehende Punkte, Felder, SDK-Exporte (`@gm/server/sdk`, `@gm/server/sdk/db`, `@gm/web/sdk`, `@gm/core`) und gespeicherte Schlüssel bleiben in Form und Bedeutung erhalten.
2. **Deprecation.** Ein Punkt bzw. Export, der entfallen soll, wird im Typkommentar mit `@deprecated` und Nachfolger gekennzeichnet, in dieser Datei und im Changelog angekündigt und bleibt mindestens bis zur übernächsten Minor-Version des Core (z. B. angekündigt in 0.13.x, frühestens entfernt in 0.15.0) und nur mit einer neuen Hauptversion des Vertrags entfernt.
3. **Ältere Hauptversion.** Nach einem Major-Wechsel nimmt der Core Module der vorigen Hauptversion an, solange sie in `MODUL_VERTRAG_UNTERSTUETZT` steht (Hinweis „veraltet“). Das Ende der Unterstützung wird wie unter 2. angekündigt.
4. **Gespeicherte Schlüssel** werden nie umgeschrieben. Neue Bedeutungen erhalten neue Felder. **Umbenennung eines Moduls**: Der Core führt die Zuordnung früher → heute an genau einer Stelle (: Modulschlüssel, Tabellen, Einstellungen, Rechte, Werte). Konfiguration (Modulregister, Modularchive, Bestandseintrag, Einstellung, Rechte in Rollen, ausgeschlossene Module des KI-Assistenten, Demo-Einstellungen, Artikelbezug der Rückmeldungen zur Hilfe) stellt der Datenabgleich beim Start und nach jeder Wiederherstellung um; Werte in Geschäftsdatensätzen (Positionstyp, Fertigungsart, Quelle des Arbeitsauftrags, Aufmaßziel) bleiben unverändert und werden über `aktuellerWert`/`mitAltwerten` gelesen. Sicherungen und Modularchive mit den früheren Namen bleiben einspielbar;

**Derzeit angekündigte Deprecations**

| Punkt | Nachfolger | Ende frühestens |
|---|---|---|
| Vertrag 1 (`vertrag: 1`) | `vertrag: '^2.0.0'` | 0.15.0 |

## 3. Erweiterungspunkte (vollständige Liste)

Alle Typen sind im SDK exportiert. Ein Beitrag zählt nur, solange sein Modul wirksam aktiv ist (installiert, aktiv, lizenziert, nicht gestört); Ausnahme siehe Datenschutz-Hooks.

**Server: `ServerModul`** (`@gm/server/sdk`)

| Feld | Zweck |
|---|---|
| `manifest` | Vertrag (siehe `docs/Module.md` Abschnitt 3) |
| `plugin` | Routen unter `/api/v1`, gekapselt durch Modulwache und Plugin-Hülle |
| `beimStart(ctx)` | idempotente Startaufgabe (nur aktive Module) |
| `beiInstallation(ctx, { erstinstallation, archivId })` | 2.0.0: einmalig bei der Installation, z. B. Vorgabedaten |
| `hintergrund[]` | wiederkehrende Aufgaben (`name`, `intervallMs`, `funktion?`, `run`) |
| `erweiterungen` | `ErweiterungsSatz` (unten) |
| `hilfe` | Hilfeartikel des Moduls |
| `migrationsOrdner` | eigener Migrationsordner (`daten.migrationen = 'eigen'`) |
| `mcp` | vorbereitet (ungenutzt; Werkzeuge über den Erweiterungspunkt `assistentWerkzeuge`) |

**Server: `ErweiterungsSatz`** (`@gm/server/sdk`)

| Punkt | Typ | Aufrufstelle im Core |
|---|---|---|
| `positionstypen` | `PositionstypErweiterung` | Belege: EK je Stück, Position aus Kalkulation (`positionAusQuelle` liefert ab 2.7.0 eine `ModulPosition` mit dem eigenen `typ` des Moduls), Demo-Sperre, Angebotsbetreff; optional `kostenanteileJeStueck` – Lohnanteil des EK je Stück für den Kalkulationsstreifen (Rest Material, auf den EK begrenzt); ab 2.6.0 Typ `KostenanteileJeStueck` mit optional `materialCent`, `fremdleistungCent` (Summe der Cent-Anteile = `ekJeStueck`) und `fertigungMinuten` (Fertigungszeit je Stück außerhalb des EK, bewertet vom Core mit dem internen Stundensatz); beim Speichern an der Position festgehalten. |
| `bedarfsQuellen` | `BedarfsQuelle` | Einkauf, Bestellvorschlag, Material bestellen |
| `etikettenQuellen` | `EtikettenQuelle` | Etiketten zu Kalkulation bzw. Auftrag |
| `aaQuellen` | `AaQuelle` | Arbeitsaufträge: Material, Maße, Schritte, Detail, Blatt, Zeichnung |
| `insightQuellen` | `InsightQuelle` | Lieferanten-Kennzahlen |
| `datenschutzHooks` | `DatenschutzHook` | DSGVO-Anonymisierung (läuft unabhängig vom Status, solange Daten vorhanden) |
| `kalkulationsQuellen` | `KalkulationsQuelle` | Kunde › Kalkulationen, Kalkulationsliste, Übernahme in Belege. 0.16.13: optional `liste.seite(db, sicht, a)` (eine Seite mit Filtern in der Datenbank – Suche, Kunde, ohne Demo, Quellenfilter – hinter dem Cursor `a.nach`, Erstellzeit und Kennung absteigend; Bedingung und Sortierung über `kalkulationsSeitenSql` aus `@gm/server/sdk`) und `liste.anzahl(db, a)` (Zählung für „x von N“); ohne diese Punkte blättert der Core über `liste.zeilen` (nur deren Menge) |
| `artikelErweiterungen` | `ArtikelErweiterung` | Artikel anlegen/ändern, Stammdatenimport |
| `stammdatenFelder` | `StammdatenFeld` | Erweiterungsfelder an Artikel und Lieferant |
| `preisStichtag` | `PreisStichtagBeitrag` | täglicher Preis-Stichtag |
| `demoBeitraege` | `DemoBeitrag` | Inhalte in Core-Demobausteinen |
| `demodaten` | `DemoUmsetzung` | Demodaten-Bausteine des Moduls |
| `lohnsatz` | `LohnsatzQuelle` | Vorschlag Stundensatz in Belegen |
| `fertigungsGeneratoren` | `Record<string, FertigungsGenerator>` | Fertigung: Geometrie, NC-Programm |
| `fuellungen` | `FuellungsAnbieter` | 2.0.0: Füllungen von Elementen (Abschnitt 4) |
| `assistentWerkzeuge` | `AssistentWerkzeugBeitrag` | 0.13.1: Werkzeuge für KI-Assistent und KI-Zugriff (MCP); nur bei aktivem Modul, mit Rechteprüfung, Positivliste der Schnittstellenaufrufe (`routen`), schreibende Werkzeuge liefern einen Plan (`planen`), ausgeführt wird erst nach Bestätigung durch den Core |
| `kiGlossar` | `KiGlossarBeitrag` (`modul`, `titel`, `eintraege: { begriff, erklaerung }[]`) | 2.1.0: Fachbegriffe für das Glossar im festen Anfang jeder Anfrage des KI-Assistenten (nach den Systemregeln, vor dem Werkzeugkatalog); nur aktive Module; reine Daten. Grenzen: Begriff bis 60, Erläuterung bis 400 Zeichen, höchstens 150 Einträge je Modul; ungültige Einträge entfallen, doppelte Begriffe zählen einmal. Ausgabe stabil: Core zuerst, Module nach Schlüssel, Begriffe nach Codepunkt sortiert (bitgleich zwischen Anfragen). Inhalte knapp und fachlich belegt (Norm bzw. Fundstelle), nichts Unbelegtes. B. |
| `belegbilder` | `BelegbildQuelle` (`positionstyp`, `belegbild(db, quelleId)` → `{ zeichnung: BelegZeichnung, stand }` oder null) | 0.17.0: Grafik einer Kalkulation an Belegpositionen. Der Core zeichnet das Modell selbst (vektoriell im PDF, SVG in Oberfläche und Kundenportal), blendet Elemente mit `bemassung: true` je Belegart aus und hält das Modell beim Festschreiben als Datei fest (danach wird das Modul für den Beleg nicht mehr gefragt; bei abgeschaltetem Modul bleibt die Grafik sichtbar). Bis dahin gilt die freigegebene Revision, sonst die aktuelle. Pfaddaten nur in SVG-Pfadsyntax, Farben aus fester Palette, Texte werden maskiert; keine Kosten, Zeitansätze oder EK in Texten. Fehler des Moduls ergeben „keine Grafik“. Zum Zeichnen in eigene PDFs nutzen die Module des Herstellers `belegbildZeichnen` (`@gm/server/sdk`; nicht im öffentlichen Paket, weil die Signatur die PDF-Bibliothek des Core voraussetzt). |
| `freigabeRegeln` | `FreigabeRegelQuelle` (`regeln(db)` → `FreigabeRegelZustand[]`: `key`, `bereich`, `titel`, `aktiv`, `text`, `funktion`) | 0.16.14: Zeilen des Moduls in der Übersicht „Freigaben und Vier-Augen“ der Systemübersicht; nur lesend, Texte im Muster „Vier-Augen-Prinzip: …“ (vollständiger Satz), Betragsgrenzen „ab … (einschließlich)“. Ein Fehler des Moduls lässt die Übersicht stehen. |
| `feldregister` | `ModulFeldregisterBeitrag` (`version: 1`, `einstellungen: EinstellungsAngaben[]`) | 0.17.0 (Paket H, optional, Vertrag 2.5.0): Einstellungen des Moduls im Feldregister der Administration (Feldsuche, Sprung, „Abweichend vom Standard“ mit `EinstellungStandard`/`AufStandardKnopf` aus `@gm/web/sdk`, Fristenübersicht, Bezeichnungen im Änderungsprotokoll). Reine Daten; Prüfung mit `modulFeldregisterPruefen` (Manifest, Schema, Standards), ungültige Einstellungen entfallen. Nur aktive Module. |

| `datenarten` | `DatenartBeitrag` (`@gm/server/sdk`; Regel als Daten plus Rückrufe `kandidaten`, `ausfuehren`, `statistik`, optional `einzeln`, `frist`, `hinweis`) | 0.17.1: Datenarten des Moduls im Datenhaushalt (Abschnitt 3b). Angezeigt immer; ausgeführt nur bei wirksam aktivem Modul |

**Manifest: `interneWerte`** – Kennzeichnung interner Werte, Abschnitt 3a.

Katalogarten, Importadapter und Laufzwecke registrieren Module beim Laden über `katalogArtRegistrieren`, `importAdapterRegistrieren`, `laufZweckRegistrieren` (SDK).

**0.17.1:** `KatalogArtDefinition.datenuebernahme` (Typ `KatalogArtDatenuebernahme`, Angaben `DatenuebernahmeModulArt` aus `@gm/core`): Titel, Formate (`key`, `label`, `endungen`, `ki`) und Pflichtangaben je Format sowie `starten(ctx, akteur, datei, { format, felder })`. Damit startet die zentrale Datenübernahme (Administration › Datenübernahme) Läufe der Katalogart; Rechte der Katalogart (bei Formaten mit `ki` zusätzlich `ki.import`), Format und Pflichtangaben prüft der Core. Ohne Angabe verweist die Datenübernahme wie bisher auf den Einstieg des Moduls – Module sollen ihre Importe jedoch dort anmelden statt eigene Importe zu bauen. Zusätzlich optionale Haken an `laufZweckRegistrieren`: `nachAusfuehren` (Nacharbeit nach den Importläufen, idempotent) und `vorRueckgaengig` (Vorarbeit der Rücknahme mit `wiederherstellen`). Vorschlag an die Integration: Vertrag 2.6.0 (Minor).

**Web: `WebModul`** (`@gm/web/sdk`): `seiten` (je Routenschlüssel, nachgeladen), `admin` (je Admin-Funktion), `icons`, `slots`, `hilfe`, `changelog` (Abschnitt 10). Bausteine der Oberfläche kommen ausschließlich aus `@gm/web/sdk`, ab 0.16.13 auch die Listenbausteine `useNachladeListe`, `NachladenLeiste`, `SuchHinweis` und `useAlleSeiten`, darunter ab 0.13.1 `Tooltip` und `useTooltip` sowie `IconButton`/`Button` mit Prop `tooltip` und `ModulFehlergrenze`. Slots mit Props (`WebSlotProps`, Komponente `WebSlotKomponente<S>`; ab 0.17.2 ist `WebModul.slots` je Slot so typisiert, Beispiel unten):

**Eingaben und Gerätespeicher:** `@gm/web/sdk` exportiert `useServerEntwurf` (Formularentwurf zu einem Serverstand; ein Hintergrund-Refetch überschreibt keine Eingaben, Option `schluessel` für Dialoge, `jeFeld` für Sammlungen), `useBeimOeffnen` (Abbild beim Öffnen eines Dialogs), `EntwurfKonfliktHinweis` sowie `lokalerSpeicher`/`sitzungsSpeicher` (Gerätespeicher; jeder Schlüssel muss mit Zweck und Personenbezug registriert sein, personenbezogene Einträge werden beim Abmelden und beim Wechsel der Person geleert).

| Slot | Props | Schlüssel des Beitrags |
|---|---|---|
| `artikel.formular` | `wert`, `setzen(wert)`, `offen`, `gueltigMelden(gueltig)` | Grundart |
| `fertigung.geometrie` | `daten` | Fertigungsart |
| `beleg.positionsHinweis` | `positionen` | beliebig |
| `aa.quelleDetail` | `aa` | beliebig |
| `lieferant.reiter` | `lieferantId`, `entwurf`, `setzen(feld, wert)`; statische Angaben `reiter: WebReiterAngaben` an der Komponente | Reiter |
| `datenuebernahme.katalogLauf` | `laufId`; Schlüssel des Beitrags = Zweck der Katalogart | 0.17.1: Laufansicht einer Katalogart auf der gemeinsamen Laufseite unter Administration › Datenübernahme (`?lauf=<id>`). Ohne Beitrag zeigt der Core die allgemeine Laufansicht. |
| `kunde.abschnitte`, `beleg.quellenDialog`, `kalkulationen.quelle` | reserviert (keine Aufrufstelle) | – |

```tsx
import type { WebModul, WebSlotKomponente } from '@gm/web/sdk';

const ArtikelFormular: WebSlotKomponente<'artikel.formular'> = ({ wert, setzen, offen, gueltigMelden }) => null;
export const slots: NonNullable<WebModul['slots']> = { 'artikel.formular': { beispiel: ArtikelFormular } };
```

**Core-Kataloge und Manifest** (`@gm/core`): Katalogeinträge (`kataloge`: Reklamationskategorien, Maschinentypen, Benachrichtigungsarten und -kategorien, Etikettenarten, -quellen und -standardvorlagen, Katalogformate, Importarten, Datenübernahme-Zwecke, Grundarten), `artikelGrundarten`, `qualifikationsvorlagen`, `bezugswegVorlagen`, `positionstypen`, `verzeichnis` (Menü, Funktionen, Routen, Datensätze, Protokollobjekte, Nummernkreise, Reiter an Core-Detailseiten, Admin-Weiterleitungen), `rechte`, `systemrollen`, `zweiFaktorRechte`, `schaltbar`, `protokollAktionen`, `protokollBereiche`, `einstellungen`, `daten`, `hilfe`, `demodaten`, `demodatenKatalog` (mit `abhaengigOptional`, 2.0.0), `auswertungen`.

**Werte aus Modulen in der Datenbank:** Grundarten der Artikelarten, Formate der Importprofile, Zwecke der KI-Datenübernahme und Quellen der Arbeitsaufträge prüft die Datenbank nur noch auf ihre Form; welche Werte zulässig sind, entscheidet die Anwendung über Core und Modulregister. Ein neues Modul kann damit eigene Werte beitragen, ohne dass der Core geändert wird.

## 4. Erweiterungspunkt Füllung

Damit kein Modul ein anderes voraussetzt, rechnet der Verbraucher nur über den Core:

- **Verbraucher:** `fuellungsAuswahl(db)` liefert die aktiven Anbieter und wählbare Artikel; `fuellungVorbereiten(db, artikel, { standardGewichtKgM2 })` liefert einen synchronen `FuellungsRechner`; manuell erfasste Füllungen rechnet `fuellungFrei({ bezeichnung, preisM2Cent, gewichtKgM2, dickeMm? })`.
- **`FuellungsRechner`** (`@gm/core`): `art`, `artikelId`, `lieferantId`, `bezeichnung`, `gewichtKgM2`, `merkmale`, `ekProM2Cent`, `teil({ breite, hoehe, bezeichnung })` → `{ flaecheM2, ekCent, vollstaendig, befunde }`, `spezifikation({ breite, hoehe })` (Bestellangabe), `hinweise({ elementtyp, tuer })`.
- **Anbieter:** `FuellungsAnbieter` mit `art`, `label`, `zustaendig(artikel)`, `vorbereiten(db, artikel)`, `auswahl(db, limit)`.
- **Rückfall des Core (ohne zuständigen Anbieter):** Preis je m² (Einheit m²) bzw. je Stück (Einheit Stk) aus Artikel bzw. gewählter Bezugsquelle, kein Preis bei anderen Einheiten (Hinweis `FUELLUNG_EINHEIT`), Gewicht aus der Einstellung des Verbrauchers bzw. 25 kg/m², Hinweis `FUELLUNG_ANGABEN` (Anforderungen an Verletzungs-, Absturz- und Wärmeschutz selbst prüfen).

## 5. Fehlerisolation

Ein Fehler in einem Modul darf den Core nicht stören.

| Stelle | Verhalten |
|---|---|
| Manifest ungültig bzw. Pflichtvoraussetzung fehlt | Modul „gestört“ (nicht registriert), Core und übrige Module starten |
| Plugin lässt sich nicht einrichten (auch verschachtelt) | Modul „gestört“; seine Routen antworten `503 MODUL_GESTOERT` |
| Migration des Moduls scheitert | Modul „gestört“, Daten unverändert |
| Startaufgabe (`beimStart`) scheitert | Modul „gestört“ bis zum nächsten Start |
| Programmfehler in einem Beitrag (TypeError u. ä.) | Protokoll, Antwort `500 MODUL_FEHLER` mit verständlicher Meldung; Core antwortet weiter |
| Beitrag antwortet nicht | nach 30 s `504 MODUL_ZEITUEBERSCHREITUNG` (nicht für Datenschutz-Hooks, Demodaten und Preis-Stichtag, die in Transaktionen bzw. bewusst lange laufen) |
| Fachlicher Fehler eines Beitrags (HttpError, Fehler mit `statusCode`/`code`, eigene Fehlerklassen wie EinkaufError) | unverändert weitergereicht |
| Hintergrundaufgabe scheitert | Protokoll, nächster Lauf wie geplant |
| Web: Slot-Beitrag, Modulseite, Admin-Bereich, Lieferanten-Reiter wirft beim Anzeigen | Hinweis „Das Modul … konnte diesen Bereich nicht anzeigen“ mit „Erneut versuchen“; Seite, Navigation und andere Module bleiben bedienbar |

Ein gestörtes Modul ist wirksam nicht aktiv; `modul_installationen`, Tabellen und Einstellungen bleiben unverändert. Ein Neustart (z. B. mit korrigiertem Image) prüft erneut. Zähler der abgefangenen Fehler je Modul: `modulFehlerStand()`.

## 10. Changelog und Versionierung je Modul

- Jedes Modul hat eine eigene Version nach SemVer, unabhängig vom Core: gleich in `manifest.version` und den `package.json` von `core`, `server` und `web` (Prüfung beim Bau und in der Konformitätssuite). Interne Abhängigkeiten zwischen den Paketen eines Moduls nennen dieselbe Version.
- **Patch:** Fehlerbehebung ohne Änderung von Schnittstellen, Daten oder Abhängigkeiten. **Minor:** neue Funktionen, neue Migrationen (additiv) oder eine geänderte Kompatibilitätsaussage, die bestehende Instanzen nicht bricht (z. B. eine entfallene Abhängigkeit). **Major:** inkompatible Änderung an Daten, Schlüsseln oder Verhalten, die eine Migration oder Entscheidung beim Kunden verlangt.
- Versionsverlauf in `modules/<m>/core/src/changelog.ts` (`<M>_CHANGELOG: ModulChangelogEintrag[]`, Typ in `@gm/core`; Felder `version`, `datum`, `titel`, `neu`, `verbessert`, `behoben`, `betrieb?`, `benoetigtCore?`), Export über den Subpfad `@rk-modul/<m>-core/changelog`, im Web-Teil als `changelog: () => import(…)` (nachgeladen). Der Versionsdialog zeigt den Verlauf des Core und der installierten Module.

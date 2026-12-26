import type { AuswertungKontext, OmnikantAuswertungBeitrag } from '../core/omnikant/auswertung.js';
import type { Befund } from '../core/omnikant/regeln.js';
import type { FlaechenAbrechnung } from '../core/omnikant/flaechenabrechnung.js';
import type { OmnikantBaustein } from '../core/omnikant/bausteine.js';
import type { Plan, PlanArt, PlanKontext, SymbolBibliothek } from '../core/omnikant/plan/modell.js';
import type { BedarfsPosition, BedarfsZuschnittTeil } from '../core/einkauf.js';
import type { ModulFeldregisterBeitrag } from '../core/feldregister/typen.js';
import type { BelegZeichnung } from '../core/belegbilder.js';
import type { FreigabeRegelZustand } from '../core/vieraugen.js';
import type { FuellungsRechner } from '../core/modulsystem/fuellung.js';
import type { KiGlossarEintrag } from '../core/ki-glossar.js';
import type { KostenanteileJeStueck } from '../core/kalkulationsstreifen.js';
import type { PositionInput } from '../core/schemas2.js';
import type { VariantenMerkmal } from '../core/belegvarianten.js';
import type { MerkmalDefinition, ObjektArtDefinition } from '../core/objekte.js';
import type { TeilEingabe } from '../core/stueckliste.js';
import type { FachRegel, Lastannahme, QuelleEintrag, VorbemessungErgebnis } from '../core/vorbemessung.js';
import type { HerstellerProdukt } from '../core/herstellererklaerung.js';
import type { DbOrTx } from './db/client.js';
import type { Ctx } from './services/context.js';
import type { Bedarf } from './services/einkauf.js';
import type { Etikett } from './services/etiketten.js';
import type { FertigungsGenerator } from './services/shopfloor.js';
import type { PgTable } from 'drizzle-orm/pg-core';
import type { DemoKontext } from './services/demodaten/hilfen.js';
import type { DatenartBeitrag } from './services/datenhaushalt/registry.js';
/**
 * 0.17.2 (externes Gesamt-Review, Befund am Typvertrag): Belegposition, die ein Modul liefert. Wie die Eingabe einer Belegposition
 * des Core (`PositionInput`), aber `typ` nimmt auch den eigenen Positionstyp des Moduls (`manifest.positionstypen`,
 * `PositionstypErweiterung.typ`) – so wie die Laufzeit ihn annimmt (Form `^[a-z][a-z0-9_]{1,39}$`; ob der Typ zulässig ist,
 * prüft der Server über das Modulregister). Positionen mit einem Typ des Core bleiben zuweisbar.
 */
export type ModulPosition = Omit<PositionInput, 'typ'> & {
    typ: string;
};
export interface PositionstypErweiterung {
    typ: string;
    label: string;
    /** Einkaufspreis je Stück aus der Quelle (für Positionen ohne übergebenen EK); fehlende Quellen fehlen in der Map */
    ekJeStueck(db: DbOrTx, quelleIds: readonly string[]): Promise<Map<string, number | null>>;
    /**
     * Belegposition aus einer gespeicherten Quelle (Kalkulation); wirft 404, wenn die Quelle fehlt. 0.18.1 (additiv): `ziel` = Kunde und
     * Demokennzeichen des Belegs, damit die Quelle ihre Übernahmeregeln an einer Stelle prüft (z. B. Konfigurationen: Freigabe, Kunde).
     * 0.18.4 (additiv): `standImBeleg` = genau diese Quelle steht schon im gespeicherten Beleg (Position kopiert, erneut zugeordnet); ein
     * inzwischen älterer Stand braucht dann keine neue Bestätigung.
     */
    positionAusQuelle(db: DbOrTx, id: string, ziel?: {
        kundeId: string | null;
        isTest: boolean;
        standImBeleg?: boolean;
    }): Promise<{
        position: ModulPosition;
        kundeId: string | null;
    }>;
    /** 0.18.1 (optional, additiv): Recht, das eine Übernahme aus dieser Quelle zusätzlich verlangt (z. B. `omnikant.konfigurieren`) */
    recht?: string;
    /** Nummern der Quellen, die Demodaten sind (Übernahme in echte Angebote gesperrt) */
    demoQuellen(db: DbOrTx, ids: readonly string[]): Promise<string[]>;
    /** Betreff eines neuen Angebots aus Quellen dieses Typs (Standard des Core: 'Angebot') */
    angebotsBetreff?: string;
    kostenanteileJeStueck?(db: DbOrTx, quelleIds: readonly string[]): Promise<Map<string, KostenanteileJeStueck>>;
    artikelDerQuellen?(db: DbOrTx, quelleIds: readonly string[]): Promise<Map<string, {
        artikelId: string;
        lieferantId: string | null;
    }[]>>;
    varianteAusQuelle?(db: DbOrTx, id: string): Promise<{
        anbietbar: boolean;
        grund: string | null;
        merkmale: VariantenMerkmal[];
    }>;
}
/**
 * Anfrage an `bestellAnhaenge` bzw. `bestellAnhangVerzeichnis`. 0.17.10: `revisionen` – je Quelle die bestellte Revision (aus der
 * Bestellposition); `bestelltAm` – Anlage der Bestellung, für Positionen ohne gespeicherte Revision (Bestellungen vor dieser Version)
 * gilt die Revision, die zu diesem Zeitpunkt aktuell war.
 */
export interface BestellAnhangAnfrage {
    lieferantId: string;
    quellIds: string[];
    bestellnummer: string;
    revisionen?: Record<string, number>;
    bestelltAm?: Date;
}
export interface BedarfsQuelle {
    quellTyp: string;
    /** Positionstyp in Belegen, dessen `quelleId` auf diese Quelle zeigt */
    positionstyp: string;
    /** Bedarf einer Quelle; wirft EinkaufError, wenn sie fehlt */
    bedarf(ctx: Ctx, id: string, wahl: Record<string, string>): Promise<Bedarf>;
    /** Bedarf einer Belegposition (Menge der Position maßgeblich); null, wenn die Quelle fehlt */
    ausBelegposition(ctx: Ctx, p: {
        pos: number;
        quelleId: string;
        menge: number;
    }, wahl: Record<string, string>): Promise<Pick<Bedarf, 'positionen' | 'technischeFehler' | 'hinweise'> | null>;
    /** Hinweis, wenn die Quelle einer Belegposition fehlt */
    fehltText: string;
    /**
     * 0.19.0 (Vertrag 2.28.0, optional): Mengen dieser Quelle am Beleg als Netto-Bedarf rechnen wie bei Artikelpositionen (bereits bestellt,
     * Entnahmen für den Auftrag, freier Bestand). Voraussetzung: `menge` steht in der Lagereinheit des Artikels. Ohne Angabe gilt der volle Bedarf.
     */
    nettobedarf?: boolean;
    /**
     * 0.19.0 (Vertrag 2.28.0, optional; nötig, wenn Positionen `quelle.zuschnitt` tragen): Angaben der Position, wenn ein Teil schon bestellt ist und
     * nur `teile` nachbestellt werden: Ausführungstext und, ob dafür eine Zeichnung beizulegen ist (kann bei einem Teil nötig sein, obwohl die
     * ganze Position vollständig beschrieben ist, z. B. gleiche Maße mit verschiedenen Bohrungen).
     */
    zuschnittRest?(ctx: Ctx, p: BedarfsPosition, teile: readonly BedarfsZuschnittTeil[]): Promise<Pick<BedarfsPosition, 'spezifikation' | 'zeichnungBeilegen'>>;
    bestellAnhaenge?(db: DbOrTx, a: BestellAnhangAnfrage): Promise<BestellAnhang[]>;
    /**
     * 0.17.10 (Vertrag 2.9.0, optional; unabhängige Prüfung B7): Verzeichnis der Anhänge ohne sie zu erzeugen (Name, Art, Quelle) in
     * derselben Reihenfolge wie `bestellAnhaenge`. Ohne diese Methode erzeugt der Core für das Verzeichnis alle Anhänge.
     */
    bestellAnhangVerzeichnis?(db: DbOrTx, a: BestellAnhangAnfrage): Promise<Omit<BestellAnhang, 'inhalt'>[]>;
}
/** Bezug eines Etiketts auf einen Auftrag */
export interface EtikettBezug {
    menge?: number;
    auftrag?: {
        id: string;
        nummer: string | null;
        pos: number;
        kunde: string;
    };
}
export interface EtikettenQuelle {
    quellTyp: string;
    positionstyp: string;
    /** Leserecht der Quelle zusätzlich zu „etiketten.drucken“; der Quelltyp ist zugleich Protokoll-Entität */
    recht: string;
    /** Etiketten zur Quelle; leere Liste, wenn die Quelle fehlt */
    etiketten(db: DbOrTx, origin: string | undefined, id: string, bezug: EtikettBezug): Promise<Etikett[]>;
    /** Meldung, wenn die Quelle fehlt */
    nichtGefunden: string;
}
/** Ergebnis einer Arbeitsauftrag-Quelle für eine Auftragsposition */
export interface AaAusPosition {
    material: {
        id: string;
        artikelId: string | null;
        bezeichnung: string;
        menge: number;
        einheit: string;
        masse: string | null;
        entnommen: number;
    }[];
    masse: {
        bezeichnung: string;
        wert: string;
    }[];
    schritte: {
        titel: string;
        beschreibung: string | null;
        sollMinuten: number | null;
        maschineId: string | null;
        prozess?: string | null;
        extern?: boolean;
    }[];
    sollMinuten: number | null;
}
/** Abschnitt einer Quelle im Auftragsblatt (PDF) */
export interface AaBlattAbschnitt {
    ueberschrift: string;
    /** Gerahmter Stempel unter der Überschrift (z. B. Freigabestand); `regulaer: false` hebt ihn in der Akzentfarbe hervor */
    stempel?: {
        text: string;
        regulaer: boolean;
    } | null;
    /** Absätze; Standard Größe 9, Schrift regulär, Farbe Text */
    zeilen: {
        text: string;
        groesse?: number;
        schrift?: 'r' | 'm' | 'b';
        ton?: 'akzent' | 'leise';
    }[];
    /** Tabelle anstelle der Teileliste, wenn der Arbeitsauftrag kein Material enthält (z. B. Zuschnitt der Quelle) */
    ersatzMaterial?: {
        ueberschrift: string;
        kopf: string[];
        breiten: number[];
        zeilen: string[][];
    } | null;
}
export interface AaQuelle {
    /** Wert von `arbeitsauftraege.quelle_art` (CHECK `aa_quelle_ck`) */
    art: string;
    positionstyp: string;
    /** null, wenn die Quelle fehlt (dann entsteht der Arbeitsauftrag wie für eine Artikelposition ohne Material) */
    ausPosition(ctx: Ctx, p: {
        quelleId: string;
        menge: number;
    }, cache: Map<string, unknown>): Promise<AaAusPosition | null>;
    /** Detaildaten für die Arbeitsauftragsansicht; erscheinen dort unter dem Schlüssel `art` */
    detail(db: DbOrTx, quelleId: string): Promise<Record<string, unknown> | null>;
    /** Abschnitt im Auftragsblatt aus den Detaildaten */
    blatt?(detail: Record<string, unknown>): AaBlattAbschnitt | null;
    /** Zeichnung der Quelle als PDF (GET /arbeitsauftraege/:id/zeichnung) */
    zeichnung?(db: DbOrTx, quelleId: string, kontext: {
        titel: string;
    }): Promise<{
        pdf: Buffer;
        dateiname: string;
    } | null>;
}
export interface InsightQuelle {
    /** Anzahl Kalkulationen bzw. Vorgänge mit diesem Lieferanten (fließt in die Auftragszahl des Risikos ein) */
    lieferantVorgaenge(db: DbOrTx, lieferantId: string): Promise<number>;
}
export interface DatenschutzHook {
    /** Personenbezug zum Kunden in Modultabellen entfernen (innerhalb der Anonymisierungstransaktion) */
    kundeAnonymisieren(tx: DbOrTx, kundeId: string): Promise<void>;
}
export interface KalkulationsQuelle {
    art: string;
    label: string;
    /** Letzte Kalkulationen eines Kunden (neueste zuerst) */
    kundenKalkulationen(db: DbOrTx, kundeId: string, limit: number): Promise<{
        id: string;
        nummer: string;
        bezeichnung: string;
        createdAt: Date;
    }[]>;
    /**
     * Kalkulationsliste (Seite „Kalkulationen“, Auswahl „Kalkulationen übernehmen“ im Beleg). Ohne `liste` erscheint die
     * Quelle dort nicht. Die Angaben für Reiter, Rechner und Datensatztyp stehen in `liste.anzeige`.
     */
    liste?: {
        anzeige: KalkulationsListeAnzeige;
        /** Neueste Kalkulationen (abwärtsverträgliche Liste ohne Blättern; Grenze der Quelle) */
        zeilen(db: DbOrTx, sicht: {
            ek: boolean;
            vk: boolean;
            intern: boolean;
        }): Promise<KalkulationsZeile[]>;
        seite?(db: DbOrTx, sicht: {
            ek: boolean;
            vk: boolean;
            intern: boolean;
        }, a: KalkulationsSeitenAbfrage): Promise<KalkulationsZeile[]>;
        /** 0.16.13 (additiv): Anzahl der Kalkulationen mit denselben Filtern (ohne Cursor), für Reiter und „x von N“ */
        anzahl?(db: DbOrTx, a: Omit<KalkulationsSeitenAbfrage, 'grenze' | 'nach'>): Promise<number>;
        seiteMitAnzahl?(db: DbOrTx, sicht: {
            ek: boolean;
            vk: boolean;
            intern: boolean;
        }, a: Omit<KalkulationsSeitenAbfrage, 'nach'>): Promise<{
            zeilen: KalkulationsZeile[];
            anzahl: number;
        }>;
    };
}
export interface KalkulationsSeitenAbfrage {
    /** Höchstzahl der Zeilen (der Core übergibt Seitengröße + 1) */
    grenze: number;
    /** Fortsetzung: nur Zeilen hinter (Erstellzeit in ms als ISO-Text, Kennung) in absteigender Folge */
    nach?: {
        zeit: string;
        id: string;
    } | null;
    /** Suchbegriff (Nummer, Bezeichnung, Kunde; Quelle darf weitere Felder einbeziehen) */
    q?: string;
    /** nur Kalkulationen dieses Kunden */
    kundeId?: string;
    /** Demo-Kalkulationen ausblenden */
    ohneDemo?: boolean;
    /** Wert des Quellenfilters (`anzeige.filter`), z. B. Freigabestand */
    filterWert?: string;
}
/** Darstellung einer Kalkulationsquelle in der Kalkulationsliste */
export interface KalkulationsListeAnzeige {
    reiter: string;
    typLabel: string;
    /** Reihenfolge der Reiter (aufsteigend); der erste ist voreingestellt */
    reihenfolge: number;
    /** Rechner (Funktion) für „Neue Kalkulation“ und Verweise */
    funktion: string;
    /** Datensatztyp der Kalkulation (Permalink) */
    entitaet: string;
    /** Beschriftung der Aktion bei leerer Liste */
    leerAktion: string;
    /** Endpunkt zum Löschen (DELETE), `:id` wird ersetzt */
    loeschPfad: string;
    /** Optionaler Filter über `KalkulationsZeile.filterWert` */
    filter?: {
        label: string;
        optionen: Record<string, string>;
    };
}
export interface KalkulationsZeile {
    id: string;
    nummer: string;
    bezeichnung: string;
    /** Zweite Zeile in der Liste, z. B. Artikel und Fläche */
    detail: string;
    /** Text im Auswahldialog eines Belegs */
    auswahlText: string;
    revision?: number;
    /** Kennzeichen hinter der Bezeichnung */
    kennzeichen?: {
        text: string;
        ton: 'float' | 'warn';
    }[];
    filterWert?: string;
    kunde: {
        id: string;
        name: string;
    } | null;
    menge: number;
    ekCent?: number | null;
    vkCent?: number | null;
    isTest: boolean;
    createdAt: Date;
}
export interface ArtikelErweiterung {
    kategorie: string;
    spalte: string;
    /** Prüfung beim Anlegen bzw. Ändern; liefert eine Fehlermeldung oder null */
    pruefen(artikel: {
        kategorie: string;
        einheit: string;
        erweiterung: unknown;
    }): string | null;
    /**
     * Prüfung im Stammdatenimport (die Erweiterungsspalte selbst wird nicht importiert). `kategorie` ist die Zielkategorie,
     * `gelieferteKategorie` die aufgelöste Angabe der Zeile bzw. des Bestands, `bestand` der Wert der Erweiterungsspalte.
     */
    importPruefen?(z: {
        kategorie: string;
        gelieferteKategorie: string | null;
        einheit: string | null;
        bestand: unknown;
    }): {
        feld: string;
        text: string;
    }[];
}
export interface PreisStichtagBeitrag {
    /** Fällige Versionen übernehmen; liefert die Anzahl */
    ausfuehren(ctx: Ctx, heute: string): Promise<number>;
    /** Teil der Benachrichtigung, z. B. „3 Aufpreislisten“ */
    text(anzahl: number): string;
}
export interface DemoBeitrag {
    /**
     * Abschnitt (Titel und Positionen) für einen Demo-Beleg; anlass 'hauptauftrag' = Hauptvorgang des Vertriebs,
     * 'privatangebot' = versendetes Angebot an den Demo-Privatkunden (ohne Beitrag: freie Position)
     */
    belegPositionen?(db: DbOrTx, anlass: 'hauptauftrag' | 'privatangebot'): Promise<{
        titel: string;
        positionen: ModulPosition[];
    } | null>;
    /**
     * Ergänzung am Ende eines Core-Bausteins (z. B. 'dokumente'): Datensätze, die nach den Regeln des Core-Bausteins
     * dessen Besitz erhalten (Demo-Kennzeichen, Zuordnung) und mit ihm gelöscht werden
     */
    nachBaustein?(baustein: string, k: DemoKontext): Promise<void>;
    /** Wissensbereich mit Artikeln und Fragen für den Core-Baustein „wissen“ (dessen Regeln für Anlage und Kennzeichen) */
    wissen?(): DemoWissenBeitrag;
}
/** Artikel zu einem Platzhalter einer Produktdefinition (Artikelnummer = Platzhalter in Großbuchstaben; Preise erfunden) */
export interface OmnikantDemoArtikel {
    platzhalter: string;
    bezeichnung: string;
    kategorie: 'material' | 'zubehoer' | 'beschlag' | 'dienstleistung';
    einheit: string;
    ekCent: number | null;
    /** Verkaufspreis je Einheit; ohne Angabe rechnet die Definition Einkauf + Aufschlag */
    vkCent: number | null;
    /** Name eines Demo-Lieferanten; fehlt er in der Instanz, bleibt der Artikel ohne Lieferanten */
    lieferant: string | null;
}
export interface OmnikantDemoBeitrag {
    /** Schlüssel des Produkts (`<modul>.<name>`) */
    produkt: string;
    artikel: readonly OmnikantDemoArtikel[];
    konfigurationen: readonly {
        /** beginnt mit „DEMO-“ und ist im Beitrag eindeutig */
        bezeichnung: string;
        parameter: Record<string, number | boolean | string>;
        /** Konfigurationen mit gleicher Gruppe stehen in einer Vergleichsgruppe */
        gruppe?: string | undefined;
        /** Titel als wählbare Variante im Angebot der Gruppe */
        variante?: string | undefined;
        empfohlen?: boolean | undefined;
        /** Revision 1 regulär freigeben (Geschäftsführung der Demowelt bestätigt die offenen Prüfungen); nur ohne Fehler möglich */
        freigeben?: boolean | undefined;
    }[];
    /** Angebote mit einer Position je Gruppe; ihre Konfigurationen werden als wählbare Varianten angeboten (mit 3D im Kundenportal) */
    angebote?: readonly {
        gruppe: string;
        betreff: string;
        status: 'entwurf' | 'versendet';
    }[] | undefined;
}
/** Inhalte eines Moduls für den Demo-Baustein „wissen“ (Personen als Benutzernamen der Demo-Zugänge) */
export interface DemoWissenBeitrag {
    bereich: {
        name: string;
        beschreibung: string;
        symbol: string;
        sortierung: number;
    };
    artikel: {
        autor: string;
        pruefer: string;
        typ: string;
        titel: string;
        zusammenfassung: string;
        schlagworte?: readonly string[];
        funktionen?: readonly string[];
        inhalt: string;
        pruefintervallMonate?: number;
        verantwortlich?: string;
        bewertungen?: {
            von: string;
            wert: number;
        }[];
        anhang?: {
            name: string;
            inhalt: string;
        };
    }[];
    fragen?: {
        von: string;
        titel: string;
        text: string;
        funktion?: string;
    }[];
}
/**
 * Stundensatz für neue Lohnpositionen in Belegen (`GET /documents/lohnsatz`). Ein Modul, das Kalkulationsgrundlagen mit
 * Stundensatz führt, liefert den Vorschlag; ohne Beitrag gibt es keinen Vorschlag (Preis von Hand).
 */
export interface LohnsatzQuelle {
    /** Funktion (Admin-Bereich), in der der Stundensatz gepflegt wird (Fundort im Hinweis) */
    funktion: string;
    /** Stundensatz in Cent; null = nicht gepflegt. `demo`: Demobelege erhalten wie Demo-Kalkulationen Beispielwerte */
    stundensatzCent(db: DbOrTx, demo: boolean): Promise<number | null>;
}
export interface StammdatenFeld {
    /** 'artikel' bzw. 'lieferant' */
    entitaet: 'artikel' | 'lieferant';
    feld: string;
    /** Prüfung und Normalisierung (Standardwerte); Fehler als Liste (Pfad relativ zum Feld, Meldung) */
    pruefen(wert: unknown): {
        ok: true;
        wert: Record<string, unknown>;
    } | {
        ok: false;
        fehler: {
            pfad: string;
            meldung: string;
        }[];
    };
}
export interface DemoUmsetzung {
    /** Schlüssel des Bausteins (wie im Katalog des Manifests) */
    key: string;
    /** Ist der Baustein vollständig eingespielt? */
    vorhanden(k: {
        db: DbOrTx;
    }): Promise<boolean>;
    einspielen(k: DemoKontext): Promise<void>;
    /**
     * Tabellen des Moduls (SQL-Name) → besitzender Baustein als SQL-Ausdruck (Spalten mit Tabellennamen qualifiziert)
     * und ggf. Bedingung für Demodatensätze ohne is_test. `{{VERLAUF_LIEFERANTEN}}` steht für die Lieferanten des
     * Geschäftsverlaufs (Baustein „auswertungen“).
     */
    besitz?: Record<string, {
        tabelle: PgTable;
        besitzer: string;
        demo?: string;
    }>;
    /** Zusätzliche Fälle in Besitz-Ausdrücken von Core-Tabellen: Tabelle → SQL `when … then '<baustein>'` */
    besitzFaelle?: Record<string, string>;
    /** Eigene Tabellen in Löschreihenfolge (abhängige zuerst); sie werden vor den Core-Tabellen gelöscht */
    loeschReihenfolge?: string[];
    /** Verweisende Tabellen ohne eigenes Demo-Kennzeichen → Gruppe und Grund (wie DEMO_VERWEIS_GRUPPEN) */
    verweisGruppen?: Record<string, {
        gruppe: 'begleit' | 'geschaeft' | 'bestandteil' | 'bearbeiter';
        grund: string;
    }>;
    /** Datensatztyp der dauerhaften Verweise (/go/<typ>/<id>) → Tabelle (SQL-Name und Tabellenobjekt) */
    verweisZiele?: Record<string, {
        tabelle: string;
        ziel: PgTable;
    }>;
    /** Aufräumen nach dem Löschen in derselben Transaktion (z. B. Verweise in Einstellungen auf entfernte Lieferanten) */
    nachLoeschen?(tx: DbOrTx, userId: string | null): Promise<void>;
}
/**
 * Artikel einer Füllung, wie der Core ihn an einen Füllungsanbieter übergibt: Preis und Lieferant aus der gewählten
 * Bezugsquelle (bzw. aus dem Artikel). Erweiterungsspalten liest der Anbieter bei Bedarf selbst.
 */
export interface FuellungsArtikel {
    id: string;
    artikelnummer: string;
    bezeichnung: string;
    /** Grundart (articles.kategorie) */
    kategorie: string;
    einheit: string;
    ekCent: number | null;
    lieferantId: string | null;
    lieferantenArtikelnummer: string | null;
    isTest: boolean;
}
export interface FuellungsAuswahlEintrag {
    artikelId: string;
    artikelnummer: string;
    bezeichnung: string;
    /** Art der Berechnung: Schlüssel des Anbieters bzw. 'artikel' (Rückfall) */
    art: string;
    /** Merkmale zur Anzeige (z. B. Dicke, Aufbau) */
    merkmale: string[];
    /** Vorschlag für neue Konfigurationen (z. B. Wärmeschutz-Standard des Anbieters) */
    vorschlag?: boolean;
    isTest: boolean;
}
export interface FuellungsAnbieter {
    art: string;
    label: string;
    /** Ist der Anbieter für diesen Artikel zuständig (z. B. Grundart des Moduls)? Synchron und ohne Datenbank */
    zustaendig(artikel: Pick<FuellungsArtikel, 'id' | 'kategorie' | 'einheit'>): boolean;
    /** Berechnung für einen Artikel vorbereiten (Regeln, Preislisten laden); wirft HttpError bei unvollständigen Stammdaten */
    vorbereiten(db: DbOrTx, artikel: FuellungsArtikel): Promise<FuellungsRechner>;
    /** Wählbare Artikel des Anbieters (aktive Artikel, höchstens `limit`) */
    auswahl(db: DbOrTx, limit: number): Promise<FuellungsAuswahlEintrag[]>;
}
/**
 * 0.13.1: Werkzeug eines Moduls für den KI-Assistenten und den KI-Zugriff (MCP), Erweiterungspunkt „Assistent-Werkzeuge“.
 * Angeboten nur, solange das Modul aktiv ist, die Person eines der Rechte hat und die Verwaltung das Modul für die KI
 * nicht ausgeschlossen hat. Zugriffe laufen ausschließlich über `aufruf` (Schnittstelle mit der Sitzung der Person,
 * Positivliste `routen`); schreibende Werkzeuge liefern nur einen Plan, ausgeführt wird nach Bestätigung durch den Core.
 */
export interface AssistentWerkzeugBeitrag {
    /** Modulschlüssel (für den Ausschluss durch die Verwaltung) */
    modul: string;
    name: string;
    /**
     * Vertrag 2.5.0 (0.17.0, optional): frühere Namen desselben Werkzeugs. Gespeicherte Aktionen des KI-Assistenten (Bestätigung
     * aus einem Chat vor der Umbenennung) mit einem früheren Namen wirken wie Aufrufe mit `name` (veralteter Alias); im Katalog
     * des Assistenten steht nur `name`.
     */
    frueher?: string[];
    titel: string;
    beschreibung: string;
    /** Mindestens eines dieser Rechte (zusätzlich zu ki.assistent bzw. ki.nutzen) */
    rechte: string[];
    wirkung: 'lesen' | 'schreiben';
    /** JSON-Schema der Eingabe (Objekt) */
    eingabe: Record<string, unknown>;
    /** Positivliste der Schnittstellenaufrufe (Pfad relativ zu /api/v1, ohne Abfrage) */
    routen: {
        methode: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
        muster: RegExp;
    }[];
    /** Lesende Werkzeuge: Ergebnis (wird vor der Weitergabe an die KI minimiert) */
    ausfuehren(k: AssistentWerkzeugAufruf, eingabe: Record<string, unknown>): Promise<unknown>;
    /** Schreibende Werkzeuge: genau ein Schnittstellenaufruf mit verständlicher Vorschau */
    planen?(k: AssistentWerkzeugAufruf, eingabe: Record<string, unknown>): Promise<{
        methode: 'POST' | 'PUT' | 'PATCH' | 'DELETE';
        pfad: string;
        body?: unknown;
        titel: string;
        zeilen: string[];
    }>;
}
/** Zugriff eines Modulwerkzeugs auf die Schnittstelle (mit der Sitzung der Person, nur Pfade der Positivliste) */
export interface AssistentWerkzeugAufruf {
    aufruf<T = unknown>(methode: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE', pfad: string, body?: unknown): Promise<T>;
}
/**
 * 0.13.2 (Vertrag 2.1.0): Fachbegriffe eines Moduls für das Glossar des KI-Assistenten, Erweiterungspunkt „KI-Glossar“.
 * Reine Daten (keine Funktionen); zählen nur, solange das Modul aktiv ist. Das Glossar steht im festen Anfang jeder
 * Anfrage an den KI-Anbieter; Einträge knapp und fachlich belegt (Grenzen KI_GLOSSAR_GRENZEN, ungültige Einträge entfallen).
 */
export interface KiGlossarBeitrag {
    /** Modulschlüssel */
    modul: string;
    titel: string;
    eintraege: KiGlossarEintrag[];
}
export interface AufmassZiel {
    ziel: string;
    label: string;
    /** Funktion der Oberfläche, die die Kalkulation mit den Maßen vorbelegt */
    funktion: string;
    /** Recht zum Speichern der Kalkulation */
    recht: string;
    /** Gespeicherte Kalkulation (Nummer) oder null, wenn sie fehlt */
    kalkulation(db: DbOrTx, id: string): Promise<{
        id: string;
        nummer: string;
    } | null>;
}
export interface FreigabeRegelQuelle {
    regeln(db: DbOrTx): Promise<FreigabeRegelZustand[]>;
}
export interface BelegbildQuelle {
    positionstyp: string;
    /** Zeichnung der Quelle; `stand` benennt die Fassung (z. B. „Revision 3“); null = keine Grafik (Quelle fehlt bzw. ohne Kontur) */
    belegbild(db: DbOrTx, quelleId: string): Promise<{
        zeichnung: BelegZeichnung;
        stand: string;
    } | null>;
}
export interface ZuschnittQuelle {
    quellTyp: string;
    /** Art des Zuschnitts */
    art: '1d' | '2d';
    titel: string;
    /** Leserecht der Quelle zusätzlich zu „zuschnitt.optimieren“ */
    recht: string;
    /** Auswahl der Quellen für einen Lauf (Seite, serverseitig begrenzt; `nach` = Kennung des letzten Eintrags der vorigen Seite) */
    auswahl(db: DbOrTx, a: {
        q?: string;
        limit: number;
        nach?: string | null;
    }): Promise<{
        zeilen: ZuschnittQuellZeile[];
        mehr: boolean;
    }>;
    /** Teile der Quellen (Maße als Hüllrechteck samt Zugaben); nicht zuschneidbare Quellen als Hinweis */
    teile(db: DbOrTx, ids: string[]): Promise<{
        teile: ZuschnittQuellTeil[];
        hinweise: {
            quelleId: string;
            text: string;
        }[];
    }>;
    /** Material zu einem Artikel (Regeln, Rohformate, Merkmale für Reststücke); null = Artikel gehört nicht zu diesem Modul */
    material(db: DbOrTx, artikelId: string): Promise<ZuschnittMaterialInfo | null>;
}
export interface ZuschnittQuellZeile {
    id: string;
    nummer: string;
    bezeichnung: string;
    /** Materialschlüssel und Anzeige, z. B. „Float 6 mm“ */
    material: string | null;
    materialBezeichnung: string;
    menge: number;
    /** Maße als Text, z. B. „1200 × 800 mm“ */
    masse: string;
    zuschneidbar: boolean;
    hinweis: string | null;
}
export interface ZuschnittQuellTeil {
    quelleId: string;
    bezeichnung: string;
    material: string;
    materialBezeichnung: string;
    artikelId: string | null;
    /** 2D: Breite und Höhe; 1D: Länge in `breite`, `hoehe` leer */
    breite: number;
    hoehe: number | null;
    anzahl: number;
    drehbar: boolean;
    maserung?: 'breite' | 'hoehe' | null;
    kappzugabe?: number | null;
    sortiment?: string | null;
    querschnitt?: string | null;
    isTest?: boolean;
}
export interface ZuschnittMaterialInfo {
    material: string;
    bezeichnung: string;
    artikelId: string | null;
    art: '1d' | '2d';
    /** Vorgaben des Moduls für die Parameter (Randabzug, Schnittzugabe, Mindestrest …) */
    parameter: Record<string, number | boolean>;
    /** Rohformate (Bandmaße bzw. Stangenlängen) */
    rohformate: {
        bezeichnung: string;
        breite: number;
        hoehe: number | null;
    }[];
    merkmale: Record<string, string | number | boolean | null>;
    /** Drehen erlaubt (Laufrichtung, Struktur) */
    drehbar: boolean;
    dicke: number | null;
}
export interface BestellAnhang {
    name: string;
    mime: string;
    inhalt: Buffer;
    /** Quelle (Protokoll, Anzeige) */
    quelleId: string;
}
/** Bestellter Zuschnitt: Maße in mm (Länge, Breite, Dicke; Stangen nur Länge) und Stückzahl über alle Elemente; `null`, wenn die Position von Hand geändert wurde */
export interface BestellterZuschnittTeil {
    masse: number[];
    n: number | null;
}
export interface OmnikantBestellAnhangBeitrag {
    modul: string;
    /** Schlüssel der eigenen Produkte (`<modul>.<produkt>`) */
    produkte: readonly string[];
    /**
     * Dateien ohne Inhalt (gleiche Namen und Reihenfolge wie `erzeugen`). `vollstaendig: false`: die Fertigung braucht weitere Angaben, die
     * das Modul nicht kennt; der Core weist dann vor dem Bestellen und in der Bestellung darauf hin. Beide Methoden liefern nur, was zu den
     * bestellten `zuschnitte` gehört (Nachbestellung: ein Teil der Scheiben). `zeichnungen`: ob `erzeugen` mindestens eine Zeichnung liefert.
     */
    verzeichnis(db: DbOrTx, k: AuswertungKontext, zuschnitte: readonly BestellterZuschnittTeil[]): Promise<{
        dateien: {
            name: string;
            mime: string;
        }[];
        zeichnungen: boolean;
        vollstaendig: boolean;
    }>;
    erzeugen(db: DbOrTx, k: AuswertungKontext, a: {
        lieferantId: string;
        nummer: string;
        revision: number;
        material: string;
        freigegeben: boolean;
        unterAuflagen: boolean;
        erstellt: Date;
        zuschnitte: readonly BestellterZuschnittTeil[];
    }): Promise<{
        zeichnungen: Buffer[];
        dateien: {
            name: string;
            mime: string;
            inhalt: Buffer;
        }[];
    }>;
}
export interface ChecklistenVorlageBeitrag {
    schluessel: string;
    /** Vorlage (wird mit `checklistenVorlageSchema` geprüft; ungültige Beiträge entfallen mit Protokolleintrag) */
    vorlage: unknown;
}
export interface AufmassFormBeitrag {
    modul: string;
    /** Aufmaßziel (`aufmassZiele`), in das Positionen mit dieser Form übernommen werden */
    ziel: string;
    /** Formdefinitionen in der Sprache der Anfrage (Funktion, damit Bezeichnungen je Aufruf übersetzt werden) */
    formen(): AufmassFormDefinition[];
    /** Hülle der Form in mm (Breite und Höhe der Position); Fehler (eigene Fehlerklasse) = ungültige Parameter */
    huelle(form: AufmassFormWert): {
        breiteMm: number;
        hoeheMm: number;
    };
    /** Plausibilitätshinweise des Moduls (z. B. Geometrie nicht schließbar) */
    pruefen?(form: AufmassFormWert): string[];
    /** Sollwinkel der Form je Ecke (Ecke 1 … n) für den Vergleich mit gemessenen Winkeln; null = Form mit Bögen */
    eckWinkel?(form: AufmassFormWert): Record<string, number> | null;
    /** Form ist rechteckig (Diagonalen gegen Breite × Höhe prüfen, Abzug je System anwendbar) */
    rechteckig?(form: AufmassFormWert): boolean;
    /** DXF der Form samt Bohrungen und Ausschnitten (gleiche Ausgabe wie die Kalkulation des Moduls) */
    dxf?(db: DbOrTx, position: AufmassDxfPosition, titel: string): Promise<string>;
}
/** Maße einer Aufmaßposition für das DXF (ohne Form: Rechteck aus Breite und Höhe; Abzug je System aus den Kontrollmaßen) */
export interface AufmassDxfPosition {
    breiteMm: number;
    hoeheMm: number;
    anzahl: number;
    form: AufmassFormWert | null;
    kontrolle: {
        abzugBreiteMm?: number | null;
        abzugHoeheMm?: number | null;
    } | null;
}
export interface AufmassFormDefinition {
    /** Formart, z. B. 'schraege' */
    art: string;
    label: string;
    parameter: {
        key: string;
        label: string;
        einheit: 'mm' | '°';
        min?: number;
        max?: number;
        optional?: boolean;
    }[];
}
export interface AufmassFormWert {
    modul: string;
    art: string;
    parameter: Record<string, number>;
    bohrungen?: {
        x: number;
        y: number;
        durchmesser: number;
        ecke?: 'ul' | 'ur' | 'ol' | 'or';
    }[];
    ausschnitte?: {
        art: 'rechteck' | 'kreis';
        x: number;
        y: number;
        breite?: number;
        hoehe?: number;
        durchmesser?: number;
        ecke?: 'ul' | 'ur' | 'ol' | 'or';
    }[];
}
export interface KalkulationsKopie {
    positionstyp: string;
    /** Recht zum Anlegen einer Kalkulation */
    recht: string;
    kopieren(db: DbOrTx, quelleId: string, o: {
        art: 'kopie' | 'revision';
        bezeichnung: string;
        grund: string;
        userId: string;
        menge?: number;
        kundeId?: string | null;
    }): Promise<{
        id: string;
        nummer: string;
        revision: number | null;
        originalRevision: number | null;
        ekJeStueckCent: number | null;
    }>;
    /** Neue Kalkulation aus einer Aufmaßposition (Form, Maße) – optional */
    ausAufmass?(db: DbOrTx, aufmassId: string, o: {
        bezeichnung: string;
        userId: string;
        kundeId: string | null;
        vorlageQuelleId?: string | null;
    }): Promise<{
        id: string;
        nummer: string;
    }>;
}
export interface FehlerkatalogBeitrag {
    modul: string;
    eintraege: {
        key: string;
        label: string;
        gruppe?: string;
    }[];
}
export interface SchadenfallBeitrag {
    modul: string;
    schadenarten: {
        key: string;
        label: string;
    }[];
    notmassnahmen: {
        key: string;
        label: string;
        positionen: {
            bezeichnung: string;
            einheit: string;
            menge: number;
            merkmale?: Record<string, string>;
        }[];
    }[];
    erstattungsMerkmale?(db: DbOrTx, positionstyp: string, quelleId: string): Promise<{
        merkmale: Record<string, string | number | boolean>;
        mengeM2: number | null;
        stueck: number;
    } | null>;
}
export interface BearbeitungsartBeitrag {
    modul: string;
    arten: {
        key: string;
        label: string;
        /** Fremdbearbeitung beim Lieferanten (Lohnbearbeitung mit Rücklauf), z. B. Vorspannen */
        extern?: boolean;
        /** Station des Produktionsmonitors (Standard true) */
        station?: boolean;
        /** Zeitansatz je Stück in Minuten aus den Merkmalen des Fertigungsteils */
        zeitansatz?(merkmale: Record<string, string>): number | null;
    }[];
}
export interface FertigungsteilQuelle {
    positionstyp: string;
    teile(db: DbOrTx, p: {
        positionId: string;
        quelleId: string;
        menge: number;
        bezeichnung: string;
        pos: number;
    }): Promise<{
        bezeichnung: string;
        anzahl: number;
        merkmale: Record<string, string>;
        kennwerte?: Record<string, number>;
        routeSchluessel: string | null;
        artikelId?: string | null;
    } | null>;
}
export interface EtikettenFeldBeitrag {
    modul: string;
    felder: {
        key: string;
        label: string;
        beispiel: string;
        arten?: string[];
    }[];
}
/** Alle Beiträge eines Moduls */
export interface ObjektArtBeitrag {
    modul: string;
    arten(): ObjektArtDefinition[];
}
export interface AufmassAngabenBeitrag {
    modul: string;
    label: string;
    felder(): MerkmalDefinition[];
}
export interface StuecklistenQuelle {
    quelleTyp: string;
    /** Positionstyp in Belegen, dessen `quelleId` auf diese Quelle zeigt (Stückliste aus einem Auftrag); ohne Angabe nur einzeln */
    positionstyp?: string;
    /** Bezeichnung in der Auswahl, z. B. „Elementkalkulationen“ */
    titel: string;
    /** Leserecht der Quelle zusätzlich zu „kalkulation.ausfuehren“ */
    recht: string;
    /** Auswahl (serverseitig begrenzt; `nach` = Kennung des letzten Eintrags der vorigen Seite) */
    /** 0.17.16 (unabhängige Prüfung N7): `menge` = Stückzahl der Quelle (Vorbelegung der Stückliste; ohne Angabe 1) */
    auswahl(db: DbOrTx, a: {
        q?: string;
        limit: number;
        nach?: string | null;
    }): Promise<{
        zeilen: {
            id: string;
            nummer: string;
            bezeichnung: string;
            isTest: boolean;
            menge?: number;
        }[];
        mehr: boolean;
    }>;
    /**
     * Teile einer Quelle für `menge` Stück (Element = Bezeichnung der Quelle, sofern der Aufrufer nichts anderes setzt); null = Quelle fehlt.
     * `isTest`: Demodaten (die Stückliste erhält das Kennzeichen).
     */
    teile(db: DbOrTx, id: string, a: {
        menge: number;
        revision?: number;
    }): Promise<{
        nummer: string;
        bezeichnung: string;
        teile: TeilEingabe[];
        hinweise: string[];
        isTest: boolean;
        stand?: {
            revision: number;
            aktuelleRevision: number;
            archiviert: boolean;
        };
    } | null>;
    alterStandCode?: string;
}
export interface OeffnungsElement {
    /** Dauerhafte Kennung der Öffnung beim Anbieter, z. B. `holzliste:<liste>:<teil>` */
    id: string;
    /** Modul des Anbieters */
    modul: string;
    bezeichnung: string;
    /** Art der Öffnung (fenster, tuer, sonstiges) */
    art: 'fenster' | 'tuer' | 'sonstiges';
    /** Rohbaumaß in mm */
    breite: number;
    hoehe: number;
    anzahl: number;
    /** Wand bzw. Baugruppe beim Anbieter (Anzeige) */
    ort: string;
    quelle: {
        typ: string;
        id: string;
        nummer: string;
    };
}
export interface OeffnungsElementBeitrag {
    modul: string;
    titel: string;
    /** Recht, das die Person für die Öffnungen des Anbieters braucht */
    recht: string;
    oeffnungen(db: DbOrTx, a: {
        q?: string;
        limit: number;
    }): Promise<OeffnungsElement[]>;
}
export interface AnschlussBedarf {
    /** Dauerhafte Kennung beim Anbieter, z. B. `objekt:<id>` */
    id: string;
    modul: string;
    bezeichnung: string;
    /** Art des Anschlusses (stabiler Schlüssel) und Anzeige */
    art: string;
    artLabel: string;
    /** Einbauort bzw. Positionsnummer */
    ort: string;
    projektId: string | null;
    objektId: string | null;
}
export interface AnschlussBedarfBeitrag {
    modul: string;
    titel: string;
    recht: string;
    bedarfe(db: DbOrTx, a: {
        projektId: string;
        limit: number;
    }): Promise<AnschlussBedarf[]>;
}
export interface ArtikelVerweisBeitrag {
    modul: string;
    verwendung(db: DbOrTx, artikelId: string, limit: number): Promise<string[]>;
}
export interface VorbemessungArtBeitrag {
    modul: string;
    /** `<modul>.<art>`, z. B. `fenster.windlast` */
    art: string;
    titel: string;
    /** Eingabeschema der Rechenart (Zod), geprüft vor jeder Rechnung */
    eingabe: {
        safeParse(v: unknown): {
            success: true;
            data: unknown;
        } | {
            success: false;
            error: {
                issues: {
                    path: PropertyKey[];
                    message: string;
                }[];
            };
        };
    };
    quellen: readonly QuelleEintrag[];
    regeln: readonly FachRegel[];
    rechnen(eingaben: unknown, lastannahmen: readonly Lastannahme[]): VorbemessungErgebnis;
}
export interface OmnikantQuellenBeitrag {
    modul: string;
    quellen: readonly QuelleEintrag[];
    regeln: readonly FachRegel[];
}
export interface ZulaessigkeitBereichBeitrag {
    modul: string;
    /** `<modul>.<bereich>` */
    bereich: string;
    titel: string;
    /** Komponentenklassen in Anzeigereihenfolge; `pflicht`: muss in jeder Kombination gewählt sein */
    klassen: readonly {
        schluessel: string;
        label: string;
        pflicht?: boolean;
    }[];
    /** Nutzungsarten bzw. Merkmale zur Auswahl (Planervorgabe); `nutzungPflicht`: ohne Vorgabe keine Prüfung */
    nutzungen?: readonly {
        schluessel: string;
        label: string;
    }[];
    nutzungPflicht?: boolean;
    /** Objektarten, an denen der Bereich geprüft wird (z. B. `fenster.tuer`) */
    objektArten: readonly string[];
    /** Prüfprotokoll-Vorlage (Checklisten-Vorlage des Moduls) für Abnahme bzw. Wartung, optional */
    pruefVorlage?: string;
}
export interface HerstellerProduktQuelle {
    modul: string;
    titel: string;
    /** Recht, das die Person für die Produkte des Anbieters braucht */
    recht: string;
    produkte(db: DbOrTx, auftragId: string, limit: number, positionId?: string): Promise<{
        positionId: string;
        pos: number;
        systemRef: string | null;
        systemSchluessel?: string | null;
        produkt: HerstellerProdukt;
    }[]>;
    systeme?(db: DbOrTx): Promise<{
        schluessel: string;
        name: string;
    }[]>;
}
/** Sicht der betrachtenden Person für Chat-Ziele: Kennung, Rollen und wirksame Rechte (inaktive Konten ohne Rechte) */
export interface ChatZielSicht {
    id: string;
    rollen: readonly string[];
    rechte: ReadonlySet<string>;
}
export interface ChatZielBeitrag {
    art: string;
    /** Befehl ohne „/“ (Kleinbuchstaben, eindeutig; Core-Befehle haben Vorrang) */
    befehl: string;
    /** Beschriftung im Befehlsmenü und auf der Karte (Textschicht des Moduls) */
    readonly label: string;
    /** Leserechte, eines genügt */
    rechte: readonly string[];
    /** Schutzklasse für Freigaben trotz fehlenden Rechts */
    klasse: 'dokumente' | 'einkauf' | 'belege' | 'kunden' | 'projekte' | 'stammdaten' | 'wissen' | 'personal';
    /** vorhandene Ziele unter den Kennungen */
    vorhanden(db: DbOrTx, ids: readonly string[]): Promise<Set<string>>;
    /** optionale Zeilenrechte: Kennungen, die die Person trotz Recht nicht sehen darf */
    verborgen?(db: DbOrTx, sicht: ChatZielSicht, ids: readonly string[]): Promise<Set<string>>;
    /** Karteninhalt; Beträge nur mit Preisrecht der Sicht (`preise.vk`/`preise.ek`) */
    anzeige(db: DbOrTx, sicht: ChatZielSicht, ids: readonly string[]): Promise<Map<string, {
        titel: string;
        nummer: string | null;
        status: string | null;
        kennwert: string | null;
    }>>;
    /** Suche für das Befehlsmenü (höchstens `limit`, leer = zuletzt bearbeitet) */
    suchen(db: DbOrTx, sicht: ChatZielSicht, q: string, opt: {
        limit: number;
        isTest: boolean;
    }): Promise<{
        id: string;
        titel: string;
        untertitel: string | null;
    }[]>;
    /** Adresse zum Öffnen (Permalink des Moduls) oder null */
    link(id: string): string | null;
}
export interface OmnikantPlanBeitrag {
    bibliotheken?: () => SymbolBibliothek[];
    planarten?: () => PlanArt[];
    pruefen?: (plan: Plan, kontext: PlanKontext) => Befund[];
}
export interface OmnikantAbrechnungBeitrag {
    modul: string;
    laden(db: DbOrTx, artikelIds: readonly string[]): Promise<ReadonlyMap<string, FlaechenAbrechnung>>;
}
export interface ErweiterungsSatz {
    omnikantBausteine?: OmnikantBaustein[];
    omnikantDemo?: OmnikantDemoBeitrag[];
    omnikantAuswertungen?: OmnikantAuswertungBeitrag[];
    omnikantBestellanhaenge?: OmnikantBestellAnhangBeitrag[];
    omnikantAbrechnung?: OmnikantAbrechnungBeitrag[];
    omnikantQuellen?: OmnikantQuellenBeitrag[];
    omnikantPlan?: OmnikantPlanBeitrag[];
    chatZiele?: ChatZielBeitrag[];
    vorbemessungArten?: VorbemessungArtBeitrag[];
    zulaessigkeitsBereiche?: ZulaessigkeitBereichBeitrag[];
    herstellerProdukte?: HerstellerProduktQuelle[];
    /** 0.17.16 (Vertrag 2.15.0, N2): Verwendung von Artikeln in Modul-Daten ohne Fremdschlüssel (Löschschutz) */
    artikelVerweise?: ArtikelVerweisBeitrag[];
    stuecklistenQuellen?: StuecklistenQuelle[];
    oeffnungsElemente?: OeffnungsElementBeitrag[];
    anschlussBedarfe?: AnschlussBedarfBeitrag[];
    objektArten?: ObjektArtBeitrag[];
    aufmassAngaben?: AufmassAngabenBeitrag[];
    bearbeitungsarten?: BearbeitungsartBeitrag[];
    fertigungsteilQuellen?: FertigungsteilQuelle[];
    etikettenFelder?: EtikettenFeldBeitrag[];
    checklistenVorlagen?: ChecklistenVorlageBeitrag[];
    aufmassFormen?: AufmassFormBeitrag[];
    kalkulationsKopien?: KalkulationsKopie[];
    fehlerkataloge?: FehlerkatalogBeitrag[];
    schadenfallBeitraege?: SchadenfallBeitrag[];
    zuschnittQuellen?: ZuschnittQuelle[];
    positionstypen?: PositionstypErweiterung[];
    bedarfsQuellen?: BedarfsQuelle[];
    etikettenQuellen?: EtikettenQuelle[];
    aaQuellen?: AaQuelle[];
    insightQuellen?: InsightQuelle[];
    datenschutzHooks?: DatenschutzHook[];
    kalkulationsQuellen?: KalkulationsQuelle[];
    artikelErweiterungen?: ArtikelErweiterung[];
    preisStichtag?: PreisStichtagBeitrag[];
    demoBeitraege?: DemoBeitrag[];
    /** Demodaten-Bausteine des Moduls (Umsetzung zum Katalog im Manifest, Besitz der Tabellen) */
    demodaten?: DemoUmsetzung[];
    lohnsatz?: LohnsatzQuelle[];
    stammdatenFelder?: StammdatenFeld[];
    /** Fertigungsgeneratoren je Fertigungsart (`fertigungsauftraege.art`) */
    fertigungsGeneratoren?: Record<string, FertigungsGenerator>;
    /** Füllungsanbieter (Vertrag 2.0.0): Füllungspreis und -berechnung für Elemente anderer Module */
    fuellungen?: FuellungsAnbieter[];
    /** 0.13.1: Werkzeuge für den KI-Assistenten und den KI-Zugriff (MCP) */
    assistentWerkzeuge?: AssistentWerkzeugBeitrag[];
    /** 0.13.2 (Vertrag 2.1.0): Fachbegriffe für das Glossar des KI-Assistenten */
    kiGlossar?: KiGlossarBeitrag[];
    aufmassZiele?: AufmassZiel[];
    /** 0.16.14 (Vertrag 2.4.0, optional): Freigabe- und Vier-Augen-Regeln für die Systemübersicht */
    freigabeRegeln?: FreigabeRegelQuelle[];
    belegbilder?: BelegbildQuelle[];
    /**
     * 0.17.0 (Vertrag 2.5.0, optional, Paket H): Einstellungen des Moduls im Feldregister (Feldsuche der Administration, Sprung an das
     * Feld, „Abweichend vom Standard“, Fristenübersicht, lesbare Bezeichnungen im Änderungsprotokoll). Reine Daten mit Formatversion;
     * geprüft mit `modulFeldregisterPruefen` (`@gm/core/feldregister`), ungültige Einstellungen entfallen mit Hinweis im Protokoll.
     */
    feldregister?: ModulFeldregisterBeitrag[];
    datenarten?: DatenartBeitrag[];
}
export type ErweiterungsPunkt = keyof ErweiterungsSatz;
/** Hintergrundaufgabe eines Moduls (Spiegel von ModulHintergrundaufgabe, ohne Importzyklus auf sdk/modul.ts) */
export interface ModulAufgabe {
    modul: string;
    name: string;
    intervallMs: number;
    funktion?: string;
    pflicht?: boolean;
    run: (ctx: Ctx) => Promise<void>;
}

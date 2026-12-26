import { type DatenartRegelEingabe } from '../../../core/datenhaushalt.js';
import type { DbOrTx } from '../../db/client.js';
import type { Ctx } from '../context.js';
import type { EinstellungAenderer } from '../settings.js';
/** Fälliger Datensatz einer Datenart (ohne Inhalte) */
export interface DatenartKandidat {
    /** Kennung des Datensatzes (z. B. ID); Sperrvermerke je Datensatz beziehen sich darauf */
    kennung: string;
    /** Zeitpunkt des Auslösers (z. B. Abschluss der User Story, Aufnahme des Bildschirmfotos) */
    ausloeser: Date;
    /** Dateien (SHA-256), die mit dem Datensatz entfallen; gesetzlich gehaltene Dateien sperren den Datensatz */
    dateien?: string[];
    bytes?: number | null;
    /** Person, die vor der Aktion einen Hinweis erhält */
    userId?: string | null;
    /** Ende einer gesetzlichen Aufbewahrung dieses Datensatzes (JJJJ-MM-TT); bis dahin bleibt er unberührt */
    gesetzlichBis?: string | null;
}
export interface KandidatenAbfrage {
    /** Auslöser vor diesem Zeitpunkt sind fällig */
    grenze: Date;
    jetzt: Date;
    /** wirksame Frist in der Einheit der Datenart (für Regeln, die nicht nur über `grenze` rechnen) */
    frist: number;
    /** nur Kennungen größer als diese (Fortsetzung) */
    nach: string | null;
    limit: number;
}
export interface AusfuehrKontext {
    ctx: Ctx;
    jetzt: Date;
    frist: number;
    laufId: string;
    /**
     * Fristgrenze des Laufs. Eine Aktion prüft in ihrer Transaktion erneut, dass der Datensatz noch fällig
     * ist (Bedingung und Auslöser vor der Grenze) – zwischen Kandidatensuche und Aktion kann er geändert worden sein.
     */
    grenze: Date;
}
export interface AusfuehrErgebnis {
    /** tatsächlich bearbeitete Kennungen (Standard: alle übergebenen) */
    erledigt?: string[];
    /** freigegebene Dateien (SHA-256); die Engine entfernt sie, wenn sie nirgends sonst verwendet werden */
    dateien?: string[];
    verwaisteDateien?: boolean;
    /** Arbeit nach dem Abschluss der Transaktion (z. B. Dateien eines eigenen Verzeichnisses entfernen) */
    nachher?: () => Promise<void>;
}
export interface DatenartStatistik {
    anzahl: number;
    bytes: number | null;
    /** Datensätze mit Auslöser vor `grenze` */
    faellig: number;
    /** frühester Auslöser, der noch nicht fällig ist */
    naechsterAusloeser: Date | null;
}
/** Datenart mit Regel und Rückrufen (Anmeldung im Core bzw. Beitrag eines Moduls) */
export interface DatenartDefinition extends DatenartRegelEingabe {
    kandidaten?(db: DbOrTx, a: KandidatenAbfrage): Promise<DatenartKandidat[]>;
    ausfuehren?(tx: DbOrTx, kandidaten: DatenartKandidat[], k: AusfuehrKontext): Promise<AusfuehrErgebnis | void>;
    statistik?(db: DbOrTx, a: {
        grenze: Date;
        jetzt: Date;
        frist: number;
    }): Promise<DatenartStatistik>;
    /** je Datensatz eine eigene Transaktion (für Aktionen mit eigener Zeilensperre und Prüfung je Datensatz) */
    einzeln?: boolean;
    /** Frist in einer bisherigen Einstellung (Abwärtsverträglichkeit, eine Quelle) */
    frist?: {
        /** Schlüssel der Einstellung, in der die Frist steht: Prüfen und Schreiben laufen unter ihrer Sperre */
        einstellung?: string;
        lesen(db: DbOrTx): Promise<number>;
        schreiben(db: DbOrTx, wert: number, wer: EinstellungAenderer): Promise<void>;
    };
    /** Benachrichtigung vor der Aktion */
    hinweis?(k: DatenartKandidat, faelligAm: Date): {
        titel: string;
        text: string;
        link?: string | null;
    };
}
/** Beitrag eines Moduls (Modulvertrag 2.6.0): wie eine Core-Datenart; `modul` setzt der Core */
export type DatenartBeitrag = Omit<DatenartDefinition, 'modul'>;

import { z } from 'zod';
/** Objekte mit eigenen Feldern (stabile Schlüssel) */
export declare const EIGENE_FELDER_OBJEKTE: readonly ["kunde", "ansprechpartner", "lieferant", "artikel", "projekt", "beleg", "belegposition", "einsatz", "reklamation", "mitarbeiter", "betriebsmittel", "objekt"];
export type EigeneFelderObjekt = (typeof EIGENE_FELDER_OBJEKTE)[number];
export declare const FELD_ARTEN: readonly ["text", "textlang", "zahl", "betrag", "prozent", "datum", "janein", "auswahl", "mehrfachauswahl", "verweis", "email", "telefon", "link", "bewertung", "formel"];
export type FeldArt = (typeof FELD_ARTEN)[number];
/** Zielobjekte eines Verweisfeldes */
export declare const FELD_VERWEIS_ZIELE: readonly ["kunde", "lieferant", "artikel", "projekt", "mitarbeiter", "objekt"];
export type FeldVerweisZiel = (typeof FELD_VERWEIS_ZIELE)[number];
export declare const FELD_PFLICHT: readonly ["nein", "immer", "ab_status"];
export declare const FELD_BREITEN: readonly ["halb", "ganz"];
export declare const FELD_PERSONENBEZUG: readonly ["keiner", "kunde", "mitarbeiter", "besonders"];
export declare const FELD_STATUS: readonly ["aktiv", "archiviert"];
/** Ausgabekontexte (`eigeneFelderAusgabe` des Servers) */
export declare const EIGENE_FELDER_KONTEXTE: readonly ["intern", "portal", "druck", "ki"];
export type EigeneFelderKontext = (typeof EIGENE_FELDER_KONTEXTE)[number];
export declare const feldOptionSchema: z.ZodObject<{
    schluessel: z.ZodString;
    bezeichnung: z.ZodPipe<z.ZodRecord<z.ZodString, z.ZodString>, z.ZodTransform<{
        [k: string]: string;
    }, Record<string, string>>>;
    farbe: z.ZodDefault<z.ZodNullable<z.ZodEnum<{
        gruen: "gruen";
        gelb: "gelb";
        rot: "rot";
        grau: "grau";
        blau: "blau";
        orange: "orange";
        violett: "violett";
    }>>>;
    aktiv: z.ZodDefault<z.ZodBoolean>;
}, z.core.$strict>;
export type FeldOption = z.infer<typeof feldOptionSchema>;
export type FeldEinstellungen = {
    maxLaenge?: number;
    nachkommastellen?: number;
    einheit?: string;
    min?: number;
    max?: number;
    optionen?: FeldOption[];
    ziel?: FeldVerweisZiel;
    formel?: string;
    ergebnis?: 'zahl' | 'betrag' | 'prozent';
};
export declare const feldBedingungSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    feld: z.ZodString;
    art: z.ZodLiteral<"hatWert">;
}, z.core.$strict>, z.ZodObject<{
    feld: z.ZodString;
    art: z.ZodLiteral<"gleich">;
    wert: z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>;
}, z.core.$strict>, z.ZodObject<{
    feld: z.ZodString;
    art: z.ZodLiteral<"enthaelt">;
    wert: z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>;
}, z.core.$strict>], "art">;
export type FeldBedingung = z.infer<typeof feldBedingungSchema>;
/** Vollständige Definition (nach Vorgaben bzw. nach dem Zusammenführen einer Änderung) – Grundlage der art-spezifischen Prüfung */
export interface FeldDefinitionDaten {
    objekt: EigeneFelderObjekt;
    art: FeldArt;
    bezeichnung: Record<string, string>;
    hilfetext: Record<string, string>;
    platzhalter: Record<string, string>;
    gruppeId: string | null;
    breite: (typeof FELD_BREITEN)[number];
    einstellungen: FeldEinstellungen;
    pflicht: (typeof FELD_PFLICHT)[number];
    pflichtStatus: string[];
    bedingung: FeldBedingung | null;
    standardwert: unknown;
    portal: boolean;
    druck: boolean;
    personenbezug: (typeof FELD_PERSONENBEZUG)[number];
    durchsuchbar: boolean;
    listeStandard: boolean;
}
/** Gespeicherte Definition (Tabelle `feld_definitionen`) */
export interface FeldDefinition extends FeldDefinitionDaten {
    id: string;
    schluessel: string;
    reihenfolge: number;
    status: (typeof FELD_STATUS)[number];
    version: number;
}
export type EigeneFelderWerte = Record<string, unknown>;
export interface EigeneFelderKontextDaten {
    /** Datensatz wird angelegt (Standardwerte, Pflicht) */
    neu: boolean;
    /** Status des Datensatzes nach dem Speichern (Pflicht ab Status) */
    status?: string | null;
    /**
     * Status vor dem Speichern: Wechselt der Status, werden die Felder mit „Pflicht ab Status“ für den neuen Status auch dann geprüft,
     * wenn die Anfrage keine eigenen Felder enthält (gespeicherte Werte). Ohne Angabe gilt der Status als unverändert.
     */
    vorherStatus?: string | null;
}

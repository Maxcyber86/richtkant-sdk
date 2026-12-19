import { z } from 'zod';
import type { KostenanteileJeStueck } from './kalkulationsstreifen.js';
export declare const KATALOG_LEISTUNG_ARTEN: readonly ["leistung", "paket"];
export type KatalogLeistungArt = (typeof KATALOG_LEISTUNG_ARTEN)[number];
export declare const zeitwertSchema: z.ZodObject<{
    lohngruppe: z.ZodString;
    minuten: z.ZodNumber;
}, z.core.$strip>;
export type Zeitwert = z.infer<typeof zeitwertSchema>;
export declare const materialAnsatzSchema: z.ZodObject<{
    artikelId: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    bezeichnung: z.ZodString;
    formel: z.ZodDefault<z.ZodString>;
    einheit: z.ZodString;
    ekCent: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
    rohstoffKg: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
}, z.core.$strip>;
export type MaterialAnsatz = z.infer<typeof materialAnsatzSchema>;
export declare const kostenAnsatzSchema: z.ZodObject<{
    bezeichnung: z.ZodString;
    formel: z.ZodDefault<z.ZodString>;
    einheit: z.ZodString;
    kostenCent: z.ZodNumber;
}, z.core.$strip>;
export type KostenAnsatz = z.infer<typeof kostenAnsatzSchema>;
export declare const erschwernisSchema: z.ZodObject<{
    schluessel: z.ZodString;
    bezeichnung: z.ZodString;
    prozent: z.ZodNumber;
    wenn: z.ZodDefault<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
export type Erschwernis = z.infer<typeof erschwernisSchema>;
export declare const paketteilSchema: z.ZodObject<{
    leistungId: z.ZodString;
    formel: z.ZodDefault<z.ZodString>;
}, z.core.$strip>;
export type Paketteil = z.infer<typeof paketteilSchema>;
/** Leistung, wie sie die Rechnung braucht (gespeichert oder Entwurf) */
export interface Leistung {
    id: string;
    art: KatalogLeistungArt;
    nummer: string;
    kurztext: string;
    langtext: string;
    einheit: string;
    zeitwerte: readonly Zeitwert[];
    materialien: readonly MaterialAnsatz[];
    geraete: readonly KostenAnsatz[];
    fremdleistungen: readonly KostenAnsatz[];
    erschwernisse: readonly Erschwernis[];
    paketteile: readonly Paketteil[];
}
export declare const SCHEMA_BASEN: readonly ["lohn", "material", "geraet", "fremdleistung", "einzelkosten", "zwischensumme"];
export type SchemaBasis = (typeof SCHEMA_BASEN)[number];
export declare const kalkulationsschemaEingabeSchema: z.ZodObject<{
    bezeichnung: z.ZodString;
    lohngruppen: z.ZodArray<z.ZodObject<{
        schluessel: z.ZodString;
        bezeichnung: z.ZodString;
        stundensatzCent: z.ZodNumber;
    }, z.core.$strip>>;
    zuschlaege: z.ZodDefault<z.ZodArray<z.ZodObject<{
        schluessel: z.ZodString;
        bezeichnung: z.ZodString;
        basis: z.ZodEnum<{
            lohn: "lohn";
            material: "material";
            geraet: "geraet";
            fremdleistung: "fremdleistung";
            einzelkosten: "einzelkosten";
            zwischensumme: "zwischensumme";
        }>;
        prozent: z.ZodNumber;
    }, z.core.$strip>>>;
    rohstoff: z.ZodDefault<z.ZodNullable<z.ZodObject<{
        bezeichnung: z.ZodDefault<z.ZodString>;
        basisCentJe100kg: z.ZodNumber;
        notierungCentJe100kg: z.ZodNumber;
        datum: z.ZodString;
    }, z.core.$strip>>>;
    rundung: z.ZodDefault<z.ZodEnum<{
        cent: "cent";
        euro: "euro";
        zehn_cent: "zehn_cent";
    }>>;
    preisalterTage: z.ZodDefault<z.ZodNumber>;
    standard: z.ZodDefault<z.ZodBoolean>;
}, z.core.$strip>;
export type KalkulationsschemaEingabe = z.infer<typeof kalkulationsschemaEingabeSchema>;
export type Kalkulationsschema = Pick<KalkulationsschemaEingabe, 'lohngruppen' | 'zuschlaege' | 'rohstoff' | 'rundung' | 'preisalterTage'>;
/** Preis eines Materials je Einheit des Materials, ermittelt vom Aufrufer (Artikel, Preisliste zum Stichtag, fester Preis) */
export interface MaterialPreis {
    ekCent: number | null;
    quelle: 'preisliste' | 'artikel' | 'ansatz' | 'ohne';
    /** Gültig ab der Preisliste bzw. Stand des Artikelpreises (JJJJ-MM-TT), für den Hinweis auf alte Preise */
    stand?: string | null;
    /** Bezeichnung der Quelle (z. B. Preisliste) für die Aufschlüsselung */
    text?: string;
}
export interface LeistungZeile {
    art: 'lohn' | 'material' | 'rohstoff' | 'geraet' | 'fremdleistung' | 'erschwernis';
    bezeichnung: string;
    /** Menge je Einheit der Leistung (Minuten bei Lohn) */
    menge: number;
    einheit: string;
    /** Satz bzw. Preis je Einheit (Cent, ungerundet) */
    satzCent: number;
    /** Betrag je Einheit der Leistung (Cent, ungerundet) */
    betragCent: number;
    quelle?: MaterialPreis['quelle'];
    artikelId?: string | null;
}
export type LeistungHinweisCode = 'zeitwert_fehlt' | 'stundensatz_fehlt' | 'ohne_preis' | 'formel' | 'rohstoff' | 'preisalter' | 'paket_tief' | 'grenze';
export interface LeistungHinweis {
    code: LeistungHinweisCode;
    text: string;
}
export interface SchemaZuschlagErgebnis {
    schluessel: string;
    bezeichnung: string;
    basis: SchemaBasis;
    prozent: number;
    betragCent: number;
}
export interface LeistungErgebnis {
    /** Minuten je Einheit (alle Lohngruppen) */
    minuten: number;
    lohnCent: number;
    materialCent: number;
    /** davon Rohstoffzuschlag */
    rohstoffCent: number;
    geraetCent: number;
    fremdleistungCent: number;
    /** Einzelkosten je Einheit (Einkaufswert, auf Cent gerundet) */
    ekCent: number;
    zuschlaege: SchemaZuschlagErgebnis[];
    /** Einheitspreis (Verkauf) nach Rundung des Schemas */
    einheitspreisCent: number;
    /** Aufteilung des Einkaufswerts für den Kalkulationsstreifen (Lohn + Material + Fremdleistung = ekCent) */
    kostenanteile: KostenanteileJeStueck;
    zeilen: LeistungZeile[];
    hinweise: LeistungHinweis[];
    /** Material je Einheit der Leistung (für Materialauszug bzw. Stückliste) */
    material: {
        artikelId: string | null;
        bezeichnung: string;
        einheit: string;
        menge: number;
        rohstoffKg: number;
    }[];
}

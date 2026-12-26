import type { z } from 'zod';
import type { teilEingabeSchema } from '../stueckliste.js';
import type { BausteinWert } from './bausteine.js';
import type { OmnikantErgebnis } from './engine.js';
/** Teil der Stückliste (Eingabeform C17, Mengen für **ein** Stück der Konfiguration; der Core multipliziert mit der Menge) */
export type AuswertungTeil = Omit<z.input<typeof teilEingabeSchema>, 'element' | 'artikelId'> & {
    /** Platzhalter der Definition (Preisposition bzw. Materialartikel); der Core setzt den zugeordneten Artikel ein */
    artikel?: string | undefined;
};
export interface AuswertungSpalte {
    titel: string;
    /** Zahlen stehen rechtsbündig und werden in der Sprache der Person angezeigt (CSV: Zahl) */
    art: 'text' | 'zahl';
    /** höchstens so viele Nachkommastellen (Standard 3) */
    stellen?: number;
}
export type AuswertungZelle = string | number | null;
/** Eine Liste (Tabelle) mit eigener Datei `<Nummer>-rev<n>-<schluessel>.csv` */
export interface AuswertungBlatt {
    /** `[a-z][a-z0-9_]{1,39}`; `teile` ist für die Stückliste des Core vergeben */
    schluessel: string;
    titel: string;
    spalten: AuswertungSpalte[];
    /** je Zeile genau eine Zelle je Spalte */
    zeilen: AuswertungZelle[][];
    /** Summenzeile (eine Zelle je Spalte) */
    summe?: AuswertungZelle[];
    /** Hinweise zur Liste; stehen auch am Ende der CSV-Datei */
    hinweise?: string[];
}
export interface AuswertungKontext {
    /** Schlüssel und Version der Definition, mit der die Revision gerechnet wurde */
    produkt: string;
    version: string;
    parameter: Readonly<Record<string, BausteinWert>>;
    /** gespeichertes Ergebnis der Revision (unveränderlich) */
    ergebnis: OmnikantErgebnis;
}
export interface OmnikantAuswertungBeitrag {
    modul: string;
    /** Schlüssel der eigenen Produkte (`<modul>.<produkt>`) */
    produkte: readonly string[];
    /** Teile der Stückliste; ohne Angabe die Stückliste des Ergebnisses */
    teile?(k: AuswertungKontext): {
        teile: AuswertungTeil[];
        hinweise?: string[];
    };
    blaetter?(k: AuswertungKontext): AuswertungBlatt[];
}

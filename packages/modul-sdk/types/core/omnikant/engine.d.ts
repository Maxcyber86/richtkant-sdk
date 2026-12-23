import { type FormelWert } from '../formel.js';
import { OMNIKANT_ERGEBNIS_FORMAT } from './grenzen.js';
import { type Befund, type Gesamtstatus } from './regeln.js';
import { type Szene } from './szene.js';
export interface StuecklistenPosition {
    teil: string;
    titel: string;
    menge: number;
    einheit: string;
    teileart?: string;
    /** Fertigmaße (mm) */
    masse?: {
        laenge?: number;
        breite?: number;
        dicke?: number;
    };
    /** Bauteile der Position (Kennungen) */
    bauteile: string[];
}
export interface PreisErgebnis {
    ekCent: number;
    vkCent: number;
    /** Kostenanteile je Stück für den Kalkulationsstreifen (Muster `KostenanteileJeStueck`) */
    kostenanteile: {
        materialCent: number;
        lohnCent: number;
        fremdCent: number;
    };
    positionen: {
        artikel: string;
        titel: string;
        menge: number;
        einheit: string;
        ekCent: number;
        vkCent: number;
        lieferant?: string;
    }[];
    preisstand?: string;
    /** 0.18.1: mindestens ein Artikel ohne Einkaufspreis – Einkauf und Deckungsbeitrag unvollständig */
    ekUnvollstaendig?: true;
}
export interface OmnikantErgebnis {
    format: typeof OMNIKANT_ERGEBNIS_FORMAT;
    definition: {
        schluessel: string;
        version: string;
    };
    sprache: string;
    /** normalisierte Parameter (Standardwerte eingesetzt) */
    parameter: Record<string, FormelWert>;
    abgeleitet: Record<string, FormelWert>;
    /** sichtbare bzw. Pflicht-Parameter */
    sichtbar: string[];
    pflicht: string[];
    szene: Szene;
    befunde: Befund[];
    status: Gesamtstatus;
    stueckliste: StuecklistenPosition[];
    preis?: PreisErgebnis;
    positionstext: string;
    beschreibung: string;
    /** SHA-256 der kanonischen JSON-Form ohne dieses Feld */
    pruefsumme: string;
}

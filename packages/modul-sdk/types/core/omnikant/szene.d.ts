import type { Kontur } from './geometrie/kontur.js';
export type Mm = number;
export type Vektor3 = [Mm, Mm, Mm];
/**
 * Bauteilarten v1. `extrusion`: Kontur (mit Bögen) in der xy-Ebene, Dicke entlang z; `quader`: Breite × Höhe × Tiefe ab der Lage
 * (linke, untere, hintere Ecke); `zylinder`: Radius und Länge entlang einer Achse ab der Lage (Mitte der Grundfläche); `stab`:
 * Rechteckquerschnitt entlang einer Achse; `profil`: Querschnitt (Kontur) entlang eines Pfads; `referenz`: Referenzmodell
 * (glTF der Medienablage) mit Hüllmaßen.
 */
export declare const BAUTEIL_ARTEN: readonly ["quader", "extrusion", "zylinder", "stab", "profil", "referenz"];
export type BauteilArt = (typeof BAUTEIL_ARTEN)[number];
export type Achse = 'x' | 'y' | 'z';
export type BauteilGeometrie = {
    art: 'quader';
    breite: Mm;
    hoehe: Mm;
    tiefe: Mm;
} | {
    art: 'extrusion';
    kontur: Kontur;
    innen: Kontur[];
    dicke: Mm;
} | {
    art: 'zylinder';
    radius: Mm;
    laenge: Mm;
    achse: Achse;
} | {
    art: 'stab';
    breite: Mm;
    hoehe: Mm;
    laenge: Mm;
    achse: Achse;
} | {
    art: 'profil';
    querschnitt: Kontur;
    pfad: Vektor3[];
} | {
    art: 'referenz';
    modell: string;
    breite: Mm;
    hoehe: Mm;
    tiefe: Mm;
};
export interface BauteilLage {
    position: Vektor3;
    /** Grad, angewendet in der Reihenfolge z, y, x um die Lage */
    drehung: Vektor3;
}
export interface Bauteil {
    /** stabil: `<schluessel>` bzw. `<schluessel>[<index>]`, Kinder `<eltern>.<schluessel>[<index>]` */
    id: string;
    eltern?: string;
    /** Bauteilschlüssel der Definition (ohne Index) */
    schluessel: string;
    art: BauteilArt;
    geometrie: BauteilGeometrie;
    lage: BauteilLage;
    /** Materialschlüssel */
    material: string;
    ebene?: string;
    /** ab 0.18.3 (C19); Format v1: leer */
    bearbeitungen: unknown[];
    /** Teil der Stückliste (C17) */
    stueckliste?: {
        teil: string;
    };
    anzeige: {
        titel: string;
        kundensichtbar: boolean;
    };
}
export type AnkerPunkt = 'ul' | 'ur' | 'ol' | 'or' | 'mitte' | 'links' | 'rechts' | 'unten' | 'oben' | 'vorn' | 'hinten';
export type Anker = {
    bauteil: string;
    punkt: AnkerPunkt;
} | {
    punkt: Vektor3;
};
export declare const BEMASSUNG_RICHTUNGEN: readonly ["x", "y", "z", "parallel"];
export type BemassungRichtung = (typeof BEMASSUNG_RICHTUNGEN)[number];
export declare const BEMASSUNG_EBENEN: readonly ["vorn", "oben", "seite", "3d"];
export type BemassungEbene = (typeof BEMASSUNG_EBENEN)[number];
export interface Bemassung {
    id: string;
    von: Anker;
    bis: Anker;
    richtung: BemassungRichtung;
    ebene: BemassungEbene;
    abstand: Mm;
    /** berechnet */
    wert: Mm;
    /** gebunden → bearbeitbar; Eingabe setzt den Parameter (nur direkte Bindung) */
    parameter?: string;
    kunde: boolean;
    fertigung: boolean;
    titel?: string;
}
export interface Huelle {
    min: Vektor3;
    max: Vektor3;
}
export interface Szene {
    art: 'produkt' | 'plan';
    einheit: 'mm';
    bauteile: Bauteil[];
    bemassungen: Bemassung[];
    ebenen: {
        schluessel: string;
        titel: string;
    }[];
    huelle: Huelle;
    ar?: {
        platzierung: 'boden' | 'wand';
        hinweis: true;
    };
}

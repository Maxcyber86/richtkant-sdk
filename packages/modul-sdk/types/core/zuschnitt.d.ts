import { z } from 'zod';
/** Fehler der Zuschnittoptimierung mit stabilem Code */
export declare class ZuschnittFehler extends Error {
    code: 'TEIL_ZU_LANG' | 'ZUSCHNITT_ZEITGRENZE' | 'ZUSCHNITT_ZU_GROSS' | 'ZUSCHNITT_UNGUELTIG';
    constructor(message: string, code: 'TEIL_ZU_LANG' | 'ZUSCHNITT_ZEITGRENZE' | 'ZUSCHNITT_ZU_GROSS' | 'ZUSCHNITT_UNGUELTIG');
}
/** Teil für den Stabzuschnitt; weitere Felder (z. B. Winkel, Position) werden unverändert durchgereicht */
export interface StabTeil {
    /** Bezeichnung der Materialgruppe (Anzeige in Schnittliste und Plan) */
    profil: string;
    /** Artikel der Gruppe: Stangen werden je Artikel gebildet, ohne Artikel je Bezeichnung */
    artikelId?: string | null;
    laenge: number;
    anzahl: number;
    /** Kennung des Teils für Meldungen */
    position: string;
    kappzugabe?: number | null;
}
export interface LagerStange {
    laenge: number;
    anzahl: number | null;
}
export interface Reststab {
    id: string;
    /** Gruppe wie bei den Teilen: `a:<artikelId>` bzw. `t:<Bezeichnung>` (siehe `stabGruppe`) */
    gruppe: string;
    laenge: number;
    /** Anzeige (z. B. Etikettennummer) */
    bezeichnung?: string;
}
export interface StabOptionen {
    /** Länge der Rohstange in mm (Standard 6000) */
    stangenlaenge?: number;
    stangenlaengen?: number[];
    /** Sägeblattbreite in mm (Standard 4) */
    schnittfuge?: number;
    /** Anschnitt an beiden Enden einer Rohstange in mm (Standard 10) */
    randabschnitt?: number;
    /** Anschnitt an beiden Enden eines Reststabs in mm (Standard 0) */
    randabschnittRest?: number;
    /** Reststäbe, die vor neuen Stangen belegt werden */
    reste?: Reststab[];
    kappzugabe?: number;
    lager?: LagerStange[];
    /** Mindestlänge eines neuen Reststabs in mm (kürzere Reste sind Verschnitt); 0 = keine Restvorschläge */
    mindestRest?: number;
    kompatibel?: boolean;
}
export interface Stange<T extends StabTeil> {
    /** Anzeige der Gruppe; gleiche Bezeichnung verschiedener Artikel erhält „(2)“, „(3)“ … */
    profil: string;
    /** Gruppe (`a:<artikelId>` bzw. `t:<Bezeichnung>`) */
    gruppe: string;
    /** laufende Nummer je Gruppe */
    stange: number;
    stangenlaenge: number;
    /** Rohstange bzw. Reststab aus dem Maßbestand */
    quelle: 'roh' | 'rest';
    restId: string | null;
    teile: (Omit<T, 'anzahl'> & {
        lfd: number;
    })[];
    belegt: number;
    rest: number;
    /** Vorschlag für einen neuen Reststab (Länge in mm) oder null */
    neuerRest: number | null;
    herkunft?: StangenHerkunft;
}
export declare const STANGEN_HERKUENFTE: readonly ["lager", "bestellung"];
export type StangenHerkunft = (typeof STANGEN_HERKUENFTE)[number];
export interface StabErgebnis<T extends StabTeil> {
    stangen: Stange<T>[];
    stangenAnzahl: number;
    verschnittProzent: number;
    offen?: (Omit<T, 'anzahl'> & {
        lfd: number;
    })[];
}
/** Gruppe eines Stabteils (Stangen je Artikel, ohne Artikel je Bezeichnung) */
export declare const stabGruppe: (t: {
    artikelId?: string | null;
    profil: string;
}) => string;
/**
 * Stabzuschnitt: First-Fit-Decreasing je Gruppe, längste Teile zuerst, jedes Teil in die erste Stange mit ausreichendem Rest;
 * je weiterem Teil einer Stange zählt die Sägefuge. Reststäbe der Gruppe (kürzeste zuerst) stehen vor neuen Rohstangen. Mit
 * `lager` (0.18.2) stehen Lagerlängen vor Bestelllängen. Die Kappzugabe belegt Material und zählt als Verschnitt.
 */
export declare function optimiereStaebe<T extends StabTeil>(teile: T[], opts?: StabOptionen): StabErgebnis<T>;
/** Teil für den Plattenzuschnitt (Maße in mm, Breite = x, Höhe = y) */
export interface PlattenTeil {
    id: string;
    bezeichnung: string;
    breite: number;
    hoehe: number;
    anzahl: number;
    /** Drehen um 90° erlaubt (Drehverbot z. B. bei Laufrichtung, Struktur, Maserung) */
    drehbar: boolean;
    maserung?: Maserung | null;
}
export declare const MASERUNGEN: readonly ["breite", "hoehe"];
export type Maserung = (typeof MASERUNGEN)[number];
/** Plattenart: Rohformat (Anzahl unbegrenzt oder begrenzt) bzw. Rest aus dem Maßbestand (Anzahl 1) */
export interface PlattenArt {
    id: string;
    art: 'roh' | 'rest';
    bezeichnung: string;
    breite: number;
    hoehe: number;
    /** verfügbare Anzahl; null = unbegrenzt (Rohformat nach Bedarf) */
    anzahl: number | null;
    /** Randabzug je Seite in mm; ohne Angabe der Parameter der Art */
    rand?: number;
    maserung?: Maserung | 'unbekannt' | null;
    drehverbot?: boolean;
}
export declare const zuschnittParameterSchema: z.ZodObject<{
    stufen: z.ZodDefault<z.ZodUnion<readonly [z.ZodLiteral<2>, z.ZodLiteral<3>]>>;
    randabzug: z.ZodDefault<z.ZodNumber>;
    randabzugRest: z.ZodDefault<z.ZodNumber>;
    schnittzugabe: z.ZodDefault<z.ZodNumber>;
    mindestRestBreite: z.ZodDefault<z.ZodNumber>;
    mindestRestHoehe: z.ZodDefault<z.ZodNumber>;
    resteZuerst: z.ZodDefault<z.ZodBoolean>;
    zeitgrenzeMs: z.ZodDefault<z.ZodNumber>;
    saege: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
export type ZuschnittParameter = z.infer<typeof zuschnittParameterSchema>;
/** Lage eines Teils auf der Platte (Ursprung unten links an der Plattenkante, mm) */
export interface TeilLage {
    teilId: string;
    /** laufende Nummer des Stücks (je Teil und Anzahl) */
    lfd: number;
    bezeichnung: string;
    x: number;
    y: number;
    breite: number;
    hoehe: number;
    gedreht: boolean;
    /** Streifen (Stufe 1) und Reihe (Stufe 2), je ab 1 */
    streifen: number;
    reihe: number;
}
/** Schnitt einer Stufe (0 = Randschnitt, 1 = X, 2 = Y, 3 = Z, 4 = Besäumen) mit Reihenfolge */
export interface Schnitt {
    nr: number;
    stufe: 0 | 1 | 2 | 3 | 4;
    x1: number;
    y1: number;
    x2: number;
    y2: number;
}
/** neuer Rest (Vorschlag für den Maßbestand) */
export interface NeuerRest {
    x: number;
    y: number;
    breite: number;
    hoehe: number;
}
export interface PlattenBelegung {
    /** laufende Nummer im Ergebnis */
    nr: number;
    plattenId: string;
    art: 'roh' | 'rest';
    bezeichnung: string;
    breite: number;
    hoehe: number;
    rand: number;
    teile: TeilLage[];
    schnitte: Schnitt[];
    reste: NeuerRest[];
    maserung?: Maserung | 'unbekannt';
    drehverbot?: boolean;
    /** Verschnitt in Prozent der Plattenfläche (ohne Teile und neue Reste) */
    verschnittProzent: number;
}
/** Grund eines nicht eingeplanten Teils; `maserung` (0.18.2): passt vom Maß, aber auf keine Platte in der verlangten Richtung */
export type OffenGrund = 'zu_gross' | 'keine_platte' | 'maserung';
export interface PlattenErgebnis {
    platten: PlattenBelegung[];
    /** Teile, die auf keine Platte passen (zu groß bzw. Plattenanzahl erschöpft) */
    offen: {
        teilId: string;
        bezeichnung: string;
        anzahl: number;
        grund: OffenGrund;
    }[];
    kennzahlen: {
        platten: number;
        rohPlatten: number;
        restPlatten: number;
        teile: number;
        /** Fläche in m² */
        flaechePlatten: number;
        flaecheTeile: number;
        flaecheNeueReste: number;
        verschnittProzent: number;
    };
    /** Name der gewählten Strategie (Nachvollziehbarkeit) */
    strategie: string;
}
/**
 * Plattenzuschnitt (Guillotine, 2/3 Stufen). Deterministisch; `jetzt` nur für die Schutzgrenze (Tests setzen eine feste Uhr).
 */
export declare function optimierePlatten(teile: PlattenTeil[], plattenArten: PlattenArt[], parameter?: Partial<ZuschnittParameter>, jetzt?: () => number): PlattenErgebnis;
/** Befund der Planprüfung (Eigenschaftstests, Prüfung gespeicherter bzw. nachbearbeiteter Pläne) */
export interface PlanBefund {
    platte: number;
    art: 'ueberlappung' | 'rand' | 'fuge' | 'guillotine' | 'drehung' | 'maserung';
    text: string;
}
/**
 * Prüft eine Belegung: Teile innerhalb der nutzbaren Fläche (Randabzug), keine Überlappung, Mindestabstand (Schnittzugabe)
 * zwischen Teilen, Guillotine-Eigenschaft (rekursiv trennbar durch durchgehende Schnitte), Drehverbot und Maserrichtung (0.18.2).
 */
export declare function planPruefen(b: PlattenBelegung, schnittzugabe: number, drehbar?: (teilId: string) => boolean, maserung?: (teilId: string) => Maserung | null): PlanBefund[];
export declare function schnittplanDxf(b: PlattenBelegung, titel: string, /** 0.18.4: Vermerke unter der Platte (z. B. älterer Stand der Quelle) */ vermerke?: readonly string[]): string;
/** Schnittliste eines 2D-Plans als CSV (Semikolon, deutsche Dezimalzeichen; Kopfzeile mit stabilen Spaltennamen) */
export declare function schnittplanCsv(lauf: string, platten: PlattenBelegung[]): string;
/** Schnittliste eines 1D-Plans als CSV */
export declare function stabplanCsv(lauf: string, stangen: Stange<StabTeil>[]): string;
/** Parameter des Stabzuschnitts (1D) */
export declare const stabParameterSchema: z.ZodObject<{
    schnittfuge: z.ZodDefault<z.ZodNumber>;
    randabschnitt: z.ZodDefault<z.ZodNumber>;
    randabschnittRest: z.ZodDefault<z.ZodNumber>;
    mindestRest: z.ZodDefault<z.ZodNumber>;
    kappzugabe: z.ZodDefault<z.ZodNumber>;
    saege: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;

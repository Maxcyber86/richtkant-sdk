import { z } from 'zod';
/** Frei verfügbare, rechtlich nutzbare Quelle einer fachlichen Regel */
export interface QuelleEintrag {
    /** stabiler Schlüssel, z. B. `eu.bauprodukte.305-2011` */
    schluessel: string;
    /** bibliografischer Titel (Eigenname, nicht übersetzt) */
    titel: string;
    herausgeber: string;
    /** öffentlich erreichbare Adresse (https) */
    url: string;
    /** Tag des Abrufs (JJJJ-MM-TT) */
    abgerufenAm: string;
    /** Rechtsgrundlage der Nutzung (z. B. amtliches Werk, freie Lizenz) */
    nutzung: string;
    /** Fundstelle im Dokument (Artikel, Abschnitt) */
    fundstelle?: string;
}
/** Fachliche Regel bzw. Formel mit ihren Belegen */
export interface FachRegel {
    schluessel: string;
    /** kurze Beschreibung der Regel (Fachsprache, deutsch) */
    beschreibung: string;
    /** Schlüssel der Quellen im Register (mindestens einer) */
    quellen: readonly string[];
}
/** Einzelner Nachweis einer Vorbemessung (z. B. Durchbiegung eines Pfostens) */
export interface VorbemessungNachweis {
    /** stabiler Schlüssel, z. B. `pfosten.1.durchbiegung` */
    schluessel: string;
    bezeichnung: string;
    /** vorhandener Wert und Grenzwert in derselben Einheit */
    wert: number;
    grenze: number;
    einheit: string;
    /** Ausnutzungsgrad η = wert / grenze */
    ausnutzung: number;
    /** angewandte Regel für den Rechenwert (Schlüssel im Quellenregister); null = Wert unmittelbar aus einem Beleg (Lastannahme, Herstellerangabe) */
    regel: string | null;
    /** Herkunft des Grenzwerts (Herstellerunterlage, Eingabe des Betriebs) */
    grenzeQuelle: string;
    /** Rechenweg als lesbare Zeile mit Zahlen */
    rechenweg: string;
}
/** Lastannahme, mit der gerechnet wurde (mit Beleg) */
export interface VorbemessungLast {
    bezeichnung: string;
    wert: number;
    einheit: string;
    beleg: string;
    /** 0.17.18 (U28-02): Dokument des Belegs der verwendeten Lastannahme (bleibt als Nachweis geschützt, auch nach Änderung bzw. Löschen) */
    dokumentId?: string | null;
}
export interface VorbemessungErgebnis {
    /** false: nicht vorbemessbar (z. B. Lastannahme ohne Beleg, System außerhalb der einfachen Fälle) */
    rechenbar: boolean;
    /** Gründe, warum nicht gerechnet wurde bzw. Hinweise */
    hinweise: string[];
    nachweise: VorbemessungNachweis[];
    lasten: VorbemessungLast[];
    /** Regeln, die angewandt wurden (Quellenregister) */
    regeln: string[];
    /** größter Ausnutzungsgrad (null ohne Nachweis) */
    maxAusnutzung: number | null;
    /** alle Nachweise η ≤ 1 (null ohne Nachweis) */
    eingehalten: boolean | null;
    /** Pflichthinweis zum Zeitpunkt der Rechnung (fest im gespeicherten Ergebnis) */
    pflichthinweis: string;
}
/** Ergebnis aus Nachweisen zusammenstellen (Ausnutzung, Gesamturteil, Pflichthinweis) */
export declare function vorbemessungErgebnis(e: {
    nachweise: VorbemessungNachweis[];
    lasten: VorbemessungLast[];
    regeln: string[];
    hinweise?: string[];
    rechenbar?: boolean;
    unvollstaendig?: boolean;
}): VorbemessungErgebnis;
/**
 * Einfeldträger mit Gleichstreckenlast (Regeln `kern.einfeldtraeger.durchbiegung` und `kern.einfeldtraeger.moment`).
 * Einheiten: q in kN/m, L in mm, E in N/mm², I in cm⁴ → f in mm, M in kNm.
 */
export declare function einfeldtraeger(q_kN_m: number, l_mm: number, e_N_mm2: number, i_cm4: number): {
    durchbiegungMm: number;
    momentKnm: number;
};
/**
 * Lastannahme mit Beleg: Werte, die nur in Normen bzw. deren nationalen Anhängen stehen, liefert Richtkant nicht aus. Der Betrieb trägt sie
 * aus seinem Beleg ein (z. B. Windlasttabelle des Systemgebers, Angabe des Tragwerksplaners) – mit Quelle und Abrufdatum bzw. Dokument.
 */
export declare const lastannahmeSchema: z.ZodObject<{
    art: z.ZodString;
    zone: z.ZodString;
    lage: z.ZodDefault<z.ZodString>;
    hoeheBisM: z.ZodNumber;
    wert: z.ZodNumber;
    einheit: z.ZodString;
    quelleTitel: z.ZodString;
    quelleUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    abgerufenAm: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    dokumentId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
export type Lastannahme = z.infer<typeof lastannahmeSchema>;
/** Lastannahme für Zone, Lage und Höhe: kleinste Höhenstufe, die die Gebäudehöhe abdeckt (keine Interpolation) */
export declare function lastannahmeWaehlen<T extends Pick<Lastannahme, 'art' | 'zone' | 'lage' | 'hoeheBisM'>>(liste: readonly T[], a: {
    art: string;
    zone: string;
    lage?: string;
    hoeheM: number;
}): T | null;

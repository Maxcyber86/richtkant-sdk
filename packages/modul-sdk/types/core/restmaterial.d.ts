import { z } from 'zod';
export declare const EINZELSTUECK_FORMEN: {
    readonly rechteck: string;
    readonly kontur: string;
    readonly stab: string;
};
export type EinzelstueckForm = keyof typeof EINZELSTUECK_FORMEN;
export declare const restmaterialEinstellungenSchema: z.ZodObject<{
    abwertungProzentJeJahr: z.ZodDefault<z.ZodNumber>;
    mindestwertProzent: z.ZodDefault<z.ZodNumber>;
    reservierungTage: z.ZodDefault<z.ZodNumber>;
}, z.core.$strip>;
export type RestmaterialEinstellungen = z.infer<typeof restmaterialEinstellungenSchema>;
/** Materialschlüssel eines Artikels (Standard, wenn das Modul keinen eigenen Schlüssel liefert) */
export declare const materialAusArtikel: (artikelId: string) => string;
/**
 * Passt ein Rest auf einen Bedarf? Plattenrest: Bedarf + 2 × Zugabe je Richtung passt in das Rechteck (gedreht, wenn erlaubt);
 * Stabbedarf: Länge + 2 × Zugabe passt auf die Länge eines Stabs bzw. Rechteckrests. Konturreste werden nie vorgeschlagen (die Kontur
 * kann eingeschnitten sein; eine Prüfung über das Hüllrechteck wäre unsicher) – sie bleiben für die Auswahl von Hand.
 */
export declare function restPasst(rest: {
    form: EinzelstueckForm;
    laenge: number;
    breite: number | null;
}, bedarf: {
    laenge: number;
    breite?: number | null;
    zugabe: number;
    drehbar: boolean;
}): boolean;
/** Überschuss eines passenden Rests (kleiner = besser passend): Fläche bzw. Länge des Rests minus Bedarf */
export declare function restUeberschuss(rest: {
    laenge: number;
    breite: number | null;
}, bedarf: {
    laenge: number;
    breite?: number | null;
}): number;
/** Menge eines Einzelstücks in der Einheit des Artikels (m², m, mm, Stück) – Grundlage des Werts */
export declare function einzelstueckMenge(e: {
    form: EinzelstueckForm;
    laenge: number;
    breite: number | null;
}, einheit: string): number | null;
/** Restwert zum Stichtag: Anfangswert abzüglich Abwertung je vollendetem Lagerjahr, nicht unter den Mindestwert */
export declare function restwert(wertCent: number | null, angelegt: Date, stichtag: Date, e: Pick<RestmaterialEinstellungen, 'abwertungProzentJeJahr' | 'mindestwertProzent'>): number | null;

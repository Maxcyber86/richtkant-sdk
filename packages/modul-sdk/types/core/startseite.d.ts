/** Abschnitte in der Reihenfolge des Standards */
export declare const START_ABSCHNITTE: readonly ["stempeln", "aufgaben", "heute", "schnellaktionen", "dashboard", "kennzahlen", "umsatz", "angebote", "wiedervorlagen", "meineAngebote"];
export type StartAbschnitt = (typeof START_ABSCHNITTE)[number];
/** Kennzahlen in der Reihenfolge des Standards */
export declare const START_KENNZAHLEN: readonly ["angebote", "rechnungen", "ueberfaellig", "interessenten", "reklamationen", "arbeitsauftraege", "fertigung", "geplant"];
export type StartKennzahl = (typeof START_KENNZAHLEN)[number];
export interface StartAnpassung {
    abschnitte: {
        key: StartAbschnitt;
        sichtbar: boolean;
    }[];
    /** fehlt = Auswahl des Standards */
    kennzahlen?: StartKennzahl[];
}
/** Dichte der Oberfläche, je Person wählbar (docs/product-excellence/DESIGN_SYSTEM.md, Abschnitt 3); ohne Wahl entscheidet das Gerät */
export declare const DICHTEN: readonly ["kompakt", "standard", "gross"];
export type Dichte = (typeof DICHTEN)[number];

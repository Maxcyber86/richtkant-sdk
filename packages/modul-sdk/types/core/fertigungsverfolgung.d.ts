export declare const FERTIGUNGSTEIL_STATUS_KEYS: readonly ["offen", "in_arbeit", "fertig", "bruch", "storniert"];
export type FertigungsteilStatus = (typeof FERTIGUNGSTEIL_STATUS_KEYS)[number];
export interface TeileStand {
    gesamt: number;
    offen: number;
    inArbeit: number;
    fertig: number;
    /** Teile mit Bruch, für die eine Nachfertigung besteht */
    bruchErsetzt: number;
    /** Teile mit Bruch ohne Nachfertigung (blockieren die Montagebereitschaft) */
    bruchOffen: number;
    storniert: number;
    /** Alle Teile fertig (Bruch zählt nur, wenn ersetzt); ohne Teile false */
    alleFertig: boolean;
}
export type Verzoegerung = 'verspaetet' | 'stockt';

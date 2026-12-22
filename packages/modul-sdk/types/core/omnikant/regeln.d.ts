/** Stufe einer Regel der Definition */
export declare const REGEL_STUFEN: readonly ["fehler", "warnung", "hinweis", "pruefen"];
export type RegelStufe = (typeof REGEL_STUFEN)[number];
export declare const BEFUND_STATUS: readonly ["bestanden", "warnung", "manuell", "fehler", "nicht_bewertet", "nicht_anwendbar"];
export type BefundStatus = (typeof BEFUND_STATUS)[number];
/** Herkunft eines Befunds */
export declare const BEFUND_QUELLEN: readonly ["regel", "parameter", "ausdruck", "geometrie", "material", "baustein", "preis"];
export type BefundQuelle = (typeof BEFUND_QUELLEN)[number];
/** Fundstelle einer Regel (Quellenregel, Wächter wie `v01717-nachweise`): Quellenregister C23, Regel des Betriebs oder Beispielwert */
export type RegelFundstelle = {
    art: 'register';
    schluessel: string;
} | {
    art: 'betrieb';
} | {
    art: 'beispiel';
};
export interface Loesung {
    titel: string;
    /** konkrete Werte (bereits ausgerechnet), die „Lösung anwenden“ setzt */
    zuweisungen: {
        parameter: string;
        wert: number | boolean | string;
    }[];
}
export interface Befund {
    /** stabil: `regel:<schluessel>`, `parameter:<schluessel>:<art>`, `ausdruck:<pfad>` … */
    id: string;
    quelle: BefundQuelle;
    regel?: string;
    stufe: RegelStufe;
    status: BefundStatus;
    meldung: string;
    /** betroffene Bauteile (Kennungen der Szene) */
    bauteile: string[];
    loesung?: Loesung;
    /** führt in die Freigabe unter Auflagen */
    uebersteuerbar: boolean;
    /** nachweisgebunden (C24), nie übersteuerbar; sperrt Bestellung und Fertigung */
    gesperrt: boolean;
    fundstelle?: RegelFundstelle;
    /** nur für Berechtigte (Kundenansicht und Portal: entfernt) */
    intern: boolean;
    /** Fundstelle in der Definition (`bauteile[3].anzahl`) */
    pfad?: string;
}
export interface Gesamtstatus {
    geometrischGueltig: boolean;
    /** reguläre Freigabe möglich: keine Fehler, keine offenen manuellen Prüfungen */
    freigabefaehig: boolean;
    /** Freigabe unter Auflagen möglich: alle Fehler übersteuerbar, keiner gesperrt */
    auflagenMoeglich: boolean;
    /** mindestens ein gesperrter Befund (C24): Bestellung und Fertigung gesperrt */
    gesperrt: boolean;
    fehler: number;
    warnungen: number;
    hinweise: number;
    pruefen: number;
}

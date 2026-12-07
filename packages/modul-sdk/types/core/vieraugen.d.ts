export declare const VIER_AUGEN_TEXTE: {
    readonly eingangsrechnungen: string;
    readonly zahlungen: string;
    readonly inventur: string;
    readonly wissen: string;
    readonly kiImport: string;
};
/** Betragsgrenze in der einheitlichen Semantik, z. B. „ab 5.000,00 € (einschließlich)“ */
export declare function abGrenzeText(cent: number): string;
/** Zustand einer Freigabe- bzw. Vier-Augen-Regel für die Übersicht in der Systemübersicht */
export interface FreigabeRegelZustand {
    key: string;
    bereich: string;
    titel: string;
    aktiv: boolean;
    /** Satz zum Zustand (wer wen ausschließt, Grenzen) */
    text: string;
    /** Funktion der Einstellung (Link „Öffnen“) */
    funktion: string;
}

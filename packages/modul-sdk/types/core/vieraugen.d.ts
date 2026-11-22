export declare const VIER_AUGEN_TEXTE: {
    readonly eingangsrechnungen: "Vier-Augen-Prinzip: Wer eine Eingangsrechnung geprüft hat, darf sie nicht selbst freigeben";
    readonly zahlungen: "Vier-Augen-Prinzip: Wer eine Zahlungsdatei erstellt hat, darf sie nicht selbst freigeben";
    readonly inventur: "Vier-Augen-Prinzip: Wer gezählt hat, darf die Inventur nicht abschließen";
    readonly wissen: "Vier-Augen-Prinzip: Wer eine Fassung zuletzt bearbeitet hat, darf sie nicht selbst veröffentlichen";
    readonly kiImport: "Vier-Augen-Prinzip: Wer eine Datenübernahme freigibt, braucht die Freigabe einer zweiten Person";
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

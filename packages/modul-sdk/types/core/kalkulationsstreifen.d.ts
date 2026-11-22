export interface KostenanteileJeStueck {
    /** Lohnanteil des EK je Stück (Cent) */
    lohnCent: number;
    /** Materialanteil des EK je Stück (Cent); ohne Angabe ist Material der Rest des EK */
    materialCent?: number;
    /** Fremdleistungsanteil des EK je Stück (Cent) */
    fremdleistungCent?: number;
    /** Eigene Fertigungszeit je Stück in Minuten, nicht im EK enthalten (Bewertung mit dem internen Stundensatz) */
    fertigungMinuten?: number;
}

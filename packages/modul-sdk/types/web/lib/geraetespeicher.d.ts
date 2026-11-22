/** Speicher mit der Schnittstelle von `Storage` (nur registrierte Schlüssel, Fehler abgefangen) */
export interface GeraeteSpeicher {
    getItem(schluessel: string): string | null;
    setItem(schluessel: string, wert: string): void;
    removeItem(schluessel: string): void;
}
/** localStorage (bleibt über Sitzungen des Browsers) */
export declare const lokalerSpeicher: GeraeteSpeicher;
/** sessionStorage (je Fenster bzw. Tab) */
export declare const sitzungsSpeicher: GeraeteSpeicher;

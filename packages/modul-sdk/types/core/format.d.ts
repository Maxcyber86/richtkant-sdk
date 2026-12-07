/** Aktuelle Sprache der Formate (für `toLocaleString`, `Intl.*`) */
export declare function formatSprache(): string;
/** Zwischengespeichertes Zahlenformat der aktuellen (oder angegebenen) Sprache */
export declare function zahlFormat(o?: Intl.NumberFormatOptions, sprache?: string): Intl.NumberFormat;
/** Zwischengespeichertes Datumsformat der aktuellen (oder angegebenen) Sprache */
export declare function datumFormat(o?: Intl.DateTimeFormatOptions, sprache?: string): Intl.DateTimeFormat;
export declare function formatCent(cent: number | null | undefined, sprache?: string): string;
export declare function formatNumber(value: number, digits?: number): string;
/** Wandelt eine deutschsprachige Eingabe ("1.234,56") in Cent um. */
export declare function parseEuroToCent(input: string): number | null;

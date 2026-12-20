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
export declare function csvSteuerzeichenEntfernen(s: string): string;
/**
 * Schutz vor Formel-Einschleusung (CSV/DDE): Textinhalte, die eine Tabellenkalkulation als Formel ausführen würde,
 * erhalten ein vorangestelltes Apostroph. Betroffen sind Texte, die mit = + @ TAB oder CR beginnen, sowie mit „-“,
 * wenn der Text keine Zahl und nicht nur „-“ ist. Seit 0.17.18 im Core (vorher `apps/server/src/lib/xlsx.ts`), damit auch CSV-Ausgaben
 * der Fachmodule für Menschen (z. B. Schließplan und Bestellliste einer Schließanlage) dieselbe Regel nutzen; Importformate von Maschinen
 * bleiben unverändert. Nur für Textfelder verwenden, nie für Zahl- oder Datumsfelder.
 */
export declare function formelEntschaerfen(s: string): string;

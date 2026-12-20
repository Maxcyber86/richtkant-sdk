export interface PdfSchriftsatz {
    familie: 'Barlow' | 'Noto Sans';
    regular: string;
    medium: string;
    semibold: string;
}
/**
 * Schriftfamilie für eine PDF-Ausgabe: nach dem Schriftsystem der Sprache (Belegsprache, sonst Sprache des Vorgangs) und den
 * variablen Texten (Kundendaten, Belegtexte). Latein bleibt Barlow, solange kein Zeichen der Texte nur in Noto Sans vorkommt.
 */
export declare function pdfSchriften(texte?: Iterable<string | null | undefined>, sprache?: string): PdfSchriftsatz;

/**
 * Gültigkeit eines Formulars: Felder melden ihren Fehler unter einer festen Kennung an bzw. ab. Bewusst ohne React-Zustand
 * (synchron), damit ein Absenden im selben Takt wie die Eingabe (Enter) die aktuelle Gültigkeit sieht.
 */
export interface FormularGueltigkeit {
    melden: (id: string, fehler: string | null) => void;
    /** Kennungen der ungültigen Felder in Meldereihenfolge */
    ungueltig: () => string[];
    /** Kennung und Meldung der ungültigen Felder */
    meldungen: () => [id: string, fehler: string][];
}

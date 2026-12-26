type Aenderung = Record<string, string | null | undefined>;
type Naechste = URLSearchParams | ((alt: URLSearchParams) => URLSearchParams);
export interface ListenFilter {
    /** wirksame Parameter der Seite (Adresse; beim Öffnen ohne eigene Parameter ergänzt um den gemerkten Stand) */
    params: URLSearchParams;
    /** Wert eines Parameters ('' wenn nicht gesetzt) */
    wert: (name: string) => string;
    /** Parameter setzen; `''`, `null` bzw. `undefined` entfernt ihn (Standard). Setzt die Seite zurück, sofern nicht mitgegeben. */
    setze: (aenderung: Aenderung, o?: {
        ersetzen?: boolean;
    }) => void;
    /** Ersatz für den Setzer von `useSearchParams` (Seiten mit eigener Parameterlogik) */
    setParams: (naechste: Naechste, o?: {
        replace?: boolean;
    }) => void;
    /** alle eigenen Parameter entfernen und den gemerkten Stand vergessen */
    zuruecksetzen: () => void;
    /** mindestens ein eigener Parameter weicht vom Standard ab */
    aktiv: boolean;
    /** ein Parameter grenzt die Liste ein; Sortierung, Ansicht und erweiternde Werte zählen nicht (`grenztEin`) */
    gefiltert: boolean;
    /** 0.17.24: Angaben für gespeicherte Ansichten – Schlüssel der Liste, gesetzte eigene Parameter und Übernahme eines Stands */
    ansicht: {
        liste: string;
        stand: string;
        anwenden: (stand: string) => void;
    };
}
/**
 * Zustand einer Liste in der Adresse, je Liste für die Sitzung gemerkt.
 * @param schluessel stabiler Name der Liste (z. B. `verbesserungen`, `belege.rechnung`)
 * @param namen Parameter, die zur Liste gehören (Filter, Suche, Sortierung, Ansicht); nicht `seite` und keine Übergaben wie `neu`
 */
export declare function useListenFilter(schluessel: string, namen: readonly string[]): ListenFilter;

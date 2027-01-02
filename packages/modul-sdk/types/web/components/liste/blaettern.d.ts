import { type InfiniteData, type QueryKey, type UseInfiniteQueryResult } from '@tanstack/react-query';
import { type ListenSeite } from '../../../core/liste.js';
export type ListenStand = {
    art: 'alle' | 'teil' | 'weitere';
    n: number;
    gesamt: number;
};
/** Zählung „x von N“ und „Weitere laden“; ohne weitere Einträge nur die Zählung (bei `nurBeiMehr` nur, wenn hier nachgeladen wurde) */
export declare function NachladenLeiste({ geladen, gesamt, weitere, laedt, onWeitere, text, nurBeiMehr, hinweis, rahmen, }: {
    geladen: number;
    gesamt?: number;
    weitere: boolean;
    laedt?: boolean;
    /** ohne Funktion: nur Hinweis auf die Kürzung (z. B. Zahlungsvorschlag) */
    onWeitere?: () => void;
    /** ganzer Zählsatz in der Sprache der Person (Standard: „… Einträge“) */
    text?: (z: ListenStand) => string;
    nurBeiMehr?: boolean;
    /** Erklärung, wenn nicht nachgeladen werden kann */
    hinweis?: string;
    /** Klassen einer Fläche um die Leiste (z. B. im Kundenportal) */
    rahmen?: string;
}): import("react").JSX.Element | null;
/**
 * Seiten eines Endpunkts mit Listenvertrag nachladen. `pfad` erhält die Fortsetzung: bei `art: 'cursor'` den Parameter
 * `cursor`, bei `art: 'seite'` die Seitennummer `seite` (für bestehende Endpunkte mit `seite`/`proSeite`).
 */
export declare function useNachladeListe<T>(o: {
    queryKey: QueryKey;
    pfad: string;
    art?: 'cursor' | 'seite';
    enabled?: boolean;
    /** 0.19.30: bisheriges Ergebnis beim Tippen in der Suche stehen lassen, bis das neue da ist */
    behalten?: boolean;
    holen?: (pfad: string, signal: AbortSignal) => Promise<ListenSeite<T>>;
}): {
    abfrage: UseInfiniteQueryResult<InfiniteData<ListenSeite<T>, unknown>, Error>;
    items: T[];
    gesamt: number | undefined;
    weitere: boolean;
    laedt: boolean;
    weiterLaden: () => void;
};
export declare function SuchHinweis({ angezeigt, gesamt, weitere, className }: {
    angezeigt: number;
    gesamt?: number;
    weitere?: boolean;
    className?: string;
}): import("react").JSX.Element | null;
export declare function useAlleSeiten<T>(o: {
    queryKey: QueryKey;
    pfad: string;
    proSeite?: number;
    enabled?: boolean;
    staleTime?: number;
}): import("@tanstack/react-query").UseQueryResult<{
    items: T[];
    weitere: boolean;
}, Error>;

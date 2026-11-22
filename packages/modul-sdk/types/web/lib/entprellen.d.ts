/**
 * Wert, der erst übernommen wird, wenn `wert` `ms` Millisekunden unverändert bleibt (eine Anfrage je Eingabepause). Beim ersten
 * Rendern gilt der aktuelle Wert sofort. Objekte und Listen vorher stabil halten (z. B. `useMemo` oder `JSON.stringify`), sonst
 * startet jede Darstellung die Wartezeit neu.
 */
export declare function useEntprellt<T>(wert: T, ms?: number): T;

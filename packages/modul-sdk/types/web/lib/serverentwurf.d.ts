export interface ServerEntwurf<T> {
    /** Bearbeiteter Stand; null, solange noch kein Serverstand geladen ist */
    wert: T | null;
    /** 0.19.0: gemeinsam gelesener Stand, auf dem der Entwurf beruht (Abgleich beim Speichern, lib/gleichzeitig.ts) */
    basis: T | null;
    /** Entwurf ändern (Wert oder Funktion des bisherigen Werts) */
    setze: (neu: T | ((alt: T) => T)) => void;
    geaendert: boolean;
    konflikt: boolean;
    /**
     * Nach erfolgreichem Speichern aufrufen (optional mit der Antwort des Servers). 0.16.13 (W12): `gesendet` bzw. der zuvor mit
     * `sendet()` gemerkte Stand hält Eingaben fest, die während des Speicherns gemacht wurden.
     */
    gespeichert: (neu?: T, gesendet?: T) => void;
    /** 0.16.13 (W12): Beim Senden aufrufen (z. B. `onMutate: entwurf.sendet`): merkt den gesendeten Stand für `gespeichert` */
    sendet: () => void;
    /** Eigene Änderungen verwerfen, neuen Serverstand laden */
    verwerfen: () => void;
}
export declare function useServerEntwurf<T>(server: T | undefined | null, o?: {
    schluessel?: unknown;
    jeFeld?: boolean;
    quelle?: unknown;
    zugang?: readonly (keyof T)[];
}): ServerEntwurf<T>;
export declare function useBeimOeffnen(open: boolean, schluessel: unknown, uebernehmen: () => void): void;

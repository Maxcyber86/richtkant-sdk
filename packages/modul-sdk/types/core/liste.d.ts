/** Eine Seite einer Liste */
export interface ListenSeite<T> {
    items: T[];
    /** Gesamtzahl der Treffer mit denselben Filtern (fehlt, wenn die Zählung zu teuer wäre) */
    gesamt?: number;
    /** Es gibt weitere Treffer nach dieser Seite */
    weitere: boolean;
    /** Undurchsichtiger Cursor für die nächste Seite (nur bei `weitere`) */
    cursor?: string | null;
}

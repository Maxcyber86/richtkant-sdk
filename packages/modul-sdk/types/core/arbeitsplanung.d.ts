/** Schritt einer Fertigungsroute */
export interface RoutenSchritt {
    /** Bearbeitungsart (Prozessschlüssel des Core bzw. eines Moduls, z. B. 'zuschnitt', 'kanten', 'vorspannen') */
    prozess: string;
    /** Maschine bzw. Arbeitsplatz mit Maschine; null bei Fremdbearbeitung oder freiem Arbeitsplatz */
    maschineId: string | null;
    /** Fremdbearbeitung beim Lieferanten (z. B. Vorspannen); ohne Maschine */
    extern?: boolean | undefined;
    bezeichnung?: string | null | undefined;
}
export interface Fertigungsroute<P extends string = string> {
    key: string;
    name: string;
    /** Produktgruppen des Moduls, für die die Route gilt (null = alle) */
    produktgruppen: string[] | null;
    schritte: (Omit<RoutenSchritt, 'prozess'> & {
        prozess: P;
    })[];
    aktiv: boolean;
}
export interface Maschinenprofil<P extends string = string> {
    maschineId: string;
    /** Ausgeführte Bearbeitungsarten */
    prozesse: P[];
    hinweis?: string | null;
    [merkmal: string]: unknown;
}

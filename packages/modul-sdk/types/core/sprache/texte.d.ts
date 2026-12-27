import { type IcuWerte } from './icu.js';
export type TextTabelle = Readonly<Record<string, string>>;
export interface Textlage {
    /** gewählte Sprache */
    sprache: string;
    /** Version; steigt bei jeder Änderung (für Neuzeichnen der Oberfläche) */
    version: number;
}
export interface Luecke {
    sprache: string;
    namensraum: string;
    anzahl: number;
}
export declare class Textschicht {
    private kataloge;
    private zerlegt;
    private luecken;
    private hoerer;
    private lage;
    /** Englisch je Namensraum (eingebaut, lazy geladen: eigener Teil des Bündels bzw. Datei im Server) */
    private enLader;
    /** Texte installierter Sprachpakete (Oberfläche: Abruf beim Server) */
    private paketLader;
    private laeuft;
    /** Eigene Begriffe der Instanz je Sprache und Namensraum (überschreiben Paket und Quelle) */
    private eigene;
    /** Deutsche Quelle eines Namensraums eintragen (idempotent) */
    quelle(namensraum: string, de: TextTabelle): void;
    /** Texte einer Sprache für einen Namensraum eintragen (ersetzt den bisherigen Stand dieses Namensraums) */
    eintragen(sprache: string, namensraum: string, tabelle: TextTabelle, melden?: boolean): void;
    /** Ist der Namensraum in der Sprache schon geladen? */
    hat(sprache: string, namensraum: string): boolean;
    /** Alle Namensräume einer Sprache entfernen (z. B. Paket entfernt) */
    entfernen(sprache: string): void;
    /** Lader für die englischen Texte eines Namensraums (eingebaute Sprache) */
    englischLader(namensraum: string, lader: () => Promise<TextTabelle>): void;
    /** Lader für Texte installierter Sprachpakete (Oberfläche: Abruf beim Server) */
    paketLaderSetzen(lader: ((sprache: string, namensraum: string) => Promise<TextTabelle | null>) | null): void;
    /** Eigene Begriffe einer Sprache setzen (ersetzt den bisherigen Stand dieser Sprache) */
    eigeneSetzen(sprache: string, je: Readonly<Record<string, TextTabelle>>): void;
    /**
     * Sorgt dafür, dass ein Namensraum in der Sprache (und im Rückfall Englisch) geladen ist. Liefert null, wenn nichts zu laden ist,
     * sonst ein Versprechen (mehrfache Aufrufe teilen sich den Abruf). Fehler beim Laden lassen den Rückfall wirken.
     */
    sicherstellen(namensraum: string, sprache?: string): Promise<void> | null;
    /** Alle registrierten englischen Namensräume laden (Server beim Start) */
    englischVollstaendigLaden(): Promise<number>;
    /** Registrierte Namensräume (Quelle Deutsch) */
    namensraeume(): string[];
    /** Server: Sprache des laufenden Vorgangs (AsyncLocalStorage); null = gemeinsame Sprache der Schicht */
    private spracheQuelle;
    spracheQuelleSetzen(f: (() => string | undefined) | null): void;
    /** Oberfläche: letzter Schritt vor der Anzeige (Zahlenspannen in Sprachen von rechts nach links); der Server setzt ihn nicht */
    private anzeige;
    anzeigeSetzen(f: ((text: string) => string) | null): void;
    get sprache(): string;
    spracheSetzen(sprache: string): void;
    /** Für useSyncExternalStore */
    abonnieren: (f: () => void) => (() => void);
    stand: () => Textlage;
    /**
     * Text in der gewählten (oder angegebenen) Sprache. Rückfall Englisch, dann Deutsch; ist auch Deutsch unbekannt, kommt der
     * Schlüssel selbst zurück (Programmierfehler, im Test als Fehler erkannt).
     */
    t(namensraum: string, schluessel: string, werte?: IcuWerte, sprache?: string): string;
    /**
     * 0.19.0: Text wie `t`, die Platzhalter `{name}` bleiben für ein späteres Einsetzen stehen. Nur, wenn die deutsche Quelle des Namensraums
     * genau `quelle` lautet: Eine ältere Fassung behält ihren Wortlaut und bekommt keine Übersetzung eines inzwischen anderen Satzes.
     */
    vorlage(namensraum: string, schluessel: string, quelle: string | undefined, sprache?: string): string | undefined;
    /**
     * Ein Text ohne Platzhalter in allen geladenen Sprachen (Quelle, Pakete, eigene Begriffe), ohne Doppelte – z. B. um ein
     * Wort zu erkennen, das in einer beliebigen Sprache gespeichert wurde (Betreff des Vorbelegs in dessen Belegsprache).
     */
    inAllenSprachen(namensraum: string, schluessel: string): string[];
    /** Lücken (fehlende bzw. ungültige Übersetzungen) seit dem Start, ohne Inhalte */
    lueckenListe(): Luecke[];
    private fertig;
    private knoten;
    private luecke;
    private geaendert;
    private benachrichtigen;
}
/** Typgeprüfter Zugriff auf einen Namensraum: `const t = textbereich('kern.belege', de); t('liste.titel', { n })` */
export declare function textbereich<T extends TextTabelle>(namensraum: string, de: T, optionen?: {
    en?: () => Promise<{
        default: TextTabelle;
    } | TextTabelle>;
} | Textschicht, schicht?: Textschicht): ((schluessel: keyof T & string, werte?: IcuWerte, sprache?: string) => string) & {
    namensraum: string;
    schicht: Textschicht;
    alle: (schluessel: keyof T & string) => string[];
};
export type Textbereich<T extends TextTabelle = TextTabelle> = ReturnType<typeof textbereich<T>>;

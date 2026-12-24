/** Kataloge mit Bezeichnungen (Schlüssel → Text) */
export declare const KATALOG_NAMEN: readonly ["artikelGrundarten", "reklamationskategorien", "maschinentypen", "benachrichtigungsarten", "benachrichtigungsKategorien", "etikettenarten", "etikettenquellen", "etikettenStandardvorlagen", "katalogformate", "importarten", "datenuebernahmeZwecke", "geraetearten", "druckzwecke"];
export type KatalogName = (typeof KATALOG_NAMEN)[number];
/** Vorlage einer Qualifikation (wie QualifikationDef des Personalmoduls) */
export interface QualifikationsvorlageBeitrag {
    key: string;
    name: string;
    kategorie: string;
    gueltigkeitMonate: number | null;
    beschreibung: string | null;
}
/** Vorlage eines Bezugswegs (Lieferantenkatalog: „So bekommen Sie die Datei“) */
export interface BezugswegVorlageBeitrag {
    key: string;
    lieferant: string;
    format: string;
    text: string;
}
/**
 * Grundart des Artikelstamms (persistierte Kategorie, steuert Verhalten). Der Core führt branchenneutrale Grundarten;
 * Module steuern weitere bei (z. B. eine Grundart mit Erweiterungsfeld gleichen Namens an `articles`).
 */
export interface ArtikelGrundart {
    schluessel: string;
    label: string;
    /** Vorschlag der Einheit für neue Artikel */
    einheit: string;
    /** Weitere Schreibweisen im Datenimport (z. B. Plural, Abkürzung) */
    synonyme?: string[];
    /** Einheit ist fest (z. B. Preis je Fläche über die Preisliste des Lieferanten) */
    einheitFest?: boolean;
    /** Hinweis am Verkaufspreis im Artikelformular */
    preisHinweis?: string;
    /** Verkaufspreis entsteht in einer Kalkulation des Moduls (Listen zeigen „kalkuliert“) */
    vkKalkuliert?: boolean;
    /**
     * Erweiterungsfeld gleichen Namens an `articles` (Modul): Vorbelegung für neue Artikel (JSON). Die Eingabe übernimmt
     * der Beitrag des Moduls zum Slot `artikel.formular`, die Prüfung der Server-Teil des Moduls.
     */
    entwurf?: Record<string, unknown>;
    /** Modul, das die Grundart beiträgt (gesetzt von der Registry) */
    modul?: string;
}

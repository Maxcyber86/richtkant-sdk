/**
 * Ziele eines Verweises (Konzept 8.2) – Schlüssel = Datensatztyp der Navigation (`ENTITAETEN`, Permalink `/go/<art>/<id>`). Das Leserecht des
 * Betrachters wird je Karte serverseitig geprüft (P3); `schutz` ist die Schutzklasse für Freigaben trotz fehlenden Rechts (8.5).
 */
export declare const CHAT_ZIEL_ARTEN: readonly ["dokument", "beleg", "kunde", "projekt", "einsatz", "artikel", "lieferant", "bestellung", "reklamation", "wissensartikel"];
export type ChatKernZielArt = (typeof CHAT_ZIEL_ARTEN)[number];
export type ChatModulZielArt = `${string}.${string}`;
export type ChatZielArt = ChatKernZielArt | ChatModulZielArt;
export declare const CHAT_MODUL_ZIEL_MUSTER: RegExp;
/** Schutzklassen (aus dem fehlenden Recht); `personal` ist fest gesperrt (nicht einstellbar) */
export declare const CHAT_SCHUTZKLASSEN: readonly ["dokumente", "einkauf", "belege", "kunden", "projekte", "stammdaten", "wissen", "personal"];
export type ChatSchutzklasse = (typeof CHAT_SCHUTZKLASSEN)[number];
/** Karte eines Verweises je Betrachter (P3): ohne Zugriff weder Titel noch Typ */
export interface ChatKarte {
    verweisId: string;
    zugriff: 'ja' | 'freigabe' | 'nein' | 'weg' | 'zurueckgenommen';
    art: ChatZielArt | null;
    /** 0.17.21: Beschriftung der Art bei Zielen aus Modulen (Core-Arten beschriftet die Oberfläche) */
    artLabel?: string;
    titel: string | null;
    nummer: string | null;
    status: string | null;
    /** ein Kennwert, z. B. Betrag (nur mit Preisrecht), Termin oder Ort */
    kennwert: string | null;
    /** Adresse zum Öffnen (Permalink) bzw. null */
    link: string | null;
    freigabe: {
        von: string | null;
        bis: string;
    } | null;
    /** DMS: Fassung zum Zeitpunkt des Teilens bzw. neuere vorhanden */
    neuereFassung?: boolean;
    /** darf die betrachtende Person den Verweis zurücknehmen (sendende Person, Moderation) */
    zuruecknehmbar: boolean;
}

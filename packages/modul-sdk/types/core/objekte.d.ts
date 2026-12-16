/** Objektarten des Core (Oberarten; Modularten erweitern eine von ihnen) */
export declare const OBJEKT_OBERARTEN: readonly ["gebaeude", "geschoss", "raum", "position", "element", "anlage", "bauteil"];
export type ObjektOberart = (typeof OBJEKT_OBERARTEN)[number];
export declare const MERKMAL_TYPEN: readonly ["text", "zahl", "auswahl", "ja_nein"];
export interface MerkmalDefinition {
    schluessel: string;
    label: string;
    typ: (typeof MERKMAL_TYPEN)[number];
    /** Einheit der Zahl (z. B. mm, dB) */
    einheit?: string;
    min?: number;
    max?: number;
    /** Auswahl: stabile Schlüssel mit Anzeigetext */
    optionen?: {
        wert: string;
        label: string;
    }[];
    /** In der Liste als Spalte zeigen (z. B. Türliste) */
    spalte?: boolean;
    /** Gruppe im Formular (z. B. „Anforderungen“) */
    gruppe?: string;
}
export interface ObjektArtDefinition {
    schluessel: string;
    label: string;
    oberart: ObjektOberart;
    /** Erlaubte übergeordnete Objektarten (Schlüssel bzw. Oberarten); leer = nur oberste Ebene */
    eltern: readonly string[];
    /** Darf ohne übergeordnetes Objekt stehen */
    wurzel: boolean;
    merkmale: MerkmalDefinition[];
    /** Element mit Kennung (QR-Etikett, Scan, Typenschild) */
    element: boolean;
    /** Fachmodul der Art (null = Core) */
    modul: string | null;
    /** Belegpositionen dieses Typs werden beim Anlegen aus einem Beleg Elemente dieser Art (z. B. `fenster`) */
    positionstyp?: string;
    buchTitel?: string;
}

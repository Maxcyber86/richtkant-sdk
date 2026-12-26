import type { Customer } from '../lib/types';
/**
 * Kundenauswahl mit Suche nach Name, Nummer oder Telefonnummer. Die getroffene bzw. vorbelegte Auswahl steht
 * immer sichtbar über der Liste, auch wenn der Kunde außerhalb des sichtbaren Listenbereichs liegt.
 */
/** Schlankes Antwortmodell der Kundenauswahl (`GET /customers?felder=auswahl`) */
export type KundeAuswahl = Pick<Customer, 'id' | 'name' | 'kundennummer' | 'ort' | 'typ' | 'email'>;
export declare function CustomerPicker({ value, onChange, allowNone, ohneText, label, herkunft, ausschliessen, vorschlaege, vorschlaegeTitel, onNeu, }: {
    value: string | null;
    /** 0.17.19: das zweite Argument trägt nur das schlanke Auswahlmodell (Name, Nummer, Ort, Art, E-Mail) */
    onChange: (id: string | null, c?: KundeAuswahl) => void;
    allowNone?: boolean;
    /** Text der leeren Auswahl, z. B. „Alle Kunden“ in Filtern */
    ohneText?: string;
    label?: string;
    /** Zusatz zur Auswahl, z. B. „aus der Kalkulation übernommen“ */
    herkunft?: string;
    /** 0.15.0: Kunden, die nicht zur Auswahl stehen (z. B. der eigene Datensatz beim Zusammenführen) */
    ausschliessen?: readonly string[];
    /** 0.15.0: Vorschläge über der Trefferliste (z. B. erkannte Dubletten), solange kein Suchbegriff eingegeben ist */
    vorschlaege?: readonly {
        id: string;
        name: string;
        kundennummer: string;
        ort?: string | null;
        grund?: string;
    }[];
    vorschlaegeTitel?: string;
    /** 0.15.0: Schnellanlage aus der Auswahl; erhält den Suchbegriff als Vorbelegung */
    onNeu?: (suchbegriff: string) => void;
}): import("react").JSX.Element;

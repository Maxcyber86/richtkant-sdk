import type { DbOrTx } from '../../db/client.js';
/**
 * Sperre für Bestellen und Fertigen: offene (nicht freigegebene) Vorbemessungen der Aufträge → 409. Läuft in der Transaktion des Weges unter
 * der gemeinsamen Sperre (Vorgangssperre vor Zeilensperren); eine gleichzeitige Rücksetzung wartet bis zum Ende.
 */
/** Bezug eines Bestell- bzw. Fertigungswegs: Aufträge direkt und Quellen (Beleg, Projekt, Kalkulation eines Moduls, …) */
export interface VorbemessungBezug {
    auftragIds?: readonly (string | null | undefined)[];
    /** Quellen mit Typ und Kennung; Kalkulationen und andere Modulquellen werden über die Positionen der Aufträge (`quelle_id`) aufgelöst */
    quellen?: readonly {
        typ: string;
        id: string | null | undefined;
    }[];
    projektIds?: readonly (string | null | undefined)[];
}
export declare function vorbemessungSperre(tx: DbOrTx, bezug: VorbemessungBezug): Promise<void>;

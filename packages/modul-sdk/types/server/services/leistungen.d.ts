import { type Kalkulationsschema, type Leistung, type LeistungErgebnis } from '../../core/leistungskatalog.js';
import type { DbOrTx } from '../db/client.js';
export declare function schemaLaden(db: DbOrTx, id: string): Promise<Kalkulationsschema & {
    id: string;
    bezeichnung: string;
}>;
export interface RechenErgebnis extends Omit<LeistungErgebnis, 'zeilen' | 'zuschlaege'> {
    zeilen?: LeistungErgebnis['zeilen'];
    zuschlaege?: LeistungErgebnis['zuschlaege'];
    teile?: {
        leistungId: string;
        nummer: string;
        kurztext: string;
        menge: number;
        einheitspreisCent: number;
        ekCent: number;
    }[];
}
/**
 * Leistungen bzw. Pakete je Einheit rechnen (Pakete mit ihren Teilen; Variablen je Aufruf). `mengen` (Kalkulation): Menge je Auftrag – die
 * Lieferantenlisten rechnen dann mit der Summe je Artikel über alle Aufträge (Staffeln, Mindestmenge); ohne `mengen` je Auftrag mit einer Einheit.
 */
export declare function leistungenRechnen(db: DbOrTx, schema: Kalkulationsschema, auftraege: readonly {
    leistungId: string;
    variablen: Record<string, number>;
}[], stichtag: string, o?: {
    mengen?: readonly number[];
    entwuerfe?: ReadonlyMap<string, Leistung>;
}): Promise<{
    ergebnisse: RechenErgebnis[];
    leistungen: Map<string, Leistung>;
}>;

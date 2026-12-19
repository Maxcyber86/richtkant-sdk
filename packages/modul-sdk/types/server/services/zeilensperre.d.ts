import { type PgColumn, type PgTable } from 'drizzle-orm/pg-core';
import type { DbOrTx } from '../db/client.js';
type TabelleMitId = PgTable & {
    id: PgColumn;
};
export type Sperrart = 'update' | 'no key update' | 'share';
/** Zeile in der laufenden Transaktion sperren und ihren aktuellen Stand liefern (undefined, wenn es sie nicht gibt) */
export declare function zeileSperren<T extends TabelleMitId>(tx: DbOrTx, tabelle: T, id: string, art?: Sperrart): Promise<T['$inferSelect'] | undefined>;
/** Arbeit in der übergebenen Transaktion ausführen bzw. eine eigene öffnen (kein Sicherungspunkt bei bereits laufender Transaktion) */
export declare function inTransaktion<T>(db: DbOrTx, arbeit: (tx: DbOrTx) => Promise<T>): Promise<T>;

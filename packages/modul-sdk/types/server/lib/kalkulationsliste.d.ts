import { type SQL } from 'drizzle-orm';
import type { AnyPgColumn } from 'drizzle-orm/pg-core';
import type { KalkulationsSeitenAbfrage } from '../erweiterungen.js';
/**
 * Bedingung „hinter dem Cursor“ und Sortierung für eine Kalkulationsquelle; `suche` liefert die Suchbedingung der Quelle
 * zu einem LIKE-Muster (bereits maskiert), z. B. Nummer, Bezeichnung und Kundenname.
 */
export declare function kalkulationsSeitenSql(spalten: {
    zeit: AnyPgColumn;
    id: AnyPgColumn;
    kundeId: AnyPgColumn;
    isTest: AnyPgColumn;
}, a: Omit<KalkulationsSeitenAbfrage, 'grenze'>, suche?: (muster: string) => SQL): {
    bedingung: SQL | undefined;
    sortierung: SQL[];
};

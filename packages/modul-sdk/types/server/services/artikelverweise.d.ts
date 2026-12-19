import type { DbOrTx } from '../db/client.js';
/** Lesbare Fundstellen (höchstens `limit`); leer = in keinem Modul verwendet */
export declare function artikelModulVerweise(db: DbOrTx, artikelId: string, limit?: number): Promise<string[]>;

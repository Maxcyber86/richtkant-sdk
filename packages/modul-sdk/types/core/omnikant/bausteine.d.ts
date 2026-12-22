import type { z } from 'zod';
export type BausteinWert = number | boolean | string;
export interface OmnikantBaustein {
    name: string;
    /** ganze Zahl ≥ 1; inkompatible Änderung = neue Version, alte bleibt (alte Revisionen rechnen weiter) */
    version: number;
    eingabe: z.ZodType<Record<string, BausteinWert>>;
    ausgabe: z.ZodType<Record<string, BausteinWert>>;
    rechnen(eingabe: Record<string, BausteinWert>): Record<string, BausteinWert>;
}

import type { Ctx } from '../context.js';
export interface EigenerCode {
    art: 'totp' | 'wiederherstellungscode';
    code: string;
}
/**
 * Bestätigung eines Microsoft-Kontos. `faktor`: zweiter Faktor verlangt (sonst genügt die frische Anmeldung als Kennwortersatz).
 * Rückgabe: Art der Bestätigung für das Protokoll.
 */
export declare function microsoftBestaetigen(ctx: Ctx, user: {
    id: string;
    authProvider: string;
    sessionId: string;
    benutzername?: string;
}, 
o: {
    faktor: boolean;
    code?: EigenerCode | null;
    fehl?: (art: string) => Promise<void>;
    frischUndCode?: boolean;
    mfaDerAnmeldung?: boolean;
}): Promise<'entra' | 'eigener_faktor'>;

/** abbestellt = keine SMS; pruefen = mögliche Abmeldung, bis zur Entscheidung ruhen automatische SMS */
export type SmsNummernStand = 'abbestellt' | 'pruefen';
/** Rufnummer eines Kontakts, an die keine oder keine automatischen SMS gehen */
export interface SmsKontaktSperre {
    nummer: string;
    stand: SmsNummernStand;
}

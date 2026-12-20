export type AgeZiel = {
    empfaenger: readonly string[];
} | {
    passphrase: string;
};
/** Puffer verschlüsseln */
export declare function ageVerschluesselnPuffer(klar: Buffer, ziel: AgeZiel): Promise<Buffer>;

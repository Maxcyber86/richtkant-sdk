/**
 * AES-256-GCM: Ergebnis „v1.<iv>.<tag>.<daten>“ in Base64url. 0.17.18 (U18-09): optional zusätzliche authentifizierte Daten (`aad`, z. B. die
 * Kennung des Datensatzes) – ein Chiffrat lässt sich dann nicht unbemerkt einem anderen Datensatz zuordnen; Entschlüsseln nur mit derselben Angabe.
 */
export declare function encrypt(key: Buffer, plain: string, aad?: string): string;
export declare function decrypt(key: Buffer, token: string, aad?: string): string;

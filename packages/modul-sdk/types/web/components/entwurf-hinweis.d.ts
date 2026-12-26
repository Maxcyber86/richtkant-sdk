import type { ServerEntwurf } from '../lib/serverentwurf';
export declare function EntwurfKonfliktHinweis({ entwurf, ohneAbgleich, text, }: {
    entwurf: Pick<ServerEntwurf<unknown>, 'konflikt' | 'verwerfen'>;
    /** 0.19.1: Das Formular führt beim Speichern nicht zusammen, es gilt die letzte Speicherung (z. B. eigene Angaben im Konto) */
    ohneAbgleich?: boolean;
    text?: string;
}): import("react").JSX.Element | null;

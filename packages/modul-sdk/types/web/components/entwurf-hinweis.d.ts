import type { ServerEntwurf } from '../lib/serverentwurf';
export declare function EntwurfKonfliktHinweis({ entwurf, text, }: {
    entwurf: Pick<ServerEntwurf<unknown>, 'konflikt' | 'verwerfen'>;
        text?: string;
}): import("react").JSX.Element | null;

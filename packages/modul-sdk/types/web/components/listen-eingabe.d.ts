import { type ReactNode } from 'react';
export declare function ListenEingabe({ label, werte, onChange, hint, gueltig, disabled, }: {
    label: string;
    werte: readonly string[];
    onChange: (werte: string[]) => void;
    /** Hinweis; erhält die nicht übernommenen Einträge (leer, wenn alle gültig sind) */
    hint?: ReactNode | ((ungueltig: string[]) => ReactNode);
    /** Nur diese Einträge übernehmen (ohne Angabe jeder nicht leere Eintrag) */
    gueltig?: (eintrag: string) => boolean;
    disabled?: boolean;
}): import("react").JSX.Element;

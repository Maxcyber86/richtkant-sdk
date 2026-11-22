import { type ReactNode } from 'react';
import { type AnyFunktionKey } from '../../../core/navigation.js';
import type { HilfeKey } from '../../../core/hilfe/index.js';
export declare function VerlegtHinweis({ funktion, was, einzahl, seit, bis, thema, children, }: {
    funktion: AnyFunktionKey;
    /** Was umgezogen ist, z. B. „Die Virenprüfung“; ohne Angabe „Diese Einstellungen“ */
    was?: string;
    einzahl?: boolean;
    /** Version des Umzugs */
    seit?: string;
    /** Version, ab der der Hinweis entfällt */
    bis?: string;
    /** Hilfeartikel zum Umzug (Fragezeichen am Ende des Hinweises) */
    thema?: HilfeKey;
    children?: ReactNode;
}): import("react").JSX.Element | null;

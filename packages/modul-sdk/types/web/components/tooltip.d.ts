import { type FocusEvent as ReactFocusEvent, type MouseEvent as ReactMouseEvent, type PointerEvent as ReactPointerEvent, type ReactElement } from 'react';
import { type TooltipSeite } from '../lib/tooltip-position';
export type { TooltipSeite } from '../lib/tooltip-position';
export interface TooltipOptionen {
    /** Text der Sprechblase; leer = kein Tooltip */
    text?: string;
    /** Zugänglicher Name des Symbols (z. B. `aria-label`); gleicher Text → keine zusätzliche Beschreibung */
    name?: string;
    /** Beschreibung erzwingen (true) bzw. unterdrücken (false); ohne Angabe nach Vergleich mit `name` */
    beschreibung?: boolean;
    /** Bevorzugte Seite (Standard: unten) */
    seite?: TooltipSeite;
    /** Symbol ist deaktiviert: natives `title` statt Sprechblase */
    deaktiviert?: boolean;
    /** Nur anzeigen, wenn das Element gerade keinen sichtbaren Text zeigt (z. B. Text erst ab Tablet-Breite) */
    nurOhneText?: boolean;
}
export type AnkerProps = {
    ref: (el: HTMLElement | null) => void;
    'data-tooltip-anker'?: string;
    'aria-describedby'?: string;
    title?: string;
    onPointerEnter: (e: ReactPointerEvent<HTMLElement>) => void;
    onPointerLeave: (e: ReactPointerEvent<HTMLElement>) => void;
    onPointerDown: (e: ReactPointerEvent<HTMLElement>) => void;
    onPointerMove: (e: ReactPointerEvent<HTMLElement>) => void;
    onPointerUp: (e: ReactPointerEvent<HTMLElement>) => void;
    onPointerCancel: (e: ReactPointerEvent<HTMLElement>) => void;
    onFocus: (e: ReactFocusEvent<HTMLElement>) => void;
    onBlur: (e: ReactFocusEvent<HTMLElement>) => void;
    onClickCapture: (e: ReactMouseEvent<HTMLElement>) => void;
    onContextMenu: (e: ReactMouseEvent<HTMLElement>) => void;
};
/**
 * Tooltip-Logik für eigene Bausteine (z. B. `IconButton`): `anker` an das bedienbare Element geben, `blase` daneben
 * rendern (Portal, kein zusätzlicher Knoten an Ort und Stelle).
 */
export declare function useTooltip({ text, name, beschreibung, seite, deaktiviert, nurOhneText }: TooltipOptionen): {
    anker: AnkerProps;
    blase: ReactElement | null;
};
/**
 * Tooltip um ein einzelnes bedienbares Element (Knopf, Verweis, Symbol mit Bedeutung). Das Element behält Aufbau und
 * Layout; Ereignisse und `ref` werden ergänzt. Beispiel:
 * `<Tooltip text="Kundenansicht: blendet Preise und interne Bereiche aus"><button aria-label="Kundenansicht">…</button></Tooltip>`
 */
export declare function Tooltip({ text, children, beschreibung, seite, nurOhneText, }: {
    text: string | undefined;
    children: ReactElement;
    beschreibung?: boolean;
    seite?: TooltipSeite;
    nurOhneText?: boolean;
}): import("react").JSX.Element;

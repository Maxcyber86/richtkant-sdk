interface Gruppe {
    querySelectorAll(auswahl: string): Iterable<unknown>;
    hasAttribute(name: string): boolean;
    ownerDocument: {
        activeElement: unknown;
    };
}
export interface Tastendruck {
    key: string;
    altKey: boolean;
    ctrlKey: boolean;
    metaKey: boolean;
    currentTarget: Gruppe;
    preventDefault(): void;
    stopPropagation(): void;
}
/** Rovierender Tabindex: die gewählte Option, ohne gültige Wahl die erste */
export declare function radioTabIndex(index: number, gewaehlt: number): 0 | -1;
/**
 * Tastenbehandlung einer Radiogruppe (an das Element mit `role="radiogroup"` hängen). Die Optionen sind Elemente mit
 * `role="radio"` (bzw. native Optionsfelder); die Wahl erfolgt über ihren Klick, damit jede Option nur einen Weg zur Wahl hat.
 */
export declare function radioTasten(e: Tastendruck): void;
/**
 * Tastenbehandlung eines Menüs (`role="menu"` mit `role="menuitem"`): Pfeiltasten, Pos1/Ende; Esc ruft `schliessen`
 * (Fokus zurück zum Menüknopf ist Aufgabe des Aufrufers), Tab schließt ohne Fokusrückgabe. Vorbild: `AktionsMenue`.
 */
export declare function menueTasten(e: Tastendruck, schliessen: (fokusZurueck: boolean) => void): void;
/**
 * Trefferlisten mit `role="listbox"`, deren Optionen Knöpfe sind (Suchauswahl Kunde/Artikel): Jede Option bleibt mit der
 * Tabulatortaste erreichbar und wird mit Eingabe bzw. Leertaste gewählt; zusätzlich wechseln Pfeil auf/ab, Pos1 und Ende
 * zwischen den Optionen, wie es Bildschirmleser bei einer Liste erwarten (ohne Umlauf).
 */
export declare function optionTasten(e: Tastendruck): void;
export declare function sperrAttribute(busy: boolean | undefined, disabled?: boolean): {
    'aria-disabled'?: true;
    'aria-busy'?: true;
};

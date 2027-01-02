import { type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactElement, type ReactNode, type SelectHTMLAttributes } from 'react';
import { type AnyFunktionKey } from '../../core/navigation.js';
import { type AbfrageLage } from '../lib/ladestand';
import { type FormularGueltigkeit } from '../lib/zahleingabe';
export { Tooltip, useTooltip, type TooltipSeite } from './tooltip';
export { ladefehler } from '../lib/ladestand';
export declare function cx(...parts: (string | false | null | undefined)[]): string;
type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
export declare function buttonClass(variant?: Variant, size?: 'sm' | 'md', extra?: string): string;
interface KnopfOffen {
    /**
     * Noch nicht ausführbar: Der Knopf bleibt bedienbar. `true`: Die Pflichtfelder (`required`, `mindestens`, `fehlt`, Baustein `Pflicht`) zeigen
     * beim Drücken, was fehlt. Text: Hinweis neben dem Knopf nach dem Drücken, wenn im selben
     * Formular kein Feld mehr etwas vermisst.
     */
    offen?: boolean | string | null;
    /** Fehlendes Recht oder unpassender Stand: Der Grund steht von Anfang an neben dem Knopf */
    grund?: string | null | false;
}
/** Hinweise für `offen`, die viele Formulare brauchen */
export declare const nichtsGeaendert: () => string;
export declare const nichtsGewaehlt: () => string;
export declare const dateiFehlt: () => string;
export declare const vorschauFehlt: () => string;
export declare const vorschauMitFehlern: () => string;
export declare const nurMitVerbindung: () => string;
export declare const rechtFehlt: () => string;
export declare const Button: import("react").ForwardRefExoticComponent<ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: Variant;
    size?: "sm" | "md";
    busy?: boolean;
    icon?: ReactNode; /** 0.13.1: Erklärung als Tooltip (statt nativem `title`) */
    tooltip?: string; /** Schließt das Fenster ohne zu speichern: fragt vorher nach, wenn etwas eingegeben ist. Nur nötig, wenn `onClick` nicht dieselbe Funktion ist wie `onClose` des Dialogs */
    schliesst?: boolean;
} & KnopfOffen & import("react").RefAttributes<HTMLButtonElement>>;
/**
 * Knopf nur mit Symbol. `label` ist der zugängliche Name und zugleich der Tooltip (0.13.1: gestaltet wie das Symbol
 * „Kundenansicht“, bei Hover, Tastaturfokus und langem Druck). `tooltip` (bzw. `title`) ergänzt eine kurze Erklärung.
 */
export declare const IconButton: import("react").ForwardRefExoticComponent<ButtonHTMLAttributes<HTMLButtonElement> & {
    label: string;
    tooltip?: string;
} & import("react").RefAttributes<HTMLButtonElement>>;
/** `feld`: Pfad in der Eingabe der Schnittstelle (z. B. `rechnungEmail`); das Formular ordnet Fehler darüber zu (components/feldfehler.tsx) */
type MitFeld = {
    feld?: string;
};
/** Pflichtangabe: `required` verlangt eine Angabe, `mindestens` die kleinste Zahl der Zeichen, `fehlt` sagt es das Formular selbst (Text: eigene Meldung) */
type MitPflicht = {
    mindestens?: number;
    fehlt?: boolean | string | null;
};
/**
 * Pflichtangabe ohne TextInput, SelectInput oder NumberInput: Textfeld, Auswahlbaustein, Häkchen. Umschließt genau ein Element und liest
 * dessen `value` bzw. `checked`; sonst nennt `fehlt` die Bedingung.
 */
export declare function Pflicht({ children, mindestens, fehlt, className, 'aria-describedby': beschrieben }: MitPflicht & {
    children: ReactElement;
    className?: string;
    'aria-describedby'?: string;
}): import("react").JSX.Element;
export declare function Field({ label, hint, error, children, className, htmlFor, hinweisId: hinweisIdVorgabe }: {
    label: string;
    hint?: ReactNode;
    error?: string | null;
    children: ReactNode;
    className?: string;
    htmlFor?: string;
    hinweisId?: string;
}): import("react").JSX.Element;
export declare const TextInput: import("react").ForwardRefExoticComponent<InputHTMLAttributes<HTMLInputElement> & {
    label?: string;
    hint?: ReactNode;
    error?: string | null;
} & MitFeld & MitPflicht & import("react").RefAttributes<HTMLInputElement>>;
export declare function SelectInput({ label, hint, error: eigener, feld, className, id, children, busy, onChange, mindestens, fehlt, ...rest }: SelectHTMLAttributes<HTMLSelectElement> & {
    label?: string;
    hint?: ReactNode;
    error?: string | null;
    busy?: boolean;
} & MitFeld & MitPflicht): import("react").JSX.Element;
/** Zahleneingabe mit deutschem Dezimalkomma. Liefert null bei leerer Eingabe. */
export declare function NumberInput({ label, value, onChange, unit, digits, min, max, hint, className, id, disabled, placeholder, required, fixed, ariaLabel, onScanCode, error: eigener, feld, fehlt, }: MitFeld & {
    /** Pflichtangabe mit eigener Bedingung, z. B. `fehlt={!(menge > 0)}` */
    fehlt?: boolean | string | null;
    error?: string | null;
    /** Zugänglicher Name, wenn keine sichtbare Beschriftung vorhanden ist */
    ariaLabel?: string;
    /**
     * 0.16.9: Mengenfeld an einer Scan-Erfassungsstelle – landet die Eingabe eines Tastatur-Scanners (GTIN) im Feld, bleibt
     * die Menge unverändert und der Code geht an diese Funktion (z. B. wie ein Scan im Scanfeld).
     */
    onScanCode?: (code: string) => void;
    /** Nachkommastellen immer anzeigen (z. B. Geldbeträge) */
    fixed?: boolean;
    label?: string;
    value: number | null | undefined;
    onChange: (v: number | null) => void;
    unit?: string;
    digits?: number;
    min?: number;
    max?: number;
    hint?: ReactNode;
    className?: string;
    id?: string;
    disabled?: boolean;
    placeholder?: string;
    required?: boolean;
}): import("react").JSX.Element;
export declare function Checkbox({ label, checked, onChange, hint, disabled, busy, beschriebenVon, }: {
    label: ReactNode;
    checked: boolean;
    onChange: (v: boolean) => void;
    hint?: ReactNode;
    disabled?: boolean;
    /** 0.16.13: Aktion läuft – fokussierbar, keine Änderung */
    busy?: boolean;
    /** 0.17.7 (Nachtrag Korrekturrunde 2): Kennung einer sichtbaren Erklärung außerhalb der Beschriftung (aria-describedby) */
    beschriebenVon?: string;
}): import("react").JSX.Element;
/** Ein-/Aus-Schalter (WAI-ARIA switch); Beschriftung als zugänglicher Name */
export declare function Switch({ checked, onChange, label, disabled, title, id, ohneTooltip, busy, }: {
    checked: boolean;
    onChange: (v: boolean) => void;
    label: string;
    disabled?: boolean;
    title?: string;
    id?: string;
    /** Beschriftung steht sichtbar daneben (z. B. SchalterFeld): kein Tooltip mit demselben Text */
    ohneTooltip?: boolean;
    /** 0.16.13: Aktion läuft – der Schalter bleibt fokussierbar und schaltet nicht */
    busy?: boolean;
}): import("react").JSX.Element;
/** Schalter mit sichtbarer Beschriftung (Klick auf den Text schaltet ebenfalls) */
export declare function SchalterFeld({ label, sichtbar, hint, checked, onChange, disabled, busy, }: {
    label: string;
    sichtbar?: ReactNode;
    hint?: ReactNode;
    checked: boolean;
    onChange: (v: boolean) => void;
    disabled?: boolean;
    busy?: boolean;
}): import("react").JSX.Element;
export declare function Segmented<T extends string>({ value, onChange, options, label, disabled }: {
    value: T;
    onChange: (v: T) => void;
    options: {
        value: T;
        label: ReactNode;
        title?: string;
    }[];
    label: string;
    disabled?: boolean;
}): import("react").JSX.Element;
/** Eintrag im Aktionsmenü: Handlung (`onClick`) oder Verweis (`href`, Pfad der Anwendung) */
export interface AktionsEintrag {
    label: string;
    icon?: ReactNode;
    onClick?: () => void;
    href?: string;
    danger?: boolean;
    disabled?: boolean;
    hidden?: boolean;
}
/**
 * 0.15.0 (VT-19): Überlaufmenü „Weitere Aktionen“ für seltenere Aktionen, vor allem in Kopfzeilen auf dem Smartphone. Bedienung wie das
 * Benutzermenü: Pfeiltasten, Pos1/Ende, Esc (Fokus zurück zum Knopf), Tab bzw. Klick außerhalb schließt.
 */
export declare function AktionsMenue({ label, eintraege, className, nurSymbol }: {
    label?: string;
    eintraege: AktionsEintrag[];
    className?: string; /** 0.17.20: nur das Symbol „⋯“ (Name als Beschriftung für Screenreader), z. B. je Zeile im Chat */
    nurSymbol?: boolean;
}): import("react").JSX.Element | null;
export declare function Badge({ tone, children }: {
    tone?: 'neutral' | 'float' | 'info' | 'warn' | 'err' | 'test';
    children: ReactNode;
}): import("react").JSX.Element;
export declare function TestBadge({ show }: {
    show: boolean;
}): import("react").JSX.Element | null;
export declare function Spinner({ label }: {
    label?: string;
}): import("react").JSX.Element | null;
/**
 * Zustand einer Abfrage ohne Daten: bei Fehlern (z. B. fehlender Berechtigung) die Meldung statt eines
 * endlosen Ladezustands (mit „Erneut versuchen“, wenn die Abfrage `refetch` mitbringt); ohne Verbindung zum
 * Server ein Hinweis statt Dauer-Laden; ist die Abfrage abgeschaltet und lädt nicht, die Leermeldung.
 * Nur einsetzen, solange keine Daten vorliegen: sonst stünde der Ladehinweis dauerhaft neben den Daten.
 */
export declare function AbfrageZustand({ abfrage, leer, nichtGefunden, }: {
    abfrage: AbfrageLage;
    leer?: ReactNode;
    /** Meldung, wenn der Datensatz nicht (mehr) vorhanden ist (nur bei Status 404; andere Fehler als Ladefehler) */
    nichtGefunden?: ReactNode;
}): import("react").JSX.Element | null;
/**
 * Fehlerzustand einer Abfrage mit Meldung und „Erneut versuchen“ (statt endlosem Laden oder irreführender Leer- bzw. Nullwerte).
 * Der Knopf lädt auch die übrigen gescheiterten Abfragen der Seite neu: Fallen Kennzahlen und Liste zusammen aus, genügt ein Klick.
 */
export declare function AbfrageFehler({ fehler, erneut, titel }: {
    fehler: unknown;
    erneut?: () => void;
    titel?: string;
}): import("react").JSX.Element;
/** Seitentitel nur für Vorleseprogramme, wo der sichtbare Kopf am Telefon dem nächsten Schritt Platz macht */
export declare const TitelNurVorgelesen: ({ children, className }: {
    children: ReactNode;
    className?: string;
}) => import("react").JSX.Element;
export declare function PageHeader({ title, funktion, description, actions, hilfe, kompaktMobil }: {
    title?: string;
    funktion?: AnyFunktionKey;
    description?: ReactNode;
    actions?: ReactNode;
    hilfe?: boolean;
    kompaktMobil?: boolean;
}): import("react").JSX.Element;
/** Kopf einer Detailseite mit Rückweg zur Liste, Kennzeichen, Kurzangaben und Aktionen */
export declare function DetailHeader({ back, title, badges, sub, actions }: {
    back: {
        to: string;
        label: string;
    };
    title: ReactNode;
    badges?: ReactNode;
    sub?: ReactNode;
    actions?: ReactNode;
}): import("react").JSX.Element;
export declare function EmptyState({ title, children, action, abfrage }: {
    title: string;
    children?: ReactNode;
    action?: ReactNode;
    abfrage?: AbfrageLage;
    ohneAbfrage?: true;
}): import("react").JSX.Element | null;
/**
 * Leerhinweis innerhalb einer Liste oder Kachel (z. B. „Keine offenen Anträge.“): nur nach erfolgreicher, leerer Antwort.
 * Fehlen die Daten der Seite wegen eines Ladefehlers, bleibt er aus; den Hinweis zeigt die Seitenhülle (0.12.2 UX-02).
 */
export declare function Leerhinweis({ children, abfrage }: {
    children: ReactNode;
    abfrage?: AbfrageLage;
}): import("react").JSX.Element | null;
/**
 * Hinweis im Seitenfluss. Der Ton „err“ wird sofort vorgelesen (role="alert") und ist für Meldungen auf eine Eingabe oder Aktion gedacht.
 * `bleibend` (0.19.0): gespeicherter Zustand, der bei jedem Öffnen der Seite dasteht (abgelehnt, storniert, gesperrt, letzter Fehler) –
 * gleiche Darstellung, aber in Lesereihenfolge vorgelesen statt als Unterbrechung.
 */
export declare function Notice({ tone, children, title, bleibend }: {
    tone: 'info' | 'warn' | 'err' | 'ok';
    title?: string;
    bleibend?: boolean;
    children: ReactNode;
}): import("react").JSX.Element;
/**
 * 0.16.11 (F-02): Gültigkeit der Felder eines Dialogs. `NumberInput` meldet ungültige Eingaben an; der Dialog schickt dann
 * nicht ab (Enter bzw. Absendeknopf), sondern setzt den Fokus auf das erste ungültige Feld (seine Meldung ist verknüpft).
 */
interface FormularKontextWert {
    gueltigkeit: FormularGueltigkeit;
    anhalten: () => void;
    /** Formular mit Fehlerzusammenfassung (components/feldfehler.tsx): übernimmt das Anhalten und zeigt alle Fehler */
    uebernahme: {
        current: (() => void) | null;
    };
    /** Dialog: Hauptaktion in der Fußzeile übernimmt; Bereich (Seite): jede Hauptaktion `primary` übernimmt */
    art: 'dialog' | 'bereich';
}
export declare const useFormular: () => FormularKontextWert | null;
/**
 * Gültigkeit für Formulare außerhalb von Dialogen: Ungültige Zahlenfelder halten jede Hauptaktion (`primary`, z. B.
 * „Speichern“) bzw. jeden Absendeknopf im Bereich an. Die Anwendung schließt jede Seite darin ein (AppShell); Dialoge bilden
 * darin einen eigenen Bereich.
 */
export declare function FormularGueltigkeitsBereich({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
/**
 * Dialog. Mit `onSubmit` sind Inhalt und Fußzeile ein Formular: Enter in einem einzeiligen Feld löst den Knopf mit
 * `type="submit"` aus (0.15.0, UX-Prozesstest), Esc schließt wie bisher. Solange die Hauptaktion läuft (`busy`), bleibt der
 * Dialog offen (0.18.6).
 */
export declare function Dialog({ open, onClose, title, children, footer, width, onSubmit, seite, rueckfrage, feldfokus, bereich, eigeneRueckfrage, geaendert, }: {
    open: boolean;
    /**
     * Schließen ohne zu speichern. 0.19.29 (M1437): Hat die Person etwas eingegeben, fragt der Dialog vorher nach, bei Esc, „Schließen“, einem
     * Verweis im Dialog und jedem Knopf mit derselben Funktion (sonst `schliesst` am Knopf). Suchfelder zählen nicht.
     */
    onClose: () => void;
    title: string;
    children: ReactNode;
    footer?: ReactNode;
    width?: number;
    /** Der Dialog sichert seine Eingaben auf dem Gerät, in diesem Bereich (lib/geraeteentwurf.ts, lib/sitzung-fortsetzen.ts) */
    bereich?: 'eingaben';
    onSubmit?: () => void;
    seite?: boolean;
    /** Rückfrage zu einem Schritt der Fläche darunter (lib/verlorene-antwort.ts) */
    rueckfrage?: boolean;
    /** Auch mit dem Finger das Feld fokussieren: nur wenn die Person genau dieses Feld angetippt hat (Suche) */
    feldfokus?: boolean;
    /** Der Aufrufer fragt vor dem Schließen selbst nach (`useVerwerfenRueckfrage`) oder es gibt nichts zu verlieren (sofort gespeichert, reine Auswahl) */
    eigeneRueckfrage?: boolean;
    /** Geändert, auch wenn es an keinem Feld abzulesen ist (Empfänger als Marke, gewählte Einträge) */
    geaendert?: boolean;
}): import("react").JSX.Element;
export declare function ConfirmDialog({ open, title, children, confirmLabel, cancelLabel, onConfirm, onClose, busy, danger, offen, gesperrt, zusatz, }: {
    open: boolean;
    title: string;
    children: ReactNode;
    confirmLabel: string;
    /** Beschriftung zum Schließen der Rückfrage, wenn „Abbrechen“ neben dem Dialog dahinter mehrdeutig wäre */
    cancelLabel?: string;
    onConfirm: () => void;
    onClose: () => void;
    busy?: boolean;
    danger?: boolean;
    /** Bestätigen erst möglich, wenn die Angaben im Dialog vollständig sind; beim Drücken steht dort, was fehlt (wie `offen` am Knopf) */
    offen?: boolean | string | null;
    /** @deprecated Seit 0.19.23 `offen`; bleibt für Module, die gegen einen älteren Stand des SDK gebaut sind, und wirkt gleich */
    gesperrt?: boolean;
    /** Dritte Antwort zwischen „Abbrechen“ und Bestätigen */
    zusatz?: ReactNode;
}): import("react").JSX.Element;
interface Toast {
    id: number;
    /** 0.17.14 (Restpunkt 0.17.13): `warn` = Hinweis (z. B. abweichende Einheit), nicht rot wie ein Fehler */
    tone: 'ok' | 'warn' | 'err';
    text: string;
    /** Anzahl gleicher Meldungen, die zusammengefasst wurden */
    anzahl: number;
    /** 0.17.20 (Chat-Verwaltung): eine Aktion zur Meldung, z. B. „Rückgängig“; die Meldung bleibt dann `dauerMs` sichtbar (Vorgabe 8 s) */
    aktion?: ToastAktion;
    /** Hinweis zu etwas, das noch läuft: bleibt, bis `ERLEDIGT_EREIGNIS` ihn beendet */
    stehend?: boolean;
}
type ToastZusatz = ToastAktion | {
    stehend: true;
};
export interface ToastAktion {
    label: string;
    onClick: () => void;
    dauerMs?: number;
    /** wird aufgerufen, wenn die Meldung ohne Aktion endet (Zeitablauf, Schließen) – z. B. verzögertes Ausführen nach „Rückgängig“-Frist */
    onEnde?: () => void;
    /** Die Aktion wirkt nur auf dieser Seite: Die Meldung verschwindet mit dem Seitenwechsel */
    nurHier?: boolean;
}
/** `window`-Ereignis beim Wechsel der Seite (app.tsx) */
export declare const SEITENWECHSEL_EREIGNIS = "rk-seitenwechsel";
export declare const useToast: () => (tone: Toast["tone"], text: string, aktion?: ToastZusatz) => void;
/** Offene Meldungen schließen, wenn der neue Stand sie überholt (z. B. Ablehnung, danach Erfolg auf anderem Weg) */
export declare const useMeldungenSchliessen: () => () => void;
/** Schließt alle Meldungen, sobald `kundeSieht` gilt: Sie liegen über jedem Dialog und sind für das Team geschrieben, nicht für den Kunden */
export declare function useMeldungenRaeumen(kundeSieht: boolean): void;
/**
 * Seitlich rollender Bereich mit Schatten an den Rändern, hinter denen noch Inhalt liegt (styles.css, `.rk-rollrand`). Beim Rollen wird
 * nur gelesen; geschrieben wird allein beim Erreichen oder Verlassen eines Rands, ohne neues Zeichnen durch React.
 */
export declare function RollRand({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
export declare function Table({ children, className }: {
    children: ReactNode; /** 0.13.1: z. B. `table-fixed` für stabile Spaltenbreiten */
    className?: string;
}): import("react").JSX.Element;

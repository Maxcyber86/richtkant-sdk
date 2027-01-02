export interface SignaturePadHandle {
    leeren: () => void;
    rueckgaengig: () => void;
    /** Zugeschnittenes PNG (transparenter Hintergrund) oder null, wenn keine gültige Unterschrift vorliegt */
    alsPng: () => string | null;
}
/**
 * `pflicht`: Drückt jemand die Hauptaktion ohne Unterschrift, steht die Meldung unter dem Feld und die Seite springt dorthin (Text: eigene
 * Meldung). Beim Einblenden meldet das Feld „leer“, damit eine frühere Zeichnung nicht weiter als Unterschrift zählt.
 */
export declare const SignaturePad: import("react").ForwardRefExoticComponent<{
    onChange: (gueltig: boolean) => void;
    label?: string;
    pflicht?: boolean | string;
} & import("react").RefAttributes<SignaturePadHandle>>;

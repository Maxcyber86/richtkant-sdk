export interface SignaturePadHandle {
    leeren: () => void;
    rueckgaengig: () => void;
    /** Zugeschnittenes PNG (transparenter Hintergrund) oder null, wenn keine gültige Unterschrift vorliegt */
    alsPng: () => string | null;
}
export declare const SignaturePad: import("react").ForwardRefExoticComponent<{
    onChange: (gueltig: boolean) => void;
    label?: string;
} & import("react").RefAttributes<SignaturePadHandle>>;

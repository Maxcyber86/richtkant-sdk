import type { OmnikantDefinitionEingabe } from './definition.js';
export interface OmnikantProduktBeitrag {
    /** Definition im Format `omnikant-definition/1`; `kopf.modul` = Modulschlüssel, `kopf.schluessel` beginnt mit `<modul>.` */
    definition: OmnikantDefinitionEingabe;
    funktion?: string;
    /** zusätzliches Recht des Moduls zum Konfigurieren (neben `omnikant.konfigurieren`) */
    recht?: string;
}
export interface OmnikantMaterialBeitrag {
    /** `<modul>.<name>` bzw. Name ohne Punkt für Materialien des Core */
    schluessel: string;
    /** Anzeigetext (Textschicht des Moduls) */
    readonly titel: string;
    /** sRGB hexadezimal */
    farbe: string;
    rauheit: number;
    metallanteil: number;
    transparenz: number;
    /** Referenzmodell (Medienablage, glTF) mit Herkunft und Lizenzvermerk; Hüllmaße in mm */
    modell?: {
        datei: string;
        herkunft: string;
        lizenz: string;
        breite: number;
        hoehe: number;
        tiefe: number;
    };
}

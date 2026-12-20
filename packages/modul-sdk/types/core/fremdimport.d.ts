import { z } from 'zod';
export declare const FREMDIMPORT_GRENZEN: {
    readonly bytes: number;
    readonly positionen: 2000;
    readonly teileJePosition: 500;
    readonly teileGesamt: 20000;
    readonly profile: 100;
};
export declare const FREMDIMPORT_FORMATE: readonly ["csv", "json"];
export declare const importprofilZuordnungSchema: z.ZodObject<{
    trenner: z.ZodDefault<z.ZodEnum<{
        ",": ",";
        ";": ";";
        "\t": "\t";
    }>>;
    dezimal: z.ZodDefault<z.ZodEnum<{
        ",": ",";
        ".": ".";
    }>>;
    spalten: z.ZodObject<{
        quelle: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        typ: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        pos: z.ZodString;
        bezeichnung: z.ZodString;
        menge: z.ZodString;
        einheit: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        preis: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        artikelnummer: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>;
    typPosition: z.ZodDefault<z.ZodString>;
    preisInEuro: z.ZodDefault<z.ZodBoolean>;
}, z.core.$strip>;
export type ImportprofilZuordnung = z.infer<typeof importprofilZuordnungSchema>;
export declare const importprofilSchema: z.ZodObject<{
    schluessel: z.ZodString;
    name: z.ZodString;
    quelle: z.ZodString;
    format: z.ZodEnum<{
        csv: "csv";
        json: "json";
    }>;
    zuordnung: z.ZodObject<{
        trenner: z.ZodDefault<z.ZodEnum<{
            ",": ",";
            ";": ";";
            "\t": "\t";
        }>>;
        dezimal: z.ZodDefault<z.ZodEnum<{
            ",": ",";
            ".": ".";
        }>>;
        spalten: z.ZodObject<{
            quelle: z.ZodDefault<z.ZodNullable<z.ZodString>>;
            typ: z.ZodDefault<z.ZodNullable<z.ZodString>>;
            pos: z.ZodString;
            bezeichnung: z.ZodString;
            menge: z.ZodString;
            einheit: z.ZodDefault<z.ZodNullable<z.ZodString>>;
            preis: z.ZodDefault<z.ZodNullable<z.ZodString>>;
            artikelnummer: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>;
        typPosition: z.ZodDefault<z.ZodString>;
        preisInEuro: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>;
    aktiv: z.ZodDefault<z.ZodBoolean>;
}, z.core.$strip>;
export type ImportprofilEingabe = z.infer<typeof importprofilSchema>;
export interface FremdTeil {
    bezeichnung: string;
    menge: number;
    einheit: string;
    artikelnummer: string | null;
}
export interface FremdPosition {
    pos: string;
    bezeichnung: string;
    menge: number;
    einheit: string;
    preisCent: number | null;
    teile: FremdTeil[];
}
export interface FremdInhalt {
    quelle: string | null;
    positionen: FremdPosition[];
}
/** Datei nach Profil lesen (rein); Fehler je Zeile, höchstens 100 */
export declare function fremdimportLesen(format: (typeof FREMDIMPORT_FORMATE)[number], z0: ImportprofilZuordnung, text: string): {
    inhalt: FremdInhalt;
    fehler: string[];
};
export interface FremdUnterschiede {
    neu: string[];
    entfallen: string[];
    geaendert: {
        pos: string;
        felder: string[];
    }[];
    unveraendert: number;
}
/** Unterschiede zweier Stände derselben Quelle je Positionsnummer (Felder und Stückliste) */
export declare function fremdimportVergleich(alt: FremdInhalt, neu: FremdInhalt): FremdUnterschiede;

import { z } from 'zod';
/**
 * Regel einer Datenart (reine Daten). Der Server ergänzt Rückrufe (Kandidaten, Aktion, Speicherbedarf, Hinweis) und den Weg zur
 * gespeicherten Frist; die Oberfläche zeigt diese Angaben unverändert an.
 */
export declare const datenartRegelSchema: z.ZodObject<{
    schluessel: z.ZodString;
    bezeichnung: z.ZodString;
    bereich: z.ZodString;
    beschreibung: z.ZodString;
    ausloeser: z.ZodString;
    aktion: z.ZodEnum<{
        keine: "keine";
        loeschen: "loeschen";
        archivieren: "archivieren";
        vorschlag: "vorschlag";
        anonymisieren: "anonymisieren";
        rohdaten_leeren: "rohdaten_leeren";
    }>;
    einheit: z.ZodEnum<{
        tage: "tage";
        jahre: "jahre";
        monate: "monate";
    }>;
    standard: z.ZodNumber;
    mindest: z.ZodNumber;
    hoechst: z.ZodNumber;
    mindestGrund: z.ZodDefault<z.ZodString>;
    anpassbar: z.ZodBoolean;
    steuerrelevant: z.ZodBoolean;
    personenbezogen: z.ZodBoolean;
    rechtsgrundlage: z.ZodString;
    modul: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    vorbereitet: z.ZodDefault<z.ZodBoolean>;
    hinweisTage: z.ZodDefault<z.ZodNumber>;
    fristHinweis: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    funktion: z.ZodDefault<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
export type DatenartRegel = z.infer<typeof datenartRegelSchema>;
export type DatenartRegelEingabe = z.input<typeof datenartRegelSchema>;

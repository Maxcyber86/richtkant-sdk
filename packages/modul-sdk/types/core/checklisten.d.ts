import { z } from 'zod';
export declare const checklistenAntwortenSchema: z.ZodRecord<z.ZodString, z.ZodObject<{
    frist: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    zeilen: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        objektId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        bezeichnung: z.ZodString;
        werte: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodObject<{
            bewertung: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                io: "io";
                nio: "nio";
                nicht_geprueft: "nicht_geprueft";
            }>>>;
            wertZusatz: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                groesser: "groesser";
                kleiner: "kleiner";
            }>>>;
            ja: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            entfaellt: z.ZodOptional<z.ZodBoolean>;
            auswahl: z.ZodOptional<z.ZodArray<z.ZodString>>;
            wert: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            text: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            bemerkung: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>>>;
    }, z.core.$strip>>>;
    ja: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    entfaellt: z.ZodOptional<z.ZodBoolean>;
    auswahl: z.ZodOptional<z.ZodArray<z.ZodString>>;
    wert: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    wertQuelle: z.ZodOptional<z.ZodEnum<{
        import: "import";
        hand: "hand";
        tastatur: "tastatur";
        bluetooth: "bluetooth";
    }>>;
    text: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    bemerkung: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    fotos: z.ZodOptional<z.ZodArray<z.ZodString>>;
    neueFotos: z.ZodOptional<z.ZodArray<z.ZodObject<{
        inhalt: z.ZodString;
        mime: z.ZodEnum<{
            "image/jpeg": "image/jpeg";
            "image/png": "image/png";
            "image/webp": "image/webp";
        }>;
        dateiname: z.ZodString;
    }, z.core.$strip>>>;
    unterschrift: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        dmsId: z.ZodString;
        name: z.ZodString;
        am: z.ZodString;
    }, z.core.$strip>>>;
    neueUnterschrift: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        bild: z.ZodString;
        name: z.ZodString;
    }, z.core.$strip>>>;
    bewertung: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        io: "io";
        nio: "nio";
        nicht_geprueft: "nicht_geprueft";
    }>>>;
    wertZusatz: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        groesser: "groesser";
        kleiner: "kleiner";
    }>>>;
}, z.core.$strip>>;
export type ChecklistenAntworten = z.infer<typeof checklistenAntwortenSchema>;
export interface OffenerGrenzwert {
    feld: string;
    /** Spalte der Messreihe */
    spalte: string | null;
    /** Stelle in `regeln`; null = allgemeiner Grenzwert */
    regel: number | null;
    titel: string;
    einheit: string;
    seite: 'min' | 'max';
    /** Bedingungen (Auswahlfeld und gewählte Antworten) */
    bedingungen: {
        feld: string;
        optionen: string[];
    }[];
    wert: number | null;
    quelle: string | null;
    /** Zahl und Quelle vollständig */
    vollstaendig: boolean;
}

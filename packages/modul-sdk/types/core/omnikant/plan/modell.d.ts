import { z } from 'zod';
import { type SegmentKontur } from '../geometrie/kontur.js';
export declare const ebeneSchema: z.ZodObject<{
    id: z.ZodString;
    bezeichnung: z.ZodString;
    sichtbar: z.ZodDefault<z.ZodBoolean>;
    gesperrt: z.ZodDefault<z.ZodBoolean>;
    farbe: z.ZodDefault<z.ZodEnum<{
        linie: "linie";
        linie2: "linie2";
        akzent: "akzent";
    }>>;
}, z.core.$strict>;
export declare const planSchema: z.ZodObject<{
    format: z.ZodDefault<z.ZodLiteral<"omnikant.plan">>;
    version: z.ZodDefault<z.ZodLiteral<1>>;
    bezeichnung: z.ZodString;
    planart: z.ZodDefault<z.ZodString>;
    geschosse: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        bezeichnung: z.ZodString;
        hoehe: z.ZodDefault<z.ZodNumber>;
        raumhoehe: z.ZodDefault<z.ZodNumber>;
        unterlage: z.ZodDefault<z.ZodNullable<z.ZodObject<{
            dokumentId: z.ZodString;
            seite: z.ZodDefault<z.ZodNumber>;
            mmJeEinheit: z.ZodNumber;
            x: z.ZodDefault<z.ZodNumber>;
            y: z.ZodDefault<z.ZodNumber>;
            drehung: z.ZodDefault<z.ZodNumber>;
            deckkraft: z.ZodDefault<z.ZodNumber>;
        }, z.core.$strict>>>;
    }, z.core.$strict>>;
    raeume: z.ZodDefault<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        geschoss: z.ZodString;
        nummer: z.ZodDefault<z.ZodString>;
        bezeichnung: z.ZodString;
        nutzung: z.ZodDefault<z.ZodString>;
        hoehe: z.ZodNumber;
        kontur: z.ZodType<SegmentKontur>;
        schraegen: z.ZodDefault<z.ZodArray<z.ZodObject<{
            kante: z.ZodString;
            kniestock: z.ZodNumber;
            neigung: z.ZodNumber;
        }, z.core.$strict>>>;
        merkmale: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>;
    }, z.core.$strict>>>;
    waende: z.ZodDefault<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        geschoss: z.ZodString;
        von: z.ZodObject<{
            x: z.ZodNumber;
            y: z.ZodNumber;
        }, z.core.$strict>;
        bis: z.ZodObject<{
            x: z.ZodNumber;
            y: z.ZodNumber;
        }, z.core.$strict>;
        dicke: z.ZodNumber;
        hoehe: z.ZodNumber;
        art: z.ZodDefault<z.ZodEnum<{
            innen: "innen";
            aussen: "aussen";
        }>>;
        aufbau: z.ZodDefault<z.ZodString>;
    }, z.core.$strict>>>;
    oeffnungen: z.ZodDefault<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        art: z.ZodEnum<{
            fenster: "fenster";
            tuer: "tuer";
            durchgang: "durchgang";
            nische: "nische";
        }>;
        bezeichnung: z.ZodDefault<z.ZodString>;
        raum: z.ZodString;
        kante: z.ZodString;
        abstand: z.ZodNumber;
        breite: z.ZodNumber;
        hoehe: z.ZodNumber;
        bruestung: z.ZodDefault<z.ZodNumber>;
        laibung: z.ZodDefault<z.ZodNumber>;
        verbindet: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        anschlag: z.ZodDefault<z.ZodEnum<{
            ende: "ende";
            anfang: "anfang";
        }>>;
        merkmale: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>;
    }, z.core.$strict>>>;
    symbole: z.ZodDefault<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        geschoss: z.ZodString;
        ebene: z.ZodString;
        bibliothek: z.ZodString;
        symbol: z.ZodString;
        x: z.ZodNumber;
        y: z.ZodNumber;
        drehung: z.ZodDefault<z.ZodNumber>;
        hoehe: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
        beschriftung: z.ZodDefault<z.ZodString>;
        artikelId: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        merkmale: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>;
    }, z.core.$strict>>>;
    leitungen: z.ZodDefault<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        geschoss: z.ZodString;
        ebene: z.ZodString;
        art: z.ZodDefault<z.ZodString>;
        punkte: z.ZodArray<z.ZodObject<{
            x: z.ZodNumber;
            y: z.ZodNumber;
        }, z.core.$strict>>;
        von: z.ZodDefault<z.ZodNullable<z.ZodObject<{
            symbol: z.ZodString;
            anschluss: z.ZodString;
        }, z.core.$strict>>>;
        bis: z.ZodDefault<z.ZodNullable<z.ZodObject<{
            symbol: z.ZodString;
            anschluss: z.ZodString;
        }, z.core.$strict>>>;
        merkmale: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>;
    }, z.core.$strict>>>;
    bemassungen: z.ZodDefault<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        geschoss: z.ZodString;
        von: z.ZodObject<{
            x: z.ZodNumber;
            y: z.ZodNumber;
        }, z.core.$strict>;
        bis: z.ZodObject<{
            x: z.ZodNumber;
            y: z.ZodNumber;
        }, z.core.$strict>;
        abstand: z.ZodDefault<z.ZodNumber>;
    }, z.core.$strict>>>;
    ebenen: z.ZodDefault<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        bezeichnung: z.ZodString;
        sichtbar: z.ZodDefault<z.ZodBoolean>;
        gesperrt: z.ZodDefault<z.ZodBoolean>;
        farbe: z.ZodDefault<z.ZodEnum<{
            linie: "linie";
            linie2: "linie2";
            akzent: "akzent";
        }>>;
    }, z.core.$strict>>>;
}, z.core.$strict>;
export type Plan = z.infer<typeof planSchema>;
export interface AnschlussDefinition {
    schluessel: string;
    /** Art der Verbindung (z. B. strom, wasser_kalt); nur gleiche Arten passen zusammen */
    art: string;
    x: number;
    y: number;
}
/** Symbol in mm um seinen Einfügepunkt; Grafik als Linien, Kreise und Konturen (keine freien Bilder) */
export interface SymbolDefinition {
    schluessel: string;
    bezeichnung: string;
    breite: number;
    hoehe: number;
    linien: readonly (readonly [number, number, number, number])[];
    kreise: readonly {
        x: number;
        y: number;
        r: number;
    }[];
    anschluesse: readonly AnschlussDefinition[];
}
export interface SymbolBibliothek {
    schluessel: string;
    bezeichnung: string;
    symbole: readonly SymbolDefinition[];
}
export interface PlanArt {
    schluessel: string;
    bezeichnung: string;
    ebenen: readonly z.infer<typeof ebeneSchema>[];
    bibliotheken: readonly string[];
}
export interface PlanKontext {
    bibliotheken: ReadonlyMap<string, SymbolBibliothek>;
}

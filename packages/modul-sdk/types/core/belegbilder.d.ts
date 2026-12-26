import { z } from 'zod';
/** Größte zulässige Linienstärke (Einheiten des Ansichtsrahmens) */
export declare const BELEG_ZEICHNUNG_STAERKE_MAX = 50;
/**
 * Grundlinienstärke einer Zeichnung, deren Linien als Vielfache dieser Stärke abgestuft sind: der gewünschte Wert (meist ein Anteil des
 * größten Maßes), höchstens aber so groß, dass auch die stärkste Linie (`groessterFaktor` × Grundstärke) im Modell gültig bleibt. Ohne
 * diese Begrenzung überschreiten sehr große Elemente die Grenze, und die ganze Grafik wird als ungültig verworfen.
 */
export declare const zeichnungGrundstaerke: (wunsch: number, groessterFaktor?: number) => number;
/**
 * Zeichnungsmodell: Ansichtsrahmen (x nach rechts, y nach unten wie SVG) und Elemente. `bemassung: true` kennzeichnet
 * Elemente der Bemaßung; sie entfallen, wenn die Belegart ohne Bemaßung druckt.
 */
export declare const belegZeichnungSchema: z.ZodObject<{
    v: z.ZodLiteral<1>;
    breite: z.ZodNumber;
    hoehe: z.ZodNumber;
    elemente: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        bemassung: z.ZodOptional<z.ZodBoolean>;
        art: z.ZodLiteral<"pfad">;
        d: z.ZodString;
        linie: z.ZodOptional<z.ZodEnum<{
            leer: "leer";
            linie: "linie";
            linie2: "linie2";
            flaeche: "flaeche";
            akzent: "akzent";
        }>>;
        fuellung: z.ZodOptional<z.ZodEnum<{
            leer: "leer";
            linie: "linie";
            linie2: "linie2";
            flaeche: "flaeche";
            akzent: "akzent";
        }>>;
        ton: z.ZodOptional<z.ZodString>;
        staerke: z.ZodOptional<z.ZodNumber>;
        gestrichelt: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>, z.ZodObject<{
        bemassung: z.ZodOptional<z.ZodBoolean>;
        art: z.ZodLiteral<"kreis">;
        x: z.ZodNumber;
        y: z.ZodNumber;
        r: z.ZodNumber;
        linie: z.ZodOptional<z.ZodEnum<{
            leer: "leer";
            linie: "linie";
            linie2: "linie2";
            flaeche: "flaeche";
            akzent: "akzent";
        }>>;
        fuellung: z.ZodOptional<z.ZodEnum<{
            leer: "leer";
            linie: "linie";
            linie2: "linie2";
            flaeche: "flaeche";
            akzent: "akzent";
        }>>;
        ton: z.ZodOptional<z.ZodString>;
        staerke: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>, z.ZodObject<{
        bemassung: z.ZodOptional<z.ZodBoolean>;
        art: z.ZodLiteral<"linie">;
        x1: z.ZodNumber;
        y1: z.ZodNumber;
        x2: z.ZodNumber;
        y2: z.ZodNumber;
        linie: z.ZodOptional<z.ZodEnum<{
            leer: "leer";
            linie: "linie";
            linie2: "linie2";
            flaeche: "flaeche";
            akzent: "akzent";
        }>>;
        staerke: z.ZodOptional<z.ZodNumber>;
        gestrichelt: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>, z.ZodObject<{
        bemassung: z.ZodOptional<z.ZodBoolean>;
        art: z.ZodLiteral<"text">;
        x: z.ZodNumber;
        y: z.ZodNumber;
        text: z.ZodString;
        groesse: z.ZodNumber;
        ausrichtung: z.ZodOptional<z.ZodEnum<{
            ende: "ende";
            start: "start";
            mitte: "mitte";
        }>>;
        drehung: z.ZodOptional<z.ZodNumber>;
        farbe: z.ZodOptional<z.ZodEnum<{
            leer: "leer";
            linie: "linie";
            linie2: "linie2";
            flaeche: "flaeche";
            akzent: "akzent";
        }>>;
    }, z.core.$strip>], "art">>;
    alt: z.ZodString;
}, z.core.$strip>;
export type BelegZeichnung = z.infer<typeof belegZeichnungSchema>;

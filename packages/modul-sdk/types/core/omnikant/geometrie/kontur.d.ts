export interface KonturPunkt {
    id: string;
    x: number;
    y: number;
    /** Bulge des Segments, das an diesem Punkt beginnt (0 = Gerade) */
    bulge?: number;
    /** ID der logischen Kante, zu der das ab hier beginnende Segment gehört */
    kante: string;
}
export interface SegmentKontur {
    art: 'segmente';
    punkte: KonturPunkt[];
}
export interface EllipsenKontur {
    art: 'ellipse';
    cx: number;
    cy: number;
    rx: number;
    ry: number;
    /** Drehung der Hauptachse in Grad */
    drehung?: number;
    kante: string;
    /** ID des Bezugspunkts (Schnitt der Hauptachse) */
    punkt: string;
}
export type Kontur = SegmentKontur | EllipsenKontur;

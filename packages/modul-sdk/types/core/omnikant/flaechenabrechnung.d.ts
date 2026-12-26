export interface FlaechenAbrechnung {
    basis: 'rechteck' | 'flaeche';
    /** Maße je Seite auf dieses Raster aufrunden (mm, 0 = kein Raster; nur nach Rechteck) */
    rasterMm: number;
    /** Mindestfläche je Stück (m²) */
    mindestflaecheM2: number;
    /** Zuschlag auf Platten, die kein Rechteck sind */
    formzuschlagProzent: number;
    /** Aufschlag auf den Einkauf für Artikel ohne Verkaufspreis */
    aufschlagProzent?: number;
}

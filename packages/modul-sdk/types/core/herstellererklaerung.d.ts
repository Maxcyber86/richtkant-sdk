/** Produkt (selbst gefertigt) für die Leistungserklärung */
export interface HerstellerProdukt {
    /** eindeutiger Kenncode des Produkttyps */
    kenncode: string;
    bezeichnung: string;
    breiteMm: number | null;
    hoeheMm: number | null;
    glas: string[];
    beschlag: string[];
}

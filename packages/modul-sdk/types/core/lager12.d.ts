declare const ETIKETT_ARTEN_CORE: {
    readonly lagerplatz: string;
    readonly artikel: string;
    readonly reststueck: string;
    readonly zuschnittteil: string;
    readonly fertigungsteil: string;
    readonly station: string;
    readonly ladungstraeger: string;
    readonly versand: string;
    readonly element: string;
    readonly typenschild: string;
    readonly pruefplakette: string;
};
/**
 * Etikettenart: Core (Lagerplatz, Artikel) oder (0.13.0) eine Art eines Moduls, z. B. Teile aus Kalkulationen
 * (Bezeichnung über manifest.kataloge.etikettenarten; Schlüssel = Grundart bzw. Positionstyp des Moduls).
 */
export type EtikettArt = keyof typeof ETIKETT_ARTEN_CORE | (string & {});

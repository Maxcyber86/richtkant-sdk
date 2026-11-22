export interface DatenuebernahmeModulArt {
    /** Bezeichnung in der Karte „Erkannt“ */
    titel: string;
    formate: {
        key: string;
        label: string;
        endungen: string[];
        ki?: boolean;
    }[];
    felder?: {
        key: string;
        label: string;
        formate: string[];
        muster?: string;
        hinweis?: string;
        min?: number;
        max?: number;
    }[];
}

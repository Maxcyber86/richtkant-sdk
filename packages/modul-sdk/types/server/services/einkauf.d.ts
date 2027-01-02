import { type BedarfsPosition } from '../../core/einkauf.js';
export interface Bedarf {
    positionen: BedarfsPosition[];
    technischeFehler: {
        quelle: string;
        text: string;
    }[];
    /** 0.19.0: Material, das der Vorschlag nicht enthält (Hinweis, sperrt nicht) */
    hinweise?: {
        quelle: string;
        text: string;
    }[];
    /** 0.19.0: Zuschnitte, deren Deckung der Betrieb prüfen muss (Hinweis, sperrt nicht) */
    zuschnittPruefen?: string[];
    /** 0.19.28 (M1502): gelieferte, aber unbrauchbare Ware, deren Ersatz im Vorschlag steht */
    ersatzHinweise?: string[];
    /** 0.19.30 (M1501): Entwürfe, die einen Teil des Bedarfs decken, aber noch nicht bestellt sind */
    entwuerfe?: string[];
    isTest: boolean;
    /** Vorschlag für Projekt und Auftrag (aus der Quelle) */
    auftragId: string | null;
    kundeId: string | null;
}

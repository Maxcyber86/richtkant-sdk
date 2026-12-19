import { type FertigungsteilStatus, type TeileStand, type Verzoegerung } from '../../core/fertigungsverfolgung.js';
import type { DbOrTx } from '../db/client.js';
export interface AuftragTeileStand extends TeileStand {
    /** Für den Auftrag wurde schon zurückgemeldet: dann zählt die Montagebereitschaft aus allen Teilen */
    verfolgt: boolean;
}
/**
 * Stand der Teile eines Auftrags (eine Abfrage, gezählt in der Datenbank). 0.17.12 (Prüfung): früher aus einer begrenzten Zeilenliste ohne
 * Sortierung – bei sehr vielen Teilen samt Nachfertigungen konnte ein offenes Teil fehlen und der Auftrag fälschlich montagebereit gelten.
 */
export declare function auftragTeileStand(db: DbOrTx, auftragId: string): Promise<AuftragTeileStand>;
export interface TeilAnsicht {
    id: string;
    kennung: string;
    bezeichnung: string;
    merkmale: {
        key: string;
        label: string;
        wert: string;
    }[];
    auftrag: {
        id: string;
        nummer: string | null;
    } | null;
    position: number | null;
    lfd: number;
    anzahl: number;
    status: FertigungsteilStatus;
    statusLabel: string;
    station: {
        index: number;
        anzahl: number;
        schluessel: string;
        label: string;
        extern: boolean;
    } | null;
    verzoegerung: Verzoegerung | null;
    verzoegerungLabel: string | null;
    nachfertigungVon: string | null;
    fertigAm: string | null;
    aktualisiert: string;
    isTest: boolean;
}
/** Teile eines Auftrags mit Stand (Auftragsansicht; höchstens FERTIGUNGSVERFOLGUNG_GRENZEN.auftragTeile) */
export declare function auftragTeile(db: DbOrTx, auftragId: string): Promise<{
    stand: AuftragTeileStand;
    teile: TeilAnsicht[];
    weitere: boolean;
}>;

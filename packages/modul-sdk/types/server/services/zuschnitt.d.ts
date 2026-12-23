import type { DbOrTx } from '../db/client.js';
/** Stücke je Vorschau (über alle Gruppen); darüber rechnet nur ein Zuschnittlauf je Material */
export declare const STAB_VORSCHAU_STUECK_MAX = 5000;
export interface StabVorschauGruppe {
    /** Kennung der Gruppe in der Antwort (z. B. Schlüssel des Bündels) */
    schluessel: string;
    /** Materialschlüssel für freie Reststäbe (wie bei Zuschnittläufen) */
    material: string;
    sortiment?: string | null;
    /** Querschnitt „B×H“ in mm; ein Sortiment mit diesem Querschnitt geht dem allgemeinen vor */
    querschnitt?: string | null;
    /** eigene Bestelllängen anstelle der Bestelllängen des Sortiments (z. B. Lagerlängen des Lieferanten) */
    bestelllaengen?: number[];
    teile: {
        id: string;
        bezeichnung: string;
        laenge: number;
        anzahl: number;
        kappzugabe?: number | null;
    }[];
}
export interface StabVorschau {
    schluessel: string;
    /** ok = alle Teile eingeplant; sonst kein Verschnittwert */
    status: 'ok' | 'keine_laengen' | 'offen' | 'fehler';
    meldung: string | null;
    /** belegte Stangen je Quelle und Länge */
    stangen: {
        quelle: 'rest' | 'lager' | 'bestellung';
        laenge: number;
        anzahl: number;
    }[];
    /** Fertiglänge der Teile, Material (Stangen und Reststäbe) und neue Reste in mm */
    laengeTeile: number;
    laengeMaterial: number;
    laengeNeueReste: number;
    ausbeuteProzent: number;
    verschnittProzent: number;
    parameter: {
        schnittfuge: number;
        randabschnitt: number;
        kappzugabe: number;
        saege: string | null;
    };
}
/**
 * Stabzuschnitt je Gruppe rechnen, ohne einen Lauf anzulegen und ohne Reste zu reservieren: dieselben Vorgaben (Säge-Profil, Sortiment),
 * dieselbe Reihenfolge (Reststäbe, Lagerlängen, Bestelllängen) und dieselbe Optimierung wie ein Zuschnittlauf.
 */
export declare function stabVorschau(db: DbOrTx, gruppen: StabVorschauGruppe[]): Promise<StabVorschau[]>;

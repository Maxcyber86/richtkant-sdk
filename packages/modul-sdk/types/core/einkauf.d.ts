export type BedarfsQuellTyp = 'artikel' | 'beleg' | 'projekt' | (string & {});
export interface BedarfsQuelle {
    typ: BedarfsQuellTyp;
    id: string;
    bezeichnung: string;
    revision?: number;
    /** Position des Auftrags, aus der frei bestellt wurde (nur `typ: beleg`; additiv) */
    positionId?: string;
    /**
     * 0.19.0 (optional, additiv): Zuschnitte der Position. Eine Nachbestellung für denselben Auftrag nennt damit nur die noch fehlenden Maße;
     * Bestand und Bestellungen ohne Maße decken einen Zuschnitt nicht. `gruppe` verbindet die Revisionen derselben Quelle; `menge` und
     * `kennung` setzt der Core beim Vorschlag und erkennt daran eine später geänderte Bestellposition.
     */
    zuschnitt?: {
        gruppe: string;
        teile: BedarfsZuschnittTeil[];
        menge?: number;
        kennung?: string;
    };
}
/** Ein Zuschnittmaß: Länge, Breite, Dicke in mm (soweit bekannt), Anzahl und Bedarf je Stück (Fläche, Länge oder 1) */
export interface BedarfsZuschnittTeil {
    masse: number[];
    n: number;
    wert: number;
}
export interface BedarfsPosition {
    quelle: BedarfsQuelle;
    artikelId: string | null;
    artikelnummer: string | null;
    bezeichnung: string;
    spezifikation: string | null;
    menge: number;
    einheit: string;
    lieferantId: string | null;
    lieferantenArtikelnummer: string | null;
    ekCent: number | null;
    deckung?: {
        bedarf: number;
        bestellt: number;
        lager: number;
    };
    /** 0.19.0: Zuschnitt, dessen Zeichnung an der Bestellung fehlt oder unvollständig ist (Hinweis vor dem Bestellen); Name der Quelle mit der Zeichnung */
    zeichnungBeilegen?: string;
    schluessel?: string;
    bestellEinheit?: {
        id: string;
        einheit: string;
        faktor: number;
        mindestmenge: number | null;
        staffel: number | null;
    } | null;
    bestellMenge?: number | null;
    ekCentEinheit?: number | null;
    gtin?: string | null;
}

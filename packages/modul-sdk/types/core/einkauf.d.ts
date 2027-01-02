/** 0.19.30 (M1514): Freier Bestand, den andere offene Aufträge oder Projekte ebenfalls brauchen und der nicht für alle reicht (Lagereinheit) */
export interface KnapperBestand {
    /** So viel fehlt, wenn alle ihren Bedarf daraus decken */
    fehlt: number;
    /** Bedarf der anderen */
    braucht: number;
    weitere: {
        typ: 'auftrag' | 'projekt';
        id: string;
        nummer: string;
        menge: number;
    }[];
    /** nicht einzeln genannte */
    mehr: number;
}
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
/** Fläche je Stück einer Bedarfsposition: nach Maß und, falls bekannt, wie sie der Lieferant abrechnet (Raster, Mindestfläche) */
export interface StueckMass {
    flaecheM2: number;
    abrechnungM2?: number | null;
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
        /** 0.19.30 (M1501): Teil von `bestellt`, der nur in Entwürfen steht */
        entwurf?: number;
        /** 0.19.30 (M1514): Die Lagermenge brauchen auch andere, sie reicht nicht für alle */
        knapp?: KnapperBestand;
    };
    /** 0.19.0: Zuschnitt, dessen Zeichnung an der Bestellung fehlt oder unvollständig ist (Hinweis vor dem Bestellen); Name der Quelle mit der Zeichnung */
    zeichnungBeilegen?: string;
    schluessel?: string;
    bestellEinheit?: {
        /** null: Einheit nur dieser Position (z. B. eine Scheibe mit ihrer Fläche), keine Einheit des Artikels */
        id: string | null;
        einheit: string;
        faktor: number;
        mindestmenge: number | null;
        staffel: number | null;
    } | null;
    bestellMenge?: number | null;
    ekCentEinheit?: number | null;
    /**
     * 0.19.27 (M1421, optional, additiv): `menge` zählt Stücke mit dieser Fläche (Scheibe, Paneel) und `ekCent` gilt je Stück. Führt der
     * Betrieb den Artikel in m², rechnet der Core um: Bestand, Zulauf und Deckung in m², Bestellung und Wareneingang weiter in Stück.
     */
    stueck?: StueckMass;
    gtin?: string | null;
}

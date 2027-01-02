import type { DbOrTx } from '../db/client.js';
import { FileStore } from './storage.js';
export interface NewDmsDocument {
    /** Inhalt im Speicher; alternativ `datei` (0.13.1: Upload als temporäre Datei, nicht im Speicher) */
    buffer?: Buffer;
    datei?: {
        pfad: string;
        groesse: number;
        sha256?: string;
        kopf?: Buffer;
    };
    dateiname: string;
    titel?: string;
    typ: string;
    dokumentDatum?: string;
    korrespondent?: string | null;
    kundeId?: string | null;
    lieferantId?: string | null;
    belegId?: string | null;
    reklamationId?: string | null;
    einsatzId?: string | null;
    /** 0.13.0: Bild bzw. Dokument eines Betriebsmittels */
    betriebsmittelId?: string | null;
    /** 0.13.0: Ablage an einem Projekt */
    projektId?: string | null;
    bestellungId?: string | null;
    artikelId?: string | null;
    schadenfallId?: string | null;
    objektId?: string | null;
    tags?: string[];
    notiz?: string | null;
    quelle: 'upload' | 'beleg' | 'email' | 'import' | 'system' | 'portal';
    archivieren?: boolean;
    /** 0.18.3: Mindestfrist in Jahren, wenn sie länger ist als die des Dokumenttyps (z. B. PDF eines Prüfprotokolls wie das Protokoll) */
    aufbewahrungMindestensJahre?: number;
    userId: string | null;
    isTest?: boolean;
    /** MIME-Typ vorgeben (z. B. selbst erzeugte PDF) */
    mime?: string;
    /** Feste Dokumentnummer (Import) */
    nummer?: string;
}
export declare function createDmsDocument(db: DbOrTx, store: FileStore, input: NewDmsDocument, nachweis?: (tx: DbOrTx, d: {
    id: string;
    nummer: string;
    titel: string;
    typ: string;
}) => Promise<void>): Promise<{
    quelle: string;
    typ: string;
    id: string;
    artikelId: string | null;
    titel: string;
    belegId: string | null;
    nummer: string;
    notiz: string | null;
    kundeId: string | null;
    mitarbeiterId: string | null;
    einsatzId: string | null;
    betriebsmittelId: string | null;
    reklamationId: string | null;
    projektId: string | null;
    lieferantId: string | null;
    bestellungId: string | null;
    objektId: string | null;
    dokumentDatum: string;
    korrespondent: string | null;
    tags: string[];
    createdAt: Date;
    updatedAt: Date;
    vorschlagStatus: string | null;
    texterkennung: string | null;
    erechnung: Record<string, unknown> | null;
    isTest: boolean;
    geloeschtAm: Date | null;
    createdBy: string | null;
    erechnungPruefung: import("../db/schema.js").ErechnungPruefungKurz | null;
    schadenfallId: string | null;
    ausSchadenfallGeloeschtAm: Date | null;
    mitarbeiterSichtbar: boolean;
    volltext: string | null;
    aktuelleVersion: number;
    archiviertAm: Date | null;
    aufbewahrungBis: string | null;
    eingangStatus: string | null;
    eingangNachrichtId: string | null;
}>;

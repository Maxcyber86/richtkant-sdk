import { type Fertigungsroute, type Maschinenprofil } from '../../../core/arbeitsplanung.js';
import type { DbOrTx } from '../../db/client.js';
import { HttpError } from '../../http.js';
export interface RoutenEintrag<T> {
    schluessel: string;
    version: number;
    /** Anzahl gespeicherter Versionen */
    versionen: number;
    modul: string | null;
    daten: T;
    aktiv: boolean;
    isTest: boolean;
    aenderungsgrund: string | null;
    createdAt: Date;
    createdBy: string | null;
}
/**
 * Jüngste Version je Route (optional nur eines Moduls; `mitAllgemeinen` zusätzlich die Routen ohne Modul); inaktive eingeschlossen –
 * Filter beim Aufrufer
 */
export declare function routenAktuell(db: DbOrTx, opt?: {
    modul?: string;
    mitAllgemeinen?: boolean;
}): Promise<RoutenEintrag<Fertigungsroute>[]>;
/** Jüngste Version je Maschinenprofil (Schlüssel = Maschinen-ID) */
export declare function maschinenprofileAktuell(db: DbOrTx): Promise<RoutenEintrag<Maschinenprofil>[]>;
export declare class RoutenFehler extends HttpError {
}
/**
 * Neue Version einer Fertigungsroute. Der Inhalt wird unverändert gespeichert (Format `Fertigungsroute`; Module prüfen ihn vorher mit ihrem
 * Schema). Das Modul einer bestehenden Route bleibt; die erste Version legt es fest. `pruefen` (Core-Verwaltung): Bearbeitungsarten müssen
 * bekannt sein (Arten der Vorversion bleiben zulässig, auch wenn ihr Modul inzwischen abgeschaltet ist) und Maschinen vorhanden.
 */
export declare function routeSpeichern(db: DbOrTx, e: {
    daten: Record<string, unknown> & {
        key: string;
        schritte: {
            prozess: string;
            maschineId: string | null;
        }[];
    };
    modul: string | null;
    aktiv: boolean;
    aenderungsgrund?: string | null;
    userId: string | null;
    isTest?: boolean;
    pruefen?: boolean;
}): Promise<{
    schluessel: string;
    version: number;
    neu: boolean;
    modul: string | null;
}>;
/** Neue Version eines Maschinenprofils (`daten` vollständig; Merkmale der Module übernimmt der Aufrufer aus `profilLetzteDaten`) */
export declare function maschinenprofilSpeichern(db: DbOrTx, e: {
    maschineId: string;
    daten: Record<string, unknown>;
    aktiv: boolean;
    aenderungsgrund?: string | null;
    userId: string | null;
    isTest?: boolean;
}): Promise<{
    maschineId: string;
    version: number;
    neu: boolean;
}>;
/** Letzter gespeicherter Inhalt eines Maschinenprofils (für das Übernehmen der Merkmale der Module) */
export declare function profilLetzteDaten(db: DbOrTx, maschineId: string): Promise<Record<string, unknown> | null>;
export interface VersionsZeile {
    version: number;
    daten: Record<string, unknown>;
    aktiv: boolean;
    aenderungsgrund: string | null;
    von: string | null;
    am: Date;
}
export declare function routeVersionen(db: DbOrTx, schluessel: string): Promise<VersionsZeile[]>;
export declare function profilVersionen(db: DbOrTx, maschineId: string): Promise<VersionsZeile[]>;

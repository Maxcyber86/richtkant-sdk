import { type EigeneFelderKontext, type EigeneFelderKontextDaten, type EigeneFelderObjekt, type EigeneFelderWerte, type FeldDefinition } from '../../core/eigene-felder.js';
import type { DbOrTx } from '../db/client.js';
/**
 * Alle Definitionen eines Objekts (aktiv und archiviert) in Reihenfolge. Aus dem Zwischenspeicher je Datenbank; in einer Transaktion
 * (`frisch`) immer aus der Datenbank, damit eine eigene, noch nicht festgeschriebene Änderung gilt.
 */
export declare function feldDefinitionen(db: DbOrTx, objekt: EigeneFelderObjekt, optionen?: {
    frisch?: boolean;
}): Promise<FeldDefinition[]>;
/**
 * Eigene Felder einer Schreibanfrage prüfen und mit den gespeicherten Werten zusammenführen. `eingabe`: Wert von `body.eigeneFelder`
 * (undefined = keine Änderung). Geänderte Verweise müssen auf einen vorhandenen Datensatz des Zielobjekts zeigen (eine Abfrage je
 * Zielobjekt). Wirft 400 `VALIDIERUNG` mit `details` (`feld` = `eigeneFelder.<schluessel>`).
 */
export declare function eigeneFelderEingabe(db: DbOrTx, objekt: EigeneFelderObjekt, eingabe: unknown, alt?: Readonly<EigeneFelderWerte> | null, kontext?: Partial<EigeneFelderKontextDaten>): Promise<EigeneFelderWerte>;
/**
 * Werte für die Ausgabe filtern (synchron, mit bereits geladenen Definitionen – für Listen einmal je Anfrage laden):
 * - `intern`: alle gespeicherten Werte, auch archivierter Felder;
 * - `portal`: nur aktive Felder mit Sichtbarkeit im Kundenportal;
 * - `druck`: nur aktive Felder mit „auf Belegen drucken“;
 * - `ki`: aktive Felder ohne besonders schützenswerten Personenbezug (Datenminimierung).
 */
export declare function eigeneFelderFiltern(defs: readonly FeldDefinition[], werte: unknown, kontext: EigeneFelderKontext): EigeneFelderWerte;
/** Werte eines Datensatzes für die Ausgabe im Kontext (lädt die Definitionen aus dem Zwischenspeicher) */
export declare function eigeneFelderAusgabe(db: DbOrTx, objekt: EigeneFelderObjekt, werte: unknown, kontext: EigeneFelderKontext): Promise<EigeneFelderWerte>;

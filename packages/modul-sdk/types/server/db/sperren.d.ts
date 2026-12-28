import { type SQL } from 'drizzle-orm';
export declare const SPERRKLASSEN: {
    /** Hash-Kette des Audit-Protokolls (ein Schlüssel) */
    readonly audit: 81601;
    /** Auftrag aus der Auftragserteilung je GAEB-Vorgang */
    readonly gaebAuftrag: 81602;
    /** Grenze aktiver API-Zugänge (ein Schlüssel) */
    readonly apiZugaenge: 81603;
    /** 0.16.9: Pflege der Auswahllisten (eine Einstellung für alle Listen; Lesen–Ändern–Schreiben unter Sperre) */
    readonly auswahllisten: 81611;
    readonly datevExport: 81621;
    readonly bankdatenEinstellung: 81631;
    readonly administratoren: 81632;
    readonly gtin: 81633;
    readonly zeitMonat: 81641;
    readonly bestellVersand: 81642;
    readonly einstellung: 81651;
    readonly rollen: 81652;
    readonly datenhaushaltLauf: 81661;
    readonly datenhaushaltSperren: 81662;
    readonly regelwerk: 81681;
    readonly anfrage: 81682;
    readonly vertretung: 81683;
    readonly mengengrenze: 81671;
    readonly fuehrerschein: 81691;
    readonly dmsEingang: 81771;
    readonly dmsVorschlag: 81772;
    readonly dmsAbschnitte: 81773;
    readonly sicherungRichtlinie: 81775;
    readonly speicherziel: 81776;
    readonly exitPaket: 81778;
    readonly fertigungsroute: 81795;
    readonly fremdlos: 81796;
    readonly vorbemessungAuftrag: 81801;
    readonly zulaessigkeit: 81802;
    readonly herstellererklaerung: 81803;
    readonly eigeneFelder: 81811;
    readonly telefonieAnruf: 81851;
    readonly smsVerbrauch: 81852;
    /** 0.19.1: Druckzweck speichern – mitgelieferte Zwecke haben vor der ersten Änderung keine Zeile, die sich sperren ließe (Schlüssel = Druckzweck) */
    readonly druckzweck: 81911;
    /** Vorgabezeiten eines Projekts speichern: noch nicht angelegte Zeilen lassen sich nicht sperren (Schlüssel = Projekt) */
    readonly vorgabezeiten: 81912;
    /** Druckvorgabe speichern (Schlüssel = Ebene, Bezug und Zweck) */
    readonly druckvorgabe: 81913;
    readonly anwesenheit: 81914;
    /**
     * 0.19.25: Zahlungseingang erfassen (Schlüssel = Fingerabdruck der Buchung). Einfügen und Dublettenprüfung liegen in einer Transaktion; ohne
     * die Sperre sähen Kontoauszug und Bankabruf dieselbe Buchung gleichzeitig nicht und beide blieben offen.
     */
    readonly zahlungseingang: 81925;
    readonly smsEingang: 81853;
    /** PE-7: bezahlte Quittung erfassen – dieselbe Datei nur einmal (Schlüssel = Prüfsumme der Datei) */
    readonly quittung: 81919;
};
export type Sperrklasse = keyof typeof SPERRKLASSEN;
/** Warten auf die Sperre (bis zum Ende der Transaktion gehalten) */
export declare const sperreSql: (klasse: Sperrklasse, schluessel?: string) => SQL;

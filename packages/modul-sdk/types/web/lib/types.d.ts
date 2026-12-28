import type { Profilbild } from '../../core/profilbild.js';
import type { AnyFunktionKey } from '../../core/navigation.js';
import type { ErechnungFormat } from '../../core/erechnung.js';
export interface Me {
    id: string;
    benutzername: string;
    anzeigename: string;
    email: string | null;
    authProvider: string;
    mussPasswortAendern: boolean;
    rollen: string[];
    /** Anzeigenamen der Rollen (auch selbst angelegter) */
    rollenNamen?: string[];
    berechtigungen: string[];
    /** Ausschließlich rein lesende Rollen (z. B. Betriebsprüfung): Schreibaktionen ausblenden (der Server lehnt sie ab) */
    nurLesen?: boolean;
    /** 0.18.1: Demo-Konto (Demo- und echte Daten bleiben im Chat getrennt) */
    istDemo?: boolean;
    einstellungen?: BenutzerEinstellungen;
    /** Favoriten, die der Betrieb für die Rolle vorgibt; fehlt, sobald die Person selbst gewählt hat (auch eine leere Liste) */
    favoritenVorgabe?: AnyFunktionKey[];
    /** Abgeschaltete Funktionen (Administration › Module) */
    deaktiviert?: string[];
    edition?: {
        lizenz: 'core' | 'crm' | 'erp';
        aktiv: ('crm' | 'erp')[];
    };
    /** 0.13.0: installierbare Module mit Status (Lebenszyklus je Instanz) */
    module?: {
        schluessel: string;
        name: string;
        status: 'verfuegbar' | 'installiert_aktiv' | 'installiert_inaktiv' | 'deinstalliert';
        aktiv: boolean; /** 0.18.6: in der Lizenz enthalten */
        lizenziert?: boolean; /** 0.18.6: Zeitpunkt der Installation */
        installiertAm?: string | null;
    }[];
    zweiFaktorEinrichten?: boolean;
    zweiFaktor?: {
        pflicht: boolean;
        aktiv: boolean;
        sitzungsFaktor: string | null;
    };
    telefonie?: {
        nebenstelle: string | null;
    } | null;
    /** 0.16.6 (WCAG 2.2.1): Ablauf der Sitzung ohne Bedienung und Höchstdauer */
    sitzung?: {
        ablaufAm: string;
        hoechstensBis: string;
        leerlaufMinuten: number;         art?: 'geraet' | 'kurz';
    };
}
export interface BenutzerEinstellungen {
    /** `classic` = Hell, `modern` = Dunkle Navigation */
    darstellung?: 'classic' | 'modern';
    /** Dichte der Oberfläche; fehlt bzw. null (beim Speichern) = passend zum Gerät */
    dichte?: import("../../core/startseite.js").Dichte | null;
    /** Hinweis auf das gemeinsame Erscheinungsbild geschlossen */
    erscheinungsbildGesehen?: boolean;
    /** Funktionsschlüssel aus dem Anwendungsverzeichnis; null (beim Speichern) = eigene Auswahl entfernen, die Vorgabe der Rolle gilt */
    favoriten?: AnyFunktionKey[] | null;
    adminNavZu?: string[];
    /** 0.18.6: geschlossene Hinweise auf neue Module */
    moduleGesehen?: string[];
    /** Version, deren Neuerungen die Person geschlossen hat */
    versionGesehen?: string;
    /** Geschlossene Banner von Aktionen des Anbieters */
    aktionenGesehen?: string[];
    /** „Alle Bereiche“ im Menü zugeklappt */
    bereicheZu?: boolean;
    /** Angepasste Startseite; fehlt bzw. null (beim Speichern) = Standard */
    startseite?: import("../../core/startseite.js").StartAnpassung | null;
    /** Profilbild (Avatar oder eigenes Bild); geändert über /konto/profilbild */
    profilbild?: Profilbild;
}
export interface Phone {
    typ: 'festnetz' | 'mobil' | 'fax' | 'zentrale';
    nummer: string;
    nummerE164?: string | null;
}
export interface Customer {
    eigeneFelder?: Record<string, unknown>;
    id: string;
    smsSperren?: import("../../core/sms.js").SmsKontaktSperre[];
    kundennummer: string;
    name: string;
    typ: 'firma' | 'privat';
    firma: string | null;
    anrede: string | null;
    vorname: string | null;
    nachname: string | null;
    strasse: string | null;
    plz: string | null;
    ort: string | null;
    land: string;
    email: string | null;
    ustId: string | null;
    notiz: string | null;
    rechnungFormat: ErechnungFormat | null;
    sprache?: string | null;
    rechnungEmail: string | null;
    leitwegId: string | null;
    bauleistender13b: boolean;
    lohnanteilAusweisen?: boolean;
    terminerinnerungAus?: boolean;
    terminerinnerungWeg?: 'email' | 'sms' | 'beides' | null;
    kontaktRollen?: ('versicherer' | 'gutachter')[];
    /** Eigenes Zahlungsziel in Tagen; null = Systemstandard */
    zahlungszielTage: number | null;
    branche?: string | null;
    kundengruppe?: string | null;
    kreditlimitCent?: number | null;
    datevKonto?: number | null;
    skontoTage?: number | null;
    skontoProzent?: number | string | null;
    skonto2Tage?: number | null;
    skonto2Prozent?: number | string | null;
    iban: string | null;
    bic: string | null;
    kontoinhaber: string | null;
    /** Bankverbindung nur teilweise sichtbar (fehlende Berechtigung) */
    ibanMaskiert?: boolean;
    gesperrtAm: string | null;
    sperrgrund: string | null;
    loeschenAb: string | null;
    anonymisiertAm: string | null;
    /** 0.13.0: Interessent (Anfrage ohne Auftrag) oder Kunde */
    status: 'interessent' | 'kunde';
    telefone: Phone[];
    isTest: boolean;
    betreuerId?: string | null;
    /** 0.19.0: Stand für den Abgleich beim Speichern */
    updatedAt?: string;
    betreuerName?: string | null;
    betreuerAktiv?: boolean | null;
    /** Rabattgruppe für Kundenpreise */
    rabattgruppeId?: string | null;
    phase?: 'neu' | 'kontaktiert' | 'beratung' | 'angebot' | 'verloren' | null;
    herkunft?: string | null;
    hauptkontakt?: {
        id: string;
        anrede: string | null;
        vorname: string | null;
        nachname: string;
        name: string;
        funktion: string | null;
        email: string | null;
        telefon: string | null;
    } | null;
    kalkulationen?: {
        id: string;
        nummer: string;
        bezeichnung: string;
        createdAt: string;
        /** 0.13.0: Art der Kalkulationsquelle (Positionstyp des Moduls) */
        art?: string;
    }[];
}
export interface Supplier {
    /** Stand des Datensatzes (0.19.1) */
    updatedAt?: string;
    eigeneFelder?: Record<string, unknown>;
    id: string;
    smsSperren?: import("../../core/sms.js").SmsKontaktSperre[];
    lieferantennummer: string;
    name: string;
    kundennummerBeiLieferant: string | null;
    strasse: string | null;
    plz: string | null;
    ort: string | null;
    land: string;
    email: string | null;
    ustId: string | null;
    telefone: Phone[];
    zahlungszielTage: number | null;
    iban: string | null;
    bic: string | null;
    website?: string | null;
    kontoinhaber: string | null;
    ibanMaskiert?: boolean;
    isTest: boolean;
}
export interface Article {
    /** Stand des Datensatzes (0.19.1: Speichern ohne Überschreiben) */
    updatedAt?: string;
    eigeneFelder?: Record<string, unknown>;
    id: string;
    artikelnummer: string;
    bezeichnung: string;
    beschreibung: string | null;
    kategorie: string;
    einheit: string;
    ekCent?: number | null;
    vkCent?: number | null;
    lieferantId: string | null;
    lieferantName?: string | null;
    lieferantenArtikelnummer: string | null;
    aktiv: boolean;
    isTest: boolean;
    hauptbildId?: string | null;
    barcode?: string | null;
    standardlagerplatz?: string | null;
    mindestbestand?: number | null;
    bestellmenge?: number | null;
    frei?: number | null;
}
export interface Paged<T> {
    total: number;
    items: T[];
}

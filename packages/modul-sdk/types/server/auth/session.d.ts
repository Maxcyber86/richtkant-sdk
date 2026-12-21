import { type Permission } from '../../core/permissions.js';
import { type SitzungsArt } from '../../core/sitzung.js';
export interface SessionUser {
    id: string;
    benutzername: string;
    anzeigename: string;
    email: string | null;
    authProvider: string;
    mussPasswortAendern: boolean;
    rollen: string[];
    /** Anzeigenamen der Rollen in gleicher Reihenfolge (auch für selbst angelegte Rollen) */
    rollenNamen: string[];
    berechtigungen: Permission[];
    /** Ausschließlich rein lesende Rollen (Betriebsprüfung oder eigene Rollen mit Nur-Lesen-Kennzeichen): keine fachlichen Schreibaktionen */
    nurLesen: boolean;
    sessionId: string;
    faktor: string | null;
    zweiFaktorAktiv: boolean;
    zweiFaktorPflicht: boolean;
    /** 0.17.19 (B1): Rechte mit Faktorpflicht, die in dieser Sitzung ruhen (Microsoft-Konto ohne Nachweis eines zweiten Faktors) */
    faktorRechteRuhen?: Permission[];
    faktorNachweisAm?: Date | null;
    /** 0.13.1: Sitzung der Wartungsfreigabe (Anmeldung während einer Wartung mit Recht system.wartung und zweitem Faktor) */
    wartungsfreigabe: boolean;
    /** 0.16.6 (WCAG 2.2.1): Ende der Sitzung ohne Bedienung bzw. spätestes Ende (Höchstdauer) */
    sitzungAblauf: Date;
    sitzungEnde: Date;
    sprache: string | null;
    sitzungsArt: SitzungsArt;
    /** 0.17.9: letzte Anmeldung bzw. erneute Bestätigung */
    authentifiziertAm: Date;
    /**
     * 0.17.9: Cookie neu setzen (Token erneuert, Verlängerung der Geräte-Sitzung oder Übernahme aus `gm_session`); nur für den
     * Anfrage-Hook in app.ts, nie in Antworten.
     */
    cookieSetzen?: {
        token: string;
        maxAgeSekunden: number | null;
    };
    /** 0.17.9: Laufzeit des Cookies ab jetzt (Übernahme des früheren Cookies); null = Sitzungscookie */
    cookieMaxAgeSekunden: number | null;
    /** Lesestand veraltet (Token inzwischen erneuert bzw. vorheriges Token vorgelegt): in dieser Antwort kein Sitzungscookie setzen */
    keinCookie?: true;
}

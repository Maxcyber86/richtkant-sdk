export declare const KI_INTERN_GRUENDE: {
    /** Anlegen bzw. Ändern von Daten im Betrieb, umkehrbar, ohne Wirkung nach außen und ohne Buchung */
    readonly pflege: "Anlegen bzw. Ändern von Daten im Betrieb, umkehrbar, ohne Wirkung nach außen und ohne Buchung";
    /** Vorschau, Berechnung, Prüfung bzw. Simulation ohne gespeicherte Wirkung */
    readonly vorschau: "Vorschau, Berechnung, Prüfung bzw. Simulation ohne gespeicherte Wirkung";
    /** Datei bzw. Export zum Herunterladen ohne Statuswirkung */
    readonly export: "Datei bzw. Export zum Herunterladen ohne Statuswirkung";
    /** eigene Einstellungen bzw. eigene Daten der angemeldeten Person */
    readonly persoenlich: "eigene Einstellungen bzw. eigene Daten der angemeldeten Person";
    /** Abruf bzw. Zuordnung eingehender Daten (Postfach, Bank, Katalog, Kalender) */
    readonly eingang: "Abruf bzw. Zuordnung eingehender Daten";
    /** Einstellung ohne Versand, Automatik nach außen oder Belegdruck */
    readonly einstellung: "Einstellung ohne Versand, Automatik nach außen oder Belegdruck";
    /** über die KI zentral gesperrt (Anmeldung, Sicherheit, Verwaltung der KI, Datenschutz …) – Einstufung ohne Wirkung */
    readonly gesperrt: "für KI-Werkzeuge zentral gesperrt";
};
export type KiInternGrund = keyof typeof KI_INTERN_GRUENDE;
export type KiRoutenEinstufung = `intern:${KiInternGrund}` | 'aussen' | 'unumkehrbar' | 'loeschen' | 'aussen+unumkehrbar' | 'aussen+loeschen';
/** Art einer ausdrücklich als unumkehrbar gekennzeichneten Route (0.13.1) */
export type UnumkehrbarArt = 'gobd' | 'bestand' | 'zahlung' | 'storno' | 'stammdaten';

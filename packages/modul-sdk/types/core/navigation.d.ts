import type { Permission } from './permissions.js';
export declare const ROUTES: {
    readonly start: "/";
    readonly konto: "/konto/:bereich?";
    readonly kunden: "/kunden";
    readonly kunde: "/kunden/:id";
    readonly lieferanten: "/lieferanten";
    readonly lieferant: "/lieferanten/:id";
    readonly artikel: "/artikel";
    readonly artikelDetail: "/artikel/:id";
    readonly kommunikation: "/kommunikation";
    readonly belege: "/belege";
    readonly beleg: "/belege/:id";
    readonly kalkulationen: "/kalkulationen";
    readonly einsaetze: "/einsaetze";
    /** PE-8: Leseansicht des Einsatzes; Bearbeiten über `einsaetze` mit `einsatz=<id>` */
    readonly einsatz: "/einsaetze/:id";
    readonly wochenliste: "/einsatzliste";
    readonly meineEinsaetze: "/meine-einsaetze";
    readonly reklamationen: "/reklamationen";
    readonly reklamation: "/reklamationen/:id";
    readonly verbesserungen: "/verbesserungen";
    readonly verbesserung: "/verbesserungen/:id";
    readonly fehlermeldungen: "/fehlermeldungen";
    readonly fehlermeldung: "/fehlermeldungen/:id";
    readonly dms: "/dms";
    readonly shopfloor: "/shopfloor";
    readonly fertigungsauftrag: "/shopfloor/auftraege/:id";
    readonly arbeitszeit: "/arbeitszeit";
    readonly arbeitszeiten: "/arbeitszeiten/:userId?";
    readonly admin: "/admin/:bereich?";
    readonly eingangsrechnungen: "/eingangsrechnungen";
    readonly eingangsrechnung: "/eingangsrechnungen/:id";
    readonly bestellungen: "/bestellungen";
    readonly bestellung: "/bestellungen/:id";
    readonly preisanfragen: "/preisanfragen";
    readonly preisanfrage: "/preisanfragen/:id";
    readonly shopRueckgabe: "/einkauf/shop/:id";
    readonly anfragen: "/anfragen";
    readonly anfrage: "/anfragen/:id";
    readonly lager: "/lager";
    readonly projekte: "/projekte";
    readonly projekt: "/projekte/:id";
    readonly meinBereich: "/mein-bereich";
    readonly personal: "/personal";
    readonly mitarbeiter: "/personal/:id";
    readonly abwesenheiten: "/abwesenheiten";
    readonly auslastung: "/auslastung";
    readonly kapazitaet: "/kapazitaet";
    readonly qualifikationen: "/qualifikationen";
    readonly fuehrerschein: "/fuehrerschein";
    /** 0.19.25: eigene bezahlte Belege, auch ohne Verbindung */
    readonly meineQuittungen: "/meine-quittungen";
    readonly entwicklung: "/entwicklung";
    readonly feedback: "/entwicklung/feedback/:id";
    readonly auswertungen: "/auswertungen";
    readonly auswertungDashboard: "/auswertungen/dashboards/:id";
    readonly auswertungBerichte: "/auswertungen/berichte";
    readonly auswertungBericht: "/auswertungen/berichte/:id";
    readonly wissen: "/wissen";
    readonly hilfe: "/wissen/hilfe";
    readonly hilfeThema: "/wissen/hilfe/:thema";
    readonly firmenwissen: "/wissen/firmenwissen";
    readonly wissenArtikel: "/wissen/artikel/:id";
    readonly wissenFragen: "/wissen/fragen";
    readonly wissenFrage: "/wissen/fragen/:id";
    readonly buchhaltung: "/finanzen/buchhaltung";
    readonly benachrichtigungen: "/benachrichtigungen";
    readonly chat: "/chat";
    readonly chatRaum: "/chat/:id";
    readonly lieferscheine: "/lieferscheine";
    readonly lieferschein: "/lieferscheine/:id";
    readonly mahnwesen: "/finanzen/mahnwesen";
    readonly mahnlauf: "/finanzen/mahnwesen/:id";
    readonly wartung: "/wartung";
    readonly wartungsvertrag: "/wartung/:id";
    readonly nachkalkulation: "/nachkalkulation";
    readonly kundenportal: "/kundenportal";
    readonly kundenpreise: "/preise";
    readonly rahmenvertraege: "/rahmenvertraege";
    readonly dmsEingang: "/dms-eingang";
    readonly rahmenvertrag: "/rahmenvertraege/:id";
    readonly inventur: "/inventur";
    readonly inventurDetail: "/inventur/:id";
    readonly restmaterial: "/restmaterial";
    readonly restmaterialDetail: "/restmaterial/:id";
    readonly zuschnitt: "/zuschnitt";
    readonly zuschnittLauf: "/zuschnitt/:id";
    readonly bauteile: "/bauteile";
    readonly bauteilliste: "/bauteile/:id";
    readonly plaene: "/plaene";
    readonly plan: "/plaene/:id";
    readonly aufmassblatt: "/aufmassblaetter/:id";
    readonly leistungskalkulationen: "/leistungskalkulationen";
    readonly leistungskalkulation: "/leistungskalkulationen/:id";
    readonly stuecklisten: "/stuecklisten";
    readonly stueckliste: "/stuecklisten/:id";
    readonly objekte: "/objekte";
    readonly konfigurationen: "/konfigurationen";
    readonly nachweise: "/nachweise";
    readonly objekt: "/objekte/:id";
    readonly pruefprotokolle: "/pruefprotokolle";
    readonly pruefprotokoll: "/pruefprotokolle/:id";
    readonly schadenfaelle: "/schadenfaelle";
    readonly schadenfall: "/schadenfaelle/:id";
    readonly qualitaet: "/qualitaet";
    readonly fertigungsverfolgung: "/fertigungsverfolgung";
    readonly fertigungsteil: "/fertigungsverfolgung/teile/:id";
    readonly produktionsmonitor: "/produktionsmonitor";
    readonly arbeitsplanung: "/arbeitsplanung";
    readonly touren: "/touren";
    readonly tour: "/touren/:id";
    readonly ladeliste: "/ladeliste";
    readonly meineTour: "/meine-tour";
    readonly etiketten: "/etiketten";
    readonly zahlungseingaenge: "/finanzen/zahlungseingaenge";
    readonly liquiditaet: "/finanzen/liquiditaet";
    readonly kiImport: "/ki-import";
    readonly kiImportLauf: "/ki-import/:id";
    /** Zustimmungsseite für KI-Clients (OAuth-Autorisierung des MCP-Zugangs) */
    readonly kiFreigabe: "/ki-zugriff/freigabe";
    /** Nicht unter /personal/…, weil das mit /personal/:id kollidiert */
    readonly lohndaten: "/lohndaten";
    readonly arbeitsauftraege: "/arbeitsauftraege";
    readonly arbeitsauftrag: "/arbeitsauftraege/:id";
    readonly meineArbeitsauftraege: "/meine-arbeitsauftraege";
    readonly betriebsmittel: "/betriebsmittel";
    readonly betriebsmittelPruefungen: "/betriebsmittel/pruefungen";
    readonly betriebsmittelDetail: "/betriebsmittel/:id";
    readonly betriebsmittelAusleihe: "/betriebsmittel/ausleihe";
    readonly betriebsmittelAuslastung: "/betriebsmittel/auslastung";
    readonly wareneingang: "/wareneingang";
    readonly wareneingangPruefen: "/wareneingang/pruefen/:id";
    /**
     * Kundenportal für Kundinnen und Kunden: eigener Einstieg mit eigenem Layout und eigener Sitzung
     * (Cookie rk_portal), ohne Mitarbeiter-Navigation. Unterseiten siehe PORTAL_ROUTES (portal.ts).
     */
    readonly portal: "/portal/*";
    /** Öffentliche Seite für externe Feedbackgebende (Zugang nur über den persönlichen Link) */
    readonly feedbackExtern: "/rueckmeldung/:token";
    readonly permalink: "/go/*";
};
export type RouteKey = keyof typeof ROUTES;
export type Query = Record<string, string | number | boolean | null | undefined>;
/** Seitenadresse aus Routenschlüssel, Parametern und Abfrage; fehlende Pflichtparameter sind ein Programmfehler. */
export declare function pfad(route: RouteKey, params?: Record<string, string | number | undefined>, query?: Query): string;
export declare const ERP_MODULE: readonly [{
    readonly key: "allgemein";
    readonly name: string;
    readonly permissions: ["chat.nutzen", "chat.kanaele_verwalten", "chat.verwalten", "chat.gesamtexport"];
}, {
    readonly key: "vertrieb";
    readonly name: string;
    readonly permissions: ["kunden.lesen", "kunden.schreiben", "kommunikation.lesen", "kommunikation.senden", "belege.lesen", "belege.schreiben", "kalkulation.ausfuehren", "kalkulation.speichern", "preise.vk", "telefonie.nutzen", "telefonie.verwalten", "telefonie.inhalte", "datenschutz.verwalten", "lieferscheine.lesen", "lieferscheine.schreiben", "preise.kundenpreise_verwalten", "portal.verwalten", "portal.freigeben", "portal.vertreten", "preise.kundenkonditionen", "einsaetze.eigene_planen", "rahmenvertraege.lesen", "rahmenvertraege.verwalten", "omnikant.lesen", "omnikant.konfigurieren", "omnikant.freigeben", "omnikant.portal", "omnikant.verwalten"];
}, {
    readonly key: "einkauf";
    readonly name: string;
    readonly permissions: ["lieferanten.lesen", "lieferanten.schreiben", "preise.ek", "bestellungen.lesen", "bestellungen.ausloesen"];
}, {
    readonly key: "material";
    readonly name: string;
    readonly menue: string;
    readonly permissions: ["artikel.lesen", "artikel.schreiben", "lager.lesen", "wareneingang.buchen", "inventur.durchfuehren", "inventur.abschliessen", "etiketten.drucken", "lager.entnehmen", "restmaterial.buchen", "restmaterial.entsorgen", "zuschnitt.optimieren", "zuschnitt.freigeben", "bauteile.lesen", "bauteile.bearbeiten", "bauteile.ausgeben"];
}, {
    readonly key: "produktion";
    readonly name: string;
    readonly permissions: ["shopfloor.lesen", "shopfloor.steuern", "arbeitsauftraege.eigene", "arbeitsauftraege.adhoc", "arbeitsauftraege.planen", "fertigung.planen", "fertigung.rueckmelden"];
}, {
    readonly key: "projekte";
    readonly name: string;
    readonly permissions: ["projekte.lesen", "projekte.planen", "einsaetze.lesen", "einsaetze.planen", "einsaetze.eigene", "reklamationen.lesen", "reklamationen.schreiben", "wartung.lesen", "wartung.schreiben", "nachkalkulation.lesen", "checklisten.verwalten", "checklisten.freigeben", "checklisten.kalibrierung_ausnahme", "plaene.lesen", "plaene.bearbeiten", "aufmass.formen", "schadenfaelle.lesen", "schadenfaelle.schreiben", "schadenfaelle.versicherung", "qualitaet.nachfertigung", "objekte.lesen", "objekte.schreiben", "objekte.melden", "nachweise.lesen", "nachweise.pflegen", "nachweise.freigeben"];
}, {
    readonly key: "betriebsmittel";
    readonly name: string;
    readonly permissions: ["betriebsmittel.lesen", "betriebsmittel.schreiben", "betriebsmittel.einplanen", "betriebsmittel.ausleihen", "betriebsmittel.kosten", "betriebsmittel.verwalten"];
}, {
    readonly key: "finanzen";
    readonly name: string;
    readonly menue: string;
    readonly permissions: ["rechnungen.anlegen", "rechnungen.festschreiben", "eingangsrechnungen.pruefen", "eingangsrechnungen.freigeben", "eingangsrechnungen.freigeben_unbegrenzt", "gobd.export", "buchhaltung.schnittstellen_verwalten", "buchhaltung.export_ausfuehren", "buchhaltung.protokoll_einsehen", "mahnwesen.lesen", "mahnwesen.vorschlag_bearbeiten", "mahnwesen.versenden", "mahnwesen.verwalten", "sepa.freigeben", "zahlungsrichtlinien.verwalten", "bankdaten.bestaetigen", "bank.verwalten", "bank.abgleich"];
}, {
    readonly key: "personal";
    readonly name: string;
    readonly permissions: ["personal.eigene", "personal.kapazitaet", "quittungen.eigene", "zeiten.eigene", "zeiten.verwalten", "personal.lesen", "personal.verwalten", "abwesenheiten.genehmigen", "personalentwicklung.verwalten", "lohn.export", "fuehrerschein.pruefen", "fuehrerschein.uebersteuern"];
}, {
    readonly key: "auswertungen";
    readonly name: string;
    readonly permissions: ["auswertungen.lesen", "auswertungen.erstellen", "auswertungen.verwalten"];
}, {
    readonly key: "wissen";
    readonly name: string;
    readonly permissions: ["wissen.lesen", "wissen.beitragen", "wissen.schreiben", "wissen.freigeben", "wissen.verwalten"];
}, {
    readonly key: "dokumente";
    readonly name: string;
    readonly menue: string;
    readonly einzeln: true;
    readonly permissions: ["dms.lesen", "dms.einkaufsbelege", "dms.schreiben", "dms.verwalten", "dms.eingang", "dms.eingaenge.verwalten"];
}, {
    readonly key: "anfragen";
    readonly name: string;
    readonly einzeln: true;
    readonly permissions: ["anfragen.stellen", "anfragen.entscheiden", "anfragen.alle_sehen", "anfragen.regelwerk_verwalten"];
}, {
    readonly key: "verbesserungen";
    readonly name: string;
    readonly einzeln: true;
    readonly permissions: ["stories.verwalten", "verbesserungen.angebot_anfordern", "fehlermeldungen.alle"];
}, {
    readonly key: "administration";
    readonly name: string;
    readonly einzeln: true;
    readonly permissions: ["einstellungen.verwalten", "benutzer.verwalten", "system.backup", "system.speicherziele", "system.exit", "system.audit", "system.testdaten", "sicherheit.verwalten", "betrieb.metriken", "import.ausfuehren", "ki.nutzen", "ki.import", "ki.verwalten", "ki.assistent", "api.verwalten", "erweiterungen.verwalten", "felder.verwalten", "vertrag.lesen", "vertrag.laufzeit_waehlen", "vertrag.guthaben_kaufen", "mail.postfach", "system.wartung", "betrieb.fernzugriff", "geraete.lesen", "geraete.verwalten", "druckvorgaben.verwalten", "datenhaushalt.lesen", "datenhaushalt.verwalten"];
}];
export type ModulKey = (typeof ERP_MODULE)[number]['key'];
/**
 * Gruppen der Administration. 0.13.0: „Fachbereiche“ enthält die Einstellungen der Fachbereiche des Core (Vertrieb,
 * Material, Personal …); „Module“ enthält ausschließlich die Modulverwaltung und die Einstellungen installierbarer
 * Module (Administration › Module › <Modul>). Funktionen eines Moduls erscheinen immer unter „Module“.
 */
export type AdminGruppe = 'Zugriff' | 'Unternehmen' | 'Fachbereiche' | 'Werkstatt' | 'Module' | 'Integration' | 'System';
export declare const FUNKTIONEN: readonly [{
    readonly key: "allgemein.uebersicht";
    readonly modul: "allgemein";
    readonly label: string;
    readonly ziel: {
        readonly route: "start";
    };
    readonly exakt: true;
    readonly menue: true;
    readonly mobil: 0;
}, {
    readonly key: "allgemein.konto";
    readonly modul: "allgemein";
    readonly label: string;
    readonly ziel: {
        readonly route: "konto";
    };
}, {
    readonly key: "allgemein.suche";
    readonly modul: "allgemein";
    readonly label: string;
}, {
    readonly key: "allgemein.benachrichtigungen";
    readonly modul: "allgemein";
    readonly label: string;
    readonly ziel: {
        readonly route: "benachrichtigungen";
    };
}, {
    readonly key: "allgemein.chat";
    readonly modul: "allgemein";
    readonly label: string;
    readonly ziel: {
        readonly route: "chat";
    };
    readonly permissions: ["chat.nutzen"];
}, {
    readonly key: "allgemein.anmeldung";
    readonly modul: "allgemein";
    readonly label: string;
}, {
    readonly key: "allgemein.app";
    readonly modul: "allgemein";
    readonly label: string;
}, {
    readonly key: "vertrieb.kunden";
    readonly modul: "vertrieb";
    readonly label: string;
    readonly ziel: {
        readonly route: "kunden";
    };
    readonly permissions: ["kunden.lesen"];
    readonly menue: true;
    readonly mobil: 6;
}, {
    readonly key: "vertrieb.kommunikation";
    readonly modul: "vertrieb";
    readonly label: string;
    readonly short: string;
    readonly ziel: {
        readonly route: "kommunikation";
    };
    readonly permissions: ["kommunikation.lesen"];
    readonly menue: true;
}, {
    readonly key: "vertrieb.angebote";
    readonly modul: "vertrieb";
    readonly label: string;
    readonly ziel: {
        readonly route: "belege";
        readonly query: {
            readonly typ: "angebot";
        };
    };
    readonly permissions: ["belege.lesen"];
    readonly menue: true;
    readonly mobil: 5;
}, {
    readonly key: "vertrieb.auftraege";
    readonly modul: "vertrieb";
    readonly label: string;
    readonly ziel: {
        readonly route: "belege";
        readonly query: {
            readonly typ: "auftrag";
        };
    };
    readonly permissions: ["belege.lesen"];
    readonly menue: true;
}, {
    readonly key: "vertrieb.kalkulationen";
    readonly modul: "vertrieb";
    readonly label: string;
    readonly short: string;
    readonly ziel: {
        readonly route: "kalkulationen";
    };
    readonly permissions: ["kalkulation.ausfuehren"];
    readonly menue: true;
    readonly mobil: 8;
}, {
    readonly key: "vertrieb.leistungskalkulationen";
    readonly modul: "vertrieb";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        readonly route: "leistungskalkulationen";
    };
    readonly permissions: ["kalkulation.ausfuehren"];
    readonly menue: true;
    readonly unter: "vertrieb.kalkulationen";
}, {
    readonly key: "vertrieb.lieferscheine";
    readonly modul: "vertrieb";
    readonly label: string;
    readonly short: string;
    readonly ziel: {
        readonly route: "lieferscheine";
    };
    readonly permissions: ["lieferscheine.lesen"];
    readonly menue: true;
}, {
    readonly key: "vertrieb.rahmenvertraege";
    readonly modul: "vertrieb";
    readonly label: string;
    readonly titel: string;
    readonly short: string;
    readonly ziel: {
        readonly route: "rahmenvertraege";
    };
    readonly permissions: ["rahmenvertraege.lesen"];
    readonly menue: true;
}, {
    readonly key: "vertrieb.kundenpreise";
    readonly modul: "vertrieb";
    readonly label: string;
    readonly titel: string;
    readonly short: string;
    readonly ziel: {
        readonly route: "kundenpreise";
    };
    readonly permissions: ["preise.kundenpreise_verwalten"];
    readonly menue: true;
}, {
    readonly key: "vertrieb.kundenportal";
    readonly modul: "vertrieb";
    readonly label: string;
    readonly titel: string;
    readonly short: string;
    readonly ziel: {
        readonly route: "kundenportal";
    };
    readonly permissions: ["portal.freigeben", "portal.verwalten"];
    readonly menue: true;
}, {
    readonly key: "vertrieb.omnikant";
    readonly modul: "vertrieb";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        readonly route: "konfigurationen";
    };
    readonly permissions: ["omnikant.lesen"];
    readonly kundenansicht: true;
    readonly menue: true;
}, {
    readonly key: "einkauf.bestellungen";
    readonly modul: "einkauf";
    readonly label: string;
    readonly ziel: {
        readonly route: "bestellungen";
    };
    readonly permissions: ["bestellungen.lesen"];
    readonly menue: true;
}, {
    readonly key: "einkauf.preisanfragen";
    readonly modul: "einkauf";
    readonly label: string;
    readonly titel: string;
    readonly short: string;
    readonly ziel: {
        readonly route: "preisanfragen";
    };
    readonly permissions: ["bestellungen.lesen"];
    readonly menue: true;
}, {
    readonly key: "einkauf.lieferanten";
    readonly modul: "einkauf";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        readonly route: "lieferanten";
    };
    readonly permissions: ["lieferanten.lesen"];
    readonly menue: true;
}, {
    readonly key: "material.artikel";
    readonly modul: "material";
    readonly label: string;
    readonly ziel: {
        readonly route: "artikel";
    };
    readonly permissions: ["artikel.lesen"];
    readonly kundenansicht: true;
    readonly menue: true;
}, {
    readonly key: "material.lager";
    readonly modul: "material";
    readonly label: string;
    readonly short: string;
    readonly ziel: {
        readonly route: "lager";
    };
    readonly permissions: ["lager.lesen"];
    readonly menue: true;
}, {
    readonly key: "material.wareneingang_pruefung";
    readonly modul: "material";
    readonly label: string;
    readonly titel: string;
    readonly short: string;
    readonly ziel: {
        readonly route: "wareneingang";
    };
    readonly permissions: ["wareneingang.buchen"];
    readonly menue: true;
    readonly mobil: 6.8;
}, {
    readonly key: "material.inventur";
    readonly modul: "material";
    readonly label: string;
    readonly ziel: {
        readonly route: "inventur";
    };
    readonly permissions: ["lager.lesen", "inventur.durchfuehren", "inventur.abschliessen"];
    readonly menue: true;
    readonly mobil: 6.9;
}, {
    readonly key: "material.etiketten";
    readonly modul: "material";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        readonly route: "etiketten";
    };
    readonly permissions: ["etiketten.drucken"];
    readonly menue: true;
}, {
    readonly key: "material.restmaterial";
    readonly modul: "material";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        readonly route: "restmaterial";
    };
    readonly permissions: ["lager.lesen"];
    readonly menue: true;
    readonly mobil: 6.95;
}, {
    readonly key: "material.zuschnitt";
    readonly modul: "material";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        readonly route: "zuschnitt";
    };
    readonly permissions: ["zuschnitt.optimieren"];
    readonly menue: true;
}, {
    readonly key: "material.bauteile";
    readonly modul: "material";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        readonly route: "bauteile";
    };
    readonly permissions: ["bauteile.lesen"];
    readonly menue: true;
}, {
    readonly key: "material.stuecklisten";
    readonly modul: "material";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        readonly route: "stuecklisten";
    };
    readonly permissions: ["kalkulation.ausfuehren"];
    readonly menue: true;
}, {
    readonly key: "material.artikelarten";
    readonly modul: "material";
    readonly label: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["einstellungen.verwalten", "artikel.schreiben"];
    readonly admin: "Fachbereiche";
    readonly rang: 57.5;
}, {
    readonly key: "produktion.fertigung";
    readonly modul: "produktion";
    readonly label: string;
    readonly ziel: {
        readonly route: "shopfloor";
    };
    readonly permissions: ["shopfloor.lesen"];
    readonly exakt: true;
    readonly menue: true;
    readonly mobil: 10;
}, {
    readonly key: "produktion.maschineneinrichtung";
    readonly modul: "produktion";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["einstellungen.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 61;
}, {
    readonly key: "produktion.fertigungsrouten";
    readonly modul: "produktion";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["einstellungen.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 61.1;
}, {
    readonly key: "produktion.arbeitsauftraege";
    readonly modul: "produktion";
    readonly label: string;
    readonly titel: string;
    readonly short: string;
    readonly ziel: {
        readonly route: "arbeitsauftraege";
    };
    readonly permissions: ["arbeitsauftraege.planen"];
    readonly menue: true;
}, {
    readonly key: "produktion.meine_arbeitsauftraege";
    readonly modul: "produktion";
    readonly label: string;
    readonly short: string;
    readonly ziel: {
        readonly route: "meineArbeitsauftraege";
    };
    readonly permissions: ["arbeitsauftraege.eigene", "arbeitsauftraege.adhoc"];
    readonly menue: true;
    readonly mobil: 1.5;
}, {
    readonly key: "produktion.arbeitsplanung";
    readonly modul: "produktion";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        readonly route: "arbeitsplanung";
    };
    readonly permissions: ["fertigung.planen"];
    readonly menue: true;
}, {
    readonly key: "produktion.fertigungsverfolgung";
    readonly modul: "produktion";
    readonly label: string;
    readonly titel: string;
    readonly short: string;
    readonly ziel: {
        readonly route: "fertigungsverfolgung";
    };
    readonly permissions: ["shopfloor.lesen"];
    readonly menue: true;
    readonly mobil: 10.5;
}, {
    readonly key: "produktion.produktionsmonitor";
    readonly modul: "produktion";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        readonly route: "produktionsmonitor";
    };
    readonly permissions: ["shopfloor.lesen"];
    readonly menue: true;
    readonly unter: "produktion.fertigungsverfolgung";
}, {
    readonly key: "projekte.projekte";
    readonly modul: "projekte";
    readonly label: string;
    readonly ziel: {
        readonly route: "projekte";
    };
    readonly permissions: ["projekte.lesen"];
    readonly menue: true;
    readonly mobil: 4;
}, {
    readonly key: "projekte.einsatzplanung";
    readonly modul: "projekte";
    readonly label: string;
    readonly short: string;
    readonly ziel: {
        readonly route: "einsaetze";
    };
    readonly permissions: ["einsaetze.lesen"];
    readonly menue: true;
    readonly mobil: 3;
}, {
    readonly key: "projekte.wochenliste";
    readonly modul: "projekte";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        readonly route: "wochenliste";
    };
    readonly permissions: ["einsaetze.lesen"];
    readonly unter: "projekte.einsatzplanung";
}, {
    readonly key: "projekte.kapazitaet";
    readonly modul: "projekte";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        readonly route: "kapazitaet";
    };
    readonly permissions: ["personal.lesen", "personal.kapazitaet", "projekte.planen", "einsaetze.planen", "betriebsmittel.lesen", "shopfloor.lesen", "arbeitsauftraege.planen"];
    readonly menue: true;
}, {
    readonly key: "projekte.meine_einsaetze";
    readonly modul: "projekte";
    readonly label: string;
    readonly short: string;
    readonly ziel: {
        readonly route: "meineEinsaetze";
    };
    readonly permissions: ["einsaetze.eigene"];
    readonly menue: true;
    readonly mobil: 1;
}, {
    readonly key: "projekte.touren";
    readonly modul: "projekte";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        readonly route: "touren";
    };
    readonly permissions: ["einsaetze.planen", "einsaetze.lesen", "lager.lesen", "betriebsmittel.lesen"];
    readonly menue: true;
}, {
    readonly key: "projekte.ladeliste";
    readonly modul: "projekte";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        readonly route: "ladeliste";
    };
    readonly permissions: ["einsaetze.planen", "einsaetze.lesen", "lager.lesen", "betriebsmittel.lesen"];
    readonly menue: true;
    readonly unter: "projekte.touren";
}, {
    readonly key: "projekte.meine_tour";
    readonly modul: "projekte";
    readonly label: string;
    readonly short: string;
    readonly ziel: {
        readonly route: "meineTour";
    };
    readonly permissions: ["einsaetze.eigene"];
    readonly menue: true;
    readonly mobil: 1.2;
}, {
    readonly key: "projekte.reklamationen";
    readonly modul: "projekte";
    readonly label: string;
    readonly short: string;
    readonly ziel: {
        readonly route: "reklamationen";
    };
    readonly permissions: ["reklamationen.lesen"];
    readonly menue: true;
    readonly mobil: 7;
}, {
    readonly key: "projekte.plaene";
    readonly modul: "projekte";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        readonly route: "plaene";
    };
    readonly permissions: ["plaene.lesen"];
    readonly menue: true;
    readonly mobil: 5.6;
}, {
    readonly key: "projekte.objekte";
    readonly modul: "projekte";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        readonly route: "objekte";
    };
    readonly permissions: ["objekte.lesen"];
    readonly menue: true;
    readonly mobil: 5.5;
}, {
    readonly key: "projekte.nachweise";
    readonly modul: "projekte";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        readonly route: "nachweise";
    };
    readonly permissions: ["nachweise.lesen"];
    readonly menue: true;
}, {
    readonly key: "projekte.wartung";
    readonly modul: "projekte";
    readonly label: string;
    readonly short: string;
    readonly ziel: {
        readonly route: "wartung";
    };
    readonly permissions: ["wartung.lesen"];
    readonly menue: true;
}, {
    readonly key: "projekte.nachkalkulation";
    readonly modul: "projekte";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        readonly route: "nachkalkulation";
    };
    readonly permissions: ["nachkalkulation.lesen"];
    readonly menue: true;
}, {
    readonly key: "projekte.schadenfaelle";
    readonly modul: "projekte";
    readonly label: string;
    readonly titel: string;
    readonly short: string;
    readonly ziel: {
        readonly route: "schadenfaelle";
    };
    readonly permissions: ["schadenfaelle.lesen"];
    readonly menue: true;
    readonly mobil: 7.5;
}, {
    readonly key: "projekte.pruefprotokolle";
    readonly modul: "projekte";
    readonly label: string;
    readonly titel: string;
    readonly short: string;
    readonly ziel: {
        readonly route: "pruefprotokolle";
    };
    readonly permissions: ["checklisten.verwalten", "checklisten.freigeben", "objekte.lesen", "objekte.melden", "objekte.schreiben", "einsaetze.planen", "arbeitsauftraege.planen", "reklamationen.lesen"];
    readonly menue: true;
}, {
    readonly key: "projekte.qualitaet";
    readonly modul: "projekte";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        readonly route: "qualitaet";
    };
    readonly permissions: ["reklamationen.lesen"];
    readonly menue: true;
}, {
    readonly key: "projekte.offline";
    readonly modul: "projekte";
    readonly menueBereich: "montage";
    readonly label: string;
}, {
    readonly key: "finanzen.rechnungen";
    readonly modul: "finanzen";
    readonly label: string;
    readonly ziel: {
        readonly route: "belege";
        readonly query: {
            readonly typ: "rechnung";
        };
    };
    readonly permissions: ["belege.lesen"];
    readonly menue: true;
    readonly mobil: 4.5;
}, {
    readonly key: "finanzen.eingangsrechnungen";
    readonly modul: "finanzen";
    readonly label: string;
    readonly short: string;
    readonly ziel: {
        readonly route: "eingangsrechnungen";
    };
    readonly permissions: ["eingangsrechnungen.pruefen", "eingangsrechnungen.freigeben", "eingangsrechnungen.freigeben_unbegrenzt", "gobd.export"];
    readonly menue: true;
}, {
    readonly key: "finanzen.freigaberegeln";
    readonly modul: "finanzen";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["einstellungen.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 66;
}, {
    readonly key: "finanzen.mahnwesen";
    readonly modul: "finanzen";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        readonly route: "mahnwesen";
    };
    readonly permissions: ["mahnwesen.lesen"];
    readonly menue: true;
}, {
    readonly key: "finanzen.zahlungsfreigaben";
    readonly modul: "finanzen";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["zahlungsrichtlinien.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 66.4;
}, {
    readonly key: "finanzen.mahnstufen";
    readonly modul: "finanzen";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["mahnwesen.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 66.5;
}, {
    readonly key: "finanzen.buchhaltung";
    readonly modul: "finanzen";
    readonly label: string;
    readonly short: string;
    readonly titel: string;
    readonly ziel: {
        readonly route: "buchhaltung";
    };
    readonly permissions: ["buchhaltung.export_ausfuehren", "buchhaltung.protokoll_einsehen", "sepa.freigeben"];
    readonly menue: true;
}, {
    readonly key: "finanzen.betriebspruefung";
    readonly modul: "finanzen";
    readonly label: string;
    readonly short: "GoBD";
    readonly ziel: {
        readonly route: "buchhaltung";
        readonly query: {
            readonly tab: "pruefung";
        };
    };
    readonly permissions: ["gobd.export"];
}, {
    readonly key: "finanzen.zahlungseingaenge";
    readonly modul: "finanzen";
    readonly label: string;
    readonly titel: string;
    readonly short: string;
    readonly ziel: {
        readonly route: "zahlungseingaenge";
    };
    readonly permissions: ["bank.abgleich", "buchhaltung.export_ausfuehren", "buchhaltung.protokoll_einsehen"];
    readonly menue: true;
}, {
    readonly key: "finanzen.liquiditaet";
    readonly modul: "finanzen";
    readonly label: string;
    readonly ziel: {
        readonly route: "liquiditaet";
    };
    readonly permissions: ["bank.abgleich"];
    readonly menue: true;
}, {
    readonly key: "personal.mein_bereich";
    readonly modul: "personal";
    readonly label: string;
    readonly short: string;
    readonly ziel: {
        readonly route: "meinBereich";
    };
    readonly permissions: ["personal.eigene"];
    readonly menue: true;
    readonly mobil: 12;
}, {
    readonly key: "personal.quittungen";
    readonly modul: "personal";
    readonly label: string;
    readonly short: string;
    readonly ziel: {
        readonly route: "meineQuittungen";
    };
    readonly permissions: ["quittungen.eigene"];
    readonly menue: true;
}, {
    readonly key: "personal.arbeitszeit";
    readonly modul: "personal";
    readonly label: string;
    readonly short: string;
    readonly ziel: {
        readonly route: "arbeitszeit";
    };
    readonly permissions: ["zeiten.eigene"];
    readonly exakt: true;
    readonly menue: true;
    readonly mobil: 2;
}, {
    readonly key: "personal.arbeitszeiten";
    readonly modul: "personal";
    readonly label: string;
    readonly short: string;
    readonly ziel: {
        readonly route: "arbeitszeiten";
    };
    readonly permissions: ["zeiten.verwalten"];
    readonly menue: true;
}, {
    readonly key: "personal.mitarbeiter";
    readonly modul: "personal";
    readonly label: string;
    readonly ziel: {
        readonly route: "personal";
    };
    readonly permissions: ["personal.lesen"];
    readonly menue: true;
}, {
    readonly key: "personal.abwesenheiten";
    readonly modul: "personal";
    readonly label: string;
    readonly ziel: {
        readonly route: "abwesenheiten";
    };
    readonly permissions: ["personal.lesen", "abwesenheiten.genehmigen", "personal.kapazitaet"];
    readonly menue: true;
    readonly mobil: 6.5;
}, {
    readonly key: "personal.auslastung";
    readonly modul: "personal";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        readonly route: "kapazitaet";
        readonly query: {
            readonly ansicht: "personen";
        };
    };
    readonly permissions: ["personal.lesen", "personal.kapazitaet"];
    readonly unter: "projekte.kapazitaet";
}, {
    readonly key: "personal.qualifikationen";
    readonly modul: "personal";
    readonly label: string;
    readonly titel: string;
    readonly short: string;
    readonly ziel: {
        readonly route: "qualifikationen";
    };
    readonly permissions: ["personal.lesen", "personal.verwalten", "personal.kapazitaet"];
    readonly menue: true;
}, {
    readonly key: "personal.fuehrerschein";
    readonly modul: "personal";
    readonly label: string;
    readonly titel: string;
    readonly short: string;
    readonly ziel: {
        readonly route: "fuehrerschein";
    };
    readonly permissions: ["personal.eigene", "fuehrerschein.pruefen"];
    readonly menue: true;
}, {
    readonly key: "personal.fuehrerschein_einstellungen";
    readonly modul: "personal";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["personal.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 68.47;
}, {
    readonly key: "personal.vertretungen";
    readonly modul: "personal";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["personal.lesen", "personal.verwalten", "benutzer.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 68.45;
}, {
    readonly key: "personal.kataloge";
    readonly modul: "personal";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["einstellungen.verwalten", "personal.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 68.5;
}, {
    readonly key: "personal.entwicklung";
    readonly modul: "personal";
    readonly label: string;
    readonly short: string;
    readonly ziel: {
        readonly route: "entwicklung";
    };
    readonly permissions: ["personalentwicklung.verwalten"];
    readonly menue: true;
}, {
    readonly key: "personal.lohndaten";
    readonly modul: "personal";
    readonly label: string;
    readonly titel: string;
    readonly short: string;
    readonly ziel: {
        readonly route: "lohndaten";
    };
    readonly permissions: ["lohn.export"];
    readonly menue: true;
}, {
    readonly key: "auswertungen.dashboards";
    readonly modul: "auswertungen";
    readonly label: string;
    readonly ziel: {
        readonly route: "auswertungen";
    };
    readonly permissions: ["auswertungen.lesen"];
    readonly menue: true;
}, {
    readonly key: "auswertungen.berichte";
    readonly modul: "auswertungen";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        readonly route: "auswertungBerichte";
    };
    readonly permissions: ["auswertungen.lesen"];
    readonly menue: true;
}, {
    readonly key: "wissen.uebersicht";
    readonly modul: "wissen";
    readonly label: string;
    readonly titel: string;
    readonly short: string;
    readonly ziel: {
        readonly route: "wissen";
    };
    readonly exakt: true;
    readonly menue: true;
    readonly mobil: 13;
}, {
    readonly key: "wissen.hilfe";
    readonly modul: "wissen";
    readonly label: string;
    readonly short: string;
    readonly ziel: {
        readonly route: "hilfe";
    };
    readonly menue: true;
}, {
    readonly key: "wissen.firmenwissen";
    readonly modul: "wissen";
    readonly label: string;
    readonly ziel: {
        readonly route: "firmenwissen";
    };
    readonly permissions: ["wissen.lesen"];
    readonly menue: true;
}, {
    readonly key: "wissen.fragen";
    readonly modul: "wissen";
    readonly label: string;
    readonly short: string;
    readonly ziel: {
        readonly route: "wissenFragen";
    };
    readonly permissions: ["wissen.lesen"];
    readonly menue: true;
}, {
    readonly key: "dokumente.dms";
    readonly modul: "dokumente";
    readonly label: string;
    readonly ziel: {
        readonly route: "dms";
    };
    readonly permissions: ["dms.lesen"];
    readonly menue: true;
    readonly mobil: 11;
}, {
    readonly key: "dokumente.eingang";
    readonly modul: "dokumente";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        readonly route: "dmsEingang";
    };
    readonly permissions: ["dms.eingang"];
    readonly menue: true;
}, {
    readonly key: "dokumente.eingaenge";
    readonly modul: "dokumente";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["dms.eingaenge.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 71.3;
}, {
    readonly key: "dokumente.typen";
    readonly modul: "dokumente";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["dms.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 71;
}, {
    readonly key: "dokumente.ki";
    readonly modul: "dokumente";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["dms.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 71.6;
}, {
    readonly key: "anfragen.anfragen";
    readonly modul: "anfragen";
    readonly label: string;
    readonly short: string;
    readonly ziel: {
        readonly route: "anfragen";
    };
    readonly permissions: ["anfragen.stellen", "anfragen.entscheiden", "anfragen.alle_sehen"];
    readonly menue: true;
    readonly mobil: 3.5;
}, {
    readonly key: "anfragen.regelwerk";
    readonly modul: "anfragen";
    readonly label: string;
    readonly titel: string;
    readonly adminLabel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["anfragen.regelwerk_verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 66.65;
}, {
    readonly key: "verbesserungen.stories";
    readonly modul: "verbesserungen";
    readonly label: string;
    readonly ziel: {
        readonly route: "verbesserungen";
    };
    readonly menue: true;
    readonly menueBereich: "wissen";
}, {
    readonly key: "verbesserungen.fehlermeldungen";
    readonly modul: "verbesserungen";
    readonly label: string;
    readonly titel: string;
    readonly short: string;
    readonly ziel: {
        readonly route: "fehlermeldungen";
    };
    readonly menue: true;
    readonly menueBereich: "wissen";
}, {
    readonly key: "administration.systemuebersicht";
    readonly modul: "administration";
    readonly label: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["system.audit"];
    readonly admin: "System";
    readonly adminEintrag: string;
    readonly rang: 0;
}, {
    readonly key: "administration.benutzer";
    readonly modul: "administration";
    readonly label: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["benutzer.verwalten"];
    readonly admin: "Zugriff";
    readonly rang: 10;
}, {
    readonly key: "administration.rollen";
    readonly modul: "administration";
    readonly label: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["benutzer.verwalten"];
    readonly admin: "Zugriff";
    readonly rang: 11;
}, {
    readonly key: "administration.sicherheit";
    readonly modul: "administration";
    readonly label: string;
    readonly titel: string;
    readonly reiterLabel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["sicherheit.verwalten"];
    readonly admin: "Zugriff";
    readonly rang: 12;
}, {
    readonly key: "administration.virenpruefung";
    readonly modul: "administration";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["betrieb.metriken"];
    readonly admin: "Zugriff";
    readonly rang: 12.5;
    readonly reiterVon: "administration.sicherheit";
}, {
    readonly key: "administration.firma";
    readonly modul: "administration";
    readonly label: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["einstellungen.verwalten"];
    readonly admin: "Unternehmen";
    readonly rang: 20;
}, {
    readonly key: "administration.belegtexte";
    readonly modul: "vertrieb";
    readonly label: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["einstellungen.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 52;
}, {
    readonly key: "administration.email";
    readonly modul: "administration";
    readonly label: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["einstellungen.verwalten"];
    readonly admin: "Integration";
    readonly adminEintrag: string;
    readonly rang: 30;
}, {
    readonly key: "administration.postfach";
    readonly modul: "administration";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["mail.postfach"];
    readonly admin: "Integration";
    readonly reiterVon: "administration.email";
    readonly rang: 30.5;
}, {
    readonly key: "administration.buchhaltung";
    readonly modul: "finanzen";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["buchhaltung.schnittstellen_verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 66.6;
}, {
    readonly key: "administration.peppol";
    readonly modul: "finanzen";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["buchhaltung.schnittstellen_verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 66.8;
}, {
    readonly key: "administration.kundenportal";
    readonly modul: "vertrieb";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["portal.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 51.7;
}, {
    readonly key: "administration.betrieb";
    readonly modul: "administration";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["betrieb.metriken"];
    readonly admin: "System";
    readonly reiterVon: "administration.systemuebersicht";
    readonly rang: 38;
}, {
    readonly key: "administration.benachrichtigungen";
    readonly modul: "administration";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["einstellungen.verwalten"];
    readonly admin: "System";
    readonly adminEintrag: string;
    readonly rang: 39;
}, {
    readonly key: "administration.chat";
    readonly modul: "administration";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["chat.verwalten"];
    readonly admin: "System";
    readonly reiterVon: "administration.benachrichtigungen";
    readonly rang: 39.5;
}, {
    readonly key: "administration.sicherung";
    readonly modul: "administration";
    readonly label: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["system.backup"];
    readonly admin: "System";
    readonly adminEintrag: string;
    readonly rang: 40;
}, {
    readonly key: "administration.speicherziele";
    readonly modul: "administration";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["system.speicherziele"];
    readonly admin: "System";
    readonly reiterVon: "administration.sicherung";
    readonly rang: 40.5;
}, {
    readonly key: "administration.exit";
    readonly modul: "administration";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["system.exit"];
    readonly admin: "System";
    readonly reiterVon: "administration.sicherung";
    readonly rang: 40.7;
}, {
    readonly key: "administration.protokoll";
    readonly modul: "administration";
    readonly label: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["system.audit"];
    readonly admin: "System";
    readonly rang: 41;
}, {
    readonly key: "administration.testdaten";
    readonly modul: "administration";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["system.testdaten"];
    readonly admin: "System";
    readonly reiterVon: "administration.import";
    readonly rang: 43;
}, {
    readonly key: "administration.import";
    readonly modul: "administration";
    readonly label: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["import.ausfuehren", "ki.import", "dms.verwalten", "betriebsmittel.schreiben"];
    readonly admin: "System";
    readonly adminEintrag: string;
    readonly rang: 44;
}, {
    readonly key: "finanzen.zahlungsverkehr";
    readonly modul: "finanzen";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["buchhaltung.schnittstellen_verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 66.2;
}, {
    readonly key: "administration.bank";
    readonly modul: "finanzen";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["bank.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 66.7;
}, {
    readonly key: "administration.telefonie";
    readonly modul: "administration";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["telefonie.verwalten"];
    readonly admin: "Integration";
    readonly reiterVon: "administration.email";
    readonly rang: 33.7;
}, {
    readonly key: "administration.sms";
    readonly modul: "administration";
    readonly label: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["einstellungen.verwalten"];
    readonly admin: "Integration";
    readonly reiterVon: "administration.email";
    readonly rang: 33.8;
}, {
    readonly key: "administration.api_zugaenge";
    readonly modul: "administration";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["api.verwalten"];
    readonly admin: "Integration";
    readonly rang: 33.5;
}, {
    readonly key: "administration.ki";
    readonly modul: "administration";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["ki.verwalten"];
    readonly admin: "Integration";
    readonly rang: 34;
}, {
    readonly key: "administration.standort_gateways";
    readonly modul: "administration";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["geraete.lesen", "druckvorgaben.verwalten"];
    readonly admin: "Integration";
    readonly rang: 35;
}, {
    readonly key: "administration.mcp";
    readonly modul: "administration";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: {
            reiter: string;
        } | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["ki.verwalten"];
}, {
    readonly key: "administration.ki_assistent";
    readonly modul: "administration";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: {
            reiter: string;
        } | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["ki.verwalten"];
}, {
    readonly key: "administration.ki_import";
    readonly modul: "administration";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        readonly route: "kiImport";
    };
    readonly permissions: ["ki.import"];
}, {
    readonly key: "allgemein.ki_freigabe";
    readonly modul: "allgemein";
    readonly label: string;
    readonly ziel: {
        readonly route: "kiFreigabe";
    };
    readonly permissions: ["ki.nutzen"];
}, {
    readonly key: "administration.module";
    readonly modul: "administration";
    readonly label: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["einstellungen.verwalten"];
    readonly admin: "Module";
    readonly adminEintrag: string;
    readonly rang: 50;
}, {
    readonly key: "administration.sprachen";
    readonly modul: "administration";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["erweiterungen.verwalten"];
    readonly admin: "Module";
    readonly reiterVon: "administration.module";
    readonly rang: 50.5;
}, {
    readonly key: "vertrieb.einstellungen";
    readonly modul: "vertrieb";
    readonly label: string;
    readonly titel: string;
    readonly adminLabel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["einstellungen.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 51;
}, {
    readonly key: "einkauf.einstellungen";
    readonly modul: "einkauf";
    readonly label: string;
    readonly titel: string;
    readonly adminLabel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["einstellungen.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 55;
}, {
    readonly key: "material.einstellungen";
    readonly modul: "material";
    readonly label: string;
    readonly titel: string;
    readonly adminLabel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["einstellungen.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 57;
}, {
    readonly key: "produktion.einstellungen";
    readonly modul: "produktion";
    readonly label: string;
    readonly titel: string;
    readonly adminLabel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["einstellungen.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 60;
}, {
    readonly key: "projekte.einstellungen";
    readonly modul: "projekte";
    readonly label: string;
    readonly titel: string;
    readonly adminLabel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["einstellungen.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 63;
}, {
    readonly key: "finanzen.einstellungen";
    readonly modul: "finanzen";
    readonly label: string;
    readonly titel: string;
    readonly adminLabel: string;
    readonly reiterLabel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["einstellungen.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 65;
}, {
    readonly key: "personal.einstellungen";
    readonly modul: "personal";
    readonly label: string;
    readonly titel: string;
    readonly adminLabel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["einstellungen.verwalten", "personal.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 68;
}, {
    readonly key: "auswertungen.einstellungen";
    readonly modul: "auswertungen";
    readonly label: string;
    readonly titel: string;
    readonly adminLabel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["einstellungen.verwalten", "auswertungen.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 69;
}, {
    readonly key: "dokumente.einstellungen";
    readonly modul: "dokumente";
    readonly label: string;
    readonly titel: string;
    readonly adminLabel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["einstellungen.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 70;
}, {
    readonly key: "wissen.einstellungen";
    readonly modul: "wissen";
    readonly label: string;
    readonly titel: string;
    readonly adminLabel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["wissen.verwalten"];
    readonly admin: "Fachbereiche";
    readonly adminEintrag: string;
    readonly rang: 72;
}, {
    readonly key: "verbesserungen.einstellungen";
    readonly modul: "verbesserungen";
    readonly label: string;
    readonly titel: string;
    readonly adminLabel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["einstellungen.verwalten", "stories.verwalten"];
    readonly admin: "Fachbereiche";
    readonly reiterVon: "wissen.einstellungen";
    readonly rang: 73;
}, {
    readonly key: "betriebsmittel.uebersicht";
    readonly modul: "betriebsmittel";
    readonly label: string;
    readonly titel: string;
    readonly short: string;
    readonly ziel: {
        readonly route: "betriebsmittel";
    };
    readonly permissions: ["betriebsmittel.lesen", "shopfloor.lesen"];
    readonly menue: true;
}, {
    readonly key: "produktion.maschinen";
    readonly modul: "betriebsmittel";
    readonly label: string;
    readonly titel: string;
    readonly short: string;
    readonly ziel: {
        readonly route: "betriebsmittel";
        readonly query: {
            readonly art: "maschine";
        };
    };
    readonly permissions: ["betriebsmittel.lesen", "shopfloor.lesen"];
}, {
    readonly key: "betriebsmittel.pruefungen";
    readonly modul: "betriebsmittel";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        readonly route: "betriebsmittelPruefungen";
    };
    readonly permissions: ["betriebsmittel.lesen"];
    readonly menue: true;
}, {
    readonly key: "betriebsmittel.einstellungen";
    readonly modul: "betriebsmittel";
    readonly label: string;
    readonly titel: string;
    readonly adminLabel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["betriebsmittel.verwalten", "einstellungen.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 64;
}, {
    readonly key: "betriebsmittel.ausleihe";
    readonly modul: "betriebsmittel";
    readonly label: string;
    readonly titel: string;
    readonly short: string;
    readonly ziel: {
        readonly route: "betriebsmittelAusleihe";
    };
    readonly permissions: ["betriebsmittel.lesen", "betriebsmittel.ausleihen"];
    readonly menue: true;
}, {
    readonly key: "betriebsmittel.auslastung";
    readonly modul: "betriebsmittel";
    readonly label: string;
    readonly titel: string;
    readonly short: string;
    readonly ziel: {
        readonly route: "kapazitaet";
        readonly query: {
            readonly ansicht: "betriebsmittel";
        };
    };
    readonly permissions: ["betriebsmittel.lesen", "shopfloor.lesen", "arbeitsauftraege.planen", "personal.lesen", "projekte.planen", "einsaetze.planen"];
    readonly unter: "projekte.kapazitaet";
}, {
    readonly key: "betriebsmittel.teams";
    readonly modul: "betriebsmittel";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["einsaetze.planen"];
    readonly admin: "Fachbereiche";
    readonly rang: 64.5;
}, {
    readonly key: "allgemein.scratchpad";
    readonly modul: "allgemein";
    readonly label: string;
    readonly titel: string;
}, {
    readonly key: "projekte.taetigkeiten";
    readonly modul: "projekte";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["einstellungen.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 63.5;
}, {
    readonly key: "projekte.offline_einstellungen";
    readonly modul: "projekte";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["einstellungen.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 63.6;
}, {
    readonly key: "projekte.touren_einstellungen";
    readonly modul: "projekte";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["einstellungen.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 63.62;
}, {
    readonly key: "projekte.checklisten_vorlagen";
    readonly modul: "projekte";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["checklisten.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 63.65;
}, {
    readonly key: "projekte.erstattungslisten";
    readonly modul: "projekte";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["schadenfaelle.versicherung"];
    readonly admin: "Fachbereiche";
    readonly rang: 63.66;
}, {
    readonly key: "material.preislisten";
    readonly modul: "material";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["preise.ek", "preise.vk", "schadenfaelle.versicherung"];
    readonly admin: "Fachbereiche";
    readonly rang: 57.26;
}, {
    readonly key: "material.nachweis_pflichten";
    readonly modul: "material";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["einstellungen.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 57.27;
}, {
    readonly key: "vertrieb.leistungskatalog";
    readonly modul: "vertrieb";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["einstellungen.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 57.28;
}, {
    readonly key: "vertrieb.kalkulationsschemata";
    readonly modul: "vertrieb";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["einstellungen.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 57.29;
}, {
    readonly key: "administration.vvt";
    readonly modul: "administration";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: {
            reiter: string;
        } | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["datenschutz.verwalten"];
}, {
    readonly key: "administration.vertrag";
    readonly modul: "administration";
    readonly label: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["vertrag.lesen"];
    readonly admin: "Unternehmen";
    readonly rang: 20.2;
}, {
    readonly key: "administration.versionen";
    readonly modul: "administration";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["betrieb.metriken"];
    readonly admin: "System";
    readonly reiterVon: "administration.systemuebersicht";
    readonly rang: 37;
}, {
    readonly key: "administration.wartung";
    readonly modul: "administration";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["system.wartung"];
    readonly admin: "System";
    readonly reiterVon: "administration.systemuebersicht";
    readonly rang: 37.5;
}, {
    readonly key: "material.inventur_einstellungen";
    readonly modul: "material";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["einstellungen.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 57.2;
}, {
    readonly key: "material.restmaterial_einstellungen";
    readonly modul: "material";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["einstellungen.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 57.21;
}, {
    readonly key: "material.zuschnitt_einstellungen";
    readonly modul: "material";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["einstellungen.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 57.22;
}, {
    readonly key: "material.fertigungsvorgaben";
    readonly modul: "material";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["einstellungen.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 57.23;
}, {
    readonly key: "material.lagerplaetze";
    readonly modul: "material";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["einstellungen.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 57.25;
}, {
    readonly key: "material.etikettenvorlagen";
    readonly modul: "material";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["einstellungen.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 57.3;
}, {
    readonly key: "einkauf.katalogabruf";
    readonly modul: "einkauf";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["einstellungen.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 55.5;
}, {
    readonly key: "einkauf.shopzugaenge";
    readonly modul: "einkauf";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["einstellungen.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 55.6;
}, {
    readonly key: "projekte.wartung_einstellungen";
    readonly modul: "projekte";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["einstellungen.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 63.7;
}, {
    readonly key: "administration.auswahllisten";
    readonly modul: "administration";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["einstellungen.verwalten"];
    readonly admin: "Unternehmen";
    readonly reiterVon: "administration.eigene_felder";
    readonly rang: 20.8;
}, {
    readonly key: "administration.eigene_felder";
    readonly modul: "administration";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["felder.verwalten"];
    readonly admin: "Unternehmen";
    readonly adminEintrag: string;
    readonly rang: 20.7;
}, {
    readonly key: "administration.omnikant";
    readonly modul: "administration";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["omnikant.verwalten"];
    readonly admin: "Fachbereiche";
    readonly reiterVon: "vertrieb.einstellungen";
    readonly rang: 62.7;
}, {
    readonly key: "projekte.stundensaetze";
    readonly modul: "projekte";
    readonly label: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["einstellungen.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 63.8;
}, {
    readonly key: "betriebsmittel.leihschein";
    readonly modul: "betriebsmittel";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["betriebsmittel.verwalten", "einstellungen.verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 64.2;
}, {
    readonly key: "personal.lohnarten";
    readonly modul: "personal";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["personal.verwalten", "buchhaltung.schnittstellen_verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 68.2;
}, {
    readonly key: "administration.datenschutz";
    readonly modul: "administration";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["datenschutz.verwalten"];
    readonly admin: "Unternehmen";
    readonly rang: 20.5;
}, {
    readonly key: "administration.datenhaushalt";
    readonly modul: "administration";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["datenhaushalt.lesen", "datenhaushalt.verwalten"];
    readonly admin: "Unternehmen";
    readonly reiterVon: "administration.datenschutz";
    readonly rang: 20.6;
}, {
    readonly key: "vertrieb.rabattgruppen";
    readonly modul: "vertrieb";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        query?: Record<string, string> | undefined;
        route: "admin";
        params: {
            bereich: string;
        };
    };
    readonly permissions: ["preise.kundenpreise_verwalten"];
    readonly admin: "Fachbereiche";
    readonly rang: 51.5;
}, {
    readonly key: "vertrieb.posteingang";
    readonly modul: "vertrieb";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        readonly route: "kommunikation";
        readonly query: {
            readonly reiter: "posteingang";
        };
    };
    readonly permissions: ["mail.postfach"];
}, {
    readonly key: "vertrieb.wiedervorlagen";
    readonly modul: "vertrieb";
    readonly label: string;
    readonly titel: string;
    readonly ziel: {
        readonly route: "kommunikation";
        readonly query: {
            readonly reiter: "wiedervorlagen";
        };
    };
    readonly permissions: ["kommunikation.lesen"];
}];
export type FunktionKey = (typeof FUNKTIONEN)[number]['key'];
/** Einstiegspunkt „Administration“ im Menü; sichtbar, sobald ein Admin-Bereich erlaubt ist */
export declare const ADMIN_EINSTIEG: {
    readonly key: "administration.einstieg";
    readonly modul: "administration";
    readonly label: string;
    readonly short: string;
    readonly ziel: {
        readonly route: "admin";
    };
    readonly permissions: Permission[];
    readonly menue: true;
};
export type AnyFunktionKey = FunktionKey | (typeof ADMIN_EINSTIEG)['key'];
/**
 * Funktionsschlüssel eines Moduls (Modul-SDK). Zur Laufzeit eine Zeichenkette; die Registry prüft beim Start, dass er
 * aufgelöst werden kann. Core-Code verwendet weiter die Literaltypen (FunktionKey, AnyFunktionKey).
 */
export type ModulFunktionKey = string & {
    readonly __modulFunktion?: never;
};
export declare const ENTITAETEN: {
    readonly kunde: {
        readonly label: string;
        readonly route: "kunde";
        readonly funktion: "vertrieb.kunden";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly lieferant: {
        readonly label: string;
        readonly route: "lieferant";
        readonly funktion: "einkauf.lieferanten";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly shopwarenkorb: {
        readonly label: string;
        readonly route: "shopRueckgabe";
        readonly funktion: "einkauf.bestellungen";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly beleg: {
        readonly label: string;
        readonly route: "beleg";
        readonly funktion: "vertrieb.angebote";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly einsatz: {
        readonly label: string;
        readonly route: "einsatz";
        readonly funktion: "projekte.einsatzplanung";
        readonly pfad: (id: string, q?: Query) => string;
        readonly zugriff: ["einsaetze.eigene"];
    };
    readonly reklamation: {
        readonly label: string;
        readonly route: "reklamation";
        readonly funktion: "projekte.reklamationen";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly dokument: {
        readonly label: string;
        readonly route: "dms";
        readonly funktion: "dokumente.dms";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly fertigungsauftrag: {
        readonly label: string;
        readonly route: "fertigungsauftrag";
        readonly funktion: "produktion.fertigung";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly story: {
        readonly label: string;
        readonly route: "verbesserung";
        readonly funktion: "verbesserungen.stories";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly fehlermeldung: {
        readonly label: string;
        readonly route: "fehlermeldung";
        readonly funktion: "verbesserungen.fehlermeldungen";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly eingangsrechnung: {
        readonly label: string;
        readonly route: "eingangsrechnung";
        readonly funktion: "finanzen.eingangsrechnungen";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly bestellung: {
        readonly label: string;
        readonly route: "bestellung";
        readonly funktion: "einkauf.bestellungen";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly preisanfrage: {
        readonly label: string;
        readonly route: "preisanfrage";
        readonly funktion: "einkauf.preisanfragen";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly rahmenvertrag: {
        readonly label: string;
        readonly route: "rahmenvertrag";
        readonly funktion: "vertrieb.rahmenvertraege";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly anfrage: {
        readonly label: string;
        readonly route: "anfrage";
        readonly funktion: "anfragen.anfragen";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly chat_raum: {
        readonly label: string;
        readonly route: "chatRaum";
        readonly funktion: "allgemein.chat";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly projekt: {
        readonly label: string;
        readonly route: "projekt";
        readonly funktion: "projekte.projekte";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly mitarbeiter: {
        readonly label: string;
        readonly route: "mitarbeiter";
        readonly funktion: "personal.mitarbeiter";
        readonly pfad: (id: string, q?: Query) => string;
        readonly zugriff: ["personal.eigene"];
    };
    readonly abwesenheit: {
        readonly label: string;
        readonly route: "abwesenheiten";
        readonly funktion: "personal.abwesenheiten";
        readonly pfad: (id: string, q?: Query) => string;
        readonly zugriff: ["personal.eigene"];
    };
    readonly feedbackrunde: {
        readonly label: string;
        readonly route: "feedback";
        readonly funktion: "personal.mein_bereich";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly bi_dashboard: {
        readonly label: string;
        readonly route: "auswertungDashboard";
        readonly funktion: "auswertungen.dashboards";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly bi_bericht: {
        readonly label: string;
        readonly route: "auswertungBericht";
        readonly funktion: "auswertungen.berichte";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly wissensartikel: {
        readonly label: string;
        readonly route: "wissenArtikel";
        readonly funktion: "wissen.firmenwissen";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly wissensfrage: {
        readonly label: string;
        readonly route: "wissenFrage";
        readonly funktion: "wissen.fragen";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly hilfethema: {
        readonly label: string;
        readonly route: "hilfeThema";
        readonly funktion: "wissen.hilfe";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly mitarbeiter_zeiten: {
        readonly label: string;
        readonly route: "arbeitszeiten";
        readonly funktion: "personal.arbeitszeiten";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly lieferschein: {
        readonly label: string;
        readonly route: "lieferschein";
        readonly funktion: "vertrieb.lieferscheine";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly mahnlauf: {
        readonly label: string;
        readonly route: "mahnlauf";
        readonly funktion: "finanzen.mahnwesen";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly objekt: {
        readonly label: string;
        readonly route: "objekt";
        readonly funktion: "projekte.objekte";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly wartungsvertrag: {
        readonly label: string;
        readonly route: "wartungsvertrag";
        readonly funktion: "projekte.wartung";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly inventur: {
        readonly label: string;
        readonly route: "inventurDetail";
        readonly funktion: "material.inventur";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly reststueck: {
        readonly label: string;
        readonly route: "restmaterialDetail";
        readonly funktion: "material.restmaterial";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly zuschnittlauf: {
        readonly label: string;
        readonly route: "zuschnittLauf";
        readonly funktion: "material.zuschnitt";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly bauteilliste: {
        readonly label: string;
        readonly route: "bauteilliste";
        readonly funktion: "material.bauteile";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly plan: {
        readonly label: string;
        readonly route: "plan";
        readonly funktion: "projekte.plaene";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly aufmassblatt: {
        readonly label: string;
        readonly route: "aufmassblatt";
        readonly funktion: "projekte.plaene";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly pruefprotokoll: {
        readonly label: string;
        readonly route: "pruefprotokoll";
        readonly funktion: "projekte.pruefprotokolle";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly schadenfall: {
        readonly label: string;
        readonly route: "schadenfall";
        readonly funktion: "projekte.schadenfaelle";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly leistungskalkulation: {
        readonly label: string;
        readonly route: "leistungskalkulation";
        readonly funktion: "vertrieb.leistungskalkulationen";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly stueckliste: {
        readonly label: string;
        readonly route: "stueckliste";
        readonly funktion: "material.stuecklisten";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly fremdlos: {
        readonly label: string;
        readonly route: "arbeitsplanung";
        readonly funktion: "produktion.arbeitsplanung";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly tour: {
        readonly label: string;
        readonly route: "tour";
        readonly funktion: "projekte.touren";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly fertigungsteil: {
        readonly label: string;
        readonly route: "fertigungsteil";
        readonly funktion: "produktion.fertigungsverfolgung";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly portalreaktion: {
        readonly label: string;
        readonly route: "kundenportal";
        readonly funktion: "vertrieb.kundenportal";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly zahlungseingang: {
        readonly label: string;
        readonly route: "zahlungseingaenge";
        readonly funktion: "finanzen.zahlungseingaenge";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly ki_lauf: {
        readonly label: string;
        readonly route: "kiImportLauf";
        readonly funktion: "administration.ki_import";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly arbeitsauftrag: {
        readonly label: string;
        readonly route: "arbeitsauftrag";
        readonly funktion: "produktion.arbeitsauftraege";
        readonly pfad: (id: string, q?: Query) => string;
        readonly zugriff: ["arbeitsauftraege.eigene", "arbeitsauftraege.adhoc"];
    };
    /** Maschinen öffnen auch mit dem Altrecht shopfloor.lesen; der Server prüft die Art je Datensatz */
    readonly betriebsmittel: {
        readonly label: string;
        readonly route: "betriebsmittelDetail";
        readonly funktion: "betriebsmittel.uebersicht";
        readonly pfad: (id: string, q?: Query) => string;
        readonly zugriff: ["shopfloor.lesen"];
    };
    /** Leihschein; öffnet die Ausleihe mit dem Vorgang */
    readonly ausleihe: {
        readonly label: string;
        readonly route: "betriebsmittelAusleihe";
        readonly funktion: "betriebsmittel.ausleihe";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly wareneingang_avis: {
        readonly label: string;
        readonly route: "wareneingangPruefen";
        readonly funktion: "material.wareneingang_pruefung";
        readonly pfad: (id: string, q?: Query) => string;
    };
    readonly artikel: {
        readonly label: string;
        readonly route: "artikelDetail";
        readonly funktion: "material.artikel";
        readonly pfad: (id: string, q?: Query) => string;
        readonly kundenansicht: true;
    };
    readonly wiedervorlage: {
        readonly label: string;
        readonly route: "kommunikation";
        readonly funktion: "vertrieb.wiedervorlagen";
        readonly pfad: (id: string, q?: Query) => string;
    };
};
export type EntitaetTyp = keyof typeof ENTITAETEN;
/** Seitenadresse einer Funktion; null, wenn die Funktion kein eigenes Ziel hat */
export declare function funktionsPfad(key: AnyFunktionKey | string): string;
export declare function fundort(key: AnyFunktionKey): string;
/** Dauerhafter Verweis auf einen Datensatz (für Benachrichtigungen, E-Mails, Exporte) */
export declare function permalink(typ: EntitaetTyp, id: string, query?: Query): string;
export interface Nummernkreis {
    praefix: string;
    /** Datenbanksequenz (fest, Teil des Datenbankschemas) */
    sequenz: string;
    /** Mindeststellen der laufenden Nummer; 0 = ohne Auffüllen */
    stellen: number;
    jahr: boolean;
    /** Trennzeichen zwischen Präfix, Jahr und laufender Nummer; Standard „-“ */
    trenner?: string;
    /**
     * Nur Nummernkreise der Module: Ziel des Demo-Kreises („DEMO-<Präfix>…“), d. h. Tabelle, Spalte und Startwert der
     * laufenden Nummer (wie DEMO_ZIEL in apps/server/src/lib/nummern.ts für die Kreise des Core)
     */
    demo?: {
        tabelle: string;
        spalte: string;
        start: number;
    };
}
/**
 * Alle Nummernkreise der Anwendung. Präfixe werden nur hier festgelegt; Erzeugung (Datenbank),
 * Erkennung in E-Mail-Betreffs und Prüfungen leiten sich daraus ab. Bestehende Nummern
 * behalten ihr Format; ein geänderter Präfix gilt nur für neue Nummern.
 */
export declare const NUMMERNKREISE: {
    readonly kunde: {
        readonly praefix: "K";
        readonly sequenz: "kunden_nr_seq";
        readonly stellen: 0;
        readonly jahr: false;
        readonly trenner: "";
    };
    readonly lieferant: {
        readonly praefix: "L";
        readonly sequenz: "lieferanten_nr_seq";
        readonly stellen: 0;
        readonly jahr: false;
        readonly trenner: "";
    };
    readonly angebot: {
        readonly praefix: "A";
        readonly sequenz: "angebot_nr_seq";
        readonly stellen: 5;
        readonly jahr: true;
    };
    readonly auftrag: {
        readonly praefix: "AB";
        readonly sequenz: "auftrag_nr_seq";
        readonly stellen: 5;
        readonly jahr: true;
    };
    readonly rechnung: {
        readonly praefix: "RE";
        readonly sequenz: "rechnung_nr_seq";
        readonly stellen: 5;
        readonly jahr: true;
    };
    /** Demorechnungen (bis Version 0.10 „TEST-RE“): eigener Kreis, der echte Rechnungskreis bleibt lückenlos */
    readonly testrechnung: {
        readonly praefix: "DEMO-RE";
        readonly sequenz: "test_rechnung_nr_seq";
        readonly stellen: 4;
        readonly jahr: true;
    };
    readonly reklamation: {
        readonly praefix: "RK";
        readonly sequenz: "reklamation_nr_seq";
        readonly stellen: 5;
        readonly jahr: true;
    };
    readonly fertigungsauftrag: {
        readonly praefix: "FA";
        readonly sequenz: "fa_nr_seq";
        readonly stellen: 5;
        readonly jahr: true;
    };
    readonly dokument: {
        readonly praefix: "DMS";
        readonly sequenz: "dms_nr_seq";
        readonly stellen: 6;
        readonly jahr: true;
    };
    readonly story: {
        readonly praefix: "US";
        readonly sequenz: "story_nr_seq";
        readonly stellen: 4;
        readonly jahr: false;
    };
    readonly bestellung: {
        readonly praefix: "B";
        readonly sequenz: "bestellung_nr_seq";
        readonly stellen: 5;
        readonly jahr: true;
    };
    readonly wareneingang: {
        readonly praefix: "WE";
        readonly sequenz: "wareneingang_nr_seq";
        readonly stellen: 5;
        readonly jahr: true;
    };
    readonly projekt: {
        readonly praefix: "P";
        readonly sequenz: "projekt_nr_seq";
        readonly stellen: 4;
        readonly jahr: true;
    };
    readonly personal: {
        readonly praefix: "PN";
        readonly sequenz: "personal_nr_seq";
        readonly stellen: 4;
        readonly jahr: false;
    };
    readonly lieferschein: {
        readonly praefix: "LS";
        readonly sequenz: "lieferschein_nr_seq";
        readonly stellen: 5;
        readonly jahr: true;
    };
    readonly mahnung: {
        readonly praefix: "MA";
        readonly sequenz: "mahnung_nr_seq";
        readonly stellen: 5;
        readonly jahr: true;
    };
    readonly wartungsvertrag: {
        readonly praefix: "WV";
        readonly sequenz: "wartungsvertrag_nr_seq";
        readonly stellen: 4;
        readonly jahr: true;
    };
    readonly inventur: {
        readonly praefix: "INV";
        readonly sequenz: "inventur_nr_seq";
        readonly stellen: 3;
        readonly jahr: true;
    };
    readonly arbeitsauftrag: {
        readonly praefix: "AA";
        readonly sequenz: "arbeitsauftrag_nr_seq";
        readonly stellen: 5;
        readonly jahr: true;
    };
    readonly betriebsmittel: {
        readonly praefix: "BM";
        readonly sequenz: "betriebsmittel_nr_seq";
        readonly stellen: 5;
        readonly jahr: false;
    };
    readonly leihschein: {
        readonly praefix: "LH";
        readonly sequenz: "leihschein_nr_seq";
        readonly stellen: 5;
        readonly jahr: true;
    };
    readonly preisanfrage: {
        readonly praefix: "PA";
        readonly sequenz: "preisanfrage_nr_seq";
        readonly stellen: 5;
        readonly jahr: true;
    };
    readonly anfrage: {
        readonly praefix: "AF";
        readonly sequenz: "anfrage_nr_seq";
        readonly stellen: 5;
        readonly jahr: true;
    };
    readonly fehlermeldung: {
        readonly praefix: "FM";
        readonly sequenz: "fehlermeldung_nr_seq";
        readonly stellen: 4;
        readonly jahr: false;
    };
    readonly reststueck: {
        readonly praefix: "RS";
        readonly sequenz: "reststueck_nr_seq";
        readonly stellen: 5;
        readonly jahr: true;
    };
    readonly zuschnittlauf: {
        readonly praefix: "ZL";
        readonly sequenz: "zuschnittlauf_nr_seq";
        readonly stellen: 5;
        readonly jahr: true;
    };
    readonly bauteilliste: {
        readonly praefix: "BT";
        readonly sequenz: "bauteilliste_nr_seq";
        readonly stellen: 5;
        readonly jahr: true;
    };
    readonly plan: {
        readonly praefix: "PL";
        readonly sequenz: "plan_nr_seq";
        readonly stellen: 5;
        readonly jahr: true;
    };
    readonly aufmassblatt: {
        readonly praefix: "AM";
        readonly sequenz: "aufmassblatt_nr_seq";
        readonly stellen: 5;
        readonly jahr: true;
    };
    readonly pruefprotokoll: {
        readonly praefix: "PP";
        readonly sequenz: "pruefprotokoll_nr_seq";
        readonly stellen: 5;
        readonly jahr: true;
    };
    readonly schadenfall: {
        readonly praefix: "SF";
        readonly sequenz: "schadenfall_nr_seq";
        readonly stellen: 5;
        readonly jahr: true;
    };
    readonly fertigungsteil: {
        readonly praefix: "FT";
        readonly sequenz: "fertigungsteil_nr_seq";
        readonly stellen: 6;
        readonly jahr: true;
    };
    readonly fremdlos: {
        readonly praefix: "FL";
        readonly sequenz: "fremdlos_nr_seq";
        readonly stellen: 5;
        readonly jahr: true;
    };
    readonly leistungskalkulation: {
        readonly praefix: "LK";
        readonly sequenz: "leistungskalkulation_nr_seq";
        readonly stellen: 5;
        readonly jahr: true;
    };
    readonly objekt: {
        readonly praefix: "OB";
        readonly sequenz: "objekt_nr_seq";
        readonly stellen: 5;
        readonly jahr: false;
    };
    readonly vorbemessung: {
        readonly praefix: "VB";
        readonly sequenz: "vorbemessung_nr_seq";
        readonly stellen: 5;
        readonly jahr: true;
    };
    readonly leistungserklaerung: {
        readonly praefix: "LE";
        readonly sequenz: "leistungserklaerung_nr_seq";
        readonly stellen: 5;
        readonly jahr: true;
    };
    readonly fremdimport: {
        readonly praefix: "FI";
        readonly sequenz: "fremdimport_nr_seq";
        readonly stellen: 5;
        readonly jahr: true;
    };
    readonly konfiguration: {
        readonly praefix: "K";
        readonly sequenz: "konfiguration_nr_seq";
        readonly stellen: 4;
        readonly jahr: true;
    };
};
export type NummernkreisKey = keyof typeof NUMMERNKREISE;

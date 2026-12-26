import type { Befund } from '../../core/omnikant/regeln.js';
import type { OmnikantBaustein } from '../../core/omnikant/bausteine.js';
import type { Plan, PlanArt, PlanKontext, SymbolBibliothek } from '../../core/omnikant/plan/modell.js';
import type { PlanBefehl, PlanBefehlErgebnis, PlanSammlung } from '../../core/omnikant/plan/befehle.js';
import type { ComponentClass, ComponentType, LazyExoticComponent, ReactNode } from 'react';
import type { ChatKarte } from '../../core/chat.js';
import type { ModulChangelogEintrag } from '../../core/modulsystem/changelog.js';
import type { ModulManifest } from '../../core/modulsystem/vertrag.js';
import type { HilfeThema } from '../../core/hilfe/modell.js';
export type ModulIcon = ComponentType<{
    className?: string;
}>;
export type WebSlot = 'kunde.abschnitte' | 'artikel.formular' | 'fertigung.geometrie' | 'beleg.positionsHinweis' | 'beleg.quellenDialog' | 'kalkulationen.quelle' | 'aa.quelleDetail' | 'lieferant.reiter' | 'datenuebernahme.katalogLauf' | 'vorbemessung.eingabe' | 'chat.karte';
/**
 * Vertrag 2.0.0: Props je Slot (Teil des Vertrags; Änderungen nur additiv, neue optionale Props = Minor).
 * Der Core übergibt genau diese Props; ein Beitrag darf weitere Props ignorieren. Slots ohne Aufrufstelle im Core
 * (`kunde.abschnitte`, `beleg.quellenDialog`, `kalkulationen.quelle`) sind reserviert und erhalten derzeit keine Props.
 */
export interface WebSlotProps {
    /** reserviert (Kunde › Abschnitte) */
    'kunde.abschnitte': Record<string, never>;
    /** Erweiterung der Grundart im Artikelformular; Schlüssel des Beitrags = Grundart */
    'artikel.formular': {
        wert: unknown;
        setzen: (wert: unknown) => void;
        offen: boolean;
        gueltigMelden: (gueltig: boolean) => void;
    };
    /** Geometrie eines Fertigungsauftrags; Schlüssel des Beitrags = Fertigungsart */
    'fertigung.geometrie': {
        daten: unknown;
    };
    /** Hinweis unter den Positionen eines Belegs */
    'beleg.positionsHinweis': {
        positionen: readonly unknown[];
        /** 0.17.13 (Vertrag 2.12.0, optional): Kunde des Belegs (Preisvorschläge) */
        kundeId?: string | null;
        /** 0.17.13 (Vertrag 2.12.0, optional): Belegdatum (Stichtag der Preisvorschläge) */
        datum?: string | null;
        /** 0.17.13 (Vertrag 2.12.0, optional): Positionen dürfen ergänzt werden (Entwurf, Schreibrecht) */
        bearbeitbar?: boolean;
        /** 0.17.13 (Vertrag 2.12.0, optional): Positionen an den Entwurf anhängen (gespeichert wird über den Beleg) */
        hinzufuegen?: (positionen: readonly Record<string, unknown>[]) => void;
    };
    /** reserviert (Beleg › Kalkulationen übernehmen; heute generisch über KalkulationsQuelle.liste) */
    'beleg.quellenDialog': Record<string, never>;
    /** reserviert (Kalkulationsliste; heute generisch über KalkulationsQuelle.liste) */
    'kalkulationen.quelle': Record<string, never>;
    /** Abschnitt der Quelle in der Arbeitsauftragsansicht */
    'aa.quelleDetail': {
        aa: unknown;
    };
    /** Reiter am Lieferanten (Angaben über `WebReiterAngaben` an der Komponente) */
    'lieferant.reiter': {
        lieferantId: string | null;
        entwurf: Record<string, unknown>;
        setzen: (feld: string, wert: unknown) => void;
    };
    'datenuebernahme.katalogLauf': {
        laufId: string;
    };
    'vorbemessung.eingabe': {
        wert: Record<string, unknown> | null;
        setzen: (wert: Record<string, unknown>) => void;
        gueltigMelden: (gueltig: boolean) => void;
    };
    /** Inhalt der Karte (ohne Rahmen und Link, die setzt der Core); nur für Betrachter mit Zugriff bzw. Freigabe */
    'chat.karte': {
        karte: ChatKarte;
    };
}
/** Komponente eines Slot-Beitrags mit den Props des Slots */
export type WebSlotKomponente<S extends WebSlot> = ComponentType<WebSlotProps[S]>;
/**
 * Statische Angaben eines Reiter-Beitrags (z. B. Slot `lieferant.reiter`), als Eigenschaft `reiter` an der Komponente.
 * `felder` sind Erweiterungsspalten des Datensatzes, die der Reiter bearbeitet; der Core übernimmt sie in den Entwurf
 * und sendet sie beim Speichern mit. `spalte` ergänzt die Liste der Datensätze um eine Spalte.
 */
export interface WebReiterAngaben {
    label: string;
    /** Nur mit diesem Recht sichtbar (z. B. preise.ek) */
    recht?: string;
    felder?: string[];
    spalte?: {
        titel: string;
        wert: (datensatz: Record<string, unknown>) => ReactNode;
    };
    /** Vertrag 2.0.0: Zeile im Abschnitt „Stammdaten“ der Detailseite (z. B. Lieferant), nur bei aktivem Modul */
    stammdaten?: {
        label: string;
        wert: (datensatz: Record<string, unknown>) => ReactNode;
    };
}
/** Admin-Bereich eines Moduls (unter Administration › Module › <Modul>) */
export interface WebAdminSeite {
    /** Inhalt einschließlich Seitenkopf (<PageHeader funktion=… />), nachgeladen */
    komponente: ComponentType;
    /** Kurzbeschreibung in der Übersicht der Administration */
    text: string;
    /** Suchbegriffe der Administration */
    stichworte?: string[];
}
export interface WebPlanSeitenfeldProps {
    /** Kennung des Plans; null, solange er ohne Verbindung angelegt und noch nicht übertragen ist */
    planId: string | null;
    plan: Plan;
    /** gewähltes Objekt des Plans */
    auswahl: {
        sammlung: PlanSammlung;
        id: string;
    } | null;
    /** Befehl ausführen (Rückgängig, Prüfung und Speichern übernimmt der Editor) */
    ausfuehren: (befehl: PlanBefehl) => PlanBefehlErgebnis;
    darfAendern: boolean;
}
export interface WebPlanBeitrag {
    bibliotheken?: SymbolBibliothek[];
    planarten?: PlanArt[];
    pruefen?: (plan: Plan, kontext: PlanKontext) => Befund[];
    /** eigene Abschnitte neben der Zeichnung, je Planart */
    seitenfelder?: {
        schluessel: string;
        titel: () => string;
        planarten: string[];
        komponente: ComponentType<WebPlanSeitenfeldProps>;
    }[];
}
/** Web-Teil eines Moduls */
export interface WebModul {
    manifest: ModulManifest;
    /** Routenschlüssel des Manifests → nachgeladene Seite */
    seiten: Record<string, LazyExoticComponent<ComponentType>>;
    /** Admin-Funktion des Moduls (unter Administration › Module › <Modul>) → Inhalt */
    admin: Record<string, WebAdminSeite | (() => ReactNode)>;
    /** Symbole je Funktion bzw. Menübereich des Moduls */
    icons: Record<string, ModulIcon>;
    /**
     * Beiträge zu den Einhängepunkten: je Slot die Komponenten des Moduls unter einem Schlüssel (Bedeutung siehe WebSlotProps).
     * 0.17.2 (externes Gesamt-Review, Befund am Typvertrag): je Slot gilt `WebSlotKomponente<S>` – eine Komponente, die die
     * Props ihres Slots verlangt, ist ohne Typumwandlung registrierbar; eine Komponente, die Props eines anderen Slots verlangt,
     * wird abgelehnt. Bis 0.17.1 verlangte der Typ für jeden Slot `ComponentType<Record<string, unknown>>`; solche Komponenten
     * bleiben zuweisbar (Funktionskomponenten über die Props des Slots, Klassenkomponenten über die zweite Alternative).
     */
    omnikantBausteine?: OmnikantBaustein[];
    omnikantBausteineLaden?: () => Promise<readonly OmnikantBaustein[]>;
    omnikantPlan?: () => Promise<WebPlanBeitrag>;
    slots?: {
        [S in WebSlot]?: Record<string, WebSlotKomponente<S> | ComponentClass<Record<string, unknown>>>;
    };
    /** Hilfeartikel des Moduls (nachgeladen) */
    hilfe?: () => Promise<Record<string, HilfeThema>>;
    /**
     * 0.13.1: Versionsverlauf des Moduls (eigene Versionierung), nachgeladen aus dem Subpfad `/changelog` des
     * Kernpakets des Moduls. Der Versionsdialog zeigt ihn für installierte Module.
     */
    changelog?: () => Promise<readonly ModulChangelogEintrag[]>;
}

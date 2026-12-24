import { type Plan } from './modell.js';
export declare const PLAN_SAMMLUNGEN: readonly ["geschosse", "raeume", "waende", "oeffnungen", "symbole", "leitungen", "bemassungen", "ebenen"];
export type PlanSammlung = (typeof PLAN_SAMMLUNGEN)[number];
export type PlanBefehl = 
/** Objekt nach Schema anlegen; fehlende Kennung wird vergeben */
{
    art: 'anlegen';
    sammlung: PlanSammlung;
    werte: Record<string, unknown>;
} | {
    art: 'aendern';
    sammlung: PlanSammlung;
    id: string;
    werte: Record<string, unknown>;
}
/** löscht auch abhängige Objekte (Öffnungen eines Raums, alles eines Geschosses) */
 | {
    art: 'loeschen';
    sammlung: PlanSammlung;
    id: string;
} | {
    art: 'raum_rechteck';
    geschoss: string;
    bezeichnung: string;
    x: number;
    y: number;
    laenge: number;
    breite: number;
    id?: string;
} | {
    art: 'verschieben';
    ids: readonly string[];
    dx: number;
    dy: number;
} | {
    art: 'drehen';
    id: string;
    winkel: number;
} | {
    art: 'ecke_verschieben';
    raum: string;
    punkt: string;
    dx: number;
    dy: number;
}
/** Kante parallel verschieben, positiv nach außen; Nachbarkanten behalten ihre Richtung */
 | {
    art: 'wand_verschieben';
    raum: string;
    kante: string;
    abstand: number;
}
/** Länge einer Kante setzen: die folgende Nachbarkante wird parallel verschoben */
 | {
    art: 'wand_laenge';
    raum: string;
    kante: string;
    laenge: number;
}
/** Kante teilen (für Vorsprünge und Nischen); `abstand` ab Anfang der Kante */
 | {
    art: 'ecke_einfuegen';
    raum: string;
    kante: string;
    abstand: number;
} | {
    art: 'ecke_entfernen';
    raum: string;
    punkt: string;
}
/** Geschoss mit Räumen, Wänden und Öffnungen als Vorlage kopieren */
 | {
    art: 'geschoss_kopieren';
    id: string;
    bezeichnung: string;
    hoehe: number;
}
/** Außen- und Innenwände eines Geschosses aus seinen Räumen; ersetzt früher abgeleitete, von Hand gezeichnete Wände bleiben */
 | {
    art: 'waende_ableiten';
    geschoss: string;
    aussendicke: number;
};
export type PlanBefehlErgebnis = {
    ok: true;
    plan: Plan;
    id: string | null;
} | {
    ok: false;
    fehler: string;
};

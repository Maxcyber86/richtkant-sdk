import { type ChecklistenAntworten, type OffenerGrenzwert } from '../../../core/checklisten.js';
import { type DemoKontext } from './hilfen.js';
/**
 * Prüfung an einem Demo-Objekt über den regulären Weg (Ergebnis, Messwertverlauf, nächste Prüfung). Ohne aktive Vorlage bzw. Demo-Person geschieht
 * nichts; wiederholtes Einspielen legt über `kennung` nichts doppelt an. Echte Objekte werden nie geprüft.
 */
export declare function demoObjektPruefung(k: DemoKontext, p: {
    kennung: string;
    vorlage: string;
    objektId: string;
    antworten: ChecklistenAntworten;
    abschliessen?: boolean;
    naechstePruefungAm?: string;
    geraete?: string[];
}): Promise<string | null>;
/**
 * Beispielvorlage aus einer Modulvorlage mit Freigabepflicht: alle offenen Grenzwerte mit deutlich erkennbaren Beispielwerten gefüllt und
 * freigegeben. Gilt nur für Demo-Objekte (der Server lehnt sie an echten ab) und verschwindet mit den Demodaten.
 */
export declare function demoPruefvorlage(k: DemoKontext, p: {
    vorlage: string;
    schluessel: string;
    titel: string;
    freigabeName: string;
    beispielwert: (g: OffenerGrenzwert) => number;
}): Promise<void>;

import type { ListenFilter } from './listenfilter';
/**
 * Suchbegriff einer Liste, verzögert übernommen und in der Seitenadresse (`?q=`) gehalten: „Zurück“ aus einem
 * Datensatz, Neuladen und geteilte Links zeigen dieselbe gefilterte Liste. Liefert Eingabe, verzögerten
 * Suchbegriff und Setzer.
 *
 * 0.17.5 (W23): Mit `liste` (Baustein `useListenFilter`) gehört der Suchbegriff zum gemerkten Stand der Liste – er wird für die
 * Sitzung gemerkt, beim Öffnen über das Menü wiederhergestellt und von „Filter zurücksetzen“ geleert. Ändert sich der Wert in
 * der Adresse von außen (Wiederherstellen, Zurücksetzen, Zurück/Vor), folgt das Eingabefeld.
 */
export declare function useSuchbegriff(param?: string, verzoegerung?: number, liste?: Pick<ListenFilter, 'params' | 'setze'>): [string, string, (v: string) => void];

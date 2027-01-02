/** Versionsverlauf des Beispielmoduls. Neueste Version zuerst; der erste Eintrag entspricht der Modulversion. */
import type { ModulChangelogEintrag } from '@gm/core';

export const BEISPIEL_CHANGELOG: readonly ModulChangelogEintrag[] = [
  {
    version: '1.0.0',
    datum: '2027-01-02',
    titel: 'Erste Fassung',
    benoetigtCore: '>=0.19.28 <0.20.0',
    neu: ['Prüfpunkte mit Prüfintervall anlegen, Fälligkeit sehen und als geprüft markieren.'],
    verbessert: [],
    behoben: [],
  },
];

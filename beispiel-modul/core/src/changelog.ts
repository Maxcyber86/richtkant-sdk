/** Versionsverlauf des Beispielmoduls. Neueste Version zuerst; der erste Eintrag entspricht der Modulversion. */
import type { ModulChangelogEintrag } from '@gm/core';

export const BEISPIEL_CHANGELOG: readonly ModulChangelogEintrag[] = [
  {
    version: '1.0.0',
    datum: '2026-12-10',
    titel: 'Erste Fassung',
    benoetigtCore: '>=0.17.11 <0.18.0',
    neu: ['Prüfpunkte mit Prüfintervall anlegen, Fälligkeit sehen und als geprüft markieren.'],
    verbessert: [],
    behoben: [],
  },
];

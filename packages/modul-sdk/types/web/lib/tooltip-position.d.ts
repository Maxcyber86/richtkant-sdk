/**
 * 0.13.1: Lage eines Tooltips am Symbol (reine Rechnung, ohne DOM; geprüft in packages/core/test/r16-tooltip.test.ts).
 * Bevorzugt unter dem Symbol; reicht der Platz nicht, darüber, sonst rechts bzw. links. Der Tooltip bleibt immer
 * vollständig im sichtbaren Bereich (Abstand `rand` zum Rand) und erzeugt damit keinen Seitenüberlauf.
 */
export type TooltipSeite = 'unten' | 'oben' | 'rechts' | 'links';

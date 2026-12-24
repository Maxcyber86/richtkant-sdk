import type { ModulManifest } from '../../core/modulsystem/vertrag.js';
import type { KalkulationsQuelle } from '../erweiterungen.js';
/** Quelle des Moduls: `funktion` = Rechner (Funktion des Manifests), `reihenfolge` = Platz des Reiters */
export declare function leistungskalkulationsQuelle(manifest: ModulManifest, a: {
    funktion: string;
    reihenfolge: number;
}): KalkulationsQuelle;

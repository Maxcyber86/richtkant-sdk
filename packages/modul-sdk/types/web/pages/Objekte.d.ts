import { type Wert } from '../components/objekte/merkmalfelder';
interface ObjektZeile {
    id: string;
    nummer: string;
    kundeId: string;
    projektId: string | null;
    elternId: string | null;
    art: string;
    bezeichnung: string;
    positionsnummer: string | null;
    merkmale: Record<string, Wert>;
    status: string;
    reihenfolge: number;
    notiz: string | null;
    isTest: boolean;
    updatedAt?: string;
    maengelOffen?: number;
    eigeneFelder?: Record<string, unknown>;
    kunde?: string;
}
export declare function ObjektDialog({ vorgabe, objekt, onClose, onGespeichert, artenFilter, }: {
    vorgabe?: {
        kundeId?: string | null;
        projektId?: string | null;
        elternId?: string | null;
        art?: string;
    };
    objekt?: ObjektZeile;
    onClose: () => void;
    onGespeichert?: (o: ObjektZeile) => void;
    /** nur diese Arten anbieten (z. B. Türliste: Tür, Raum, Geschoss, Gebäude) */
    artenFilter?: string[];
}): import("react").JSX.Element;

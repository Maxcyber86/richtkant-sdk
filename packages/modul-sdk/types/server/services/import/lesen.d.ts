export interface Tabelle {
    kopf: string[];
    zeilen: string[][];
    format: 'csv' | 'xlsx';
    kodierung?: string;
    trennzeichen?: string;
    blatt?: string;
    blattTeil?: string;
    quellZeilen?: number[];
    hinweise: string[];
}
export interface Grenzen {
    zeilen: number;
    spalten: number;
    zellZeichen: number;
    entpacktBytes: number;
}
export declare function csvLesen(buf: Buffer, o?: {
    kodierung?: 'utf-8' | 'windows-1252';
    trennzeichen?: string;
}, g?: Grenzen): Tabelle;

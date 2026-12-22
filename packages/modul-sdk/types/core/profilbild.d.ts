/** Fertige Avatare in der Reihenfolge der Auswahl; Datei je Schlüssel: `/avatare/<schlüssel>.svg` (apps/web/public/avatare) */
export declare const AVATARE: readonly ["person-01", "person-02", "person-03", "person-04", "person-05", "person-06", "person-07", "person-08", "person-09", "person-10", "person-11", "person-12", "person-13", "person-14", "person-15", "person-16", "tier-fuchs", "tier-eule", "tier-baer", "tier-katze", "tier-hund", "tier-biber", "tier-igel", "tier-pinguin"];
export type AvatarSchluessel = (typeof AVATARE)[number];
/** Herkunft eines gespeicherten Bildes */
export type ProfilbildQuelle = 'hochgeladen' | 'microsoft';
/** Gespeicherte Auswahl der Person */
export type Profilbild = {
    art: 'avatar';
    avatar: AvatarSchluessel;
} | {
    art: 'bild';
    hash: string;
    quelle: ProfilbildQuelle;
    am: string;
};

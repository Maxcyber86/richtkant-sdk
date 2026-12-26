export interface GehaltenePerson {
    id: string;
    anzeigename: string;
    benutzername: string;
}
/** `frei`: keine Unterbrechung; `gehalten`: Anmeldung über der Seite; `neustart`: Oberfläche ausgehängt, Seite lädt neu */
export type SitzungsHalt = {
    art: 'frei';
} | {
    art: 'gehalten';
    person: GehaltenePerson;
    gewechselt?: true;
} | {
    art: 'neustart';
};

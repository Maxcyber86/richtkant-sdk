import { z } from 'zod';
export declare const omnikantDefinitionSchema: z.ZodObject<{
    kopf: z.ZodObject<{
        schluessel: z.ZodString;
        version: z.ZodString;
        format: z.ZodLiteral<"omnikant-definition/1">;
        modul: z.ZodString;
        titel: z.ZodString;
        beschreibung: z.ZodOptional<z.ZodString>;
        kategorie: z.ZodString;
        marktname: z.ZodOptional<z.ZodString>;
        nurDemo: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strict>;
    texte: z.ZodRecord<z.ZodString, z.ZodRecord<z.ZodString, z.ZodString>>;
    parameter: z.ZodArray<z.ZodObject<{
        schluessel: z.ZodString;
        art: z.ZodEnum<{
            text: "text";
            zahl: "zahl";
            artikel: "artikel";
            material: "material";
            anzahl: "anzahl";
            auswahl: "auswahl";
            janein: "janein";
            laenge: "laenge";
            winkel: "winkel";
        }>;
        titel: z.ZodString;
        hilfe: z.ZodOptional<z.ZodString>;
        messanleitung: z.ZodOptional<z.ZodString>;
        min: z.ZodOptional<z.ZodNumber>;
        max: z.ZodOptional<z.ZodNumber>;
        schritt: z.ZodOptional<z.ZodNumber>;
        standard: z.ZodUnion<readonly [z.ZodNumber, z.ZodBoolean, z.ZodString]>;
        optionen: z.ZodOptional<z.ZodArray<z.ZodObject<{
            schluessel: z.ZodString;
            titel: z.ZodString;
            wenn: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>>>;
        artikelFilter: z.ZodOptional<z.ZodObject<{
            warengruppe: z.ZodOptional<z.ZodString>;
            merkmal: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>>;
        sichtbarWenn: z.ZodOptional<z.ZodString>;
        pflichtWenn: z.ZodOptional<z.ZodString>;
        intern: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strict>>;
    schritte: z.ZodDefault<z.ZodArray<z.ZodObject<{
        schluessel: z.ZodString;
        titel: z.ZodString;
        hilfe: z.ZodOptional<z.ZodString>;
        parameter: z.ZodArray<z.ZodString>;
    }, z.core.$strict>>>;
    abgeleitet: z.ZodDefault<z.ZodArray<z.ZodObject<{
        schluessel: z.ZodString;
        ausdruck: z.ZodString;
        intern: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strict>>>;
    bausteine: z.ZodDefault<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        wenn: z.ZodOptional<z.ZodString>;
        eingabe: z.ZodRecord<z.ZodString, z.ZodString>;
        ausgabe: z.ZodRecord<z.ZodString, z.ZodString>;
    }, z.core.$strict>>>;
    bauteile: z.ZodArray<z.ZodObject<{
        schluessel: z.ZodString;
        art: z.ZodEnum<{
            referenz: "referenz";
            profil: "profil";
            quader: "quader";
            extrusion: "extrusion";
            zylinder: "zylinder";
            stab: "stab";
        }>;
        titel: z.ZodString;
        anzahl: z.ZodOptional<z.ZodString>;
        wenn: z.ZodOptional<z.ZodString>;
        geometrie: z.ZodDiscriminatedUnion<[z.ZodObject<{
            art: z.ZodLiteral<"quader">;
            breite: z.ZodString;
            hoehe: z.ZodString;
            tiefe: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            art: z.ZodLiteral<"extrusion">;
            form: z.ZodDiscriminatedUnion<[z.ZodObject<{
                art: z.ZodEnum<{
                    kreis: "kreis";
                    rechteck: "rechteck";
                    schraege: "schraege";
                    trapez: "trapez";
                    dreieck: "dreieck";
                    giebel: "giebel";
                    ellipse: "ellipse";
                    quadrat: "quadrat";
                    parallelogramm: "parallelogramm";
                    dreieck_seiten: "dreieck_seiten";
                    segmentbogen: "segmentbogen";
                    kreissegment: "kreissegment";
                    kreissektor: "kreissektor";
                }>;
                werte: z.ZodRecord<z.ZodString, z.ZodString>;
            }, z.core.$strict>, z.ZodObject<{
                art: z.ZodLiteral<"vieleck">;
                punkte: z.ZodArray<z.ZodObject<{
                    x: z.ZodString;
                    y: z.ZodString;
                }, z.core.$strict>>;
            }, z.core.$strict>], "art">;
            innen: z.ZodDefault<z.ZodArray<z.ZodObject<{
                form: z.ZodDiscriminatedUnion<[z.ZodObject<{
                    art: z.ZodEnum<{
                        kreis: "kreis";
                        rechteck: "rechteck";
                        schraege: "schraege";
                        trapez: "trapez";
                        dreieck: "dreieck";
                        giebel: "giebel";
                        ellipse: "ellipse";
                        quadrat: "quadrat";
                        parallelogramm: "parallelogramm";
                        dreieck_seiten: "dreieck_seiten";
                        segmentbogen: "segmentbogen";
                        kreissegment: "kreissegment";
                        kreissektor: "kreissektor";
                    }>;
                    werte: z.ZodRecord<z.ZodString, z.ZodString>;
                }, z.core.$strict>, z.ZodObject<{
                    art: z.ZodLiteral<"vieleck">;
                    punkte: z.ZodArray<z.ZodObject<{
                        x: z.ZodString;
                        y: z.ZodString;
                    }, z.core.$strict>>;
                }, z.core.$strict>], "art">;
                x: z.ZodString;
                y: z.ZodString;
            }, z.core.$strict>>>;
            dicke: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            art: z.ZodLiteral<"zylinder">;
            radius: z.ZodString;
            laenge: z.ZodString;
            achse: z.ZodEnum<{
                x: "x";
                y: "y";
                z: "z";
            }>;
        }, z.core.$strict>, z.ZodObject<{
            art: z.ZodLiteral<"stab">;
            breite: z.ZodString;
            hoehe: z.ZodString;
            laenge: z.ZodString;
            achse: z.ZodEnum<{
                x: "x";
                y: "y";
                z: "z";
            }>;
        }, z.core.$strict>, z.ZodObject<{
            art: z.ZodLiteral<"profil">;
            querschnitt: z.ZodDiscriminatedUnion<[z.ZodObject<{
                art: z.ZodEnum<{
                    kreis: "kreis";
                    rechteck: "rechteck";
                    schraege: "schraege";
                    trapez: "trapez";
                    dreieck: "dreieck";
                    giebel: "giebel";
                    ellipse: "ellipse";
                    quadrat: "quadrat";
                    parallelogramm: "parallelogramm";
                    dreieck_seiten: "dreieck_seiten";
                    segmentbogen: "segmentbogen";
                    kreissegment: "kreissegment";
                    kreissektor: "kreissektor";
                }>;
                werte: z.ZodRecord<z.ZodString, z.ZodString>;
            }, z.core.$strict>, z.ZodObject<{
                art: z.ZodLiteral<"vieleck">;
                punkte: z.ZodArray<z.ZodObject<{
                    x: z.ZodString;
                    y: z.ZodString;
                }, z.core.$strict>>;
            }, z.core.$strict>], "art">;
            pfad: z.ZodArray<z.ZodObject<{
                x: z.ZodString;
                y: z.ZodString;
                z: z.ZodString;
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            art: z.ZodLiteral<"referenz">;
            modell: z.ZodString;
            breite: z.ZodString;
            hoehe: z.ZodString;
            tiefe: z.ZodString;
        }, z.core.$strict>], "art">;
        lage: z.ZodDefault<z.ZodObject<{
            x: z.ZodDefault<z.ZodString>;
            y: z.ZodDefault<z.ZodString>;
            z: z.ZodDefault<z.ZodString>;
            drehung: z.ZodOptional<z.ZodObject<{
                x: z.ZodDefault<z.ZodString>;
                y: z.ZodDefault<z.ZodString>;
                z: z.ZodDefault<z.ZodString>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
        material: z.ZodString;
        ebene: z.ZodOptional<z.ZodString>;
        kundensichtbar: z.ZodDefault<z.ZodBoolean>;
        stueckliste: z.ZodOptional<z.ZodObject<{
            teil: z.ZodString;
            menge: z.ZodDefault<z.ZodString>;
            einheit: z.ZodDefault<z.ZodEnum<{
                kg: "kg";
                m: "m";
                stk: "stk";
                m2: "m2";
                m3: "m3";
            }>>;
            teileart: z.ZodOptional<z.ZodString>;
            masse: z.ZodOptional<z.ZodObject<{
                laenge: z.ZodOptional<z.ZodString>;
                breite: z.ZodOptional<z.ZodString>;
                dicke: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
        kinder: z.ZodOptional<z.ZodArray<z.ZodObject</*elided*/ any, z.core.$strict>>>;
    }, z.core.$strict>>;
    bemassungen: z.ZodDefault<z.ZodArray<z.ZodObject<{
        schluessel: z.ZodString;
        titel: z.ZodOptional<z.ZodString>;
        von: z.ZodUnion<readonly [z.ZodObject<{
            bauteil: z.ZodString;
            punkt: z.ZodEnum<{
                mitte: "mitte";
                links: "links";
                oben: "oben";
                rechts: "rechts";
                unten: "unten";
                ul: "ul";
                ur: "ur";
                ol: "ol";
                or: "or";
                vorn: "vorn";
                hinten: "hinten";
            }>;
        }, z.core.$strict>, z.ZodObject<{
            punkt: z.ZodObject<{
                x: z.ZodString;
                y: z.ZodString;
                z: z.ZodString;
            }, z.core.$strict>;
        }, z.core.$strict>]>;
        bis: z.ZodUnion<readonly [z.ZodObject<{
            bauteil: z.ZodString;
            punkt: z.ZodEnum<{
                mitte: "mitte";
                links: "links";
                oben: "oben";
                rechts: "rechts";
                unten: "unten";
                ul: "ul";
                ur: "ur";
                ol: "ol";
                or: "or";
                vorn: "vorn";
                hinten: "hinten";
            }>;
        }, z.core.$strict>, z.ZodObject<{
            punkt: z.ZodObject<{
                x: z.ZodString;
                y: z.ZodString;
                z: z.ZodString;
            }, z.core.$strict>;
        }, z.core.$strict>]>;
        richtung: z.ZodEnum<{
            x: "x";
            y: "y";
            z: "z";
            parallel: "parallel";
        }>;
        ebene: z.ZodDefault<z.ZodEnum<{
            seite: "seite";
            oben: "oben";
            vorn: "vorn";
            "3d": "3d";
        }>>;
        abstand: z.ZodDefault<z.ZodString>;
        parameter: z.ZodOptional<z.ZodString>;
        wenn: z.ZodOptional<z.ZodString>;
        kunde: z.ZodDefault<z.ZodBoolean>;
        fertigung: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strict>>>;
    regeln: z.ZodDefault<z.ZodArray<z.ZodObject<{
        schluessel: z.ZodString;
        stufe: z.ZodEnum<{
            fehler: "fehler";
            hinweis: "hinweis";
            pruefen: "pruefen";
            warnung: "warnung";
        }>;
        bedingung: z.ZodString;
        meldung: z.ZodString;
        bauteile: z.ZodDefault<z.ZodArray<z.ZodString>>;
        loesung: z.ZodOptional<z.ZodObject<{
            titel: z.ZodString;
            zuweisungen: z.ZodArray<z.ZodObject<{
                parameter: z.ZodString;
                wert: z.ZodString;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
        uebersteuerbar: z.ZodDefault<z.ZodBoolean>;
        gesperrt: z.ZodDefault<z.ZodBoolean>;
        quelle: z.ZodDiscriminatedUnion<[z.ZodObject<{
            art: z.ZodLiteral<"register">;
            schluessel: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            art: z.ZodLiteral<"betrieb">;
        }, z.core.$strict>, z.ZodObject<{
            art: z.ZodLiteral<"beispiel">;
        }, z.core.$strict>], "art">;
        intern: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strict>>>;
    stueckliste: z.ZodDefault<z.ZodArray<z.ZodObject<{
        teil: z.ZodString;
        titel: z.ZodString;
        menge: z.ZodString;
        einheit: z.ZodDefault<z.ZodEnum<{
            kg: "kg";
            m: "m";
            stk: "stk";
            m2: "m2";
            m3: "m3";
        }>>;
        wenn: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>>>;
    preis: z.ZodOptional<z.ZodObject<{
        positionen: z.ZodArray<z.ZodObject<{
            artikel: z.ZodString;
            titel: z.ZodOptional<z.ZodString>;
            menge: z.ZodString;
            einheit: z.ZodDefault<z.ZodEnum<{
                kg: "kg";
                m: "m";
                stk: "stk";
                m2: "m2";
                m3: "m3";
            }>>;
            wenn: z.ZodOptional<z.ZodString>;
            platten: z.ZodOptional<z.ZodArray<z.ZodObject<{
                bauteil: z.ZodString;
                breite: z.ZodOptional<z.ZodString>;
                hoehe: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>>>;
            formzuschlag: z.ZodOptional<z.ZodBoolean>;
            ohneBeiFormzuschlag: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        aufschlagProzent: z.ZodDefault<z.ZodString>;
        rundungCent: z.ZodDefault<z.ZodNumber>;
    }, z.core.$strict>>;
    ausgaben: z.ZodObject<{
        positionstext: z.ZodString;
        belegbild: z.ZodOptional<z.ZodObject<{
            ebene: z.ZodDefault<z.ZodEnum<{
                seite: "seite";
                oben: "oben";
                vorn: "vorn";
                "3d": "3d";
            }>>;
        }, z.core.$strict>>;
        ar: z.ZodOptional<z.ZodObject<{
            platzierung: z.ZodEnum<{
                boden: "boden";
                wand: "wand";
            }>;
        }, z.core.$strict>>;
        fertigung: z.ZodOptional<z.ZodString>;
        bestellung: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strict>;
    materialien: z.ZodDefault<z.ZodArray<z.ZodObject<{
        schluessel: z.ZodString;
        titel: z.ZodString;
        farbe: z.ZodString;
        rauheit: z.ZodDefault<z.ZodNumber>;
        metallanteil: z.ZodDefault<z.ZodNumber>;
        transparenz: z.ZodDefault<z.ZodNumber>;
        artikel: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>>>;
    vorlagen: z.ZodDefault<z.ZodArray<z.ZodObject<{
        schluessel: z.ZodString;
        titel: z.ZodString;
        parameter: z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodNumber, z.ZodBoolean, z.ZodString]>>;
    }, z.core.$strict>>>;
}, z.core.$strict>;
/** Definition wie geschrieben (JSON, ohne Standardwerte) */
export type OmnikantDefinitionEingabe = z.input<typeof omnikantDefinitionSchema>;

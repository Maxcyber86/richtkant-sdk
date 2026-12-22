import { z } from 'zod';
export declare const listenAnsichtEingabeSchema: z.ZodObject<{
    liste: z.ZodString;
    name: z.ZodString;
    filter: z.ZodString;
    spalten: z.ZodDefault<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    geteilt: z.ZodDefault<z.ZodBoolean>;
}, z.core.$strip>;
export type ListenAnsichtEingabe = z.infer<typeof listenAnsichtEingabeSchema>;
export interface ListenAnsicht extends ListenAnsichtEingabe {
    id: string;
}

export declare function ladefehler<A extends {
    error: unknown;
    data?: unknown;
}>(a: A): a is A & {
    error: NonNullable<A['error']>;
};
/** Zustand einer einzelnen Abfrage, wie ihn Leer- und Listenbausteine brauchen (Teilmenge von TanStack `UseQueryResult`) */
export interface AbfrageLage {
    isError: boolean;
    error: unknown;
    isFetching: boolean;
    status?: 'pending' | 'error' | 'success';
    fetchStatus?: string;
    refetch?: () => unknown;
}

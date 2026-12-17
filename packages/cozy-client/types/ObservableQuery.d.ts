export type HydratedQueryState = Omit<import('./types').QueryState, 'data'> & {
    data: any;
};
export default class ObservableQuery {
    queryId: any;
    definition: any;
    client: any;
    observers: {};
    idCounter: number;
    lastResult: any;
    options: any;
    _unsubscribeStore: any;
    constructor(queryId: any, definition: any, client: any, options: any);
    handleStoreChange: () => void;
    /**
     * Returns the query from the store with hydrated documents.
     *
     * The state of the query, whose `data` is the hydrated document or documents
     *
     * @typedef {Omit<import('./types').QueryState, 'data'> & { data: any }} HydratedQueryState
     *
     * @returns {HydratedQueryState|null} The query, or null when it cannot be read from the store
     */
    currentResult(): HydratedQueryState | null;
    fetch(): any;
    /**
     * Generates and executes a query that is offsetted by the number of documents
     * we have in the store.
     */
    fetchMore(): any;
    currentRawResult(): any;
    notifyObservers(): void;
    subscribeToStore(): void;
    unsubscribeFromStore(): void;
    subscribe(callback: any): () => void;
    unsubscribe(callbackId: any): void;
    getStore(): any;
}

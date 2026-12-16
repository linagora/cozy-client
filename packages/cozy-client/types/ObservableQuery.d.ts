export type HydratedQueryState = import('./types').QueryState;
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
     * @typedef {import('./types').QueryState} HydratedQueryState
     *
     * @returns {HydratedQueryState}
     */
    currentResult(): HydratedQueryState;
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

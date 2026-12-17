declare const resetState: () => {
    type: string;
};
export declare class StoreProxy {
    state: any;
    constructor(state: any);
    readDocument(doctype: any, id: any): any;
    writeDocument(document: any): void;
    setState(updaterFn: any): void;
    getState(): any;
}
declare const combinedReducer: (performanceApi: any) => (state: {
    documents: {};
    queries: {};
}, action: any) => {
    documents: {};
    queries: {};
} | {
    documents: any;
    queries: import("../types").QueriesStateSlice;
};
export default combinedReducer;
export declare const createStore: (performanceApi: any) => any;
export { getStateRoot, getCollectionFromState, getDocumentFromState, getQueryFromStore, getQueryFromState, getRawQueryFromState, isQueryExisting } from './stateHelpers';
export { initQuery, loadQuery, resetQuery, receiveQueryResult, receiveQueryError, executeQueryFromState } from './queries';
export { resetState };
export { initMutation, receiveMutationResult, receiveMutationError } from './mutations';
export { dispatchCreate, dispatchUpdate, dispatchDelete } from './realtime';

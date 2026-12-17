import { QueryDefinition } from '../queries/dsl';
export declare const isQueryAction: (action: any) => boolean;
export declare const isReceivingData: (action: any) => boolean;
/**
 * Return the docs ids accordingly to the given sort and fetched docs
 *
 * @param {import("../types").QueryState} queryState - Current state
 * @param {import("../types").DocumentsStateSlice} documents - Reference to the documents slice
 * @param {Array<string>} ids - The updated ids after query
 * @param {object} params - The additional params
 * @param {number} params.count - The count of retrieved docs
 * @param {number} params.fetchedPagesCount - The number of pages already fetched
 * @returns {Array<string>} The list of sorted ids
 */
export declare const sortAndLimitDocsIds: (queryState: import("../types").QueryState, documents: import("../types").DocumentsStateSlice, ids: Array<string>, { count, fetchedPagesCount }: {
    count: number;
    fetchedPagesCount: number;
}) => Array<string>;
/**
 * Normalize sift selector
 *
 * @returns {import('sift').SiftQuery<any>}
 */
export declare const convert$gtNullSelectors: (selector: any) => import('sift').SiftQuery<any>;
/**
 * Merges query selectors with query partial indexes
 *
 * @param {object} queryDefinition - A query definition
 * @returns {object} A query definition selector
 */
export declare const mergeSelectorAndPartialIndex: (queryDefinition: object) => object;
/**
 * Execute the given query against the document state.
 *
 * @param {import('../types').CozyStore} state - The cozy state
 * @param {QueryDefinition} queryDefinition - The query definition to execute
 * @returns {import("../types").QueryStateData} - The returned documents from the query
 */
export declare const executeQueryFromState: (state: import('../types').CozyStore, queryDefinition: QueryDefinition) => import("../types").QueryStateData;
/**
 * Creates a sort function from a definition.
 *
 * Used to sort query results inside the store when creating a file or
 * receiving updates.
 *
 * @param {QueryDefinition} definition - A query definition
 * @returns {(docs: Array<import("../types").CozyClientDocument>) => Array<import("../types").CozyClientDocument>}
 *
 * @private
 */
export declare const makeSorterFromDefinition: (definition: QueryDefinition) => (docs: Array<import("../types").CozyClientDocument>) => Array<import("../types").CozyClientDocument>;
/**
 * Splits `newData` into the ids matching a query definition and the ids that do not
 *
 * @param  {QueryDefinition} definition - Definition of the query
 * @param  {Array<import("../types").CozyClientDocument>} newData - New documents
 * @returns {{ matchedIds: Array<string>, unmatchedIds: Array<string> }}
 */
export declare const computeMatchPartition: (definition: QueryDefinition, newData: Array<import("../types").CozyClientDocument>) => {
    matchedIds: Array<string>;
    unmatchedIds: Array<string>;
};
/**
 * Updates query state when new data comes in
 *
 * @param  {import("../types").StoredQueryState} query - Current query state
 * @param  {Array<import("../types").CozyClientDocument>} newData - New documents (in most case from the server)
 * @param  {import("../types").DocumentsStateSlice} documents - A reference to the documents slice
 * @returns {import("../types").StoredQueryState} - Updated query state
 */
export declare const updateData: (query: import("../types").StoredQueryState, newData: Array<import("../types").CozyClientDocument>, documents: import("../types").DocumentsStateSlice) => import("../types").StoredQueryState;
export type QueriesAction = {
    /**
     * - Type of the action
     */
    type: string;
    /**
     * - Id of the query, in the actions about a query
     */
    queryId?: string;
    /**
     * - Response of the links, in the actions receiving a result
     */
    response?: object;
    /**
     * - Query update functions indexed by query id, in the actions receiving a mutation result
     */
    updateQueries?: Record<string, Function>;
};
/**
 * A redux action received by the queries reducer: an action about a query (`INIT_QUERY`,
 * `LOAD_QUERY`, `RECEIVE_QUERY_RESULT`…) or about a mutation
 *
 * @typedef {object} QueriesAction
 * @property {string} type - Type of the action
 * @property {string} [queryId] - Id of the query, in the actions about a query
 * @property {object} [response] - Response of the links, in the actions receiving a result
 * @property {Object.<string, Function>} [updateQueries] - Query update functions indexed by query id, in the actions receiving a mutation result
 */
/**
 * @param  {import('../performances/types').PerformanceAPI} performanceApi - The performance API that can be used to measure performances
 * @param  {import("../types").QueriesStateSlice}  state - Redux slice containing all the query states indexed by name
 * @param  {QueriesAction}  action - Income redux action
 * @param  {import("../types").DocumentsStateSlice}  documents - Reference to documents slice
 * @param  {boolean} haveDocumentsChanged - Has the document slice changed with current action
 * @returns {import("../types").QueriesStateSlice}
 */
declare const queries: (performanceApi: import('../performances/types').PerformanceAPI, state: import("../types").QueriesStateSlice, action: QueriesAction, documents?: import("../types").DocumentsStateSlice, haveDocumentsChanged?: boolean) => import("../types").QueriesStateSlice;
export default queries;
/**
 * Create the query states in the store. Queries are indexed
 * in the store by queryId
 *
 * @param  {string} queryId  Name/id of the query
 * @param  {QueryDefinition} queryDefinition - Definition of the created query
 * @param  {import("../types").QueryOptions} [options] - Options for the created query
 * @returns {object} Redux action to dispatch
 */
export declare const initQuery: (queryId: string, queryDefinition: QueryDefinition, options?: import("../types").QueryOptions) => object;
/**
 * Update the fetchStatus when the query is loading
 *
 * @param  {string} queryId - id of the query
 * @param  {import("../types").QueryOptions} [options] - Options for the created query
 * @returns {object} Redux action to dispatch
 */
export declare const loadQuery: (queryId: string, options?: import("../types").QueryOptions) => object;
/**
 * Update the fetchStatus when the query is loading
 *
 * @param  {string} queryId - id of the query
 * @param {object} response - The action response
 * @param  {import("../types").QueryOptions} [options] - Options for the created query
 * @returns {object} Redux action to dispatch
 */
export declare const receiveQueryResult: (queryId: string, response: object, options?: import("../types").QueryOptions) => object;
/**
 * Update the fetchStatus when the query is loading
 *
 * @param  {string} queryId - id of the query
 * @param {object} error - The action error
 * @param  {import("../types").QueryOptions} [options] - Options for the created query
 * @returns {object} Redux action to dispatch
 */
export declare const receiveQueryError: (queryId: string, error: object, options?: import("../types").QueryOptions) => object;
/**
 * Reset the query state to its initial state
 *
 * @param {string} queryId - id of the query
 * @returns {object} - Redux action to dispatch
 */
export declare const resetQuery: (queryId: string) => object;
export declare const mapIdsToDocuments: (documents: any, doctype: any, ids: any) => any;
export declare const getQueryFromSlice: (state: any, queryId: any, documents: any) => any;
export declare class QueryIDGenerator {
    idCounter: number;
    constructor();
    /**
     * Generates a random id for unamed queries
     */
    generateRandomId(): string;
    /**
     * Generates an id for queries
     * If the query is a getById only query,
     * we can generate a name for it.
     *
     * If not, let's generate a random id
     *
     * @param {QueryDefinition} queryDefinition The query definition
     * @returns {string}
     */
    generateId(queryDefinition: QueryDefinition): string;
}
export declare namespace QueryIDGenerator {
    var UNNAMED: string;
}

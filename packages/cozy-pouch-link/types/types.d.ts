/**
 * @typedef {Object} Cancelable
 * @property {Function} [cancel] - Cancel the promise
 */
export type Cancelable = {
    /**
     * - Cancel the promise
     */
    cancel?: Function;
};
import DatabaseQueryEngine from './db/dbInterface';
export type CancelablePromise = Promise<any> & Cancelable;
export type CancelablePromises = CancelablePromise[] & Cancelable;
export type SyncStatus = "synced" | "not_synced" | "not_complete";
export type SyncInfo = {
    /**
     * - The date of the last synchronization
     */
    date: string;
    /**
     * - The current synchronization status
     */
    status: SyncStatus;
};
export type LocalStorage = {
    getItem: (key: string) => Promise<string | null>;
    setItem: (key: string, value: string) => Promise<void>;
    removeItem: (key: string) => Promise<void>;
};
export type LinkPlatform = {
    /**
     * Methods to access local storage
     */
    storage: LocalStorage;
    /**
     * PouchDB class (can be pouchdb-core or pouchdb-browser)
     */
    pouchAdapter: any;
    queryEngine: DatabaseQueryEngine;
    /**
     * Method that check if the app is connected to internet
     */
    isOnline: () => Promise<boolean>;
};
export type WarmupQuery = {
    /**
     * - Function returning the definition of the query to warm up
     */
    definition: () => import('cozy-client').QueryDefinition;
    /**
     * - The query options. Its `as` name identifies the warmed up query
     */
    options: import('cozy-client/types/types').QueryOptions;
};
export type DoctypeReplicationOptions = {
    [pouchOption: string]: any;
    strategy?: string;
    driveId?: string;
    warmupQueries?: Array<WarmupQuery>;
};
export type MangoPartialFilter = Record<string, any>;
export type MangoSelector = Record<string, any>;
export type MangoSort = Array<object>;
export type MangoQueryOptions = {
    /**
     * Selector
     */
    selector?: MangoSelector;
    /**
     * The sorting parameters
     */
    sort?: MangoSort;
    /**
     * The fields to return
     */
    fields?: Array<string>;
    /**
     * The partial filter fields
     */
    partialFilterFields?: Array<string>;
    /**
     * For pagination, the number of results to return
     */
    limit?: number | null;
    /**
     * For skip-based pagination, the number of referenced files to skip
     */
    skip?: number | null;
    /**
     * The _id of the CouchDB index to use for this request
     */
    indexId?: string | null;
    /**
     * For bookmark-based pagination, the document _id to start from
     */
    bookmark?: string | null;
    indexedFields?: Array<string>;
    /**
     * Name of the index to use
     */
    use_index?: string;
    /**
     * If true, we request the stats from Couch
     */
    execution_stats?: boolean;
    /**
     * An optional partial filter
     */
    partialFilter?: MangoPartialFilter | null;
};
export type PouchDbIndex = {
    /**
     * - The ddoc's id
     */
    id: string;
    /**
     * - The ddoc's name
     */
    name: string;
    /**
     * - If the index has been created or if it already exists
     */
    result: 'exists' | 'created';
};
export type PouchDBInfo = {
    /**
     * - The database name
     */
    db_name: string;
    /**
     * - The number of doc in the database
     */
    doc_count: number;
    /**
     * - The sequence number
     */
    update_seq: number;
};
export type PouchDBChangesResults = {
    /**
     * - The changes results
     */
    results: Array<PouchDBChanges>;
    /**
     * - The last sequence number
     */
    last_seq: number;
};
export type PouchDBChanges = {
    /**
     * - The doc id
     */
    id: string;
    /**
     * - Whether or not the change is a deleted doc
     */
    deleted: boolean;
    /**
     * - The list of changes revisions
     */
    changes: Array<object>;
    /**
     * - The changed doc
     */
    doc: object;
};
/**
 * @typedef {Promise<any> & Cancelable} CancelablePromise
 */
/**
 * @typedef {CancelablePromise[] & Cancelable} CancelablePromises
 */
/**
 * @typedef {"synced"|"not_synced"|"not_complete"} SyncStatus
 */
/**
 * @typedef {object} SyncInfo
 * @property {string} date - The date of the last synchronization
 * @property {SyncStatus} status - The current synchronization status
 */
/**
 * @typedef {object} LocalStorage
 * @property {(key: string) => Promise<string | null>} getItem
 * @property {(key: string, value: string) => Promise<void>} setItem
 * @property {(key: string) => Promise<void>} removeItem
 */
/**
 * @typedef {object} LinkPlatform
 * @property {LocalStorage} storage Methods to access local storage
 * @property {any} pouchAdapter PouchDB class (can be pouchdb-core or pouchdb-browser)
 * @property { DatabaseQueryEngine } queryEngine
 * @property {() => Promise<boolean>} isOnline Method that check if the app is connected to internet
 */
/**
 * @typedef {object} WarmupQuery
 * @property {() => import('cozy-client').QueryDefinition} definition - Function returning the definition of the query to warm up
 * @property {import('cozy-client/types/types').QueryOptions} options - The query options. Its `as` name identifies the warmed up query
 */
/**
 * The replication options of a doctype: any option supported by the Pouch
 * replication API (https://pouchdb.com/api.html#replication), as well as the
 * options specific to the link:
 *
 * - `strategy`: the direction of the replication. Can be "sync" (default), "fromRemote" or "toRemote"
 * - `driveId`: ID of the shared drive to replicate (enables shared drive mode)
 * - `warmupQueries`: the queries to warmup
 *
 * @typedef {{
 *   [pouchOption: string]: any;
 *   strategy?: string;
 *   driveId?: string;
 *   warmupQueries?: Array<WarmupQuery>;
 * }} DoctypeReplicationOptions
 */
/**
 * @typedef {Record<string, any>} MangoPartialFilter
 */
/**
 * @typedef {Record<string, any>} MangoSelector
 */
/**
 * @typedef {Array<object>} MangoSort
 */
/**
 * @typedef {object} MangoQueryOptions
 * @property {MangoSelector} [selector] Selector
 * @property {MangoSort} [sort] The sorting parameters
 * @property {Array<string>} [fields] The fields to return
 * @property {Array<string>} [partialFilterFields] The partial filter fields
 * @property {number|null} [limit] For pagination, the number of results to return
 * @property {number|null} [skip] For skip-based pagination, the number of referenced files to skip
 * @property {string|null} [indexId] The _id of the CouchDB index to use for this request
 * @property {string|null} [bookmark] For bookmark-based pagination, the document _id to start from
 * @property {Array<string>} [indexedFields]
 * @property {string} [use_index] Name of the index to use
 * @property {boolean} [execution_stats] If true, we request the stats from Couch
 * @property {MangoPartialFilter|null} [partialFilter] An optional partial filter
 */
/**
 * @typedef {object} PouchDbIndex
 * @property {string} id - The ddoc's id
 * @property {string} name - The ddoc's name
 * @property {'exists'|'created'} result - If the index has been created or if it already exists
 */
/**
 * @typedef {object} PouchDBInfo
 * @property {string} db_name - The database name
 * @property {number} doc_count - The number of doc in the database
 * @property {number} update_seq - The sequence number
 */
/**
 * @typedef {object} PouchDBChangesResults
 * @property {Array<PouchDBChanges>} results - The changes results
 * @property {number} last_seq - The last sequence number
 */
/**
 * @typedef {object} PouchDBChanges
 * @property {string} id - The doc id
 * @property {boolean} deleted - Whether or not the change is a deleted doc
 * @property {Array<object>} changes - The list of changes revisions
 * @property {object} doc - The changed doc
 */
declare const _default: {};
export default _default;

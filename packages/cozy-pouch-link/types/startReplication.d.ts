import CozyClient from 'cozy-client';
export type ReplicationRunOptions = {
    /**
     * Whether or not this is an initial replication
     */
    initialReplication: boolean;
    /**
     * The doctype to replicate
     */
    doctype: string;
};
/**
 * Options added by `replicateOnce` to the replication options of a doctype
 *
 * @typedef {object} ReplicationRunOptions
 * @property {boolean} initialReplication Whether or not this is an initial replication
 * @property {string} doctype The doctype to replicate
 */
/**
 * startReplication - Create a cancellable promise for replication with default options
 *
 * @private
 * @param {any} pouch                 Pouch database instance
 * @param {import('./types').DoctypeReplicationOptions & ReplicationRunOptions} replicationOptions Any option supported by the Pouch replication API (https://pouchdb.com/api.html#replication), as well as the options specific to the link (strategy, driveId, warmupQueries) and to this run (initialReplication, doctype)
 * @param {Function} getReplicationURL A function that should return the remote replication URL
 * @param {import('./localStorage').PouchLocalStorage} storage Methods to access local storage
 * @param {CozyClient} client - Cozy client instance (required for shared drive replication)
 *
 * @returns {import('./types').CancelablePromise} A cancelable promise that resolves at the end of the replication
 */
export declare const startReplication: (pouch: any, replicationOptions: import('./types').DoctypeReplicationOptions & ReplicationRunOptions, getReplicationURL: Function, storage: import('./localStorage').PouchLocalStorage, client: CozyClient) => import('./types').CancelablePromise;
/**
 * Replicate all docs locally from a remote URL.
 *
 * It uses the _all_docs view, and bulk insert the docs.
 * Note it saves the last replicated _id for each run and
 * starts from there in case the process stops before the end.
 *
 * @param {object} params - The replications parameters
 * @param {any} params.db - Pouch instance
 * @param {string} params.baseUrl - The remote instance
 * @param {string} params.doctype - The doctype to replicate
 * @param {import('./localStorage').PouchLocalStorage} params.storage - Methods to access local storage
 * @returns {Promise<Array>} The retrieved documents
 */
export declare const replicateAllDocs: ({ db, baseUrl, doctype, storage }: {
    db: any;
    baseUrl: string;
    doctype: string;
    storage: import('./localStorage').PouchLocalStorage;
}) => Promise<any[]>;
/**
 * Replicates all documents from a shared drive to a local PouchDB instance.
 * This function fetches documents in batches from a twake drive shared drive
 * and replicates them to the local database, maintaining replication state
 * to allow for incremental updates.
 * We do not have an _all_docs view for shared drives, so we use the fetchChanges method.
 *
 * @param {Object} params - The parameters object
 * @param {string} params.driveId - The unique identifier of the shared drive to replicate from
 * @param {Object} params.pouch - The local PouchDB instance to replicate documents to
 * @param {Object} params.storage - Storage interface for persisting replication state
 * @param {string} params.doctype - The document type being replicated (e.g., 'io.cozy.files')
 * @param {boolean} params.initialReplication - Whether this is an initial replication
 * @param {CozyClient} params.client - CozyClient instance for fetching remote documents
 * @returns {Promise<Array>} A promise that resolves to an array of all replicated documents
 * @throws {Error} Throws an error if driveId is not provided
 */
export declare const sharedDriveReplicateAllDocs: ({ driveId, pouch, storage, initialReplication, doctype, client }: {
    driveId: string;
    pouch: any;
    storage: any;
    doctype: string;
    initialReplication: boolean;
    client: CozyClient;
}) => Promise<any[]>;

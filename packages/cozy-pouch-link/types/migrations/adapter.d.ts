export type MigrationParams = {
    /**
     * - The database name
     */
    dbName?: string;
    /**
     * - The current adapter type, e.g. 'idb'
     */
    fromAdapter?: string;
    /**
     * - The new adapter type, e.g. 'indexeddb'
     */
    toAdapter?: string;
};
/**
 * Migrate a PouchDB database to a new adapter.
 *
 * @typedef {object} MigrationParams
 * @property {string} [dbName] - The database name
 * @property {string} [fromAdapter] - The current adapter type, e.g. 'idb'
 * @property {string} [toAdapter] - The new adapter type, e.g. 'indexeddb'
 *
 * @param {MigrationParams} params - The migration params
 * @returns {Promise<object>} - The migrated pouch
 */
export declare const migratePouch: ({ dbName, fromAdapter, toAdapter }: MigrationParams) => Promise<object>;

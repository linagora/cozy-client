export declare const DATABASE_NAME_SEPARATOR = "__doctype__";
/**
 * Get the database name based on prefix and doctype
 *
 * @param {string} prefix - The URL prefix
 * @param {string} doctype - The database doctype
 *
 * @returns {string} The database name
 */
export declare const getDatabaseName: (prefix: string, doctype: string) => string;
/**
 * Get the old database name, based on prefix and doctype
 * Used for migration purposes
 *
 * @param {string} prefix - The URL prefix
 * @param {string} doctype - The database doctype
 *
 * @returns {string} The database name
 */
export declare const getOldDatabaseName: (prefix: string, doctype: string) => string;
export declare const getDoctypeFromDatabaseName: (dbName: any) => any;
/**
 * Get the URI prefix
 *
 * @param {string} uri - The Cozy URI
 * @returns {string} The URI prefix
 */
export declare const getPrefix: (uri: string) => string;
export declare const formatAggregatedError: (aggregatedError: any) => any;
export type FulfilledPromise = {
    /**
     * - The status of the promise
     */
    status: 'fulfilled';
    /**
     * - The Error rejected by the promise (undefined when fulfilled)
     */
    reason: undefined;
    /**
     * - The resolved value of the promise
     */
    value: any;
};
export type RejectedPromise = {
    /**
     * - The status of the promise
     */
    status: 'rejected';
    /**
     * - The Error rejected by the promise
     */
    reason: Error;
    /**
     * - The resolved value of the promise (undefined when rejected)
     */
    value: undefined;
};
/**
 * @typedef {object} FulfilledPromise
 * @property {'fulfilled'} status - The status of the promise
 * @property {undefined} reason - The Error rejected by the promise (undefined when fulfilled)
 * @property {any} value - The resolved value of the promise
 */
/**
 * @typedef {object} RejectedPromise
 * @property {'rejected'} status - The status of the promise
 * @property {Error} reason - The Error rejected by the promise
 * @property {undefined} value - The resolved value of the promise (undefined when rejected)
 */
/**
 * Takes an iterable of promises as input and returns a single Promise.
 * This returned promise fulfills when all of the input's promises settle (including
 * when an empty iterable is passed), with an array of objects that describe the
 * outcome of each promise.
 * This implementation is useful for env with no support of the native Promise.allSettled,
 * typically react-native 0.66
 *
 * @param {Promise[]} promises - Promise to be awaited
 * @returns {Promise<(FulfilledPromise|RejectedPromise)[]>}
 */
export declare const allSettled: (promises: Promise<any>[]) => Promise<(FulfilledPromise | RejectedPromise)[]>;

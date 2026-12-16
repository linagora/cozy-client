export type CancelablePromise = Promise<any> & {
    cancel: Function;
};
/**
 * A promise with a `cancel` method, which cancels the promise
 *
 * @typedef {Promise<any> & { cancel: Function }} CancelablePromise
 */
/**
 * Wraps a promise so that it can be canceled
 *
 * Rejects with canceled: true as soon as cancel is called
 *
 * @param  {Promise<any>} promise  - Promise
 * @returns {CancelablePromise} - Promise with .cancel method
 */
declare const cancelable: (promise: Promise<any>) => CancelablePromise;
export { cancelable };
/**
 * Returns whether the result of a query (given via queryConnect or Query)
 * is loading.
 */
export declare const isQueryLoading: (col: any) => boolean;
/**
 * Returns whether a query has been loaded at least once
 */
export declare const hasQueryBeenLoaded: (col: any) => any;
/**
 * Returns whether the result of queries are loading
 */
export declare const isQueriesLoading: (queriesResults: any) => boolean;
/**
 * Returns whether queries have been loaded at least once
 */
export declare const hasQueriesBeenLoaded: (queriesResults: any) => boolean;
/**
 * Check is the error is about ReactNative not having access to internet
 *
 * @param {Error} err - The error to check
 * @returns {boolean} True if the error is a network error, otherwise false
 */
export declare const isReactNativeOfflineError: (err: Error) => boolean;
/**
 * Check if the instance has a debug flag set to true
 *
 * @returns {boolean} Whether or not the instance is in debug mode
 */
export declare const isDebug: () => boolean;

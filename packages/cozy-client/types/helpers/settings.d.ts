import CozyClient from '../CozyClient';
/**
 * Query the cozy-app settings corresponding to the given slug and
 * extract the values corresponding to the given `keys`
 *
 * @template {string} T
 *
 * @param {CozyClient} client - Cozy client instance
 * @param {string} slug - the cozy-app's slug containing the setting (can be 'instance' for global settings)
 * @param {T[]} keys - The names of the settings to retrieve
 * @returns {Promise<Record<T, any>>} - The values of the requested settings
 */
export declare const getSettings: <T extends string>(client: CozyClient, slug: string, keys: T[]) => Promise<Record<T, any>>;
/**
 * Save the given value into the corresponding cozy-app setting
 *
 * This methods will first query the cozy-app's settings before injecting the new value and then
 * save the new resulting settings into database
 *
 * @template {string} T
 *
 * @param {CozyClient} client - Cozy client instance
 * @param {string} slug - the cozy-app's slug containing the setting (special cases are: 'instance' for global settings and 'bitwarden' for cozy-pass)
 * @param {Record<string, any> | ((oldValue) => Record<T, any>)} itemsOrSetter - The new values of the settings to save. It can be a raw dictionary, or a callback that should return a new dictionary
 * @param {T[]=} setterKeys - The new values of the settings to save. It can be a raw dictionary, or a callback that should return a new dictionary
 * @returns {Promise<any>} - The result of the `client.save()` call
 */
export declare const saveAfterFetchSettings: <T extends string>(client: CozyClient, slug: string, itemsOrSetter: Record<string, any> | ((oldValue: any) => Record<T, any>), setterKeys?: T[] | undefined) => Promise<any>;
/**
 * Convert a result from a `client.query()` or a `useQuery()` that can be
 * an object or an array of objects into a single object
 *
 * @param {Array | Object} data - Result from a client.query or a useQuery
 * @returns {Object} A single object containing the setting data
 */
export declare const normalizeSettings: (data: any[] | any) => any;
/**
 * Edit the given settings by injecting `value` into the `key` entry
 * This methods takes care of the kind of settings that is edited as there are
 * some exceptions in settings formats (i.e. `io.cozy.settings.instance`)
 *
 * @param {string} slug - the cozy-app's slug containing the setting (can be 'instance' for global settings)
 * @param {Object} currentSettings - the Setting object (ideally from a `client.query()` or a `useQuery()` and normalized using `normalizeSettings`)
 * @param {Record<string, unknown>} items - The new values for the settings
 * @returns {Object} a new Setting object containing the new value
 */
export declare const editSettings: (slug: string, currentSettings: any, items: Record<string, unknown>) => any;
/**
 * Extract values from given settings for requested keys
 *
 * @template {string} T
 *
 * @param {Record<T, any>} settings - the Setting object (ideally from a `client.query()` or a `useQuery()` and normalized using `normalizeSettings`)
 * @param {T[]} keys - The names of the settings to extract
 * @returns {Record<T, any>} - Dictionnary containing the values for the requested keys
 */
export declare const extractKeys: <T extends string>(settings: Record<T, any>, keys: T[]) => Record<T, any>;
/**
 * Create a Query that can be used to fetch the cozy-app settings for the given slug
 *
 * @param {string} slug - the cozy-app's slug containing the setting (special cases are: 'instance' for global settings and 'passwords' for bitwarden settings)
 * @returns {import('../types').Query} - the Query that can be used to fetch the cozy-app settings
 */
export declare const getQuery: (slug: string) => import('../types').Query;

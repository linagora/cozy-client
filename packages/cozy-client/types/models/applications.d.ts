/**
 * Returns the store URL of an app/konnector
 *
 * @param {Array} [appData=[]] Apps data, as returned by endpoint /apps/ or /konnectors
 * @param {{ slug?: string }} [app={}] AppObject
 * @returns {string} URL as string
 */
export declare const getStoreURL: (appData?: any[], app?: {
    slug?: string;
}) => string;
/**
 * Returns the store URL to install/update an app/konnector
 *
 * @param  {Array}  [appData=[]]   Apps data, as returned by endpoint /apps/ or
 * /konnectors/
 * @param  {{ slug?: string }} [app={}] AppObject
 * @returns {string}                URL as string
 */
export declare const getStoreInstallationURL: (appData?: any[], app?: {
    slug?: string;
}) => string;
/**
 *
 * @template T
 * @param {Array<T & { slug?: string }>} apps Array of apps returned by /apps /konnectors
 * @param {{ slug?: string }} wantedApp io.cozy.app with at least a slug
 * @returns {(T & { slug?: string }) | undefined} The io.cozy.app is installed or undefined if not
 */
export declare const isInstalled: <T>(apps?: Array<T & {
    slug?: string;
}>, wantedApp?: {
    slug?: string;
}) => (T & {
    slug?: string;
}) | undefined;
/**
 * @param {Partial<import('../types').IOCozyApp>} app io.cozy.apps document
 * @returns {string} url to the app
 */
export declare const getUrl: (app: Partial<import('../types').IOCozyApp>) => string;
/**
 * getAppDisplayName - Combines the translated prefix and name of the app into a single string.
 *
 * @param {object} app io.cozy.apps or io.cozy.konnectors document
 * @param {string} lang Locale to use
 *
 * @returns {string} Name of the app suitable for display
 */
export declare const getAppDisplayName: (app: object, lang: string) => string;
/**
 * sortApplicationsList - Sort the apps based on the slugs in parameters. Apps listed in the slugsOrder array will be added first
 * and will respect the order defined by slugsOrder and other apps will be added after.
 *
 * @template T
 * @param {Array<T & { slug?: string }>} apps io.cozy.apps array
 * @param {string[]} slugsOrder slugs array
 *
 * @returns {Array<T & { slug?: string }>} io.cozy.apps array
 */
export declare const sortApplicationsList: <T>(apps: Array<T & {
    slug?: string;
}>, slugsOrder: string[]) => Array<T & {
    slug?: string;
}>;
export type EntrypointTitle = {
    /**
     * - English title
     */
    en?: string;
    /**
     * - French title
     */
    fr?: string;
    /**
     * - Russian title
     */
    ru?: string;
    /**
     * - Vietnamese title
     */
    vi?: string;
};
export type EntrypointCondition = {
    /**
     * - The type of condition (currently only 'flag' is supported)
     */
    type: 'flag';
    /**
     * - The name of the flag
     */
    name: string;
    /**
     * - The expected value of the flag
     */
    value: boolean;
};
export type Entrypoint = {
    /**
     * - The unique name of the entrypoint
     */
    name: string;
    /**
     * - Localized titles for the entrypoint
     */
    title: EntrypointTitle;
    /**
     * - The URL hash for navigation
     */
    hash: string;
    /**
     * - Base64 encoded SVG icon
     */
    icon: string;
    /**
     * - Conditions that must be met to display the entrypoint
     */
    conditions?: EntrypointCondition[];
};
/**
 * @typedef {Object} EntrypointTitle
 * @property {string} [en] - English title
 * @property {string} [fr] - French title
 * @property {string} [ru] - Russian title
 * @property {string} [vi] - Vietnamese title
 */
/**
 * @typedef {Object} EntrypointCondition
 * @property {'flag'} type - The type of condition (currently only 'flag' is supported)
 * @property {string} name - The name of the flag
 * @property {boolean} value - The expected value of the flag
 */
/**
 * @typedef {Object} Entrypoint
 * @property {string} name - The unique name of the entrypoint
 * @property {EntrypointTitle} title - Localized titles for the entrypoint
 * @property {string} hash - The URL hash for navigation
 * @property {string} icon - Base64 encoded SVG icon
 * @property {EntrypointCondition[]} [conditions] - Conditions that must be met to display the entrypoint
 */
/**
 * Checks if an entrypoint condition is satisfied
 *
 * @param {EntrypointCondition} entrypointCondition - The condition to check
 * @returns {boolean} True if the condition is satisfied
 */
export declare const checkEntrypointCondition: (entrypointCondition: EntrypointCondition) => boolean;
/**
 * Checks if an entrypoint should be displayed based on its conditions
 *
 * @param {Entrypoint} entrypoint - The entrypoint to check
 * @returns {boolean} True if all conditions are satisfied
 */
export declare const shouldDisplayEntrypoint: (entrypoint: Entrypoint) => boolean;
/**
 * Selects entrypoints by their names
 *
 * @param {Entrypoint[]} entrypoints - Array of entrypoints
 * @param {string[]} names - Array of entrypoint names to select
 * @returns {Entrypoint[]} Filtered array of entrypoints
 */
export declare const selectEntrypoints: (entrypoints: Entrypoint[], names: string[]) => Entrypoint[];
/**
 * Filters entrypoints based on whether they should be displayed
 *
 * @param {Entrypoint[]} entrypoints - Array of entrypoints
 * @returns {Entrypoint[]} Filtered array of entrypoints that should be displayed
 */
export declare const filterEntrypoints: (entrypoints: Entrypoint[]) => Entrypoint[];

export type FetchURLOptions = {
    /**
     * - Pathname to use in the URL
     */
    pathname?: string;
    /**
     * - Shared drive ID used to fetch the URL
     */
    driveId?: string;
    /**
     * - Return URL to add in query string
     */
    returnUrl?: string;
};
/**
 * @typedef {Object} FetchURLOptions
 * @property {string} [pathname] - Pathname to use in the URL
 * @property {string} [driveId] - Shared drive ID used to fetch the URL
 * @property {string} [returnUrl] - Return URL to add in query string
 */
/**
 *
 * @param {string} notesAppUrl URL to the Notes App (https://notes.foo.mycozy.cloud)
 * @param {import('../types').CozyClientDocument} file io.cozy.files object
 */
export declare const generatePrivateUrl: (notesAppUrl: string, file: import('../types').CozyClientDocument, options?: {}) => string;
export declare const generateUrlForNote: (notesAppUrl: any, file: any) => string;
/**
 * Fetch and build an URL to open a note.
 *
 * @param {import('../CozyClient').default} client CozyClient instance
 * @param {import('../types').CozyClientDocument} file io.cozy.file object
 * @param {FetchURLOptions} [options] Options
 * @returns {Promise<string>} url
 */
export declare const fetchURL: (client: import('../CozyClient').default, file: import('../types').CozyClientDocument, { pathname, driveId, returnUrl }?: FetchURLOptions) => Promise<string>;

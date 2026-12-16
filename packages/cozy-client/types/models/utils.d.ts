/**
 * Checks if a document has been updated by a specific app
 *
 * @param {object} doc - The document to check
 * @param {string} appSlug - The slug of the app to check
 * @returns {boolean} - True if the document has been updated by the app, false otherwise
 */
export declare const hasBeenUpdatedByApp: (doc: object, appSlug: string) => boolean;
/**
 * Gets the app that created a document
 *
 * @param {object} doc - The document to check
 * @returns {string} - The slug of the app that created the document
 */
export declare const getCreatedByApp: (doc: object) => string;
/**
 * Gets the download link for the Cozy Flagship app and his white-labels versions
 *
 * @param {string} lang - The language code for the download page
 * @returns {string} - The URL of the download page
 */
export declare const getFlagshipDownloadLink: (lang: string) => string;

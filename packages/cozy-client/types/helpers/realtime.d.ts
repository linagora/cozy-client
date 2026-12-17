import CozyClient from '../CozyClient';
/**
 * Ensures existence of `path` inside the io.cozy.files document
 *
 * @public
 * @param {import("../types").IOCozyFile} couchDBDoc - object representing the document
 * @param {object} options Options
 * @param {string} [options.doctype] - Doctype of the document
 * @param {CozyClient} [options.client] - CozyClient instance
 *
 * @returns {Promise<import("../types").CozyClientDocument>} full normalized document
 */
export declare const ensureFilePath: (couchDBDoc: import("../types").IOCozyFile, options?: {
    doctype?: string;
    client?: CozyClient;
}) => Promise<import("../types").CozyClientDocument>;

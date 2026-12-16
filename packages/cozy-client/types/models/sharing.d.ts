import CozyClient from '../CozyClient';
/**
 * Generate Sharing link for one or many files
 *
 * @param {CozyClient} client - Instance of CozyClient
 * @param {string[]} filesIds - Array of io.cozy.files ids
 * @param {object} options - Options
 * @param {string} [options.ttl] - Time to live (bigduration format, e.g. "4Y3M2D1h30m15s")
 * @param {string} [options.password] - To generate a password-protected link
 * @param {string[]} [options.verbs] - Array of verbs to allow on the shared link. Default is ['GET']
 * @returns {Promise<string>} Shared link
 */
export declare const makeSharingLink: (client: CozyClient, filesIds: string[], { ttl, password, verbs }?: {
    ttl?: string;
    password?: string;
    verbs?: string[];
}) => Promise<string>;

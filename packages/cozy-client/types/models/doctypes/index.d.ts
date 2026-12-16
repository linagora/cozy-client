import CozyClient from '../../CozyClient';
/**
 * Fetches the list of all doctypes in the current instance.
 *
 * @param {CozyClient} client - The CozyClient instance used to make the request.
 * @returns {Promise<Array<string>>} - A promise that resolves to an array of strings, each representing a doctype.
 */
export declare const listAllDoctypes: (client: CozyClient) => Promise<Array<string>>;

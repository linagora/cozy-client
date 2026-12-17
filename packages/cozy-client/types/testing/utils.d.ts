import CozyClient from '../CozyClient';
export type MockQueryOptions = Record<string, any>;
/**
 * Setups a client suitable for testing
 *
 * @typedef {Record<string, any>} MockQueryOptions
 *
 * @param  {object} options - Options
 * @param  {MockQueryOptions} [options.queries] - Additional queries to insert in the client
 * @returns {CozyClient}
 */
declare const setupClient: ({ queries }?: {
    queries?: MockQueryOptions;
}) => CozyClient;
/**
 * @private
 * @param  {CozyClient} client - A client
 * @returns {any}
 */
declare const makeWrapper: (client: CozyClient) => any;
export { setupClient, makeWrapper };

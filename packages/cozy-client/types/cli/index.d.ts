import http from 'http';
import fs from 'fs';
import CozyClient from '../CozyClient';
export type DestroyableServer = http.Server & {
    destroy: (callback?: (err?: Error) => void) => void;
};
/**
 * Creates a client with interactive authentication.
 *
 * - Will start an OAuth flow and open an authentication page
 * - Starts a local server to listen for the oauth callback
 * - Resolves with the client after user authentication
 *
 * @param {import('../CozyClient').ClientOptions & { scope: string[] }} clientOptions Same as CozyClient::constructor.
 * @param {object} [serverOpts] - Options for the OAuth callback server, merged with the default ones
 * @param {number} [serverOpts.port] - Port used for the OAuth callback server (default: 3333)
 * @param {string} [serverOpts.route] - Route used for authentication (default: '/do_access')
 * @param {(clientOptions: object) => string} [serverOpts.getSavedCredentials] - Returns the path of the file where
 * the credentials are saved
 * @param {Pick<typeof fs, 'existsSync' | 'readFileSync' | 'writeFileSync'>} [serverOpts.fs] - File system used to
 * read and write the saved credentials (default: node's fs)
 * @param {Function} [serverOpts.onListen] - Callback called with the authentication URL
 * @param {boolean} [serverOpts.shouldOpenAuthenticationPage] - Whether the authentication
 * page should be automatically opened (default: true)
 *
 * @example
 * ```
 * import { createClientInteractive } from 'cozy-client/dist/cli'
 * await createClientInteractive({
 *   uri: 'http://cozy.tools:8080',
 *   scope: ['io.cozy.bills'],
 *   oauth: {
 *     softwareID: 'my-cli-application-using-bills'
 *   }
 * })
 * ```
 *
 * @returns {Promise<CozyClient>} - A client that is ready with a token
 */
declare const createClientInteractive: (clientOptions: import('../CozyClient').ClientOptions & {
    scope: string[];
}, serverOpts?: {
    port?: number;
    route?: string;
    getSavedCredentials?: (clientOptions: object) => string;
    fs?: Pick<typeof fs, 'existsSync' | 'readFileSync' | 'writeFileSync'>;
    onListen?: Function;
    shouldOpenAuthenticationPage?: boolean;
}) => Promise<CozyClient>;
export { createClientInteractive };

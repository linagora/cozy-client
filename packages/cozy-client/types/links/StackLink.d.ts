import { QueryDefinition } from '../queries/dsl';
import CozyLink from './CozyLink';
/**
 * Returns full documents after a bulk update
 *
 * @private
 *
 * @param  {import("../types").CouchDBBulkResult[]} bulkResponse - Response from bulk docs
 * @param  {import("../types").CozyClientDocument[]} originalDocuments - Documents that were updated
 * @returns {{ data: import("../types").CozyClientDocument[] }} - Full documents with updated _id and _rev
 */
export declare const transformBulkDocsResponse: (bulkResponse: import("../types").CouchDBBulkResult[], originalDocuments: import("../types").CozyClientDocument[]) => {
    data: import("../types").CozyClientDocument[];
};
export type StackLinkOptions = {
    /**
     * - A StackClient
     */
    stackClient?: import('cozy-stack-client').default;
    /**
     * - A StackClient (deprecated)
     */
    client?: import('cozy-stack-client').default;
    /**
     * - Platform specific adapters and methods
     */
    platform?: import('cozy-pouch-link/dist/types').LinkPlatform;
    /**
     * - The performance API that can be used to measure performances
     */
    performanceApi?: import('../performances/types').PerformanceAPI;
};
/**
 * @typedef {object} StackLinkOptions
 * @property {import('cozy-stack-client').default} [stackClient] - A StackClient
 * @property {import('cozy-stack-client').default} [client] - A StackClient (deprecated)
 * @property {import('cozy-pouch-link/dist/types').LinkPlatform} [platform] - Platform specific adapters and methods
 * @property {import('../performances/types').PerformanceAPI} [performanceApi] - The performance API that can be used to measure performances
 */
/**
 * Transfers queries and mutations to a remote stack
 */
export default class StackLink extends CozyLink {
    stackClient: any;
    isOnline: any;
    /** @type {import('../performances/types').PerformanceAPI} */
    performanceApi: import('../performances/types').PerformanceAPI;
    /**
     * @param {StackLinkOptions} [options] - Options
     */
    constructor({ client, stackClient, platform, performanceApi }?: StackLinkOptions);
    get name(): string;
    registerClient(client: any): void;
    reset(): Promise<void>;
    request(operation: any, options: any, result: any, forward: any): Promise<any>;
    persistCozyData(data: any, forward: any): Promise<any>;
    /**
     *
     * @param {QueryDefinition} query - Query to execute
     * @returns {Promise<import("../types").ClientResponse>}
     */
    executeQuery(query: QueryDefinition): Promise<import("../types").ClientResponse>;
    executeMutation(mutation: any, options: any, result: any, forward: any): Promise<any>;
}

import CozyLink from './CozyLink';
export type DataProxy = {
    /**
     * - Executes the operation (a query or a mutation), available once the dataproxy is ready
     */
    requestLink?: (operation: any, options?: any) => Promise<any>;
};
/**
 * @typedef {object} DataProxy
 * @property {(operation: any, options?: any) => Promise<any>} [requestLink] - Executes the operation (a query or a mutation), available once the dataproxy is ready
 */
export default class DataProxyLink extends CozyLink {
    dataproxy: DataProxy;
    _queue: any[];
    _drainingRequests: boolean;
    /**
     * @param {object} [options] - Options
     * @param  {DataProxy} [options.dataproxy] - The dataproxy reference
     */
    constructor({ dataproxy }?: {
        dataproxy?: DataProxy;
    });
    get name(): string;
    registerClient(client: any): void;
    /**
     * When the link is given to a cozy-client instance, the dataproxy might not be ready yet.
     * Thus, this method will be typically called afterwards by the DataProxyProvider once
     * the dataproxy is ready and set
     *
     * @param {DataProxy} dataproxy - The dataproxy instance
     */
    registerDataProxy(dataproxy: DataProxy): void;
    reset(): Promise<void>;
    request(operation: any, options: any, result: any, forward: any): Promise<any>;
    doRequest(operation: any, options: any): Promise<any>;
    persistCozyData(data: any, forward: any): Promise<void>;
    _flushQueue(): Promise<void>;
    _onReceiveMessage: (event: any) => void;
}

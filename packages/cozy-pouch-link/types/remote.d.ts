export declare const DATABASE_NOT_FOUND_ERROR = "Database does not exist";
export declare const DATABASE_RESERVED_DOCTYPE_ERROR = "Reserved doctype";
export declare const isDatabaseNotFoundError: (error: any) => boolean;
export declare const isDatabaseUnradableError: (error: any) => boolean;
/**
 * Fetch remote instance
 *
 * @param {URL} url - The remote instance URL, including the credentials
 * @param {object} params - The params to query the remote instance
 * @returns {Promise<Record<string, any>>} The instance response
 */
export declare const fetchRemoteInstance: (url: URL, params?: object) => Promise<Record<string, any>>;
/**
 * Fetch last sequence from remote instance
 *
 * @param {string} baseUrl - The base URL of the remote instance
 * @returns {Promise<string>} The last sequence
 */
export declare const fetchRemoteLastSequence: (baseUrl: string) => Promise<string>;

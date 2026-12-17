import CozyClient from 'cozy-client';
export type IOCozyFile = import('cozy-client/types/types').IOCozyFile;
export type IOCozyFolder = import('cozy-client/types/types').IOCozyFolder;
export declare const getFilePath: (id: any) => any;
export declare const resetAllPaths: () => void;
/**
 * Normalize several PouchDB document
 *
 * @param {CozyClient} client - The CozyClient instance
 * @param {string} doctype - The document's doctype
 * @param {Array<import('./CozyPouchLink').CozyPouchDocument>} docs - The documents to normalize
 */
export declare const normalizeDocs: (client: CozyClient, doctype: string, docs: Array<import('./CozyPouchLink').CozyPouchDocument>) => void;
/**
 * Normalize a PouchDB document
 * Note we directly modify the objet rather than creating a new one, as it is
 * much more performant. See commit description for details.
 *
 * @param {CozyClient} client - The CozyClient instance
 * @param {string} doctype - The document's doctype
 * @param {import('./CozyPouchLink').CozyPouchDocument} doc - The document to normalize
 */
export declare const normalizeDoc: (client: CozyClient, doctype: string, doc: import('./CozyPouchLink').CozyPouchDocument) => void;
/**
 * Compute paths for files
 *
 * There are several ways to get a path:
 *   - It is already defined in the file
 *   - The file path exists in memory
 *   - The directory path exists in memory
 *   - The directory path is retrieved from db
 *
 * @param { CozyClient} client - The cozy client instance
 * @param { import('cozy-client/types/types').IOCozyFile} file - The file to compute path
 * @returns {Promise<import('cozy-client/types/types').IOCozyFile>} the completed file with path
 */
export declare const computeFileFullpath: (client: CozyClient, file: import('cozy-client/types/types').IOCozyFile) => Promise<import('cozy-client/types/types').IOCozyFile>;
export declare const fromPouchResult: ({ res, withRows, doctype, client }: {
    client: any;
    doctype: any;
    res: any;
    withRows: any;
}) => {
    data: any;
    meta: {
        count: any;
    };
    skip: any;
    next: boolean;
} | {
    data: any;
};
export declare const sanitized: (doc: any) => Pick<any, string | number | symbol>;
export declare const sanitizeJsonApi: (doc: any) => import("lodash").Omit<Pick<any, string | number | symbol>, "attributes" | "meta">;

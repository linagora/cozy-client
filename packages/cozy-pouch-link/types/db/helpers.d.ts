import DatabaseQueryEngine from './dbInterface';
/**
 * Retrieve the existing document from Pouch
 *
 * @param {DatabaseQueryEngine} queryEngine - The query engine
 * @param {string} id - ID of the document to retrieve
 * @param {boolean} throwIfNotFound - If true the method will throw when the document is not found. Otherwise it will return null
 * @returns {Promise<import('./dbInterface').QueryResponseSingleDoc>}
 */
export declare const getExistingDocument: (queryEngine: DatabaseQueryEngine, id: string, throwIfNotFound?: boolean) => Promise<import('./dbInterface').QueryResponseSingleDoc>;
export declare const areDocsEqual: (oldDoc: any, newDoc: any) => Promise<boolean>;
/**
 * Get cozyPouchData from a document
 *
 * Sometimes, queries are transformed by Collections and they call a dedicated
 * cozy-stack route. When this is the case, we want to be able to replicate the same
 * query from cozy-pouch-link. It is not possible as-is because the received data
 * is not the same as the one stored in the Couch database
 * To handle this, we store the received data in the Pouch with a dedicated id and
 * we store the query result in a `cozyPouchData` attribute
 * So when `cozyPouchData` attribute exists, we know that we want to return its content
 * as the result of the query
 *
 * @param {import('../CozyPouchLink').CozyPouchDocument} doc - The PouchDB doc
 * @returns { Array<import('cozy-client/types/types').CozyClientDocument>} The formatted docs
 */
export declare const getCozyPouchData: (doc: import('../CozyPouchLink').CozyPouchDocument) => Array<import('cozy-client/types/types').CozyClientDocument>;

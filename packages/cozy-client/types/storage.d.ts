import CozyClient from './CozyClient';
import { QueryDefinition } from './queries/dsl';
export declare const ENFORCE_LIST: string[];
export type CozyClientDocument = import("./types").CozyClientDocument;
/**
 * @typedef {import("./types").CozyClientDocument} CozyClientDocument
 */
export declare const shouldEnforcePersist: (definition: any) => boolean;
/**
 * Whether or not a document should be locally persisted
 *
 * @param {CozyClientDocument} document - The document to evaluate
 * @returns {boolean} whether or not the doc should be persisted
 */
export declare const shouldDocumentBePersisted: (document: CozyClientDocument, shouldEnforce?: boolean) => boolean;
/**
 * Save the document or array of documents into the persisted storage (if any)
 *
 * @param {CozyClient} client - Cozy client instance
 * @param {QueryDefinition} definition - The query definition
 * @param {CozyClientDocument | Array<CozyClientDocument>} data - Document or array of documents to be saved
 * @returns {Promise<void>}
 */
export declare const persistVirtualDocuments: (client: CozyClient, definition: QueryDefinition, data: CozyClientDocument | Array<CozyClientDocument>) => Promise<void>;

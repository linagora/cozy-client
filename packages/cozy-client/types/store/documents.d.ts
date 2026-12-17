export declare const mergeDocumentsWithRelationships: (prevDocument?: {}, nextDocument?: {}) => import("../types").CozyClientDocument;
declare const documents: (state: {}, action: any) => any;
export default documents;
/**
 * Get document from state, by its id
 *
 * @param {import('../types').DocumentsStateSlice} state The documents' slice
 * @param {string} doctype The doctype to target
 * @param {string} id The document id to get
 * @returns {import('../types').CozyClientDocument} the document found by its id
 */
export declare const getDocumentFromSlice: (state: import('../types').DocumentsStateSlice, doctype: string, id: string) => import('../types').CozyClientDocument;
/**
 * Get documents from state, by their ids
 *
 * @param {import('../types').DocumentsStateSlice} state The documents' slice
 * @param {string} doctype The doctype to target
 * @param {Array<string>} ids The list of document ids to get
 * @returns {Array<import('../types').CozyClientDocument>} the list of documents found by their ids
 */
export declare const getDocumentsFromSlice: (state: import('../types').DocumentsStateSlice, doctype: string, ids: Array<string>) => Array<import('../types').CozyClientDocument>;
export declare const getCollectionFromSlice: (state: {}, doctype: any) => any[];
/**
 *
 * This method has been created in order to get a returned object
   in `data` with the full set on information coming potentially from
  `included`
 
  This method should be somewhere else. The `document` shall not be
  dealt with included / data and so on.
 
  This method takes `data` and `included` and merge both sources
  together. It should be always up-to-date. The returned object
  will be as full of information as it can be.
 
 * @param {Array<import('../types').CozyClientDocument>} newData - Queries documents
 * @param {import("../types").DocumentsStateSlice} updatedStateWithIncluded documents' state
 * @returns {import("../types").DocumentsStateSlice} the merged documents state
 */
export declare const extractAndMergeDocument: (newData: Array<import('../types').CozyClientDocument>, updatedStateWithIncluded: import("../types").DocumentsStateSlice) => import("../types").DocumentsStateSlice;

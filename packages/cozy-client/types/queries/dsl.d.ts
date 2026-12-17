export type PartialQueryDefinition = {
    indexedFields?: any[];
    sort?: any[];
    selector?: object;
    partialFilter?: object;
    fields?: any[];
};
export type MangoSelector = Record<string, any>;
export type MangoPartialFilter = Record<string, any>;
/**
 * @typedef PartialQueryDefinition
 *
 * @property {Array} [indexedFields]
 * @property {Array} [sort]
 * @property {object} [selector]
 * @property {object} [partialFilter]
 * @property {Array} [fields]
 */
/**
 * A Mango selector: its keys are the fields to match and the Mango operators
 *
 * @typedef {Record<string, any>} MangoSelector
 */
/**
 * A Mango selector applied when the index is built
 *
 * @typedef {Record<string, any>} MangoPartialFilter
 */
/**
 * Chainable API to create query definitions to retrieve documents
 * from a Cozy. `QueryDefinition`s are sent to links.
 *
 * @augments {object}
 */
declare class QueryDefinition {
    doctype: string;
    id: string;
    ids: string[];
    selector: MangoSelector;
    fields: string[];
    indexedFields: string[];
    partialFilter: MangoPartialFilter;
    sort: object[];
    includes: string[];
    referenced: import("../types").CozyClientDocument;
    limit: number;
    skip: number;
    cursor: import("../types").CouchDBViewCursor;
    bookmark: string;
    sharingId: string;
    /**
     * @class
     *
     * @param {object} options Initial options for the query definition
     * @param  {import('../types').Doctype} [options.doctype] - The doctype of the doc.
     * @param {import('../types').DocId|null} [options.id] - The id of the doc.
     * @param {Array<import('../types').DocId>} [options.ids] - The ids of the docs.
     * @param {MangoSelector} [options.selector] - The selector to query the docs.
     * @param {Array<string>} [options.fields] - The fields to return.
     * @param {Array<string>} [options.indexedFields] - The fields to index.
     * @param {MangoPartialFilter} [options.partialFilter] - The partial index definition to filter docs.
     * @param {Array<object>} [options.sort] - The sorting params.
     * @param {Array<string>} [options.includes] - The docs to include.
     * @param {import('../types').CozyClientDocument|null} [options.referenced] - The referenced document.
     * @param {number|null} [options.limit] - The document's limit to return.
     * @param {number|null} [options.skip] - The number of docs to skip.
     * @param {import('../types').CouchDBViewCursor} [options.cursor] - The cursor to paginate views.
     * @param {string} [options.bookmark] - The bookmark to paginate mango queries.
     * @param {string} [options.sharingId] - The id of the sharing
     */
    constructor(options?: {
        doctype?: import('../types').Doctype;
        id?: import('../types').DocId | null;
        ids?: Array<import('../types').DocId>;
        selector?: MangoSelector;
        fields?: Array<string>;
        indexedFields?: Array<string>;
        partialFilter?: MangoPartialFilter;
        sort?: Array<object>;
        includes?: Array<string>;
        referenced?: import('../types').CozyClientDocument | null;
        limit?: number | null;
        skip?: number | null;
        cursor?: import('../types').CouchDBViewCursor;
        bookmark?: string;
        sharingId?: string;
    });
    /**
     * Checks if the sort order matches the index' fields order.
     *
     * When sorting with CouchDB, it is required to:
     * - use indexed fields
     * - keep the same order than the indexed fields.
     *
     * See https://docs.cozy.io/en/tutorials/data/queries/#sort-data-with-mango
     *
     * @param {PartialQueryDefinition} obj - A partial QueryDefinition to check
     */
    checkSortOrder({ sort, selector, indexedFields }: PartialQueryDefinition): void;
    /**
     * Checks the selector predicates.
     *
     * It is useful to warn the developer when a partial index might be used.
     *
     * @param {MangoSelector} selector - The selector definition
     * @returns {void}
     */
    checkSelector(selector: MangoSelector): void;
    /**
     * Check if the selected fields are all included in the selectors
     *
     * @param {PartialQueryDefinition} obj - A partial QueryDefinition to check
     */
    checkSelectFields({ fields, selector, partialFilter }: PartialQueryDefinition): void;
    /**
     * Query a single document on its id.
     *
     * @param {string} id   The document id.
     * @returns {QueryDefinition}  The QueryDefinition object.
     */
    getById(id: string): QueryDefinition;
    /**
     * Query several documents on their ids.
     *
     * @param {Array} ids   The documents ids.
     * @returns {QueryDefinition}  The QueryDefinition object.
     */
    getByIds(ids: any[]): QueryDefinition;
    /**
     * Query documents with a [mango selector](http://docs.couchdb.org/en/latest/api/database/find.html#find-selectors).
     * Each field passed in the selector will be indexed, except if the indexField option is used.
     *
     * @param {MangoSelector} selector   The Mango selector.
     * @returns {QueryDefinition}  The QueryDefinition object.
     */
    where(selector: MangoSelector): QueryDefinition;
    /**
     * Specify which fields of each object should be returned. If it is omitted, the entire object is returned.
     *
     * @param {Array} fields The fields to return.
     * @returns {QueryDefinition}  The QueryDefinition object.
     */
    select(fields: any[]): QueryDefinition;
    /**
     * Specify which fields should be indexed. This prevent the automatic indexing of the mango fields.
     *
     * @param {Array} indexedFields The fields to index.
     * @returns {QueryDefinition}  The QueryDefinition object.
     */
    indexFields(indexedFields: any[]): QueryDefinition;
    /**
     * Specify a [partial index](https://docs.couchdb.org/en/stable/api/database/find.html#find-partial-indexes).
     * The filter must follow the same syntax than the selector.
     *
     * A partial index includes a filter, used to select documents before the indexing.
     * You can find more information about partial indexes [here](https://docs.cozy.io/en/tutorials/data/advanced/#partial-indexes)
     *
     * @param {object} partialFilter - The filter definition.
     */
    partialIndex(partialFilter: object): QueryDefinition;
    /**
     * Specify how to sort documents, following the [sort syntax](http://docs.couchdb.org/en/latest/api/database/find.html#find-sort)
     *
     * @param {Array} sort The list of field name and direction pairs.
     * @returns {QueryDefinition}  The QueryDefinition object.
     */
    sortBy(sort: any[]): QueryDefinition;
    /**
     * Includes documents having a relationships with the ones queried.
     * For example, query albums including the photos.
     *
     * @param {Array} includes The documents to include.
     * @returns {QueryDefinition}  The QueryDefinition object.
     */
    include(includes: any[]): QueryDefinition;
    /**
     * Maximum number of documents returned, useful for pagination. Default is 100.
     *
     * @param {number|null} limit The document's limit.
     * @returns {QueryDefinition}  The QueryDefinition object.
     */
    limitBy(limit: number | null): QueryDefinition;
    UNSAFE_noLimit(): QueryDefinition;
    /**
     * Skip the first ‘n’ documents, where ‘n’ is the value specified.
     *
     * Beware, this [performs badly](http://docs.couchdb.org/en/stable/ddocs/views/pagination.html#paging-alternate-method) on view's index.
     *  Prefer cursor-based pagination in such situation.
     *
     * @param {number} skip The number of documents to skip.
     * @returns {QueryDefinition}  The QueryDefinition object.
     */
    offset(skip: number): QueryDefinition;
    /**
     * Use [cursor-based](https://docs.cozy.io/en/cozy-stack/jsonapi/#pagination) pagination.
     * *Warning*: this is only useful for views.
     * The cursor is a [startkey, startkey_docid] array, where startkey is the view's key,
     * e.g. ["io.cozy.photos.albums", "album-id"] and startkey_docid is the id of
     * the starting document of the query, e.g. "file-id".
     * Use the last docid of each query as startkey_docid to paginate or leave blank for the first query.
     *
     * @param {import('../types').CouchDBViewCursor} cursor The cursor for pagination.
     * @returns {QueryDefinition}  The QueryDefinition object.
     */
    offsetCursor(cursor: import('../types').CouchDBViewCursor): QueryDefinition;
    /**
     * Use [bookmark](https://docs.couchdb.org/en/2.2.0/api/database/find.html#pagination) pagination.
     * Note this only applies for mango-queries (not views) and is way more efficient than skip pagination.
     * The bookmark is a string returned by the _find response and can be seen as a pointer in
     * the index for the next query.
     *
     * @param {string} bookmark The bookmark to continue a previous paginated query.
     * @returns {QueryDefinition}  The QueryDefinition object.
     */
    offsetBookmark(bookmark: string): QueryDefinition;
    /**
     * Use the [file reference system](https://docs.cozy.io/en/cozy-stack/references-docs-in-vfs/)
     *
     * @param {import('../types').CozyClientDocument} document The reference document
     * @returns {QueryDefinition}  The QueryDefinition object.
     */
    referencedBy(document: import('../types').CozyClientDocument): QueryDefinition;
    /**
     * Use a sharingId to query documents coming from a sharing
     *
     * @param {string} id - The sharing doc id
     * @returns {QueryDefinition}  The QueryDefinition object.
     */
    sharingById(id: string): QueryDefinition;
    /**
     * Query all recipients who can access a file or folder, either through a
     * direct sharing on the target or through a sharing inherited from an ancestor.
     *
     * @param {string} fileId - The target file or folder id
     * @param {{driveId?: string|null}} [options] - Query options; driveId scopes a shared drive and defaults to null
     * @returns {QueryDefinition} The QueryDefinition object.
     */
    effectiveRecipients(fileId: string, options?: {
        driveId?: string | null;
    }): QueryDefinition;
    toDefinition(): {
        doctype: string;
        id: string;
        ids: string[];
        selector: MangoSelector;
        fields: string[];
        indexedFields: string[];
        partialFilter: MangoPartialFilter;
        sort: object[];
        includes: string[];
        referenced: import("../types").CozyClientDocument;
        limit: number;
        skip: number;
        cursor: import("../types").CouchDBViewCursor;
        bookmark: string;
        sharingId: string;
    };
}
/**
 * Helper to create a QueryDefinition. Recommended way to create
 * query definitions.
 *
 * @param {import('../types').Doctype} doctype - Doctype of the query definition
 *
 * @example
 * ```
 * import { Q } from 'cozy-client'
 *
 * const qDef = Q('io.cozy.todos').where({ _id: '1234' })
 * ```
 */
export declare const Q: (doctype: import('../types').Doctype) => QueryDefinition;
/**
 * Check if the query is a getById() query
 *
 * @param {QueryDefinition} queryDefinition The query definition
 *
 * @returns {boolean}
 */
export declare const isAGetByIdQuery: (queryDefinition: QueryDefinition) => boolean;
export declare const createDocument: (document: any) => {
    mutationType: "CREATE_DOCUMENT";
    document: any;
};
export declare const createDocuments: (documents: any) => {
    mutationType: "CREATE_DOCUMENTS";
    documents: any;
};
export declare const updateDocument: (document: any) => {
    mutationType: "UPDATE_DOCUMENT";
    document: any;
};
export declare const updateDocuments: (documents: any) => {
    mutationType: "UPDATE_DOCUMENTS";
    documents: any;
};
export declare const deleteDocument: (document: any) => {
    mutationType: "DELETE_DOCUMENT";
    document: any;
};
export declare const deleteDocuments: (documents: any) => {
    mutationType: "DELETE_DOCUMENTS";
    documents: any;
};
export declare const addReferencesTo: (document: any, referencedDocuments: any) => {
    mutationType: "ADD_REFERENCES_TO";
    referencedDocuments: any;
    document: any;
};
export declare const removeReferencesTo: (document: any, referencedDocuments: any) => {
    mutationType: "REMOVE_REFERENCES_TO";
    referencedDocuments: any;
    document: any;
};
export declare const addReferencedBy: (document: any, referencedDocuments: any) => {
    mutationType: "ADD_REFERENCED_BY";
    referencedDocuments: any;
    document: any;
};
export declare const removeReferencedBy: (document: any, referencedDocuments: any) => {
    mutationType: "REMOVE_REFERENCED_BY";
    referencedDocuments: any;
    document: any;
};
export declare const uploadFile: (file: any, dirPath: any) => {
    mutationType: "UPLOAD_FILE";
    file: any;
    dirPath: any;
};
export declare const getDoctypeFromOperation: (operation: any) => any;
export declare const Mutations: {
    createDocument: typeof createDocument;
    createDocuments: typeof createDocuments;
    updateDocument: typeof updateDocument;
    updateDocuments: typeof updateDocuments;
    deleteDocument: typeof deleteDocument;
    deleteDocuments: typeof deleteDocuments;
    addReferencesTo: typeof addReferencesTo;
    removeReferencesTo: typeof removeReferencesTo;
    addReferencedBy: typeof addReferencedBy;
    removeReferencedBy: typeof removeReferencedBy;
    uploadFile: typeof uploadFile;
};
export declare const MutationTypes: {
    readonly CREATE_DOCUMENT: "CREATE_DOCUMENT";
    readonly CREATE_DOCUMENTS: "CREATE_DOCUMENTS";
    readonly UPDATE_DOCUMENT: "UPDATE_DOCUMENT";
    readonly UPDATE_DOCUMENTS: "UPDATE_DOCUMENTS";
    readonly DELETE_DOCUMENT: "DELETE_DOCUMENT";
    readonly DELETE_DOCUMENTS: "DELETE_DOCUMENTS";
    readonly ADD_REFERENCES_TO: "ADD_REFERENCES_TO";
    readonly REMOVE_REFERENCES_TO: "REMOVE_REFERENCES_TO";
    readonly ADD_REFERENCED_BY: "ADD_REFERENCED_BY";
    readonly REMOVE_REFERENCED_BY: "REMOVE_REFERENCED_BY";
    readonly UPLOAD_FILE: "UPLOAD_FILE";
};
export { QueryDefinition };

/**
 * Process a partial filter to generate a string key
 *
 * /!\ Warning: this method is similar to cozy-stack-client mangoIndex.makeKeyFromPartialFilter()
 * If you edit this method, please check if the change is also needed in mangoIndex file
 *
 * @param {object} condition - An object representing the partial filter or a sub-condition of the partial filter
 * @returns {string} - The string key of the processed partial filter
 */
export declare const makeKeyFromPartialFilter: (condition: object) => string;
/**
 * Name an index, based on its indexed fields and partial filter.
 *
 * It follows this naming convention:
 * `by_{indexed_field1}_and_{indexed_field2}_filter_({partial_filter.key1}_{partial_filter.value1})_and_({partial_filter.key2}_{partial_filter.value2})`
 *
 * /!\ Warning: this method is similar to cozy-stack-client mangoIndex.getIndexNameFromFields()
 * If you edit this method, please check if the change is also needed in mangoIndex file
 *
 * @param {Array<string>} fields - The indexed fields
 * @param {object} [partialFilter] - The partial filter
 * @returns {string} The index name, built from the fields
 */
export declare const getIndexNameFromFields: (fields: Array<string>, partialFilter?: object) => string;
export declare const getIndexFieldsFromFind: (
/** @type {import('./types').MangoQueryOptions} */ { selector, sort, partialFilter }: import('./types').MangoQueryOptions) => string[];
/**
 * Create the PouchDB index if not existing
 *
 * @param {any} db - The pouch db
 * @param {Array} fields - Fields to index
 * @param {object} indexOption - Options for the index
 * @param {object} [indexOption.partialFilter] - partialFilter
 * @param {string} [indexOption.indexName] - indexName
 * @param {string} [indexOption.doctype] - doctype
 * @returns {Promise<import('./types').PouchDbIndex>}
 */
export declare const createIndex: (db: any, fields: any[], { partialFilter, indexName, doctype }?: {
    partialFilter?: object;
    indexName?: string;
    doctype?: string;
}) => Promise<import('./types').PouchDbIndex>;
/**
 * Retrieve the PouchDB index if exist, undefined otherwise
 *
 * @param {string} doctype - The query's doctype
 * @param {import('./types').MangoQueryOptions} options - The find options
 * @param {string} indexName - The index name
 * @returns {import('./types').PouchDbIndex | undefined}
 */
export declare const findExistingIndex: (doctype: string, options: import('./types').MangoQueryOptions, indexName: string) => import('./types').PouchDbIndex | undefined;
export declare const getIndexFields: ({ selector, sort, partialFilter, indexedFields }: {
    indexedFields: any;
    partialFilter: any;
    selector: any;
    sort: any;
}) => any;
export declare const getIndexName: ({ selector, sort, indexedFields, partialFilter }: {
    indexedFields: any;
    partialFilter: any;
    selector: any;
    sort: any;
}) => string;

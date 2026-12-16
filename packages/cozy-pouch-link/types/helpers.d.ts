declare const helpers: {
    isAdapterBugged: (adapterName: any) => boolean;
    isDesignDocument: (doc: any) => boolean;
    isDeletedDocument: (doc: any) => any;
    insertBulkDocs: (db: any, docs: any) => Promise<any>;
    normalizeFindSelector: ({ selector, sort, indexedFields, partialFilter, doctype, sharingId }: {
        doctype: any;
        indexedFields: any;
        partialFilter: any;
        selector: any;
        sharingId: any;
        sort: any;
    }) => any;
};
export declare const LIMIT_BUG = 999;
export default helpers;

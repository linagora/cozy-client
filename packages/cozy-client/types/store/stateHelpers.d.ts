export declare const getStateRoot: (state: any) => any;
export declare const getCollectionFromState: (state: any, doctype: any) => any[];
export declare const getDocumentFromState: (state: any, doctype: any, id: any) => import("../types").CozyClientDocument;
export declare const getDocumentsFromState: (state: any, doctype: any, ids: any) => import("../types").CozyClientDocument[];
export declare const getQueryFromStore: (store: any, queryId: any) => any;
export declare const getQueryFromState: (state: any, queryId: any) => any;
export declare const getRawQueryFromState: (state: any, queryId: any) => any;
export declare const isQueryExisting: (state: any, queryId: any) => boolean;

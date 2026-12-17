export declare const getDocsAndNormalize: ({ client, doctype, db, queryFunc, queryParams, withRows }: {
    client: any;
    db: any;
    doctype: any;
    queryFunc: any;
    queryParams?: {};
    withRows?: boolean;
}) => Promise<{
    data: any;
    meta: {
        count: any;
    };
    skip: any;
    next: boolean;
} | {
    data: any;
}>;
export declare const getDocs: (db: any, fct: any, queryParams?: {}) => any;

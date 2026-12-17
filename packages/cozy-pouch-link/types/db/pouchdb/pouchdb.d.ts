import DatabaseQueryEngine from '../dbInterface';
export default class PouchDBQueryEngine extends DatabaseQueryEngine {
    pouchManager: any;
    client: any;
    doctype: any;
    db: any;
    constructor(pouchManager: any, doctype: any);
    openDB(dbName: any): any;
    allDocs(options: any): Promise<{
        data: any;
        meta: {
            count: any;
        };
        skip: any;
        next: boolean;
    } | {
        data: any;
    }>;
    getById(id: any): Promise<{
        data: any;
        meta: {
            count: any;
        };
        skip: any;
        next: boolean;
    } | {
        data: any;
    }>;
    getByIds(ids: any): Promise<{
        data: any;
        meta: {
            count: any;
        };
        skip: any;
        next: boolean;
    } | {
        data: any;
    }>;
    find(options: any): Promise<any>;
}

import DatabaseQueryEngine from '../dbInterface';
import PouchDBQueryEngine from '../pouchdb/pouchdb';
export default class SQLiteQueryEngine extends DatabaseQueryEngine {
    db: any;
    pouchManager: any;
    client: any;
    doctype: any;
    /**
     * Lazily built by getPouchFallback, and dropped whenever openDB points this
     * engine at another database.
     *
     * @type {PouchDBQueryEngine | null}
     */
    pouchFallback: PouchDBQueryEngine | null;
    dbName: any;
    constructor(pouchManager: any, doctype: any);
    openDB(dbName: any): void;
    getPouchFallback(): PouchDBQueryEngine;
    allDocs({ limit, skip }?: {
        limit?: number;
        skip?: number;
    }): Promise<{
        data: any;
        meta?: undefined;
        skip?: undefined;
        next?: undefined;
    } | {
        data: any[];
        meta: {
            count: number;
        };
        skip: number;
        next: boolean;
    }>;
    getById(id: any): Promise<{
        data: any;
        meta?: undefined;
        skip?: undefined;
        next?: undefined;
    } | {
        data: any[];
        meta: {
            count: number;
        };
        skip: number;
        next: boolean;
    }>;
    getByIds(ids: any): Promise<{
        data: any;
        meta?: undefined;
        skip?: undefined;
        next?: undefined;
    } | {
        data: any[];
        meta: {
            count: number;
        };
        skip: number;
        next: boolean;
    }>;
    find(options: any): Promise<any>;
}

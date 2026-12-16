export declare const keepDocWitHighestRev: (docs: any) => any;
export declare const parseResults: (client: any, result: any, doctype: any, { isSingleDoc, skip, limit }?: {
    isSingleDoc?: boolean;
    limit?: number;
    skip?: number;
}) => {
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
};
/**
 * Translate a mango selector into a SQL boolean expression.
 *
 * @param {object} selector - The mango selector
 * @param {string} [columnName] - The JSON column the paths are resolved against
 * @returns {string} The SQL expression, never containing "undefined"
 * @throws {UnsupportedMangoSelectorError} When the selector uses a mango feature
 * this translator cannot express in SQL
 */
export declare const mangoSelectorToSQL: (selector: object, columnName?: string) => string;
export declare const makeWhereClause: (selector: any, columnName: any) => string;
export declare const makeSortClause: (mangoSortBy: any) => string;
export declare const makeSQLQueryFromMango: ({ selector, sort, indexName, partialFilter, limit, skip }: {
    indexName: any;
    limit?: number;
    partialFilter: any;
    selector: any;
    skip?: number;
    sort: any;
}) => string;
export declare const makeSQLQueryForId: () => string;
export declare const makeSQLQueryForIds: (ids: any) => string;
export declare const makeSQLQueryAll: ({ limit, skip }?: {
    limit?: number;
    skip?: number;
}) => string;
export declare const makeSQLDropIndex: (indexName: any) => string;
export declare const makeSQLCreateMangoIndex: (indexName: any, fieldsToIndex: any, { partialFilter }: {
    partialFilter: any;
}) => string;
export declare const makeSQLCreateDocIDIndex: () => string;
export declare const makeSQLCreateDeletedIndex: () => string;
export declare const createMangoIndex: (db: any, indexName: any, fieldsToIndex: any, { partialFilter }: {
    partialFilter: any;
}) => Promise<any>;
export declare const deleteIndex: (db: any, indexName: any) => Promise<void>;
export type SQLiteRows = {
    /**
     * - The number of rows
     */
    length: number;
    /**
     * - WebSQL-style accessor to the row at `index`. Missing when the rows are a plain array
     */
    item?: (index: number) => any;
};
export type SQLiteResult = {
    /**
     * - The rows: a plain array of records, or a WebSQL-style accessor
     */
    rows?: SQLiteRows;
    /**
     * - The positional rows
     */
    rawRows?: Array<Array<any>>;
    /**
     * - The column names of the positional rows
     */
    columnNames?: Array<string>;
};
/**
 * @typedef {object} SQLiteRows
 * @property {number} length - The number of rows
 * @property {(index: number) => any} [item] - WebSQL-style accessor to the row at `index`. Missing when the rows are a plain array
 */
/**
 * @typedef {object} SQLiteResult
 * @property {SQLiteRows} [rows] - The rows: a plain array of records, or a WebSQL-style accessor
 * @property {Array<Array<any>>} [rawRows] - The positional rows
 * @property {Array<string>} [columnNames] - The column names of the positional rows
 */
/**
 * op-sqlite answers with positional rows (`rawRows`) and the column names beside
 * them, while older releases exposed a WebSQL-style `rows` accessor. parseResults
 * reads `rows.length` and `rows.item(i)`, so every shape is brought back to that
 * contract: otherwise `rows` is undefined and each query dies reading `length`.
 *
 * @param {SQLiteResult} result - A raw op-sqlite result
 * @returns {SQLiteResult} The same result, with a WebSQL-style `rows` accessor
 */
export declare const toWebSQLResult: (result: SQLiteResult) => SQLiteResult;
/**
 * @param {any} db - An op-sqlite connection
 * @param {string} sql - A single statement, values being bound with `?`
 * @param {Array<any>} [params] - Values bound to the placeholders of `sql`
 * @returns {Promise<any>} The WebSQL-style result
 */
export declare const executeSQL: (db: any, sql: string, params?: Array<any>) => Promise<any>;

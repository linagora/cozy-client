export declare const isExpiredTokenError: (error: any) => boolean;
export declare const isMissingSQLiteIndexError: (error: any) => boolean;
export declare const isMissingPouchDBIndexError: (error: any) => boolean;
export declare const isDocumentNotFoundPouchDBError: (error: any) => boolean;
/**
 * Thrown by the native SQLite mango translator when a selector uses a feature it
 * cannot express in SQL. Raising it is what keeps the translator from emitting
 * `undefined` SQL: every branch either produces valid SQL or throws.
 */
export declare class UnsupportedMangoSelectorError extends Error {
    /**
     * @param {string} message - What could not be translated
     */
    constructor(message: string);
}
export declare const isUnsupportedMangoSelectorError: (error: any) => error is UnsupportedMangoSelectorError;

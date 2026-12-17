import { QueryDefinition } from '../queries/dsl';
import Association from './Association';
import HasMany from './HasMany';
/**
 * Get the file datetime
 *
 * @param  {import('../types').IOCozyFile} file - io.cozy.files document
 * @returns {string} The file datetime
 */
export declare const getFileDatetime: (file: import('../types').IOCozyFile) => string;
/**
 *  This class is only used for photos albums relationships.
 *  Behind the hood, the queries uses a view returning the files sorted
 *  by datetime, with a cursor-based pagination.
 */
export default class HasManyFiles extends HasMany {
    get data(): any;
    fetchMore(): Promise<void>;
    addById(idsArg: any): Promise<void>;
    removeById(idsArg: any): Promise<void>;
    addReferences(referencedDocs: any): {
        mutationType: "ADD_REFERENCES_TO";
        referencedDocuments: any;
        document: any;
    } | {
        mutationType: "ADD_REFERENCED_BY";
        referencedDocuments: any;
        document: any;
    };
    removeReferences(referencedDocs: any): {
        mutationType: "REMOVE_REFERENCES_TO";
        referencedDocuments: any;
        document: any;
    } | {
        mutationType: "REMOVE_REFERENCED_BY";
        referencedDocuments: any;
        document: any;
    };
    dehydrate(doc: any): import("lodash").Omit<any, string>;
    /**
     * @param {import("../types").CozyClientDocument} document - Document to query
     * @param {object} client - The CozyClient instance
     * @param {Association} assoc - The query params
     *
     * @returns {import("../types").CozyClientDocument | QueryDefinition}
     */
    static query(document: import("../types").CozyClientDocument, client: object, assoc: Association): import("../types").CozyClientDocument | QueryDefinition;
}

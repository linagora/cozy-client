import Association from './Association';
import { QueryDefinition } from '../queries/dsl';
/**
 * Here the id of the document is directly set in the attribute
 * of the document, not in the relationships attribute
 */
export default class HasOneInPlace extends Association {
    get raw(): any;
    get data(): any;
    /**
     * @param {import("../types").CozyClientDocument} document - Document to query
     * @param {import("../CozyClient").default} client - The CozyClient instance
     * @param {Association} assoc - The query params
     *
     * @returns {import("../types").CozyClientDocument | QueryDefinition}
     */
    static query(document: import("../types").CozyClientDocument, client: import("../CozyClient").default, assoc: Association): import("../types").CozyClientDocument | QueryDefinition;
    dehydrate(doc: any): any;
}
export declare const BelongsToInPlace: typeof HasOneInPlace;

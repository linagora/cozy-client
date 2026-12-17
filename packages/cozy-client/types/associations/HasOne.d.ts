import { QueryDefinition } from '../queries/dsl';
import Association from './Association';
export default class HasOne extends Association {
    get raw(): any;
    get data(): any;
    /**
     * @param {import("../types").CozyClientDocument} document - Document to query
     * @param {object} client - The CozyClient instance
     * @param {Association} assoc - The query params
     *
     * @returns {import("../types").CozyClientDocument | QueryDefinition}
     */
    static query(document: import("../types").CozyClientDocument, client: object, assoc: Association): import("../types").CozyClientDocument | QueryDefinition;
    /**
     * Add the relationship to the target document
     *
     * @param {import("../types").CozyClientDocument} doc - Document to add as a relationship
     * @returns {import("../types").CozyClientDocument} The saved target document
     */
    add(doc: import("../types").CozyClientDocument): import("../types").CozyClientDocument;
    /**
     * Remove the relationship from the target document
     *
     * @returns {import("../types").CozyClientDocument} The saved target document
     */
    remove(): import("../types").CozyClientDocument;
    setRelationship(doc: any): void;
    set(doc: any): void;
    unset(): void;
    dehydrate(doc: any): any;
}

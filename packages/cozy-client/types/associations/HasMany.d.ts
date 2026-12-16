import { QueryDefinition } from '../queries/dsl';
import Association from './Association';
export type Relationship = {
    /**
     * - name of the relationship
     */
    relName: string;
    /**
     * - id of the relation
     */
    relItemId: string;
    /**
     * - Attributes to be set (at least _id and _type)
     */
    relItemAttrs: Relation;
};
export type Relation = {
    /**
     * - id of the relation
     */
    _id: string;
    /**
     * - doctype of the relation
     */
    _type: string;
};
/**
 * Related documents are stored in the relationships attribute of the object,
 * following the JSON API spec.
 *
 * Responsible for
 *
 * - Creating relationships
 * - Removing relationships
 *
 * @description
 *
 * ```
 * const schema = {
 *   todos: {
 *      doctype: 'io.cozy.todos',
 *      relationships: {
 *        tasks: {
 *          doctype: 'io.cozy.tasks',
 *          type: 'has-many'
 *        }
 *      }
 *    }
 * }
 *
 * const todo = {
 *   label: "Protect people's privacy",
 *   relationships: {
 *     tasks: {
 *       data: [
 *         {_id: 1, _type: 'io.cozy.tasks'},
 *         {_id: 2, _type: 'io.cozy.tasks'}
 *       ]
 *     }
 *   }
 * }
 * ```
 */
declare class HasMany extends Association {
    get raw(): any;
    /**
     * Returns store documents
     */
    get data(): any;
    get hasMore(): any;
    /**
     * Returns the total number of documents in the relationship.
     * Does not handle documents absent from the store. If you want
     * to do that, you can use .data.length.
     *
     * @returns {number} - Total number of documents in the relationships
     */
    get count(): number;
    fetchMore(): void;
    exists(document: any): boolean;
    containsById(id: any): boolean;
    existsById(id: any): boolean;
    /**
     * Add the relationships to the target document
     *
     * @param {import("../types").CozyClientDocument[]} docsArg - Documents to add as relationships
     * @returns {import("../types").CozyClientDocument} The saved target document
     */
    add(docsArg: import("../types").CozyClientDocument[]): import("../types").CozyClientDocument;
    /**
     * Remove the relationships from the target document
     *
     * @param {import("../types").CozyClientDocument[]} docsArg - Documents to remove as relationships
     * @returns {import("../types").CozyClientDocument} The saved target document
     */
    remove(docsArg: import("../types").CozyClientDocument[]): import("../types").CozyClientDocument;
    /**
     * Update target document with relationships
     *
     * @param {string[]} idsArg - The ids to add as a relationship
     */
    addTargetRelationships(idsArg: string[]): void;
    /**
     * Add a referenced document by id. You need to call save()
     * in order to synchronize your document with the store.
     *
     * @todo We shouldn't create the array of relationship manually since
     * it'll not be present in the store as well.
     * We certainly should use something like `updateRelationship`
     *
     */
    addById(idsArg: any): any;
    /**
     * Remove relationships from target document
     *
     * @param {string[]} idsArg - The ids to remove from the target relationships
     */
    removeTargetRelationships(idsArg: string[]): void;
    removeById(idsArg: any): any;
    updateMetaCount(): void;
    getRelationship(): any;
    updateTargetRelationship(store: any, updateFn: any): void;
    updateRelationship(target: any, updateFn: any): any;
    updateRelationshipData: (getUpdatedRelationshipData: any) => (dispatch: any, getState: any) => void;
    dehydrate(doc: any): any;
    /**
     * @param {import("../types").CozyClientDocument} document - Document to query
     * @param {object} client - The CozyClient instance
     * @param {Association} assoc - The query params
     *
     * @returns {import("../types").CozyClientDocument | QueryDefinition}
     */
    static query(document: import("../types").CozyClientDocument, client: object, assoc: Association): import("../types").CozyClientDocument | QueryDefinition;
}
declare namespace HasMany {
    var _a: (doc: any, relName: any, relItemId: any) => any;
    export { _a as getHasManyItem };
    export var _b: (doc: any, relName: any) => any;
    export { _b as getHasManyItems };
    export var _c: (doc: any, relName: any, relItemId: any, relItemAttrs: any) => any;
    export { _c as setHasManyItem };
    export var _d: (doc: any, relName: any, relItemId: any) => any;
    export { _d as removeHasManyItem };
    export var _e: (doc: any, relName: any, relItemId: any, updater: any) => any;
    export { _e as updateHasManyItem };
    export var _f: (doc: any, relName: any, updateFn: any) => any;
    export { _f as updateRelationship };
}
/**
 * Gets a relationship item with the relationship name and id
 *
 * @param {object} doc - Document to be updated
 * @param {string} relName - Name of the relationship
 * @param {string} relItemId - Id of the relationship item
 */
export declare const getHasManyItem: (doc: any, relName: any, relItemId: any) => any;
export declare const getHasManyItems: (doc: any, relName: any) => any;
/**
 * Sets a relationship item with the relationship name and id
 *
 * @param {object} doc - Document to be updated
 * @param {string} relName - Name of the relationship
 * @param {string} relItemId - Id of the relationship item
 * @param {object} relItemAttrs - Attributes to be set (at least _id and _type)
 */
export declare const setHasManyItem: (doc: any, relName: any, relItemId: any, relItemAttrs: any) => any;
/**
 * Remove one relationship item
 *
 * @param {object} doc - Document to be updated
 * @param {string} relName - Name of the relationship
 * @param {string} relItemId - Id of the relationship item
 */
export declare const removeHasManyItem: (doc: any, relName: any, relItemId: any) => any;
/**
 * Updates a relationship item with the relationship name and id
 *
 * @param {object} doc - Document to be updated
 * @param {string} relName - Name of the relationship
 * @param {string} relItemId - Id of the relationship item
 * @param {Function} updater - receives the current relationship item and should
 * return an updated version. Merge should be used in the updater
 * if previous relationship item fields are to be kept.
 */
export declare const updateHasManyItem: (doc: any, relName: any, relItemId: any, updater: any) => any;
export declare const updateRelationship: (doc: any, relName: any, updateFn: any) => any;
export default HasMany;

export declare const pickTypeAndId: (x: any) => Pick<any, "_id" | "_type">;
export declare const responseToRelationship: (response: any) => import("lodash").Dictionary<any>;
export declare const attachRelationships: (response: any, relationshipsByDocId: any) => any;
/**
 * Returns the relationship class for a given doctype/type.
 *
 * In the schema definition, some classes have string aliases
 * so you do not have to import directly the association.
 *
 * Some doctypes can have built-in overriden relationships.
 *
 * @private
 */
export declare const resolveClass: (doctype: any, type: any) => any;
export declare const create: (target: any, { name, type, doctype }: {
    doctype: any;
    name: any;
    type: any;
}, accessors: any) => any;
/**
 * Checks if the file is referenced by a specific doctype
 *
 * @param {import("../types").IOCozyFile} file - io.cozy.files document
 * @param {import("../types").Doctype} referencedBy - Doctype where document is referenced
 * @returns {boolean} If a reference is found
 */
export declare const isReferencedBy: (file: import("../types").IOCozyFile, referencedBy: import("../types").Doctype) => boolean;
/**
 * Checks if the file is referenced by a specific doctype and a specific Id of that reference
 *
 * @param {import("../types").IOCozyFile} file - io.cozy.files document
 * @param {import("../types").Doctype} referencedBy - Doctype where document is referenced
 * @param {string} referencedId - Id of the referenced document
 * @returns {boolean} If a reference is found
 */
export declare const isReferencedById: (file: import("../types").IOCozyFile, referencedBy: import("../types").Doctype, referencedId: string) => boolean;
/**
 * Get array of reference by an specific doctype
 *
 * @param {import("../types").IOCozyFile} file - io.cozy.files document
 * @param {import("../types").Doctype} referencedBy - Doctype where document is referenced
 * @returns {import("../types").Reference[]} Array of references found
 */
export declare const getReferencedBy: (file: import("../types").IOCozyFile, referencedBy: import("../types").Doctype) => import("../types").Reference[];
/**
 * Get array of reference by an specific doctype and a specific Id of that reference
 *
 * @param {import("../types").IOCozyFile} file - io.cozy.files document
 * @param {import("../types").Doctype} referencedBy - Doctype where document is referenced
 * @param {string} referencedId - Id of the referenced document
 * @returns {import("../types").Reference[]} Array of the reference found
 */
export declare const getReferencedById: (file: import("../types").IOCozyFile, referencedBy: import("../types").Doctype, referencedId: string) => import("../types").Reference[];

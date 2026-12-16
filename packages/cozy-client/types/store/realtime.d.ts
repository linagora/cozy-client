export type DispatchOptions = {
    /**
     * Optional function to enhance the document attributes before dispatch
     */
    enhanceDocFn?: Function;
    /**
     * Shared drive that emitted this event
     */
    driveId?: string;
};
/**
 * @typedef {Object} DispatchOptions
 * @property {function} [enhanceDocFn] Optional function to enhance the document attributes before dispatch
 * @property {string} [driveId] Shared drive that emitted this event
 */
/**
 * Dispatches a create action for a document to update CozyClient store from realtime callbacks.
 *
 * @param {import("../CozyClient").default} client - CozyClient instance
 * @param {import("../types").Doctype} doctype - Doctype of the document to create
 * @param {import("../types").CouchDBDocument} couchDBDoc - Document to create
 * @param {DispatchOptions} [options] Options
 */
export declare const dispatchCreate: (client: import("../CozyClient").default, doctype: import("../types").Doctype, couchDBDoc: import("../types").CouchDBDocument, options?: DispatchOptions) => Promise<void>;
/**
 * Dispatches a update action for a document to update CozyClient store from realtime callbacks.
 *
 * @param {import("../CozyClient").default} client - CozyClient instance
 * @param {import("../types").Doctype} doctype - Doctype of the document to create
 * @param {import("../types").CouchDBDocument} couchDBDoc - Document to create
 * @param {DispatchOptions} [options] Options
 */
export declare const dispatchUpdate: (client: import("../CozyClient").default, doctype: import("../types").Doctype, couchDBDoc: import("../types").CouchDBDocument, options?: DispatchOptions) => Promise<void>;
/**
 * Dispatches a delete action for a document to update CozyClient store from realtime callbacks.
 *
 * @param {import("../CozyClient").default} client - CozyClient instance
 * @param {import("../types").Doctype} doctype - Doctype of the document to create
 * @param {import("../types").CouchDBDocument} couchDBDoc - Document to create
 * @param {DispatchOptions} [options] Options
 */
export declare const dispatchDelete: (client: import("../CozyClient").default, doctype: import("../types").Doctype, couchDBDoc: import("../types").CouchDBDocument, options?: DispatchOptions) => Promise<void>;

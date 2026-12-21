import omit from 'lodash/omit'
import { Mutations } from '../queries/dsl'
import { DOCTYPE_FILES } from '../const'
import { receiveMutationResult } from './mutations'

/**
 * Normalizes an object representing a CouchDB document
 *
 * Ensures existence of `_type`
 *
 * @public
 * @param {import("../types").CouchDBDocument} couchDBDoc - object representing the document
 * @param {string} doctype - Doctype of the document
 * @param {string} [driveId] - Shared drive that emitted this event
 * @returns {import("../types").CozyClientDocument} full normalized document
 */
const normalizeDoc = (couchDBDoc, doctype, driveId) => {
  return {
    id: couchDBDoc._id,
    _type: doctype,
    ...(doctype === DOCTYPE_FILES && driveId ? { driveId } : {}),
    ...couchDBDoc
  }
}

/**
 * Gives an io.cozy.files document its references both at the root, where
 * CouchDB stores them, and in `relationships`, where the JSON:API responses
 * put them and where the association helpers read them first
 *
 * The stack omits `referenced_by` once a file has no reference left: an
 * empty list replaces the references kept in the store.
 *
 * @param {Object<string, any>} doc - io.cozy.files document
 * @returns {Object<string, any>} document with its references
 */
const normalizeFileReferences = doc => {
  const referencedBy = doc.referenced_by || []
  return {
    ...doc,
    referenced_by: referencedBy,
    relationships: {
      ...doc.relationships,
      referenced_by: { data: referencedBy }
    }
  }
}

/**
 * Returns the generation of a CouchDB revision, `3` for `3-abc`
 *
 * @param {string} [rev] - CouchDB revision
 * @returns {number|null} generation, or null when the revision has none
 */
const getRevGeneration = rev => {
  if (typeof rev !== 'string') return null
  const generation = parseInt(rev, 10)
  return Number.isNaN(generation) ? null : generation
}

/**
 * Tells if a realtime document is older than the one in the store
 *
 * A realtime event can land after the response of a newer write, as both
 * come through different channels and the event can wait for its
 * enhancement. The stored revision is in `_rev`, or in `meta.rev` for a
 * document fetched through JSON:API.
 *
 * @param {Object<string, any>} doc - Realtime document
 * @param {Object<string, any>} storedDoc - Document in the store
 * @returns {boolean} true when the stored revision is a later generation
 */
const isOlderThanStoredDoc = (doc, storedDoc) => {
  const generation = getRevGeneration(doc._rev)
  if (generation === null) return false
  const storedGenerations = [
    getRevGeneration(storedDoc._rev),
    getRevGeneration(storedDoc.meta?.rev)
  ].filter(storedGeneration => storedGeneration !== null)
  return storedGenerations.some(
    storedGeneration => generation < storedGeneration
  )
}

const NON_ATTRIBUTE_FIELDS = [
  '_id',
  '_rev',
  '_type',
  'id',
  'attributes',
  'meta',
  'relationships',
  'links'
]

/**
 * Updates the JSON:API fields of the stored document with a realtime document
 *
 * The realtime sends the CouchDB document, while a document fetched through
 * JSON:API also keeps its `attributes`, its revision in `meta.rev` and the
 * links of its relationships. Some collections send them back on save, like
 * the instance settings: once stale, the stack answers a conflict or reverts
 * the realtime change.
 *
 * @param {Object<string, any>} doc - Realtime document
 * @param {Object<string, any>} storedDoc - Document in the store
 * @returns {Object<string, any>} realtime document with the
 * JSON:API fields of the stored document, up to date
 */
const alignWithStoredDoc = (doc, storedDoc) => {
  const aligned = { ...doc }
  // A CouchDB document may have its own `meta` or `attributes` field
  if (storedDoc.meta && !doc.meta && doc._rev) {
    aligned.meta = { ...storedDoc.meta, rev: doc._rev }
  }
  if (storedDoc.attributes && !doc.attributes) {
    aligned.attributes = {
      ...storedDoc.attributes,
      ...omit(doc, NON_ATTRIBUTE_FIELDS)
    }
  }
  if (storedDoc.relationships && doc.relationships) {
    aligned.relationships = { ...doc.relationships }
    for (const name of Object.keys(doc.relationships)) {
      const storedLinks = storedDoc.relationships[name]?.links
      if (storedLinks && !doc.relationships[name].links) {
        aligned.relationships[name] = {
          ...doc.relationships[name],
          links: storedLinks
        }
      }
    }
  }
  if (doc._type === DOCTYPE_FILES && doc.dir_id) {
    const storedParent = storedDoc.relationships?.parent
    if (storedParent && storedParent.data?.id !== doc.dir_id) {
      aligned.relationships = {
        ...aligned.relationships,
        parent: { data: { id: doc.dir_id, type: DOCTYPE_FILES } }
      }
    }
  }
  return aligned
}

/**
 * Enhances a document with additional attributes
 *
 * @async
 * @param {import("../types").CozyClientDocument} doc - The document to enhance
 * @param {Object} options - Options for enhancing the document
 * @param {Function} [options.enhanceDocFn] - Function to enhance document attributes
 * @param {object} options.client - CozyClient instance
 * @returns {Promise<import("../types").CozyClientDocument>} Enhanced document
 */
const enhanceDoc = async (doc, options) => {
  if (typeof options.enhanceDocFn === 'function') {
    return await options.enhanceDocFn(doc, {
      client: options.client
    })
  }
  return doc
}

/**
 * DispatchChange
 *
 * @param {object} client CozyClient instance
 * @param {import("../types").CozyClientDocument} document Document to update
 * @param {import("../types").Mutation} mutationDefinitionCreator Mutation to apply
 *
 */
const dispatchChange = (client, document, mutationDefinitionCreator) => {
  const response = { data: document }

  const options = {}
  client.dispatch(
    receiveMutationResult(
      client.generateRandomId(),
      response,
      options,
      mutationDefinitionCreator(document)
    )
  )
}

/**
 * Dispatches a created or updated document, unless the store already has a
 * later revision of it
 *
 * @param {object} client - CozyClient instance
 * @param {import("../types").Doctype} doctype - Doctype of the document
 * @param {import("../types").CouchDBDocument} couchDBDoc - Realtime document
 * @param {DispatchOptions} options - Options
 * @param {import("../types").Mutation} mutationDefinitionCreator - Mutation to apply
 */
const dispatchUpsert = async (
  client,
  doctype,
  couchDBDoc,
  options,
  mutationDefinitionCreator
) => {
  const normalizedDoc = normalizeDoc(couchDBDoc, doctype, options.driveId)
  const enhancedDoc = await enhanceDoc(
    doctype === DOCTYPE_FILES
      ? normalizeFileReferences(normalizedDoc)
      : normalizedDoc,
    { client, enhanceDocFn: options?.enhanceDocFn }
  )
  // Read after the enhancement, which can wait for the network
  const storedDoc = client.getDocumentFromState(doctype, enhancedDoc.id)
  if (!storedDoc) {
    dispatchChange(client, enhancedDoc, mutationDefinitionCreator)
    return
  }
  if (isOlderThanStoredDoc(enhancedDoc, storedDoc)) return
  dispatchChange(
    client,
    alignWithStoredDoc(enhancedDoc, storedDoc),
    mutationDefinitionCreator
  )
}

/**
 * @typedef {Object} DispatchOptions
 * @property {function} [enhanceDocFn] Optional function to enhance the document attributes before dispatch
 * @property {string} [driveId] Shared drive that emitted this event
 */

/**
 * Dispatches a create action for a document to update CozyClient store from realtime callbacks.
 *
 * The event is ignored when the store already has a later revision of the
 * document. The JSON:API fields of the stored document (`attributes`,
 * `meta.rev`, relationships) are updated along with the CouchDB fields.
 *
 * @param {object} client - CozyClient instance
 * @param {import("../types").Doctype} doctype - Doctype of the document to create
 * @param {import("../types").CouchDBDocument} couchDBDoc - Document to create
 * @param {DispatchOptions} [options] Options
 */
export const dispatchCreate = async (
  client,
  doctype,
  couchDBDoc,
  options = {}
) => {
  await dispatchUpsert(
    client,
    doctype,
    couchDBDoc,
    options,
    Mutations.createDocument
  )
}

/**
 * Dispatches a update action for a document to update CozyClient store from realtime callbacks.
 *
 * The event is ignored when the store already has a later revision of the
 * document. The JSON:API fields of the stored document (`attributes`,
 * `meta.rev`, relationships) are updated along with the CouchDB fields.
 *
 * @param {object} client - CozyClient instance
 * @param {import("../types").Doctype} doctype - Doctype of the document to create
 * @param {import("../types").CouchDBDocument} couchDBDoc - Document to create
 * @param {DispatchOptions} [options] Options
 */
export const dispatchUpdate = async (
  client,
  doctype,
  couchDBDoc,
  options = {}
) => {
  await dispatchUpsert(
    client,
    doctype,
    couchDBDoc,
    options,
    Mutations.updateDocument
  )
}

/**
 * Dispatches a delete action for a document to update CozyClient store from realtime callbacks.
 *
 * @param {object} client - CozyClient instance
 * @param {import("../types").Doctype} doctype - Doctype of the document to create
 * @param {import("../types").CouchDBDocument} couchDBDoc - Document to create
 * @param {DispatchOptions} [options] Options
 */
export const dispatchDelete = async (
  client,
  doctype,
  couchDBDoc,
  options = {}
) => {
  const normalizedDoc = normalizeDoc(
    { ...couchDBDoc, _deleted: true },
    doctype,
    options.driveId
  )
  const enhancedDoc = await enhanceDoc(normalizedDoc, {
    client,
    enhanceDocFn: options?.enhanceDocFn
  })
  dispatchChange(client, enhancedDoc, Mutations.deleteDocument)
}

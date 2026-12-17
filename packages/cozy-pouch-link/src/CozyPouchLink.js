import {
  MutationTypes,
  CozyLink,
  getDoctypeFromOperation,
  BulkEditError,
  defaultPerformanceApi,
  resolveForceLink
} from 'cozy-client'
import PouchDB from 'pouchdb-browser'
import PouchDBFind from 'pouchdb-find'
import defaults from 'lodash/defaults'
import zipWith from 'lodash/zipWith'
import debounce from 'lodash/debounce'
import omit from 'lodash/omit'

import { default as helpers } from './helpers'
import * as jsonapi from './jsonapi'
import PouchManager from './PouchManager'
import { PouchLocalStorage } from './localStorage'
import logger from './logger'
import { migratePouch } from './migrations/adapter'
import { platformWeb } from './platformWeb'
import { getDatabaseName, getPrefix } from './utils'
import { isExpiredTokenError } from './errors'
import { normalizeDocs, sanitized, sanitizeJsonApi } from './jsonapi'
import PouchDBQueryEngine from './db/pouchdb/pouchdb'
import { areDocsEqual, getExistingDocument } from './db/helpers'

PouchDB.plugin(PouchDBFind)

const parseMutationResult = (original, res) => {
  if (!res.ok) {
    throw new Error('Pouch response is not OK')
  }
  return { ...original, ...omit(res, 'ok') }
}

const DEFAULT_OPTIONS = {
  replicationInterval: 30 * 1000
}

const DEFAULT_DEBOUNCE_DELAY = 10 * 1000
const MAX_DEBOUNCE_DELAY = 600 * 1000

const addBasicAuth = (url, basicAuth) => {
  return url.replace('//', `//${basicAuth}`)
}

/**
 * Constructs the replication URL for a given doctype and replication options.
 *
 * @param {string} uri - The base URI of the Cozy instance.
 * @param {Object} token - The authentication token object, must have a toBasicAuth() method.
 * @param {string} doctype - The doctype for which to construct the replication URL.
 * @param {import('./types').DoctypeReplicationOptions} [replicationOptions] - Additional replication options. Its driveId, if present, indicates replication is for a shared drive and which one.
 * @returns {string} The fully constructed replication URL.
 */
export const getReplicationURL = (uri, token, doctype, replicationOptions) => {
  const basicAuth = token.toBasicAuth()
  const authenticatedURL = addBasicAuth(uri, basicAuth)
  if (replicationOptions?.driveId) {
    return `${authenticatedURL}/sharings/drives/${replicationOptions?.driveId}`
  }
  return `${authenticatedURL}/data/${doctype}`
}

const doNothing = (operation, result = null) => {}

/**
 * @typedef {import('cozy-client/types/types').CozyClientDocument & { cozyPouchData?: any, rev?: string }} CozyPouchDocument *
 * @typedef {"idle"|"replicating"} ReplicationStatus
 */

/**
 * @typedef {object} PouchLinkOptions
 * @property {boolean} initialSync Whether or not a replication process should be started. Default is false
 * @property {boolean} periodicSync Whether or not the replication should be periodic. Default is true
 * @property {number} [syncDebounceDelayInMs] Debounce delay (in ms) when calling `startReplicationWithDebounce()` method. Should be used only when periodicSync is false. Default is 10 seconds
 * @property {number} [syncDebounceMaxDelayInMs] The maximum duration (in ms) the `startReplicationWithDebounce()` method can be delayed. Should be used only when periodicSync is false. Default is 10 minutes
 * @property {number} [replicationInterval] Milliseconds between periodic replications
 * @property {string[]} doctypes Doctypes to replicate
 * @property {boolean} isReadOnly Whether or not the link is read-only and should forward any write operation
 * @property {Record<string, import('./types').DoctypeReplicationOptions>} doctypesReplicationOptions A mapping from doctypes to replication options. All pouch replication options can be used, as well as the "strategy" option that determines which way the replication is done (can be "sync", "fromRemote" or "toRemote")
 * @property {import('./types').LinkPlatform} platform Platform specific adapters and methods
 * @property {import('cozy-client/types/performances/types').PerformanceAPI} [performanceApi] - The performance API that can be used to measure performances
 */

/**
 * Link to be passed to a `CozyClient` instance to support CouchDB. It instantiates
 * PouchDB collections for each doctype that it supports and knows how
 * to respond to queries and mutations.
 */
class PouchLink extends CozyLink {
  /**
   * constructor - Initializes a new PouchLink
   *
   * @param {PouchLinkOptions} [opts={}]
   */

  constructor(opts) {
    const options = defaults({}, opts, DEFAULT_OPTIONS)
    super(options)
    const {
      doctypes,
      doctypesReplicationOptions,
      periodicSync,
      initialSync,
      syncDebounceDelayInMs,
      syncDebounceMaxDelayInMs,
      performanceApi
    } = options
    this.options = options
    if (!doctypes) {
      throw new Error(
        "PouchLink must be instantiated with doctypes it manages. Ex: ['io.cozy.bills']"
      )
    }
    this.doctypes = doctypes
    this.doctypesReplicationOptions = doctypesReplicationOptions
    this.indexes = {}
    /** @private Cache of per-drive logical-typed query engines, keyed by `dbDoctype::logicalDoctype`. */
    this._driveQueryEngines = new Map()
    this.storage = new PouchLocalStorage(
      options.platform?.storage || platformWeb.storage
    )
    this.initialSync = initialSync ?? false
    this.periodicSync = periodicSync ?? true

    /** @type {Record<string, ReplicationStatus>} - Stores replication states per doctype */
    this.replicationStatus = this.replicationStatus || {}

    /** @private */
    this.startReplicationDebounced = debounce(
      this._startReplication,
      syncDebounceDelayInMs || DEFAULT_DEBOUNCE_DELAY,
      {
        maxWait: syncDebounceMaxDelayInMs || MAX_DEBOUNCE_DELAY,
        leading: true
      }
    )

    /** @type {import('cozy-client/types/performances/types').PerformanceAPI} */
    this.performanceApi = performanceApi || defaultPerformanceApi
  }

  get name() {
    return 'pouch'
  }

  /**
   * Return the PouchDB adapter name.
   * Should be IndexedDB for newest adapters.
   *
   * @param {import('./types').LocalStorage} localStorage Methods to access local storage
   * @returns {Promise<string>} The adapter name
   */
  static getPouchAdapterName = localStorage => {
    const storage = new PouchLocalStorage(localStorage || platformWeb.storage)
    return storage.getAdapterName()
  }

  /**
   * Get the authenticated replication URL for a specific doctype
   *
   * @param {string} doctype - The document type to replicate (e.g., 'io.cozy.files')
   * @param {import('./types').DoctypeReplicationOptions} [replicationOptions={}] - Replication options. Its driveId is the ID of the shared drive to replicate (for shared drives)
   * @returns {string} The authenticated replication URL
   */
  getReplicationURL(doctype, replicationOptions) {
    const url = this.client && this.client.stackClient.uri
    const token = this.client && this.client.stackClient.token

    if (!token) {
      throw new Error(
        "Can't get replication URL since the stack client doesn't have a token"
      )
    }

    if (!url) {
      throw new Error(
        "Can't get replication URL since the stack client doesn't have a URI"
      )
    }

    return getReplicationURL(url, token, doctype, replicationOptions)
  }

  async registerClient(client) {
    this.client = client
  }

  /**
   * Migrate the current adapter
   *
   * @typedef {object} MigrationParams
   * @property {string} [fromAdapter] - The current adapter type, e.g. 'idb'
   * @property {string} [toAdapter] - The new adapter type, e.g. 'indexeddb'
   * @property {string} [url] - The Cozy URL
   * @property {Array<object>} [plugins] - The PouchDB plugins
   *
   * @param {MigrationParams} params - Migration params
   */
  async migrateAdapter({ fromAdapter, toAdapter, url, plugins }) {
    try {
      for (const plugin of plugins) {
        PouchDB.plugin(plugin)
      }
      const doctypes = await this.storage.getPersistedSyncedDoctypes()
      for (const doctype of Object.keys(doctypes)) {
        const prefix = getPrefix(url)
        const dbName = getDatabaseName(prefix, doctype)

        await migratePouch({ dbName, fromAdapter, toAdapter })
        await this.storage.destroyWarmedUpQueries() // force recomputing indexes
      }
      await this.storage.persistAdapterName('indexeddb')
    } catch (err) {
      console.error('PouchLink: PouchDB migration failed. ', err)
    }
  }

  async onLogin() {
    if (!this.client) {
      logger.warn("PouchLink: no client registered, can't login")
      return
    }
    const markName = this.performanceApi.mark('onLogin')

    const prefix = getPrefix(this.client.stackClient.uri)

    const shouldDestroyDatabases =
      this.pouches &&
      this.pouches.options &&
      this.pouches.options.prefix !== prefix

    if (shouldDestroyDatabases) {
      if (process.env.NODE_ENV !== 'production') {
        logger.info('PouchLink: URI changed, destroy pouches')
      }
      try {
        await this.pouches.destroy()
      } catch (e) {
        logger.warn('Error while destroying pouch DBs', e)
      }
    }

    if (!prefix) {
      throw new Error('PouchLink: Prefix is required')
    }

    if (process.env.NODE_ENV !== 'production') {
      logger.log('Create pouches with ' + prefix + ' prefix')
    }

    const adapterName = this.options?.pouch?.options?.adapter
    if (adapterName) {
      if (!(await this.storage.getAdapterName())) {
        await this.storage.persistAdapterName(adapterName)
      }
    }

    this.queryEngine = this.options.platform?.queryEngine || PouchDBQueryEngine

    /** @type {PouchManager} */
    this.pouches = new PouchManager(this.doctypes, {
      pouch: this.options.pouch,
      getReplicationURL: this.getReplicationURL.bind(this),
      doctypesReplicationOptions: this.doctypesReplicationOptions,
      onError: err => this.onSyncError(err),
      onSync: this.handleOnSync.bind(this),
      onDoctypeSyncStart: this.handleDoctypeSyncStart.bind(this),
      onDoctypeSyncEnd: this.handleDoctypeSyncEnd.bind(this),
      prefix,
      executeQuery: this.executeQuery.bind(this),
      platform: this.options.platform,
      queryEngine: this.queryEngine,
      client: this.client
    })
    this._driveQueryEngines = new Map()
    await this.pouches.init()

    if (this.client && this.initialSync) {
      this.startReplication()
    }
    this.performanceApi.measure({
      markName: markName,
      category: 'CozyPouchLink'
    })
  }

  async reset() {
    if (this.pouches) {
      await this.pouches.destroy()
    }

    this.pouches = null
    this.client = null
    this._driveQueryEngines = new Map()
  }

  /**
   * Receives PouchDB updates (documents grouped by doctype).
   * Normalizes the data (.id -> ._id, .rev -> _rev).
   * Passes the data to the client and to the onSync handler.
   *
   * Emits an event (pouchlink:sync:end) when the sync (all doctypes) is done
   */
  handleOnSync(doctypeUpdates) {
    const doctypes = doctypeUpdates && Object.keys(doctypeUpdates)
    if (doctypes) {
      doctypes.forEach(doctype => {
        if (doctype) {
          normalizeDocs(this.client, doctype, doctypeUpdates[doctype])
        }
      })
    }

    if (this.client) {
      this.client.setData(doctypeUpdates)
    }
    if (this.options.onSync) {
      this.options.onSync.call(this, doctypeUpdates)
    }
    if (process.env.NODE_ENV !== 'production') {
      logger.info('Pouch synced')
    }
    this.client.emit('pouchlink:sync:end')
  }

  handleDoctypeSyncStart(doctype) {
    this.replicationStatus[doctype] = 'replicating'
    this.client.emit('pouchlink:doctypesync:start', doctype)
  }

  handleDoctypeSyncEnd(doctype) {
    this.replicationStatus[doctype] = 'idle'
    this.client.emit('pouchlink:doctypesync:end', doctype)
  }

  /**
   * @private
   */
  _startReplication({ waitForReplications = true } = {}) {
    this.client.emit('pouchlink:sync:start')
    if (this.periodicSync) {
      // FIXME: this API is kind of weird, one should be able to manually replicate
      // even if a periodicSync is enabled
      this.pouches.startReplicationLoop()
    } else {
      this.pouches.replicateOnce({ waitForReplications })
    }
    if (this.options.onStartReplication) {
      this.options.onStartReplication.apply(this)
    }
  }

  /**
   * User of the link can call this to start ongoing replications.
   * Typically, it can be used when the application regains focus.
   *
   * Emits pouchlink:sync:start event when the replication begins
   *
   * @public
   *
   * @param {object} options - The options
   * @param {boolean|null} [options.waitForReplications=true] - Whether the others replication process should be waited
   * @returns {void}
   */
  startReplication({ waitForReplications = true } = {}) {
    if (!waitForReplications) {
      this.startReplicationDebounced.cancel()
    }
    return this._startReplication({ waitForReplications })
  }

  /**
   * Debounced version of startReplication() method
   *
   * Debounce delay can be configured through constructor's `syncDebounceDelayInMs` option
   *
   * @public
   * @param {object} options - The options
   * @param {boolean|null} [options.waitForReplications=true] - Whether the others replication process should be waited
   * @returns {void}
   */
  startReplicationWithDebounce({ waitForReplications = true } = {}) {
    if (this.periodicSync) {
      throw new Error(
        'createDebounceableReplication cannot be called when periodic sync is configured'
      )
    }

    return this.startReplicationDebounced({ waitForReplications })
  }

  /**
   * User of the link can call this to stop ongoing replications.
   * Typically, it can be used when the applications loses focus.
   *
   * Emits pouchlink:sync:stop event
   *
   * @public
   * @returns {void}
   */
  stopReplication() {
    this.pouches.stopReplicationLoop()
    if (this.options.onStopReplication) {
      this.options.onStopReplication.apply(this)
    }
    this.client.emit('pouchlink:sync:stop')
  }

  async onSyncError(error) {
    if (isExpiredTokenError(error)) {
      try {
        const oldToken = this.client.stackClient.token
        await this.client.stackClient.refreshToken()
        const newToken = this.client.stackClient.token

        if (newToken === oldToken || !newToken) {
          throw new Error('Refresh token failed')
        }
        this.startReplication()
        return
      } catch (err) {
        logger.warn('Could not refresh token, replication has stopped', err)
        if (this.options.onSyncError) {
          this.options.onSyncError.call(this, err)
        }
      }
    } else {
      logger.warn('CozyPouchLink: Synchronization error', error)
      if (this.options.onSyncError) {
        this.options.onSyncError.call(this, error)
      }
    }
  }

  /**
   * Get the synchronization information of a doctype
   *
   * @param {string} doctype - The doctype
   * @returns {import('./types').SyncInfo} The date and the status of its last synchronization
   */
  getSyncInfo(doctype) {
    return this.pouches.getSyncInfo(doctype)
  }

  /**
   * Returns the registered physical doctype for a given logical doctype and query options.
   *
   * @param {any} logicalDoctype - The logical doctype
   * @param {{ driveId?: string }} [options] - Optional query options
   */
  getDbDoctype(logicalDoctype, options) {
    const driveId = options?.driveId
    if (!driveId) return logicalDoctype
    const match = Object.keys(this.doctypesReplicationOptions || {}).find(
      d => this.doctypesReplicationOptions[d]?.driveId === driveId
    )
    return match || logicalDoctype
  }

  /**
   * @param {any} doctype - The doctype
   * @param {import('cozy-client/types/types').QueryOptions} [options] - Optional query options
   */
  getQueryEngineFromDoctype(doctype, options) {
    const logicalDoctype = doctype
    const dbDoctype = this.getDbDoctype(doctype, options)
    const dbName = getDatabaseName(
      getPrefix(this.client.stackClient.uri),
      dbDoctype
    )
    if (logicalDoctype !== dbDoctype) {
      // Separate cache keyed by dbDoctype::logicalDoctype so a drive DB is never stamped with the wrong _type.
      const cacheKey = `${dbDoctype}::${logicalDoctype}`
      let engine = this._driveQueryEngines.get(cacheKey)
      if (!engine) {
        const QueryEngine =
          /** @type {typeof PouchDBQueryEngine} */ (this.queryEngine ||
          PouchDBQueryEngine)
        engine = new QueryEngine(this.pouches, logicalDoctype)
        engine.openDB(dbName)
        this._driveQueryEngines.set(cacheKey, engine)
      }
      return engine
    }
    return this.pouches.getQueryEngine(dbName, logicalDoctype)
  }

  getPouch(doctype) {
    const dbName = getDatabaseName(
      getPrefix(this.client.stackClient.uri),
      doctype
    )
    return this.pouches.getPouch(dbName)
  }

  supportsOperation(operation, options) {
    if (this.options.readOnly && operation.mutationType) {
      return false
    }
    const impactedDoctype = this.getDbDoctype(
      getDoctypeFromOperation(operation),
      options
    )

    // If the Pouch is configured only to replicate from the remote,
    // we don't want to apply the mutation on it, but to forward
    // to the next link
    if (
      operation.mutationType &&
      this.doctypesReplicationOptions &&
      this.doctypesReplicationOptions[impactedDoctype] &&
      this.doctypesReplicationOptions[impactedDoctype].strategy === 'fromRemote'
    )
      return false
    return !!this.getPouch(impactedDoctype)
  }

  async request(operation, options, result = null, forward = doNothing) {
    if (resolveForceLink(options) === 'stack') {
      return forward(operation, options)
    }

    const doctype = getDoctypeFromOperation(operation)
    const dbDoctype = this.getDbDoctype(doctype, options)

    if (!this.pouches) {
      if (process.env.NODE_ENV !== 'production') {
        logger.info(
          `Tried to access local ${dbDoctype} but Cozy Pouch is not initialized yet. Forwarding the operation to next link`
        )
      }

      return forward(operation, options)
    }

    if (this.pouches.getSyncStatus(dbDoctype) === 'not_synced') {
      // The doctype is not locally synced and thus cannot be requested: forward to next link
      if (process.env.NODE_ENV !== 'production') {
        logger.info(
          `Tried to access local ${dbDoctype} but Cozy Pouch is not synced yet. Forwarding the operation to next link`
        )
      }
      return forward(operation, options)
    }

    if (await this.needsToWaitWarmup(dbDoctype)) {
      if (process.env.NODE_ENV !== 'production') {
        logger.info(
          `Tried to access local ${dbDoctype} but not warmuped yet. Forwarding the operation to next link`
        )
      }
      return forward(operation, options)
    }

    // Forwards if opeartion on doctype not supported
    if (!this.supportsOperation(operation, options)) {
      if (process.env.NODE_ENV !== 'production') {
        logger.info(
          `The doctype '${doctype}' is not supported. Forwarding the operation to next link`
        )
      }
      return forward(operation, options)
    }
    if (operation.mutationType) {
      return this.executeMutation(operation, options, result, forward)
    } else {
      return this.executeQuery(operation, options)
    }
  }

  /**
   * Get PouchDB changes
   * See https://pouchdb.com/api.html#changes
   *
   * @param {string} doctype - The PouchDB database's doctype
   * @param {object} options - The changes options. See https://pouchdb.com/api.html#changes
   * @returns {Promise<import('./types').PouchDBChangesResults>} The changes
   */
  async getChanges(doctype, options) {
    if (!doctype) {
      return null
    }
    const pouch = this.getPouch(doctype)
    return pouch.changes(options)
  }

  /**
   * Get PouchDB database info
   * See https://pouchdb.com/api.html#database_information
   *
   * @param {string} doctype - The PouchDB database's doctype
   * @returns {Promise<import('./types').PouchDBInfo>} The db info
   */
  async getDbInfo(doctype) {
    if (!doctype) {
      return null
    }
    const pouch = this.getPouch(doctype)
    return pouch.info()
  }

  /**
   *   We persist in the local Pouch database all the documents that do not
   *   exist on the remote Couch database.
   *
   *   Those documents are computed by the cozy-stack then are sent to the
   *   client using JSON-API format
   */
  async persistCozyData(doc, forward = doNothing) {
    const markName = this.performanceApi.mark('persistCozyData')
    // XXX - We don't need to store `attributes` and `meta` data into the Pouch
    // database as their data already exists in the document's root, as its
    // already done by cozy-stack-client.
    const sanitizedDoc = sanitizeJsonApi(doc)
    try {
      sanitizedDoc.cozyLocalOnly = true

      const engine = this.getQueryEngineFromDoctype(doc._type)
      if (!engine.db) {
        logger.warn(
          `${doc._id} is not persisted: no database found for doctype: ${doc._type}`
        )
        return null
      }
      const pouch = this.getPouch(doc._type)
      const resp = await getExistingDocument(engine, sanitizedDoc._id)
      if (!resp?.data || Object.keys(resp?.data).length < 1) {
        // Doc does not exist in db, save it. Must be awaited so a concurrent
        // insert (409 conflict) is caught below instead of rejecting the
        // in-flight read query.
        return await pouch.put(sanitizedDoc)
      }
      const oldDoc = sanitizeJsonApi(resp.data)
      if (areDocsEqual(oldDoc, sanitizedDoc)) {
        // Docs are the same, no need to save
        return
      }
      sanitizedDoc._rev = oldDoc._rev

      await pouch.put(sanitizedDoc)
    } catch (err) {
      logger.error(`PersistCozyData failed: with ${err}`)
      // Do nothing on catch, to avoid throwing a read query
      return null
    }

    this.performanceApi.measure({ markName, category: 'CozyPouchLink' })
  }

  /**
   *
   * Check if there is warmup queries for this doctype
   * and return if those queries are already warmed up or not
   *
   * @param {string} doctype - Doctype to check
   * @returns {Promise<boolean>} the need to wait for the warmup
   */
  async needsToWaitWarmup(doctype) {
    if (
      this.doctypesReplicationOptions &&
      this.doctypesReplicationOptions[doctype] &&
      this.doctypesReplicationOptions[doctype].warmupQueries
    ) {
      return !(await this.pouches.areQueriesWarmedUp(
        doctype,
        this.doctypesReplicationOptions[doctype].warmupQueries
      ))
    }
    return false
  }

  hasIndex(name) {
    return Boolean(this.indexes[name])
  }

  /**
   * @param {import('cozy-client').QueryDefinition | ReturnType<import('cozy-client').QueryDefinition['toDefinition']>} operation - The query operation: a QueryDefinition, or its plain form given by `toDefinition()` (used for warmup queries)
   * @param {import('cozy-client/types/types').QueryOptions} [options] - Optional query options
   */
  async executeQuery(
    {
      doctype,
      selector,
      sort,
      fields,
      limit,
      id,
      ids,
      skip,
      indexedFields,
      partialFilter,
      sharingId
    },
    options
  ) {
    const engine = this.getQueryEngineFromDoctype(doctype, options)

    let res
    if (id) {
      res = await engine.getById(id)
    } else if (ids) {
      res = await engine.getByIds(ids)
    } else if (!selector && !partialFilter && !fields && !sort) {
      res = await engine.allDocs({ include_docs: true, limit })
    } else {
      const findSelector = helpers.normalizeFindSelector({
        selector,
        sort,
        indexedFields,
        partialFilter,
        doctype,
        sharingId
      })

      const findOpts = {
        sort,
        selector: findSelector,
        // same selector as Document Collection.
        // _id is necessary for the store, and _rev is required for offline. See https://github.com/cozy/cozy-client/blob/95978d39546023920b0c01d689fed5dd41577a02/packages/cozy-client/src/CozyClient.js#L1153
        fields: fields ? [...fields, '_id', '_rev'] : undefined,
        limit,
        skip,
        doctype
      }

      res = await engine.find(findOpts)
    }
    if (!res) {
      return { data: [] }
    }

    return res
  }

  async executeMutation(mutation, options, result, forward) {
    const markName = this.performanceApi.mark('executeMutation')
    let pouchRes
    switch (mutation.mutationType) {
      case MutationTypes.CREATE_DOCUMENT:
        pouchRes = await this.createDocument(mutation)
        break
      case MutationTypes.CREATE_DOCUMENTS:
        pouchRes = await this.createDocuments(mutation)
        break
      case MutationTypes.UPDATE_DOCUMENT:
        pouchRes = await this.updateDocument(mutation)
        break
      case MutationTypes.UPDATE_DOCUMENTS:
        pouchRes = await this.updateDocuments(mutation)
        break
      case MutationTypes.DELETE_DOCUMENT:
        pouchRes = await this.deleteDocument(mutation)
        break
      case MutationTypes.DELETE_DOCUMENTS:
        pouchRes = await this.deleteDocuments(mutation)
        break
      case MutationTypes.ADD_REFERENCES_TO:
        pouchRes = await this.addReferencesTo(mutation)
        break
      default:
        return forward(mutation, options, result)
    }

    const jsonResult = jsonapi.fromPouchResult({
      res: pouchRes,
      withRows: false,
      doctype: getDoctypeFromOperation(mutation),
      client: this.client
    })

    this.performanceApi.measure({
      markName: markName,
      category: 'CozyPouchLink'
    })

    return jsonResult
  }

  async createDocument(mutation) {
    const res = await this.dbMethod('post', mutation)
    return parseMutationResult(mutation.document, res)
  }

  async createDocuments(mutation) {
    return this.bulkMutation(mutation)
  }

  async updateDocument(mutation) {
    const res = await this.dbMethod('put', mutation)
    return parseMutationResult(mutation.document, res)
  }

  async updateDocuments(mutation) {
    return this.bulkMutation(mutation)
  }

  async deleteDocument(mutation) {
    const res = await this.dbMethod('remove', mutation)
    const document = {
      ...mutation.document,
      _id: res.id,
      _rev: res.rev,
      _deleted: true
    }
    return parseMutationResult(document, res)
  }

  async deleteDocuments(mutation) {
    const deletedDocs = mutation.documents.map(doc => {
      return { ...doc, _deleted: true }
    })
    const deletedMutation = { ...mutation, documents: deletedDocs }
    return this.bulkMutation(deletedMutation)
  }

  async bulkMutation(mutation) {
    const docs = mutation.documents
    const bulkResponse = await this.dbMethod('bulkDocs', mutation)
    const bulkDocs = zipWith(bulkResponse, docs, (bulkResult, originalDoc) => ({
      ...originalDoc,
      _id: bulkResult.id,
      _rev: bulkResult.rev
    }))
    if (bulkResponse.find(x => !x.ok)) {
      throw new BulkEditError(bulkResponse, bulkDocs)
    }
    return bulkDocs
  }

  async addReferencesTo(mutation) {
    throw new Error('addReferencesTo is not implemented in CozyPouchLink')
  }

  async dbMethod(method, mutation) {
    const markName = this.performanceApi.mark(`dbMethod ${method}`)
    const doctype = getDoctypeFromOperation(mutation)
    const { document: doc, documents: docs } = mutation
    const db = this.getPouch(doctype)
    let res

    try {
      if (docs) {
        res = await db[method](docs.map(doc => sanitized(doc)))
      } else if (doc) {
        res = await db[method](sanitized(doc))
      } else {
        throw new Error(
          'A mutation should either have document or documents member.'
        )
      }
      this.performanceApi.measure({ markName, category: 'PouchDB' })
      return res
    } catch (e) {
      this.performanceApi.measure({
        markName,
        measureName: `${markName} error`,
        category: 'PouchDB',
        color: 'error'
      })
      throw new Error(`Coud not apply mutation: ${e.message}`)
    }
  }

  async syncImmediately() {
    if (!this.pouches) {
      logger.warn('Cannot sync immediately, no PouchManager')
      return
    }
    this.pouches.syncImmediately()
  }

  /**
   * Adds a new doctype to the list of managed doctypes, sets its replication options,
   * adds it to the pouches, and starts replication. Does nothing when the doctype is
   * already managed, so the list stays free of duplicates.
   *
   * @param {string} doctype - The name of the doctype to add.
   * @param {import('./types').DoctypeReplicationOptions} replicationOptions - The replication options for the doctype.
   * @param {Object} options - The replication options for the doctype.
   * @param {boolean} [options.shouldStartReplication=true] - Whether the replication should be started.
   */
  async addDoctype(doctype, replicationOptions, options) {
    if (this.doctypes.includes(doctype)) {
      logger.debug(`PouchLink: doctype ${doctype} already managed, skipping`)
      return
    }
    this.doctypes.push(doctype)
    if (!this.doctypesReplicationOptions) {
      this.doctypesReplicationOptions = {}
    }
    this.doctypesReplicationOptions[doctype] = replicationOptions
    // sync onto pouches.doctypes, a separate array only after removeDoctype
    if (!this.pouches.doctypes.includes(doctype)) {
      this.pouches.doctypes.push(doctype)
    }
    await this.pouches.addDoctype(doctype, replicationOptions)
    if (options?.shouldStartReplication === true) {
      this.startReplicationWithDebounce()
    }
  }

  /**
   * Removes a doctype from the list of managed doctypes, deletes its replication options,
   * and removes it from the pouches.
   *
   * @param {string} doctype - The name of the doctype to remove.
   */
  async removeDoctype(doctype) {
    this.doctypes = this.doctypes.filter(d => d !== doctype)
    delete this.doctypesReplicationOptions[doctype]
    await this.pouches.removeDoctype(doctype)
  }

  getSharedDriveDoctypes() {
    return this.doctypes.filter(
      doctype => this.doctypesReplicationOptions[doctype]?.driveId
    )
  }
}

export default PouchLink

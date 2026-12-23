import DocumentCollection from './DocumentCollection'
import logger from './logger'
import { uri } from './utils'
import { normalizeDoctypeJsonApi } from './normalize'

export const SETTINGS_DOCTYPE = 'io.cozy.settings'

const NOTIFICATIONS_SETTINGS_ID = 'io.cozy.settings.notifications'

/**
 * Normalizing a document for SettingsCollection context
 *
 * @param {object} doc - Document to normalize
 * @returns {object} normalized document
 */
export const normalizeSettings = normalizeDoctypeJsonApi(SETTINGS_DOCTYPE)

/**
 * Normalize the notification preferences. Their `_rev` is explicitly undefined
 * as long as they were never saved, to replace a local revision when the store
 * merges documents.
 *
 * @param {object} data - The resource of the JSON:API response
 * @returns {object} The normalized preferences
 * @private
 */
const normalizeNotificationsSettings = data => {
  return { ...normalizeSettings(data), _rev: data.meta?.rev }
}

/**
 * Implements `DocumentCollection` API to interact with the /settings endpoint of the stack
 *
 * The notification preferences (`io.cozy.settings.notifications`) can only be
 * read and saved online. When `io.cozy.settings` is stored in cozy-pouch-link,
 * pass `forceLink: 'stack'` to every query and every `client.save` of this document.
 */
class SettingsCollection extends DocumentCollection {
  constructor(stackClient) {
    super(SETTINGS_DOCTYPE, stackClient)
  }

  /**
   * async get - Calls a route on the /settings API
   *
   * @param  {string} id The setting id to call, eg `io.cozy.settings.instance` for `instance` route or `io.cozy.settings.context` for `context`route
   * @returns {object} The response from the route
   */
  async get(id) {
    // This is a dirty quick fix waiting for this issue to be resolved
    // https://github.com/cozy/cozy-stack/issues/3864
    if (id === 'io.cozy.settings.bitwarden') {
      const resp = await this.stackClient.fetchJSON(
        'GET',
        '/data/io.cozy.settings/io.cozy.settings.bitwarden'
      )
      return {
        data: normalizeSettings(resp)
      }
    }

    let path

    if (id.startsWith('io.cozy.settings.')) {
      path = id.substring(17)
    } else {
      logger.warn(
        `Deprecated: in next versions of cozy-client, it will not be possible to query settings with an incomplete id

- Q('io.cozy.settings').getById('instance')
+ Q('io.cozy.settings').getById('io.cozy.settings.instance')`
      )
      path = id
    }

    const resp = await this.stackClient.fetchJSON('GET', `/settings/${path}`)

    if (path === 'notifications') {
      return {
        data: normalizeNotificationsSettings(resp.data)
      }
    }

    return {
      data: normalizeSettings({
        id: `/settings/${path}`,
        ...resp.data
      })
    }
  }

  /**
   * Creates a settings document
   *
   * @param {object} document - Document to create
   */
  async create(document) {
    if (document._id === NOTIFICATIONS_SETTINGS_ID) {
      return this.saveNotifications(document)
    }

    return super.create(document)
  }

  /**
   * Updates a settings document
   *
   * @param {object} document - Document to update. Do not forget the _id attribute
   */
  async update(document) {
    if (document._id === NOTIFICATIONS_SETTINGS_ID) {
      return this.saveNotifications(document)
    }

    let resp

    if (document._id === 'io.cozy.settings.instance') {
      resp = await this.stackClient.fetchJSON('PUT', '/settings/instance', {
        data: document
      })
    } else {
      resp = await this.stackClient.fetchJSON(
        'PUT',
        uri`/data/${this.doctype}/${document._id}`,
        document
      )
    }

    return {
      data: normalizeSettings(resp.data)
    }
  }

  /**
   * Saves the notification preferences. The stack rejects any attribute other
   * than `mail`.
   *
   * @param {object} document - The preferences to save
   * @param {string} [document._rev] - The last known revision, missing for the first save
   * @param {object} document.mail - The frequency of the emails and the events that send one
   * @returns {Promise<{ data: object }>} The saved preferences, with their new `_rev`
   * @private
   */
  async saveNotifications({ _rev, mail }) {
    const resp = await this.stackClient.fetchJSON(
      'PUT',
      '/settings/notifications',
      {
        data: {
          type: SETTINGS_DOCTYPE,
          id: NOTIFICATIONS_SETTINGS_ID,
          meta: { rev: _rev },
          attributes: { mail }
        }
      }
    )

    return {
      data: normalizeNotificationsSettings(resp.data)
    }
  }

  /**
   * Updates the current OAuth client's last synchronization date
   */
  async updateLastSynced() {
    return this.stackClient.fetchJSON('POST', '/settings/synchronized')
  }
}

SettingsCollection.normalizeDoctype = normalizeDoctypeJsonApi

export default SettingsCollection

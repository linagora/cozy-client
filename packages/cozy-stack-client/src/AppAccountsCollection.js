import DocumentCollection from './DocumentCollection'
import { normalizeDoctypeJsonApi } from './normalize'
import { uri } from './utils'

export const APP_ACCOUNTS_DOCTYPE = 'io.cozy.app_accounts'

const normalizeAppAccount = normalizeDoctypeJsonApi(APP_ACCOUNTS_DOCTYPE)

/**
 * Implements `DocumentCollection` API to interact with the /settings/app-accounts endpoint of the stack
 */
class AppAccountsCollection extends DocumentCollection {
  constructor(stackClient) {
    super(APP_ACCOUNTS_DOCTYPE, stackClient)
  }

  /**
   * Fetches all the application accounts of the instance owner
   *
   * @returns {Promise<object>} The JSON API conformant response.
   */
  async all() {
    const resp = await this.stackClient.fetchJSON(
      'GET',
      '/settings/app-accounts'
    )

    return {
      data: resp.data.map(appAccount => normalizeAppAccount(appAccount)),
      meta: { count: resp.data.length },
      skip: 0,
      next: false
    }
  }

  /**
   * Creates an application account. Its password is only in this response.
   *
   * @param {object} appAccount - The account to create
   * @param {string} appAccount.name - The name chosen by the user
   * @returns {Promise<object>} The created account in `data`, with its `login`, and its password in `meta.password`, kept out of `data` so that it never reaches the store
   */
  async create({ name }) {
    const resp = await this.stackClient.fetchJSON(
      'POST',
      '/settings/app-accounts',
      { data: { type: APP_ACCOUNTS_DOCTYPE, attributes: { name } } }
    )

    const { password, ...attributes } = resp.data.attributes

    return {
      data: normalizeAppAccount({ ...resp.data, attributes }),
      meta: { password }
    }
  }

  /**
   * Revokes an application account
   *
   * @param {object} appAccount - The io.cozy.app_accounts document to revoke
   * @returns {Promise<object>} The revoked account
   */
  async destroy(appAccount) {
    const { _id } = appAccount
    await this.stackClient.fetchJSON(
      'DELETE',
      uri`/settings/app-accounts/${_id}`
    )

    return {
      data: { ...normalizeAppAccount(appAccount), _deleted: true }
    }
  }
}

AppAccountsCollection.normalizeDoctype = normalizeDoctypeJsonApi

export default AppAccountsCollection

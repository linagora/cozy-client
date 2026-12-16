/**
 * getMutedErrors - Returns the list of errors that have been muted for the given account
 *
 * @param {import('../types').IOCozyAccount} account io.cozy.accounts
 *
 * @returns {Array} An array of errors with a `type` and `mutedAt` field
 */
export declare const getMutedErrors: (account: import('../types').IOCozyAccount) => any[];
/**
 * muteError - Adds an error to the list of muted errors for the given account
 *
 * @param {import('../types').IOCozyAccount} account   io.cozy.accounts
 * @param {string} errorType The type of the error to mute
 *
 * @returns {import('../types').IOCozyAccount} An updated io.cozy.accounts
 */
export declare const muteError: (account: import('../types').IOCozyAccount, errorType: string) => import('../types').IOCozyAccount;
/**
 * Returns whether a contract is synced from account relationship
 *
 * @param  {import('../types').IOCozyAccount} account - Cozy account
 * @param  {String} contractId - contract identifier
 * @returns  {Boolean} synchronisation status
 */
export declare const getContractSyncStatusFromAccount: (account: import('../types').IOCozyAccount, contractId: string) => boolean;
/**
 * Sets contract sync status into account relationship
 *
 * @param  {import('../types').IOCozyAccount} account - Cozy account
 * @param  {String} contractId - contract identifier
 * @param  {String} syncStatus - synchronisation status
 * @returns {import('../types').IOCozyAccount}
 */
export declare const setContractSyncStatusInAccount: (account: import('../types').IOCozyAccount, contractId: string, syncStatus: string) => import('../types').IOCozyAccount;
/**
 * Get the account login field value from a given account
 *
 * @param {import('../types').IOCozyAccount} account - the given cozy account
 * @returns {String|null} - Account login
 */
export declare const getAccountLogin: (account: import('../types').IOCozyAccount) => string | null;
/**
 * Get the account name from a given account
 *
 * @param {import('../types').IOCozyAccount} account - the given cozy account
 * @returns {String|null} - Account name
 */
export declare const getAccountName: (account: import('../types').IOCozyAccount) => string | null;
/**
 * Transforms account auth data to io.cozy.accounts document
 *
 * @param  {import('../types').IOCozyKonnector} konnector Konnector related to account
 * @param  {object} authData  Authentication data
 * @returns {import('../types').IOCozyAccount}          io.cozy.accounts attributes
 */
export declare const buildAccount: (konnector: import('../types').IOCozyKonnector, authData: object) => import('../types').IOCozyAccount;
/**
 * Look if the given account has an associated trigger or not.
 *
 * @param {import('../CozyClient').default} client - CozyClient instance
 * @param {import('../types').IOCozyAccount} account - account document
 * @returns {Promise<Boolean>}
 */
export declare const isAccountWithTrigger: (client: import('../CozyClient').default, account: import('../types').IOCozyAccount) => Promise<boolean>;

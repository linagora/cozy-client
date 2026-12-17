import CozyClient from '../CozyClient';
/**
 * Ensures the destination folder of a konnector exists and is initiated with proper permissions and references
 *
 * @param {CozyClient} client - CozyClient instance
 * @param {Object} options - options object
 * @param {import('../types').IOCozyKonnector} options.konnector - io.cozy.konnectors document
 * @param {import('../types').IOCozyAccount} options.account - io.cozy.accounts document
 * @param {string} options.lang - instance current language. ex: 'fr'
 * @returns {Promise<import('../types').IOCozyFolder>}
 */
export declare const ensureKonnectorFolder: (client: CozyClient, { konnector, account, lang }: {
    konnector: import('../types').IOCozyKonnector;
    account: import('../types').IOCozyAccount;
    lang: string;
}) => Promise<import('../types').IOCozyFolder>;
/**
 * Creates a directory from a given path
 *
 * @param  {CozyClient}  client CozyClient
 * @param  {string}  path   Directory path
 * @returns {Promise<import('../types').IOCozyFolder>}         Directory attributes
 */
export declare const createDirectoryByPath: (client: CozyClient, path: string) => Promise<import('../types').IOCozyFolder>;
/**
 * Retrieves a directory from its path
 *
 * @param  {CozyClient}  client CozyClient
 * @param  {string}  path   Directory path
 * @returns {Promise<import('../types').IOCozyFolder|null>}        Created io.cozy.files document
 * @throws will throw an error on any error without status === 404
 */
export declare const statDirectoryByPath: (client: CozyClient, path: string) => Promise<import('../types').IOCozyFolder | null>;
/**
 * Build folder path for a given konnector and a given account.
 *
 * If konnector.folders[0].defaultDir exists, it is used as default directory.
 *
 * Occurrences of following strings in base directory are replaced by:
 * * `$administrative`: Administrative folder
 * * `$photos`: Photos folder
 *
 * Occurrences of following strings in path are replaced by:
 * * `$account: Account label (id or name)`
 * * `$konnector`: Konnector name
 *
 * If no konnectors.folders[0].defaultDir is set, the default dir used is
 * *  `$administrative/$konnector/$account`
 *
 * @param  {import('../types').IOCozyKonnector} konnector Konnector document
 * @param  {import('../types').IOCozyAccount} account   Account document
 * @param  {Object<string, string>} magicFolders   Object containing a mapping from folder
 * identifiers (ex: $administrative) to their localized values (ex:
 * Administratif).
 * @returns {string}           The result path
 */
export declare const buildFolderPath: (konnector: import('../types').IOCozyKonnector, account: import('../types').IOCozyAccount, magicFolders?: Record<string, string>) => string;
/**
 * Build konnector main folder path for a given konnector.
 *
 * If konnector.folders[0].defaultDir exists, it is used as default directory.
 *
 * Occurrences of following strings in base directory are replaced by:
 * * `$administrative`: Administrative folder
 * * `$photos`: Photos folder
 *
 * Occurrences of following strings in path are replaced by:
 * * `$konnector`: Konnector name
 *
 * If no konnectors.folders[0].defaultDir is set, the default dir used is
 * *  `$administrative/$konnector`
 *
 * @param  {import('../types').IOCozyKonnector} konnector - Konnector document
 * @param  {Object<string, string>} magicFolders - Object containing a mapping from folder identifiers (ex: $administrative) to their localized values (ex: Administratif).
 * @returns {string}           The result path
 */
export declare const buildMainFolderPath: (konnector: import('../types').IOCozyKonnector, magicFolders?: Record<string, string>) => string;
/**
 * Returns a permission ready to be passed to
 * client.collection('io.cozy.permissions').add().
 *
 * @param  {import('../types').IOCozyFolder} folder    The folder which the konnector should have access
 * @returns {Object}           Permission object
 */
export declare const buildFolderPermission: (folder: import('../types').IOCozyFolder) => any;
/**
 * try to find a konnector account folder using file references
 *
 * @param {object} options - options object
 * @param {CozyClient} options.client - CozyClient instance
 * @param {string} options.slug - konnector slug
 * @param {string} options.sourceAccountIdentifier - source account identifier
 * @returns {Promise<import('../types').IOCozyFolder>}
 */
export declare const findKonnectorAccountFolderByReference: ({ client, slug, sourceAccountIdentifier }: {
    client: CozyClient;
    slug: string;
    sourceAccountIdentifier: string;
}) => Promise<import('../types').IOCozyFolder>;

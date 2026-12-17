import CozyClient from '../CozyClient';
export declare const MAGIC_FOLDERS: {
    ADMINISTRATIVE: string;
    PHOTOS: string;
    PHOTOS_BACKUP: string;
    PHOTOS_UPLOAD: string;
    NOTES: string;
    MAIL: string;
    HOME: string;
    PAPERS: string;
    COACH_CO2: string;
};
/**
 * Returns a "Magic Folder", given its id. See https://docs.cozy.io/en/cozy-doctypes/docs/io.cozy.apps/#special-iocozyapps-doctypes
 *
 * @param  {CozyClient} client    cozy-client instance
 * @param  {string} id Magic Folder id. `CozyFolder.magicFolders` contains the
 * ids of folders that can be magic folders.
 * @param {string} path Default path to use if magic folder does not exist
 * @returns {Promise<import("../types").IOCozyFolder>} Folder document
 */
export declare const ensureMagicFolder: (client: CozyClient, id: string, path: string) => Promise<import("../types").IOCozyFolder>;
/**
 * The next functions are considered private and only exported for unit tests
 */
/**
 * Create a folder with a reference to the given document
 *
 * @param  {CozyClient}  client - cozy-client instance
 * @param  {string}  path - Folder path
 * @param  {import("../types").CozyClientDocument}  document - Document to make reference to. Any doctype.
 * @returns {Promise<import("../types").IOCozyFolder>}  Folder document
 */
export declare const createFolderWithReference: (client: CozyClient, path: string, document: import("../types").CozyClientDocument) => Promise<import("../types").IOCozyFolder>;
/**
 * Returns the most recent folder referenced by the given document
 *
 * @param  {CozyClient}  client    cozy-client instance
 * @param  {import("../types").CozyClientDocument}  document  Document to get references from
 * @returns {Promise<import("../types").IOCozyFolder>} Folder referenced by the given document
 */
export declare const getReferencedFolder: (client: CozyClient, document: import("../types").CozyClientDocument) => Promise<import("../types").IOCozyFolder>;

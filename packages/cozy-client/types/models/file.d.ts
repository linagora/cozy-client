import CozyClient from '../CozyClient';
export declare const ALBUMS_DOCTYPE = "io.cozy.photos.albums";
/**
 * Returns base filename and extension
 *
 * @param {import("../types").IOCozyFile} file An io.cozy.files
 * @returns {{filename: string, extension: string}}
 */
export declare const splitFilename: (file: import("../types").IOCozyFile) => {
    filename: string;
    extension: string;
};
/**
 *
 * @param {import("../types").IOCozyFile} file io.cozy.files
 */
export declare const isFile: (file: import("../types").IOCozyFile) => boolean;
/**
 *
 * @param {import("../types").IOCozyFile} file io.cozy.files
 */
export declare const isDirectory: (file: import("../types").IOCozyFile) => boolean;
/**
 * Is file param a correct note
 *
 * @param {import("../types").IOCozyFile} file io.cozy.files
 * @returns {boolean}
 */
export declare const isNote: (file: import("../types").IOCozyFile) => boolean;
/**
 * Is the given file a Docs note
 *
 * @param {import("../types").IOCozyFile} file The io.cozy.files
 * @returns {boolean}
 */
export declare const isDocs: (file: import("../types").IOCozyFile) => boolean;
/**
 * Whether the file is client-side encrypted
 *
 * @param {import("../types").IOCozyFile} file - io.cozy.files document
 * @returns {boolean}
 */
export declare const isEncrypted: (file: import("../types").IOCozyFile) => boolean;
/**
 * Returns folder encryption reference
 *
 * @param {import("../types").IOCozyFile} dir  - io.cozy.files document
 * @returns {boolean}
 */
export declare const getEncryptiondRef: (dir: import("../types").IOCozyFile) => boolean;
/**
 * Whether the folder is client-side encrypted
 *
 * @param {import("../types").IOCozyFile} dir  - io.cozy.files document
 * @returns {boolean}
 */
export declare const isEncryptedFolder: (dir: import("../types").IOCozyFile) => boolean;
/**
 * Whether the file or folder is client-side encrypted
 *
 * @param {import("../types").IOCozyFile} fileOrdir  - io.cozy.files document
 * @returns {boolean}
 */
export declare const isEncryptedFileOrFolder: (fileOrdir: import("../types").IOCozyFile) => boolean;
/**
 * Whether the file is supported by Only Office
 *
 * @param {import("../types").IOCozyFile} file - io.cozy.file document
 * @returns {boolean}
 */
export declare const isOnlyOfficeFile: (file: import("../types").IOCozyFile) => boolean;
/**
 * Whether the file should be opened by only office
 * We want to be consistent with the stack so we check the class attributes
 * But we want to exclude .txt, .md and other plain text files not supported
 * by only office (.vcf, .ics...) because the CozyUI Viewer can already show them
 *
 * @param {import("../types").IOCozyFile} file - io.cozy.file document
 * @returns {boolean}
 */
export declare const shouldBeOpenedByOnlyOffice: (file: import("../types").IOCozyFile) => boolean;
/**
 *
 * @param {import("../types").IOCozyFile} file - io.cozy.files document
 * @returns {boolean} true if the file is a shortcut
 */
export declare const isShortcut: (file: import("../types").IOCozyFile) => boolean;
/**
 *
 * @param {import("../types").IOCozyFile} file - io.cozy.files document
 * @returns {string | undefined} image src that can be used in an <img> tag
 */
export declare const getShortcutImgSrc: (file: import("../types").IOCozyFile) => string | undefined;
/**
 * Normalizes an object representing a io.cozy.files object
 *
 * Ensures existence of `_id` and `_type`
 *
 * @public
 * @param {{ _id?: string, id?: string, _type?: string, [key: string]: any }} file - object representing the file
 * @returns {object} full normalized object
 */
export declare function normalize(file: {
    _id?: string;
    id?: string;
    _type?: string;
    [key: string]: any;
}): object;
/**
 * Ensure the file has a `path` attribute, or build it
 *
 * @public
 * @param {{ path?: string, _id?: string, id?: string, name?: string, [key: string]: any }} file - object representing the file
 * @param {{ path?: string, [key: string]: any }} [parent] - parent directory for the file
 * @returns {object} file object with path attribute
 */
export declare function ensureFilePath(file: {
    path?: string;
    _id?: string;
    id?: string;
    name?: string;
    [key: string]: any;
}, parent?: {
    path?: string;
    [key: string]: any;
}): object;
/**
 * Get the id of the parent folder (`null` for the root folder)
 *
 * @param {object} file  - io.cozy.files document
 * @returns {string|null} id of the parent folder, if any
 */
export declare function getParentFolderId(file: object): string | null;
/**
 * Returns the status of a sharing shortcut.
 *
 * @param {import("../types").IOCozyFile} file - io.cozy.files document
 *
 * @returns {string} A description of the status
 */
export declare const getSharingShortcutStatus: (file: import("../types").IOCozyFile) => string;
/**
 * Returns the mime type of the target of the sharing shortcut, if it is a file.
 *
 * @param {import("../types").IOCozyFile} file  - io.cozy.files document
 *
 * @returns {string} The mime-type of the target file, or an empty string is the target is not a file.
 */
export declare const getSharingShortcutTargetMime: (file: import("../types").IOCozyFile) => string;
/**
 * Returns the doctype of the target of the sharing shortcut.
 *
 * @param {import("../types").IOCozyFile} file - io.cozy.files document
 *
 * @returns {string} A doctype
 */
export declare const getSharingShortcutTargetDoctype: (file: import("../types").IOCozyFile) => string;
/**
 * Returns whether the file is a shortcut to a sharing
 *
 * @param {import("../types").IOCozyFile} file - io.cozy.files document
 *
 * @returns {boolean}
 */
export declare const isSharingShortcut: (file: import("../types").IOCozyFile) => boolean;
/**
 * Returns whether the file is a shortcut to a sharing
 *
 * @deprecated Prefer to use isSharingShortcut.
 * @param {import("../types").IOCozyFile} file - io.cozy.files document
 *
 * @returns {boolean}
 */
export declare const isSharingShorcut: (file: import("../types").IOCozyFile) => boolean;
/**
 * Returns whether the sharing shortcut is new
 *
 * @param {import("../types").IOCozyFile} file - io.cozy.files document
 *
 * @returns {boolean}
 */
export declare const isSharingShortcutNew: (file: import("../types").IOCozyFile) => boolean;
/**
 * Returns whether the sharing shortcut is new
 *
 * @deprecated Prefer to use isSharingShortcutNew.
 * @param {import("../types").IOCozyFile} file - io.cozy.files document
 *
 * @returns {boolean}
 */
export declare const isSharingShorcutNew: (file: import("../types").IOCozyFile) => boolean;
/**
 * Save the file with the given qualification
 *
 * @param {CozyClient} client - The CozyClient instance
 * @param {import("../types").IOCozyFile} file - The file to qualify
 * @param {object} qualification - The file qualification
 * @param {object} [params] - Parameters
 * @param {string} [params.driveId] - ID of the shared drive in which the file should be saved
 * @returns {Promise<import("../types").IOCozyFile>} The saved file
 */
export declare const saveFileQualification: (client: CozyClient, file: import("../types").IOCozyFile, qualification: object, { driveId }?: {
    driveId?: string;
}) => Promise<import("../types").IOCozyFile>;
/**
 * Helper to query files based on qualification rules
 *
 * @param {CozyClient} client - The CozyClient instance
 * @param {{ rules: import("../queries/dsl").MangoSelector, count?: number }} docRules - the rules containing the searched qualification and the count
 * @returns {Promise<import("../types").QueryResult>} The files found by the rules
 */
export declare const fetchFilesByQualificationRules: (client: CozyClient, docRules: {
    rules: import("../queries/dsl").MangoSelector;
    count?: number;
}) => Promise<import("../types").QueryResult>;
/**
 * Whether the file's metadata attribute exists
 *
 * @param {object} params - Param
 * @param {import("../types").IOCozyFile} params.file - An io.cozy.files document
 * @param {string} params.attribute - Metadata attribute to check
 * @returns {boolean}
 */
export declare const hasMetadataAttribute: ({ file, attribute }: {
    file: import("../types").IOCozyFile;
    attribute: string;
}) => boolean;
/**
 * async getFullpath - Gets a file's path
 *
 * @param {CozyClient} client - The CozyClient instance
 * @param {string} dirId  - The id of the parent directory
 * @param {string} name  - The file's name
 * @returns {Promise<string>} The full path of the file in the cozy
 **/
export declare const getFullpath: (client: CozyClient, dirId: string, name: string, driveId?: any) => Promise<string>;
/**
 * Move file to destination.
 * Manage 4 cases :
 * - Move inside a Cozy server
 * - Move inside a Nextcloud server
 * - Move from a Nextcloud server to Cozy
 * - Move from Cozy to a Nextcloud server
 *
 * @param {CozyClient} client                                                                    - The CozyClient instance
 * @param {import('../types').IOCozyFile | import('../types').NextcloudFile} file                - The file to move (required)
 * @param {import('../types').IOCozyFolder | import('../types').NextcloudFile} destination       - The destination folder (required)
 * @param {object} [options]                                                                     - The options
 * @param {boolean} [options.force]                                                              - Whether we should overwrite,
 * @param {string} [options.driveId]                                                             - The ID of the shared drive in which the file should be moved
 * i.e. put to trash, the destination in case of conflict (defaults to false).
 * @returns {Promise<{moved: undefined|import('../types').IOCozyFile, deleted: null|string[] }>} - A promise that returns the move action response (if any)
 * and the deleted file id (if any) if resolved or an Error if rejected
 */
export declare const move: (client: CozyClient, file: import('../types').IOCozyFile | import('../types').NextcloudFile, destination: import('../types').IOCozyFolder | import('../types').NextcloudFile, { force, driveId }?: {
    force?: boolean;
    driveId?: string;
}) => Promise<{
    moved: undefined | import('../types').IOCozyFile;
    deleted: null | string[];
}>;
/**
 * Move or copy a file or a directory between locations (personal drive and/or shared drives).
 * Manage 3 cases :
 * - From a shared drive to another shared drive (same stack or cross-stack)
 * - From a shared drive to a personal drive
 * - From a personal drive to a shared drive
 *
 * @param {CozyClient} client - The CozyClient instance.
 * @param {object} source - The source file/folder to move/copy (required)
 * At least one side (source or destination) must be a shared drive.
 * @param {string} [source.instance] - omit for personal drive
 * If `source.instance` is provided, `source.sharing_id` is required.
 * @param {string} [source.sharing_id] - required when instance is set
 * @param {string} [source.file_id] - file needs to move
 * @param {string} [source.dir_id] - folder needs to move
 * Exactly one of `source.file_id` or `source.dir_id` must be provided.
 * @param {object} dest - The destination folder (required)
 * @param {string} [dest.instance] - omit for personal drive
 * If `dest.instance` is provided, `dest.sharing_id` is required.
 * @param {string} [dest.sharing_id] - required when instance is set
 * @param {string} dest.dir_id - destination directory id (required)
 * @param {boolean} isCopy - controls whether the operation is a move (default) or copy.
 * When `copy: false` (default): The source file/directory is moved to the destination and deleted from the source.
 * When `copy: true`: The source file/directory is copied to the destination but remains in the source location.
 * @returns {Promise<{moved: undefined|import('../types').IOCozyFile, deleted: null|string[] }>} - A promise that returns the move/copy action response (if any)
 */
export declare const moveRelateToSharedDrive: (client: CozyClient, source: {
    instance?: string;
    sharing_id?: string;
    file_id?: string;
    dir_id?: string;
}, dest: {
    instance?: string;
    sharing_id?: string;
    dir_id: string;
}, isCopy: boolean) => Promise<{
    moved: undefined | import('../types').IOCozyFile;
    deleted: null | string[];
}>;
/**
 *
 * Method to upload a file even if a file with the same name already exists.
 *
 * @param {CozyClient} client       - The CozyClient instance
 * @param {string} dirPath          - Fullpath of directory to upload to ex: path/to/
 * @param {File} file               - HTML Object file
 * @param {object} metadata         - An object containing the wanted metadata to attach
 * @param {object} [params]         - Parameters
 * @param {string} [params.driveId] - ID of the shared drive in which the file should be saved
 * @returns {Promise<import("../types").IOCozyFile>} The overrided file
 */
export declare const overrideFileForPath: (client: CozyClient, dirPath: string, file: File, metadata: object, { driveId }?: {
    driveId?: string;
}) => Promise<import("../types").IOCozyFile>;
/**
 * Method to generate a new filename if there is a conflict
 *
 * @param {string} filenameWithoutExtension - A filename without the extension
 * @param {import('../types').ConflictOptions} [conflictOptions] - Conflict options
 * @returns {string} A filename with the right suffix
 */
export declare const generateNewFileNameOnConflict: (filenameWithoutExtension: string, conflictOptions?: import('../types').ConflictOptions) => string;
/**
 * Generate a file name for a revision
 *
 * @param {import("../types").IOCozyFile} file - io.cozy.files document
 * @param {{ updated_at: string|Date }} revision - The revision containing the updated_at
 * @param {function} f      - A function taking a a date and a format as arguments to generate the name.
 */
export declare const generateFileNameForRevision: (file: import("../types").IOCozyFile, revision: {
    updated_at: string | Date;
}, f: Function) => string;
export type FileUploadOptions = {
    /**
     * - The file name to upload
     */
    name?: string;
    /**
     * - The dirId to upload the file to
     */
    dirId?: string;
    /**
     * - An object containing the metadata to attach
     */
    metadata?: object;
    /**
     * - The file Content-Type
     */
    contentType?: string;
    /**
     * - Erase / rename
     */
    conflictStrategy?: string;
    /**
     * - Conflict options
     */
    conflictOptions?: import('../types').ConflictOptions;
    /**
     * - ID of the shared drive in which the file should be saved
     */
    driveId?: string;
};
/**
 * @typedef FileUploadOptions
 * @property {string} [name]              - The file name to upload
 * @property {string} [dirId]             - The dirId to upload the file to
 * @property {object} [metadata]          - An object containing the metadata to attach
 * @property {string} [contentType]       - The file Content-Type
 * @property {string} [conflictStrategy]  - Erase / rename
 * @property {import('../types').ConflictOptions} [conflictOptions] - Conflict options
 * @property {string} [driveId]           - ID of the shared drive in which the file should be saved
 */
/**
 * The goal of this method is to upload a file based on a conflict strategy.
 * Be careful: We need to check if the file exists by doing a statByPath query
 * before trying to upload the file since if we post and the stack return a
 * 409 conflict, we will get a SPDY_ERROR_PROTOCOL on Chrome. This is the only
 * viable workaround
 * If there is no conflict, then we upload the file.
 * If there is a conflict, then we apply the conflict strategy : `erase` or `rename`:
 *   - The `erase` strategy means an upload with a new version
 *   - The `rename` strategy means a new upload with a new name
 *
 * @param {CozyClient} client         - The CozyClient instance
 * @param {string|ArrayBuffer} file   - Can be the file path (file://) or the binary itself
 * @param {FileUploadOptions} options - The upload options
 */
export declare const uploadFileWithConflictStrategy: (client: CozyClient, file: string | ArrayBuffer, options: FileUploadOptions) => any;
/**
 * @param {string} [mimeType=''] - Mime type of file
 * @param {string} [fileName=''] - Name of file
 * @returns {boolean}
 */
export declare const isPlainText: (mimeType?: string, fileName?: string) => boolean;
/**
 * @param {import("../types").IOCozyFile} file - io.cozy.files document
 * @returns {boolean}
 */
export declare const hasQualifications: (file: import("../types").IOCozyFile) => boolean;
/**
 * @param {import("../types").IOCozyFile} file - io.cozy.files document
 * @returns {boolean}
 */
export declare const hasCertifications: (file: import("../types").IOCozyFile) => boolean;
/**
 * @param {import("../types").IOCozyFile} file - io.cozy.files document
 * @returns {boolean}
 */
export declare const isFromKonnector: (file: import("../types").IOCozyFile) => boolean;
/**
 * @param {CozyClient} client - Instance of CozyClient
 * @param {string} fileId - Id of io.cozy.files document
 * @param {object} [params] - Parameters
 * @param {string} [params.driveId] - ID of the shared drive in which the file should be saved
 * @returns {Promise<Blob>}
 */
export declare const fetchBlobFileById: (client: CozyClient, fileId: string, { driveId }?: {
    driveId?: string;
}) => Promise<Blob>;
/**
 * Copies a file to a specified destination.
 *
 * @param {CozyClient} client - The client object used for making API requests.
 * @param {import('../types').IOCozyFile | import('../types').NextcloudFile} file - The file object to be copied.
 * @param {import('../types').IOCozyFolder | import('../types').NextcloudFile} destination - The destination object where the file will be copied to.
 * @param {object} [params] - Parameters
 * @param {string} [params.driveId] - ID of the shared drive in which the file should be saved
 * @returns {Promise} - A promise that resolves with the response from the API.
 * @throws {Error} - If an error occurs during the API request.
 */
export declare const copy: (client: CozyClient, file: import('../types').IOCozyFile | import('../types').NextcloudFile, destination: import('../types').IOCozyFolder | import('../types').NextcloudFile, { driveId }?: {
    driveId?: string;
}) => Promise<any>;
/**
 * Download the requested file
 *
 * This method can be used in a web page context or in a WebView hosted by a Flagship app
 *
 * When used in a FlagshipApp WebView context, then the action is redirected to the host app
 * that will process the download
 *
 * @param {object} params - The download parameters
 * @param {CozyClient} params.client - Instance of CozyClient
 * @param {import("../types").IOCozyFile} params.file - io.cozy.files metadata of the document to downloaded
 * @param {string} [params.url] - Blob url that should be used to download encrypted files
 * @param {string} [params.driveId] - ID of the shared drive in which the file can be found
 * @param {import('cozy-intent').WebviewService} [params.webviewIntent] - webviewIntent that can be used to redirect the download to host Flagship app
 *
 * @returns {Promise<any>}
 */
export declare const downloadFile: ({ client, file, url, webviewIntent, driveId }: {
    client: CozyClient;
    file: import("../types").IOCozyFile;
    url?: string;
    driveId?: string;
    webviewIntent?: import('cozy-intent').WebviewService;
}) => Promise<any>;

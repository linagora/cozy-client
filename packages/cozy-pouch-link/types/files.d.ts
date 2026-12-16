export declare const TYPE_DIRECTORY = "directory";
export declare const TYPE_FILE = "file";
/**
 * @param {import('cozy-client').default} client - The cozy client
 * @param {string} id - The file id
 * @param {string} [driveId] - Optional shared-drive id to read the file from the drive scope
 */
export declare const queryFileById: (client: import('cozy-client').default, id: string, driveId?: string) => Promise<import("cozy-client/types/types").QueryState>;

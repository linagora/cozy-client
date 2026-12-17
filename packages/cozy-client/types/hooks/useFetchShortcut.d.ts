export type ShortcutDocument = {
    /**
     * - URL targeted by the shortcut
     */
    url: string;
    /**
     * - Metadata of the shortcut (target.app is the slug of the targeted application)
     */
    metadata?: {
        target?: {
            app?: string;
        };
    };
};
/**
 * An io.cozy.files.shortcuts document, with the attributes read by useFetchShortcut
 *
 * @typedef {object} ShortcutDocument
 * @property {string} url - URL targeted by the shortcut
 * @property {{ target?: { app?: string } }} [metadata] - Metadata of the shortcut (target.app is the slug of the targeted application)
 */
/**
 * Fetch a shortcut and the icon to display for it.
 *
 * @param {import('../CozyClient').default} client - A CozyClient instance
 * @param {string} id - The shortcut file id
 * @param {string} [driveId] - Id of the shared drive the shortcut belongs to
 */
declare const useFetchShortcut: (client: import('../CozyClient').default, id: string, driveId?: string) => {
    shortcutInfos: any;
    shortcutImg: any;
    fetchStatus: string;
};
export default useFetchShortcut;

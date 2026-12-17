export type AppInMaintenance = import("../types").CozyClientDocument & {
    slug: string;
};
/**
 * An app of the registry which is in maintenance, as stored by the io.cozy.apps_registry/maintenance query
 *
 * @typedef {import("../types").CozyClientDocument & { slug: string }} AppInMaintenance
 */
/**
 * Returns all apps in maintenance
 *
 * @returns {AppInMaintenance[]} An array with all apps in maintenance
 */
declare const useAppsInMaintenance: () => AppInMaintenance[];
export default useAppsInMaintenance;

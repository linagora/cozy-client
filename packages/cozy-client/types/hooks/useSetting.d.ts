/**
 * Query the cozy-app settings corresponding to the given slug and
 * return:
 * - the values corresponding to the given `keys`
 * - the `save()` method that can be used to edit the setting's value
 * - the query that manages the state during the fetching of the setting
 * - the mutation that manages the state during the saving of the setting
 *
 * @template {string} T
 *
 * @param {string} slug - the cozy-app's slug containing the setting (special cases are: 'instance' for global settings and 'passwords' for bitwarden settings)
 * @param {T[]} keys - The name of the setting to retrieve
 * @returns {import("../types").UseSettingsReturnValue<T>}
 */
export declare const useSettings: <T extends string>(slug: string, keys: T[]) => import("../types").UseSettingsReturnValue<T>;

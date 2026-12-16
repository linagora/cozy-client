import useQuery from './useQuery'
import { Q } from '../queries/dsl'
import CozyClient from '../CozyClient'

const DEFAULT_CACHE_TIMEOUT_QUERIES = 10 * 60 * 1000 // 10 minutes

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
const useAppsInMaintenance = () => {
  const { data: appsInMaintenance } = useQuery(
    Q('io.cozy.apps_registry').getById('maintenance'),
    {
      as: 'io.cozy.apps_registry/maintenance',
      fetchPolicy: CozyClient.fetchPolicies.olderThan(
        DEFAULT_CACHE_TIMEOUT_QUERIES
      ),
      singleDocData: false
    }
  )

  return /** @type {AppInMaintenance[]} */ (appsInMaintenance || [])
}

export default useAppsInMaintenance

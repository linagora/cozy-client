import get from 'lodash/get'

import CozyClient from '../CozyClient'
import { makeStorageInfos } from '../models/instance'
import { Q } from '../queries/dsl'
import { hasQueryBeenLoaded } from '../utils'
import useClient from './useClient'
import useQuery from './useQuery'

/**
 * Retrieve intance info like context, uuid, disk usage etc
 *
 * @returns {import("../types").InstanceInfo}
 */
export const useInstanceInfo = () => {
  const instanceQuery = buildSettingsByIdQuery('io.cozy.settings.instance')
  const instanceResult = useQuery(
    instanceQuery.definition,
    instanceQuery.options
  )

  const contextQuery = buildSettingsByIdQuery('io.cozy.settings.context')
  const contextResult = useQuery(contextQuery.definition, contextQuery.options)

  const diskUsageQuery = buildSettingsByIdQuery('io.cozy.settings.disk-usage')
  const diskUsageResult = useQuery(
    diskUsageQuery.definition,
    diskUsageQuery.options
  )

  const personalUsage = usePersonalUsage(
    Boolean(contextResult.data?.quota_states?.enabled)
  )

  const usages = {
    diskUsage: { data: diskUsageResult.data },
    personalUsage: { data: personalUsage.data }
  }

  return {
    isLoaded:
      hasQueryBeenLoaded(instanceResult) !== null &&
      hasQueryBeenLoaded(contextResult) !== null &&
      hasQueryBeenLoaded(diskUsageResult) !== null &&
      personalUsage.isLoaded,
    instance: { data: instanceResult.data },
    context: { data: contextResult.data },
    ...usages,
    storage: makeStorageInfos(usages)
  }
}

/**
 * The stack answers 404 while the organization has no storage limit: it is not
 * an error to report, and the data of an earlier limit no longer applies.
 *
 * @param {boolean} enabled - Whether the context follows the quota states
 * @returns {{ isLoaded: boolean, data?: import("../types").PersonalUsageData }}
 */
const usePersonalUsage = enabled => {
  const client = useClient()
  const { definition, options } = buildSettingsByIdQuery(
    'io.cozy.settings.personal-usage'
  )
  const { data, lastUpdate, lastErrorUpdate, lastError } = useQuery(
    definition,
    {
      ...options,
      enabled,
      onError: error => {
        if (isNotFound(error)) return
        if (!client.options.onError) throw error
        client.options.onError(error)
      }
    }
  )

  if (!enabled) return { isLoaded: true }

  const hasNoLimit =
    isNotFound(lastError) && lastErrorUpdate >= (lastUpdate ?? 0)
  return {
    isLoaded: Boolean(lastUpdate || lastErrorUpdate),
    // The store merges a response over the previous one, which keeps a quota
    // that is now omitted. Only `attributes` is replaced as a whole.
    data:
      data && !hasNoLimit
        ? { ...data, quota: data.attributes?.quota }
        : undefined
  }
}

const isNotFound = error => get(error, 'status') === 404

const DEFAULT_CACHE_TIMEOUT_QUERIES = 9 * 60 * 1000

const buildSettingsByIdQuery = id => ({
  definition: Q('io.cozy.settings').getById(id),
  options: {
    as: `io.cozy.settings/${id}`,
    fetchPolicy: CozyClient.fetchPolicies.olderThan(
      DEFAULT_CACHE_TIMEOUT_QUERIES
    ),
    singleDocData: true
  }
})

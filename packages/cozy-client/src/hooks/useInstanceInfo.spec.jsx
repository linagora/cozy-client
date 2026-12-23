import { renderHook, act } from '@testing-library/react-hooks'

import CozyClient from '../CozyClient'
import CozyLink from '../links/CozyLink'
import { makeWrapper } from '../testing/utils'
import { useInstanceInfo } from './useInstanceInfo'

const CONTEXT_ID = 'io.cozy.settings.context'
const PERSONAL_USAGE_ID = 'io.cozy.settings.personal-usage'

const documents = {
  'io.cozy.settings.instance': { uuid: 'uuid-1' },
  [CONTEXT_ID]: { quota_states: { enabled: true } },
  'io.cozy.settings.disk-usage': { quota: '50000000000', used: '100' },
  [PERSONAL_USAGE_ID]: { quota: '400000000', used: '300' }
}

const httpError = status => Object.assign(new Error('Failed'), { status })

const setup = async (overrides = {}) => {
  const served = { ...documents, ...overrides }
  const request = jest.fn(async ({ id }) => {
    if (served[id] instanceof Error) throw served[id]
    return {
      data: {
        _id: id,
        _type: 'io.cozy.settings',
        attributes: served[id],
        ...served[id]
      }
    }
  })
  const link = new CozyLink(request)
  link.persistCozyData = jest.fn()
  const onError = jest.fn()
  const client = new CozyClient({ links: [link], onError })
  client.ensureStore()

  const { result } = renderHook(() => useInstanceInfo(), {
    wrapper: makeWrapper(client)
  })
  const first = result.current
  await act(async () => {
    await new Promise(resolve => setTimeout(resolve, 0))
  })

  // What a component mounted after the cache timeout does
  const refetch = id => {
    const { definition, options } = client.getQueryFromState(
      `io.cozy.settings/${id}`
    )
    return client.query(definition, { ...options, fetchPolicy: undefined })
  }

  return {
    first,
    result,
    served,
    onError,
    refetch,
    requestedIds: request.mock.calls.map(([{ id }]) => id)
  }
}

describe('useInstanceInfo', () => {
  it('should return the personal usage in a context that follows the quota states', async () => {
    const { first, result } = await setup()

    expect(first.isLoaded).toBe(false)
    expect(result.current.isLoaded).toBe(true)
    expect(result.current.personalUsage.data).toMatchObject({
      quota: '400000000',
      used: '300'
    })
    expect(result.current.diskUsage.data).toMatchObject({
      quota: '50000000000'
    })
    expect(result.current.storage.humanDiskQuota).toBe('0.40')
  })

  it.each([
    ['without quota states', {}],
    ['with the quota states off', { quota_states: { enabled: false } }]
  ])(
    'should not request the personal usage in a context %s',
    async (_, context) => {
      const { result, requestedIds } = await setup({ [CONTEXT_ID]: context })

      expect(requestedIds).not.toContain(PERSONAL_USAGE_ID)
      expect(result.current.isLoaded).toBe(true)
      expect(result.current.personalUsage.data).toBeFalsy()
    }
  )

  it('should have no personal usage and report no error when the organization has no limit', async () => {
    const { result, requestedIds, onError } = await setup({
      [PERSONAL_USAGE_ID]: httpError(404)
    })

    expect(requestedIds).toContain(PERSONAL_USAGE_ID)
    expect(result.current.isLoaded).toBe(true)
    expect(result.current.personalUsage.data).toBeFalsy()
    expect(result.current.diskUsage.data).toMatchObject({
      quota: '50000000000'
    })
    expect(result.current.storage.humanDiskQuota).toBe('50')
    expect(onError).not.toHaveBeenCalled()
  })

  it('should report the other errors', async () => {
    const error = httpError(502)
    const { result, onError } = await setup({ [PERSONAL_USAGE_ID]: error })

    expect(result.current.isLoaded).toBe(true)
    expect(onError).toHaveBeenCalledWith(error)
  })

  it('should stay loaded while the personal usage is requested again', async () => {
    const { result, refetch } = await setup({
      [PERSONAL_USAGE_ID]: httpError(404)
    })

    let refetched
    act(() => {
      refetched = refetch(PERSONAL_USAGE_ID)
    })

    expect(result.current.isLoaded).toBe(true)
    await act(() => refetched)
  })

  it('should drop the personal usage once the organization has no limit anymore', async () => {
    const { result, served, refetch } = await setup()

    served[PERSONAL_USAGE_ID] = httpError(404)
    await act(() => refetch(PERSONAL_USAGE_ID))

    expect(result.current.personalUsage.data).toBeFalsy()
  })

  it("should drop the quota once the member's limit is removed", async () => {
    const { result, served, refetch } = await setup()

    served[PERSONAL_USAGE_ID] = { used: '350' }
    await act(() => refetch(PERSONAL_USAGE_ID))

    expect(result.current.personalUsage.data.used).toBe('350')
    expect(result.current.personalUsage.data.quota).toBeUndefined()
  })

  it('should keep the last personal usage on another error', async () => {
    const { result, served, refetch } = await setup()

    served[PERSONAL_USAGE_ID] = httpError(502)
    await act(() => refetch(PERSONAL_USAGE_ID))

    expect(result.current.personalUsage.data).toMatchObject({
      quota: '400000000'
    })
  })

  it('should drop the personal usage once the context turns the quota states off', async () => {
    const { result, served, refetch } = await setup()

    served[CONTEXT_ID] = { quota_states: { enabled: false } }
    await act(() => refetch(CONTEXT_ID))

    expect(result.current.personalUsage.data).toBeFalsy()
  })
})

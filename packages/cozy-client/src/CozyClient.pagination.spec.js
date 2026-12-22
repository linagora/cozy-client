import CozyClient from './CozyClient'
import { Q } from './queries/dsl'
import { receiveQueryResult } from './store'

describe('query pagination during a refresh', () => {
  const setup = (backgroundFetching = true) => {
    const client = new CozyClient({ backgroundFetching })
    const query = Q('io.cozy.todos').limitBy(1)
    const documents = ['1', '2', '3'].map(_id => ({
      _id,
      _rev: '1-a',
      _type: 'io.cozy.todos'
    }))
    client.ensureQueryExists('todos', query)
    client.dispatch(
      receiveQueryResult('todos', {
        data: [documents[0]],
        next: true,
        bookmark: 'page2'
      })
    )
    const requests = []
    client.requestQuery = jest.fn(
      definition =>
        new Promise((resolve, reject) => {
          requests.push({ definition, resolve, reject })
        })
    )
    return { client, query, documents, requests }
  }

  it.each([
    [false, 'bookmark', 'before'],
    [false, 'bookmark', 'after'],
    [true, 'bookmark', 'before'],
    [true, 'bookmark', 'after'],
    [false, 'offset', 'before'],
    [false, 'offset', 'after'],
    [true, 'offset', 'before'],
    [true, 'offset', 'after']
  ])(
    'ignores old pages with backgroundFetching=%s and %s pagination resolving %s the refresh',
    async (backgroundFetching, pagination, order) => {
      const { client, query, documents, requests } = setup(backgroundFetching)
      const pageQuery =
        pagination === 'bookmark'
          ? query.offsetBookmark('page2')
          : query.offset(1)
      const oldPage = client.query(pageQuery, { as: 'todos' })
      const refresh = client.query(query, {
        as: 'todos',
        backgroundFetching: true
      })
      expect(requests).toHaveLength(2)

      const finishOldPage = async () => {
        requests[0].resolve({ data: [documents[2]], next: false })
        await oldPage
        expect(client.getQueryFromState('todos').data).toEqual([documents[0]])
        expect(client.getQueryFromState('todos').hasMore).toBe(true)
        expect(client.getDocumentFromState('io.cozy.todos', '3')).toBe(null)
      }
      if (order === 'before') {
        await finishOldPage()
      }
      requests[1].resolve({
        data: [documents[0]],
        next: true,
        bookmark: 'page2'
      })
      await refresh
      if (order === 'after') {
        await finishOldPage()
      }

      const nextPage = client.query(pageQuery, { as: 'todos' })
      requests[2].resolve({ data: [documents[1]], next: false })
      await nextPage
      expect(client.getQueryFromState('todos').data).toEqual(
        documents.slice(0, 2)
      )
      expect(client.getQueryFromState('todos').hasMore).toBe(false)
    }
  )

  it('does not reuse an old page request when the refreshed cursor is the same', async () => {
    const { client, query, documents, requests } = setup()
    const pageQuery = query.offsetBookmark('page2')
    const oldPage = client.query(pageQuery, { as: 'todos' })
    const refresh = client.query(query, { as: 'todos' })
    requests[1].resolve({ data: [documents[0]], next: true, bookmark: 'page2' })
    await refresh

    const newPage = client.query(pageQuery, { as: 'todos' })
    expect(requests).toHaveLength(3)
    requests[2].resolve({ data: [documents[1]], next: false })
    await newPage
    requests[0].resolve({ data: [documents[2]], next: true, bookmark: 'old' })
    await oldPage

    expect(client.getQueryFromState('todos').data).toEqual(
      documents.slice(0, 2)
    )
    expect(client.getQueryFromState('todos').hasMore).toBe(false)
  })

  it('ignores an obsolete page error without failing the refreshed query', async () => {
    const { client, query, documents, requests } = setup()
    const onError = jest.fn()
    const oldPage = client.query(query.offsetBookmark('page2'), {
      as: 'todos',
      onError
    })
    const refresh = client.query(query, { as: 'todos' })
    requests[1].resolve({ data: [documents[0]], next: false })
    await refresh
    requests[0].reject(new Error('obsolete request failed'))
    await oldPage

    expect(client.getQueryFromState('todos').fetchStatus).toBe('loaded')
    expect(client.getQueryFromState('todos').lastError).toBe(null)
    expect(onError).not.toHaveBeenCalled()
  })

  it('appends pages after a first background load on an empty store', async () => {
    const client = new CozyClient({ backgroundFetching: true })
    const query = Q('io.cozy.todos').limitBy(1)
    const pages = { page1: 'page2', page2: 'page3', page3: undefined }
    client.requestQuery = jest.fn(async definition => {
      const page = definition.bookmark || 'page1'
      return {
        data: [{ _id: page, _rev: '1-a', _type: 'io.cozy.todos' }],
        next: Boolean(pages[page]),
        bookmark: pages[page]
      }
    })

    await client.query(query, { as: 'todos' })
    await client.query(query.offsetBookmark('page2'), { as: 'todos' })
    await client.query(query.offsetBookmark('page3'), { as: 'todos' })

    const state = client.getQueryFromState('todos')
    expect(state.data.map(doc => doc._id)).toEqual(['page1', 'page2', 'page3'])
    expect(state.hasMore).toBe(false)
  })

  it('keeps a page requested during a background refresh out of the store', async () => {
    const { client, query, documents, requests } = setup()
    const refresh = client.query(query, { as: 'todos' })
    expect(client.getQueryFromState('todos').isFetching).toBe(true)

    const pageDuringRefresh = client.query(query.offsetBookmark('page2'), {
      as: 'todos'
    })
    requests[0].resolve({ data: [documents[0]], next: true, bookmark: 'page2' })
    await refresh
    requests[1].resolve({ data: [documents[2]], next: false })
    expect(await pageDuringRefresh).toEqual({
      data: [documents[2]],
      next: false
    })
    expect(client.getQueryFromState('todos').data).toEqual([documents[0]])

    const nextPage = client.query(query.offsetBookmark('page2'), {
      as: 'todos'
    })
    expect(requests).toHaveLength(3)
    requests[2].resolve({ data: [documents[1]], next: false })
    await nextPage

    expect(client.getQueryFromState('todos').data).toEqual(
      documents.slice(0, 2)
    )
  })

  it.each([true, false])(
    'returns every document from queryAll when a refresh overlaps it with client backgroundFetching=%s',
    async clientBackgroundFetching => {
      const { client, query, documents, requests } = setup(
        clientBackgroundFetching
      )
      const flush = () => new Promise(resolve => setTimeout(resolve, 0))
      const all = client.queryAll(query, { as: 'todos' })
      requests[0].resolve({
        data: [documents[0]],
        next: true,
        bookmark: 'page2'
      })
      await flush()
      const refresh = client.query(query, {
        as: 'todos',
        backgroundFetching: true
      })
      requests[1].resolve({
        data: [documents[1]],
        next: true,
        bookmark: 'page3'
      })
      await flush()
      requests[3].resolve({ data: [documents[2]], next: false })

      expect(await all).toEqual(documents)
      requests[2].resolve({
        data: [documents[0]],
        next: true,
        bookmark: 'page2'
      })
      await refresh
      expect(client.getQueryFromState('todos').data).toEqual([documents[0]])
    }
  )

  it('follows its own offset in queryAll when a refresh overlaps it', async () => {
    const { client, query, documents, requests } = setup()
    const flush = () => new Promise(resolve => setTimeout(resolve, 0))
    const all = client.queryAll(query, { as: 'todos' })
    requests[0].resolve({ data: [documents[0]], next: true })
    await flush()
    const refresh = client.query(query, { as: 'todos' })
    requests[1].resolve({ data: [documents[1]], next: true })
    await flush()
    expect(requests[3].definition.skip).toBe(2)
    requests[3].resolve({ data: [documents[2]], next: false })

    expect(await all).toEqual(documents)
    requests[2].resolve({ data: [documents[0]], next: true })
    await refresh
  })

  it('shares an identical page request while the query loads', async () => {
    const { client, query, documents, requests } = setup(false)
    const pageQuery = query.offsetBookmark('page2')
    const first = client.query(pageQuery, { as: 'todos' })
    const second = client.query(pageQuery, { as: 'todos' })
    expect(requests).toHaveLength(1)
    requests[0].resolve({ data: [documents[1]], next: false })

    expect(await second).toBe(await first)
    expect(client.getQueryFromState('todos').data).toEqual(
      documents.slice(0, 2)
    )
  })
})

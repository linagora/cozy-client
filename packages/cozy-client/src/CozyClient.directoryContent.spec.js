import CozyStackClient from '../../cozy-stack-client/src/CozyStackClient'
import CozyClient from './CozyClient'
import { Q } from './queries/dsl'
import { dispatchCreate, dispatchUpdate } from './store/realtime'

const FILES_DOCTYPE = 'io.cozy.files'
const NEXT_CURSOR = '["dir-id","file","child-2.txt"]'

const makeJsonApiFile = (id, attributes = {}) => ({
  type: FILES_DOCTYPE,
  id,
  attributes: {
    type: 'file',
    name: `${id}.txt`,
    dir_id: 'dir-id',
    ...attributes
  },
  meta: { rev: '1-a' },
  relationships: {}
})

const makeDirectoryResponse = (childIds, { next } = {}) => ({
  data: makeJsonApiFile('dir-id', { type: 'directory', dir_id: 'root-id' }),
  included: childIds.map(id => makeJsonApiFile(id)),
  links: next
    ? {
        next: `/files/dir-id?page%5Bcursor%5D=${encodeURIComponent(
          NEXT_CURSOR
        )}&page%5Blimit%5D=2`
      }
    : {}
})

const FIRST_PAGE = makeDirectoryResponse(['child-1', 'child-2'], { next: true })
const LAST_PAGE = makeDirectoryResponse(['child-3'])

const setup = () => {
  const stackClient = new CozyStackClient({ uri: 'https://alice.example' })
  const client = new CozyClient({ stackClient })
  const fetchJSON = jest.spyOn(stackClient, 'fetchJSON')
  return { client, fetchJSON }
}

const getIncludedIds = (client, queryId) =>
  client.getQueryFromState(queryId).included.map(doc => doc._id)

describe('directory content through a getById query', () => {
  it('keeps the children of a directory in the query state', async () => {
    const { client, fetchJSON } = setup()
    fetchJSON.mockResolvedValueOnce(FIRST_PAGE)

    await client.query(Q(FILES_DOCTYPE).getById('dir-id'), { as: 'dir' })

    const queryState = client.getQueryFromState('dir')
    expect(queryState.included).toEqual([
      expect.objectContaining({ _id: 'child-1', _type: FILES_DOCTYPE }),
      expect.objectContaining({ _id: 'child-2', _type: FILES_DOCTYPE })
    ])
    expect(queryState).toMatchObject({ hasMore: true, bookmark: NEXT_CURSOR })
  })

  it('fetches the next page of children with the bookmark', async () => {
    const { client, fetchJSON } = setup()
    fetchJSON.mockResolvedValueOnce(FIRST_PAGE)
    fetchJSON.mockResolvedValueOnce(LAST_PAGE)
    const definition = Q(FILES_DOCTYPE).getById('dir-id')
    await client.query(definition, { as: 'dir' })

    const { bookmark } = client.getQueryFromState('dir')
    await client.query(definition.offsetBookmark(bookmark), { as: 'dir' })

    expect(fetchJSON).toHaveBeenLastCalledWith(
      'GET',
      `/files/dir-id?page[cursor]=${encodeURIComponent(NEXT_CURSOR)}`
    )
    expect(getIncludedIds(client, 'dir')).toEqual([
      'child-1',
      'child-2',
      'child-3'
    ])
    expect(client.getQueryFromState('dir').hasMore).toBe(false)
  })

  it('paginates the children of a shared drive directory', async () => {
    const { client, fetchJSON } = setup()
    fetchJSON.mockResolvedValueOnce(FIRST_PAGE)
    fetchJSON.mockResolvedValueOnce(LAST_PAGE)
    const definition = Q(FILES_DOCTYPE)
      .getById('dir-id')
      .sharingById('drive-id')
    await client.query(definition, { as: 'drive-dir' })

    const { bookmark } = client.getQueryFromState('drive-dir')
    await client.query(definition.offsetBookmark(bookmark), {
      as: 'drive-dir'
    })

    expect(fetchJSON).toHaveBeenCalledWith(
      'GET',
      '/sharings/drives/drive-id/dir-id'
    )
    expect(fetchJSON).toHaveBeenLastCalledWith(
      'GET',
      `/sharings/drives/drive-id/dir-id?page[cursor]=${encodeURIComponent(
        NEXT_CURSOR
      )}`
    )
    expect(client.getQueryFromState('drive-dir').included).toEqual([
      expect.objectContaining({ _id: 'child-1', driveId: 'drive-id' }),
      expect.objectContaining({ _id: 'child-2', driveId: 'drive-id' }),
      expect.objectContaining({ _id: 'child-3', driveId: 'drive-id' })
    ])
  })

  it('follows the realtime changes of the children', async () => {
    const { client, fetchJSON } = setup()
    fetchJSON.mockResolvedValueOnce(LAST_PAGE)
    await client.query(Q(FILES_DOCTYPE).getById('dir-id'), { as: 'dir' })

    await dispatchUpdate(client, FILES_DOCTYPE, {
      _id: 'child-3',
      _rev: '2-b',
      type: 'file',
      name: 'renamed.txt',
      dir_id: 'dir-id'
    })
    await dispatchCreate(client, FILES_DOCTYPE, {
      _id: 'child-4',
      _rev: '1-a',
      type: 'file',
      name: 'new.txt',
      dir_id: 'dir-id'
    })

    expect(client.getQueryFromState('dir').included).toEqual([
      expect.objectContaining({ _id: 'child-3', name: 'renamed.txt' }),
      expect.objectContaining({ _id: 'child-4', name: 'new.txt' })
    ])
  })

  it('still resolves queryAll on a directory with its document', async () => {
    const { client, fetchJSON } = setup()
    fetchJSON.mockResolvedValueOnce(FIRST_PAGE)

    const result = await client.queryAll(Q(FILES_DOCTYPE).getById('dir-id'))

    expect(result).toEqual(expect.objectContaining({ _id: 'dir-id' }))
    expect(fetchJSON).toHaveBeenCalledTimes(1)
  })
})

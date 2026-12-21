import CozyStackClient from '../../cozy-stack-client/src/CozyStackClient'
import CozyClient from './CozyClient'
import { Q } from './queries/dsl'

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

const setup = () => {
  const stackClient = new CozyStackClient({ uri: 'https://alice.example' })
  const client = new CozyClient({ stackClient })
  const fetchJSON = jest.spyOn(stackClient, 'fetchJSON')
  return { client, fetchJSON }
}

describe('directory content through a getById query', () => {
  it('still resolves queryAll on a directory with its document', async () => {
    const { client, fetchJSON } = setup()
    fetchJSON.mockResolvedValueOnce(FIRST_PAGE)

    const result = await client.queryAll(Q(FILES_DOCTYPE).getById('dir-id'))

    expect(result).toEqual(expect.objectContaining({ _id: 'dir-id' }))
    expect(fetchJSON).toHaveBeenCalledTimes(1)
  })
})

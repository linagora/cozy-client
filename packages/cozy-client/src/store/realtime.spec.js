import CozyStackClient from '../../../cozy-stack-client/src/CozyStackClient'
import CozyClient from '../CozyClient'
import { Q } from '../queries/dsl'
import { getReferencedBy } from '../associations/helpers'
import { dispatchCreate, dispatchDelete, dispatchUpdate } from './realtime'

const FILES_DOCTYPE = 'io.cozy.files'
const SETTINGS_DOCTYPE = 'io.cozy.settings'
const TODOS_DOCTYPE = 'io.cozy.todos'
const ALBUM_REF = { id: 'album-id', type: 'io.cozy.photos.albums' }

const setup = () => {
  const stackClient = new CozyStackClient({ uri: 'https://ben.example' })
  const client = new CozyClient({ stackClient })
  client.ensureStore()
  const fetchJSON = jest.spyOn(stackClient, 'fetchJSON')
  return { client, fetchJSON }
}

// What GET /files/:id answers for a file in an album
const fileInAlbumJsonApi = {
  data: {
    type: FILES_DOCTYPE,
    id: 'file-id',
    attributes: {
      type: 'file',
      name: 'photo.jpg',
      dir_id: 'dir-id',
      path: '/Photos/photo.jpg',
      trashed: false
    },
    meta: { rev: '2-b' },
    relationships: {
      parent: {
        data: { id: 'dir-id', type: FILES_DOCTYPE },
        links: { related: '/files/dir-id' }
      },
      referenced_by: {
        data: [ALBUM_REF],
        links: { self: '/files/file-id/relationships/references' }
      }
    },
    links: { self: '/files/file-id' }
  }
}

// What the realtime sends: the CouchDB document, where the stack omits
// referenced_by once the file has no reference left
const fileOutOfAlbumCouchDB = {
  _id: 'file-id',
  _rev: '3-c',
  type: 'file',
  name: 'photo.jpg',
  dir_id: 'dir-id',
  trashed: false
}

const fetchFileInAlbum = async (client, fetchJSON) => {
  fetchJSON.mockResolvedValueOnce(fileInAlbumJsonApi)
  await client.query(Q(FILES_DOCTYPE).getById('file-id'), { as: 'file' })
}

const getFile = client => client.getDocumentFromState(FILES_DOCTYPE, 'file-id')

describe('realtime dispatch', () => {
  describe('revision ordering', () => {
    const seedTodo = async (client, fetchJSON) => {
      fetchJSON.mockResolvedValueOnce({
        data: { _id: 'todo-id', _rev: '3-c', label: 'Buy oat milk' }
      })
      await client.save({
        _id: 'todo-id',
        _rev: '2-b',
        _type: TODOS_DOCTYPE,
        label: 'Buy oat milk'
      })
    }

    it('ignores a realtime event older than the stored revision', async () => {
      const { client, fetchJSON } = setup()
      await seedTodo(client, fetchJSON)

      // The realtime event of revision 2 lands after the response of the
      // save that created revision 3
      await dispatchUpdate(client, TODOS_DOCTYPE, {
        _id: 'todo-id',
        _rev: '2-b',
        label: 'Buy milk'
      })

      const todo = client.getDocumentFromState(TODOS_DOCTYPE, 'todo-id')
      expect(todo).toMatchObject({ _rev: '3-c', label: 'Buy oat milk' })

      fetchJSON.mockResolvedValueOnce({
        data: { _id: 'todo-id', _rev: '4-d', label: 'Buy soy milk' }
      })
      await client.save({ ...todo, label: 'Buy soy milk' })
      expect(fetchJSON.mock.calls[1][2]).toMatchObject({ _rev: '3-c' })
    })

    it('applies a realtime event newer than the stored revision', async () => {
      const { client, fetchJSON } = setup()
      await seedTodo(client, fetchJSON)

      await dispatchUpdate(client, TODOS_DOCTYPE, {
        _id: 'todo-id',
        _rev: '4-d',
        label: 'Buy soy milk'
      })

      expect(
        client.getDocumentFromState(TODOS_DOCTYPE, 'todo-id')
      ).toMatchObject({ _rev: '4-d', label: 'Buy soy milk' })
    })

    it('ignores an event whose enhancement ends after a newer event', async () => {
      const { client } = setup()
      let releaseOlderEvent
      const enhanceDocFn = doc =>
        doc._rev === '2-b'
          ? new Promise(resolve => {
              releaseOlderEvent = () => resolve(doc)
            })
          : doc

      const olderEvent = dispatchUpdate(
        client,
        TODOS_DOCTYPE,
        { _id: 'todo-id', _rev: '2-b', label: 'Buy milk' },
        { enhanceDocFn }
      )
      await dispatchUpdate(
        client,
        TODOS_DOCTYPE,
        { _id: 'todo-id', _rev: '3-c', label: 'Buy oat milk' },
        { enhanceDocFn }
      )
      releaseOlderEvent()
      await olderEvent

      expect(
        client.getDocumentFromState(TODOS_DOCTYPE, 'todo-id')
      ).toMatchObject({ _rev: '3-c', label: 'Buy oat milk' })
    })

    it('applies a deletion whatever the stored revision', async () => {
      const { client, fetchJSON } = setup()
      await seedTodo(client, fetchJSON)

      await dispatchDelete(client, TODOS_DOCTYPE, {
        _id: 'todo-id',
        _rev: '2-b'
      })

      expect(client.getDocumentFromState(TODOS_DOCTYPE, 'todo-id')).toBe(null)
    })
  })

  describe('documents fetched through JSON:API', () => {
    const instanceJsonApi = {
      data: {
        type: SETTINGS_DOCTYPE,
        id: 'io.cozy.settings.instance',
        attributes: { locale: 'en', public_name: 'Ben', auth_mode: 'basic' },
        meta: { rev: '1-a' }
      }
    }

    it('saves the revision and attributes received through the realtime', async () => {
      const { client, fetchJSON } = setup()
      fetchJSON.mockResolvedValueOnce(instanceJsonApi)
      await client.query(
        Q(SETTINGS_DOCTYPE).getById('io.cozy.settings.instance'),
        { as: 'instance' }
      )

      await dispatchUpdate(client, SETTINGS_DOCTYPE, {
        _id: 'io.cozy.settings.instance',
        _rev: '2-b',
        locale: 'fr',
        public_name: 'Ben'
      })

      const instance = client.getDocumentFromState(
        SETTINGS_DOCTYPE,
        'io.cozy.settings.instance'
      )
      fetchJSON.mockResolvedValueOnce({
        data: { ...instanceJsonApi.data, meta: { rev: '3-c' } }
      })
      await client.save({ ...instance, public_name: 'Benjamin' })

      // The stack reads data.meta.rev and data.attributes: a stale revision
      // makes it answer 409, stale attributes revert the realtime change
      const [method, path, body] = fetchJSON.mock.calls[1]
      expect(method).toBe('PUT')
      expect(path).toBe('/settings/instance')
      expect(body.data.meta.rev).toBe('2-b')
      expect(body.data.attributes).toEqual({
        locale: 'fr',
        public_name: 'Ben',
        auth_mode: 'basic'
      })
    })

    it('leaves the documents without JSON:API fields in their shape', async () => {
      const { client } = setup()

      await dispatchCreate(client, TODOS_DOCTYPE, {
        _id: 'todo-id',
        _rev: '1-a',
        label: 'Buy milk'
      })

      expect(client.getDocumentFromState(TODOS_DOCTYPE, 'todo-id')).toEqual({
        _id: 'todo-id',
        id: 'todo-id',
        _type: TODOS_DOCTYPE,
        _rev: '1-a',
        label: 'Buy milk'
      })
    })

    it('points the parent relationship to the new folder of a moved file', async () => {
      const { client, fetchJSON } = setup()
      await fetchFileInAlbum(client, fetchJSON)

      await dispatchUpdate(client, FILES_DOCTYPE, {
        ...fileOutOfAlbumCouchDB,
        dir_id: 'other-dir-id',
        path: '/Other/photo.jpg'
      })

      expect(getFile(client).relationships.parent).toEqual({
        data: { id: 'other-dir-id', type: FILES_DOCTYPE }
      })
    })
  })

  describe('io.cozy.files references', () => {
    it('empties the references of a file fetched through JSON:API once the realtime says it has none', async () => {
      const { client, fetchJSON } = setup()
      await fetchFileInAlbum(client, fetchJSON)

      await dispatchUpdate(client, FILES_DOCTYPE, fileOutOfAlbumCouchDB)

      const file = getFile(client)
      expect(getReferencedBy(file, ALBUM_REF.type)).toEqual([])
      expect(file.referenced_by).toEqual([])
      expect(file.relationships.referenced_by).toEqual({
        data: [],
        links: { self: '/files/file-id/relationships/references' }
      })
      expect(file.relationships.parent).toEqual(
        fileInAlbumJsonApi.data.relationships.parent
      )
    })

    it('empties the references set by an earlier realtime event', async () => {
      const { client } = setup()
      await dispatchCreate(client, FILES_DOCTYPE, {
        ...fileOutOfAlbumCouchDB,
        _rev: '1-a',
        path: '/Photos/photo.jpg'
      })
      await dispatchUpdate(client, FILES_DOCTYPE, {
        ...fileOutOfAlbumCouchDB,
        _rev: '2-b',
        path: '/Photos/photo.jpg',
        referenced_by: [ALBUM_REF]
      })
      expect(getReferencedBy(getFile(client), ALBUM_REF.type)).toEqual([
        ALBUM_REF
      ])

      await dispatchUpdate(client, FILES_DOCTYPE, {
        ...fileOutOfAlbumCouchDB,
        path: '/Photos/photo.jpg'
      })

      const file = getFile(client)
      expect(file.referenced_by).toEqual([])
      expect(getReferencedBy(file, ALBUM_REF.type)).toEqual([])
    })
  })
})

import NotesCollection from './NotesCollection'
import CozyStackClient from './CozyStackClient'

describe('NotesCollection', () => {
  const setup = () => {
    const stackClient = new CozyStackClient()
    stackClient.uri = 'http://cozy.localhost'
    const collection = new NotesCollection(stackClient)

    return { stackClient, collection }
  }

  afterEach(() => {
    jest.resetAllMocks()
  })

  afterAll(() => {
    jest.restoreAllMocks()
  })

  describe('get', () => {
    const { stackClient, collection } = setup()

    it('should call the appropriate route', async () => {
      jest.spyOn(stackClient, 'fetchJSON').mockResolvedValue({
        data: [],
        links: {},
        meta: { count: 0 }
      })

      await collection.get('id123')
      expect(stackClient.fetchJSON).toHaveBeenCalledWith('GET', '/notes/id123')
    })

    it('should normalize document', async () => {
      jest.spyOn(stackClient, 'fetchJSON').mockResolvedValue({
        data: { _id: '1', attributes: { title: 'Test Note' } },
        links: {},
        meta: { count: 0 }
      })
      const result = await collection.get('id123')
      expect(result.data).toEqual({
        _id: '1',
        _type: 'io.cozy.notes',
        id: '1',
        title: 'Test Note',
        attributes: { title: 'Test Note' }
      })
    })
  })

  describe('all', () => {
    const { stackClient, collection } = setup()

    it('should call the appropriate route', async () => {
      jest.spyOn(stackClient, 'fetchJSON').mockResolvedValue({
        data: [],
        links: {},
        meta: { count: 0 }
      })

      await collection.all()
      expect(stackClient.fetchJSON).toHaveBeenCalledWith('GET', '/notes')
    })

    const notes = count =>
      Array.from({ length: count }, (_, i) => ({ _id: `${i}`, attributes: {} }))

    it('should paginate with the cursor of the stack', async () => {
      jest.spyOn(stackClient, 'fetchJSON').mockResolvedValue({
        data: notes(100),
        links: { next: '/notes?page[cursor]=cursor-2' },
        meta: { count: 100 }
      })

      const result = await collection.all({ bookmark: 'cursor-1' })
      expect(stackClient.fetchJSON).toHaveBeenCalledWith(
        'GET',
        '/notes?page[cursor]=cursor-1'
      )
      expect(result.next).toBe(true)
      expect(result.bookmark).toBe('cursor-2')
    })

    it('should tell there is no next page after a page that is not full', async () => {
      jest.spyOn(stackClient, 'fetchJSON').mockResolvedValue({
        data: notes(99),
        links: { next: '/notes?page[cursor]=cursor-3' },
        meta: { count: 99 }
      })

      const result = await collection.all({ bookmark: 'cursor-2' })
      expect(result.next).toBe(false)
    })

    it('should tell there is no next page without a next link', async () => {
      jest.spyOn(stackClient, 'fetchJSON').mockResolvedValue({
        data: notes(100),
        links: {},
        meta: { count: 100 }
      })

      const result = await collection.all()
      expect(result.next).toBe(false)
      expect(result.bookmark).toBeUndefined()
    })

    it('should normalize documents', async () => {
      jest.spyOn(stackClient, 'fetchJSON').mockResolvedValue({
        data: [{ _id: '1', attributes: { title: 'Test Note' } }],
        links: {},
        meta: { count: 0 }
      })
      const result = await collection.all()
      expect(result.data).toEqual([
        {
          _id: '1',
          _type: 'io.cozy.notes',
          id: '1',
          title: 'Test Note',
          attributes: { title: 'Test Note' }
        }
      ])
    })
  })

  describe('destroy', () => {
    const { stackClient, collection } = setup()

    const note = {
      _id: '1'
    }

    beforeEach(() => {
      jest.spyOn(stackClient, 'fetchJSON').mockResolvedValue({
        data: { ...note, trashed: true }
      })
    })

    it('should call the appropriate route', async () => {
      await collection.destroy({ _id: '1' })
      expect(stackClient.fetchJSON).toHaveBeenCalledWith('DELETE', '/files/1')
    })

    it('should add _deleted to the response', async () => {
      const result = await collection.destroy({ _id: '1' })
      expect(result.data._deleted).toBe(true)
    })
  })

  describe('fetchURL', () => {
    const { stackClient, collection } = setup()

    const note = {
      _id: '1'
    }

    beforeEach(() => {
      jest.spyOn(stackClient, 'fetchJSON').mockResolvedValue({
        data: {
          _id: note._id,
          type: 'io.cozy.notes.url',
          attributes: {
            note_id: '2',
            subdomain: 'flat',
            protocol: 'http',
            instance: 'alice.cozy.example',
            sharecode: '431431',
            public_name: 'Bob'
          }
        }
      })
    })

    it('should call the appropriate route', async () => {
      await collection.fetchURL({ _id: '1' })
      expect(stackClient.fetchJSON).toHaveBeenCalledWith('GET', '/notes/1/open')
    })

    it('should normalize the returned note url document', async () => {
      const result = await collection.fetchURL({ _id: '1' })
      expect(result.data).toEqual({
        _id: '1',
        type: 'io.cozy.notes.url',
        id: '1',
        _type: 'io.cozy.notes.url',
        note_id: '2',
        subdomain: 'flat',
        protocol: 'http',
        instance: 'alice.cozy.example',
        sharecode: '431431',
        public_name: 'Bob',
        attributes: {
          note_id: '2',
          subdomain: 'flat',
          protocol: 'http',
          instance: 'alice.cozy.example',
          sharecode: '431431',
          public_name: 'Bob'
        }
      })
    })
  })
})

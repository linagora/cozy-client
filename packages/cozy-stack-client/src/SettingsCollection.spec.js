import SettingsCollection, { normalizeSettings } from './SettingsCollection'
import CozyStackClient from './CozyStackClient'

describe('SettingsCollection', () => {
  const stackClient = new CozyStackClient()
  const collection = new SettingsCollection(stackClient)

  afterEach(() => {
    jest.resetAllMocks()
  })

  afterAll(() => {
    jest.restoreAllMocks()
  })

  describe('get', () => {
    it('should call the appropriate route', async () => {
      jest.spyOn(stackClient, 'fetchJSON').mockResolvedValue({
        data: {}
      })

      await collection.get('instance')
      expect(stackClient.fetchJSON).toHaveBeenCalledWith(
        'GET',
        '/settings/instance'
      )

      await collection.get('io.cozy.settings.instance')
      expect(stackClient.fetchJSON).toHaveBeenCalledWith(
        'GET',
        '/settings/instance'
      )

      await collection.get('disk-usage')
      expect(stackClient.fetchJSON).toHaveBeenCalledWith(
        'GET',
        '/settings/disk-usage'
      )

      await collection.get('io.cozy.settings.bitwarden')
      expect(stackClient.fetchJSON).toHaveBeenCalledWith(
        'GET',
        '/data/io.cozy.settings/io.cozy.settings.bitwarden'
      )
    })

    it('should format bitwarden id', async () => {
      jest.spyOn(stackClient, 'fetchJSON').mockResolvedValueOnce({
        type: 'io.cozy.settings',
        _id: 'io.cozy.settings.bitwarden'
      })
      const bitwardenResp = await collection.get('io.cozy.settings.bitwarden')
      expect(bitwardenResp.data.id).toBe('io.cozy.settings.bitwarden')
      expect(bitwardenResp.data._id).toBe('io.cozy.settings.bitwarden')
    })

    it('should format correctly the response', async () => {
      jest.spyOn(stackClient, 'fetchJSON').mockResolvedValueOnce({
        data: {
          type: 'io.cozy.settings',
          id: 'io.cozy.settings.disk-usage'
        }
      })
      const resp = await collection.get('disk-usage')
      expect(resp.data.id).toBe('io.cozy.settings.disk-usage')

      jest.spyOn(stackClient, 'fetchJSON').mockResolvedValueOnce({
        data: {
          0: { id: 'client-0' },
          1: { id: 'client-1' }
        }
      })
      const clientsResp = await collection.get('clients')
      expect(clientsResp.data.id).toBe('/settings/clients')
    })

    it('should throw server error', async () => {
      jest
        .spyOn(stackClient, 'fetchJSON')
        .mockRejectedValue(new Error('Some problem'))

      await expect(collection.get('whatever')).rejects.toThrow()
    })
  })

  describe('update', () => {
    it('should call the appropriate route', async () => {
      jest.spyOn(stackClient, 'fetchJSON').mockResolvedValue({
        data: {}
      })

      await collection.update({ _id: 'io.cozy.settings.instance' })
      expect(stackClient.fetchJSON).toHaveBeenCalledWith(
        'PUT',
        '/settings/instance',
        {
          data: {
            _id: 'io.cozy.settings.instance'
          }
        }
      )

      await collection.update({ _id: 'instance' })
      expect(stackClient.fetchJSON).toHaveBeenCalledWith(
        'PUT',
        '/data/io.cozy.settings/instance',
        { _id: 'instance' }
      )
    })
  })

  describe('notification preferences', () => {
    const mail = {
      frequency: 'daily',
      events: {
        'drive.item.opened': true,
        'drive.item.downloaded': false,
        'drive.file.updated': true,
        'drive.file.created': false,
        'drive.folder.created': false
      }
    }

    const makeResponse = meta => ({
      data: {
        type: 'io.cozy.settings',
        id: 'io.cozy.settings.notifications',
        meta,
        attributes: { mail },
        links: { self: '/settings/notifications' }
      }
    })

    const makeStoredDocument = attributes => ({
      ...normalizeSettings(makeResponse({}).data),
      cozyMetadata: { createdByApp: 'drive' },
      ...attributes
    })

    it('should read the revision from the meta', async () => {
      jest
        .spyOn(stackClient, 'fetchJSON')
        .mockResolvedValue(makeResponse({ rev: '1-abc' }))

      const { data } = await collection.get('io.cozy.settings.notifications')

      expect(stackClient.fetchJSON).toHaveBeenCalledWith(
        'GET',
        '/settings/notifications'
      )
      expect(data).toMatchObject({
        _id: 'io.cozy.settings.notifications',
        _type: 'io.cozy.settings',
        _rev: '1-abc',
        mail
      })
    })

    it('should clear a local revision when nothing was ever saved', async () => {
      jest.spyOn(stackClient, 'fetchJSON').mockResolvedValue(makeResponse({}))

      const { data } = await collection.get('io.cozy.settings.notifications')

      const mergedInStore = { _rev: '1-local', ...data }
      expect(mergedInStore._rev).toBeUndefined()
    })

    it('should do the first save on the dedicated route, without a revision', async () => {
      jest
        .spyOn(stackClient, 'fetchJSON')
        .mockResolvedValue(makeResponse({ rev: '1-abc' }))

      const { data } = await collection.create(makeStoredDocument())

      expect(stackClient.fetchJSON).toHaveBeenCalledTimes(1)
      expect(stackClient.fetchJSON).toHaveBeenCalledWith(
        'PUT',
        '/settings/notifications',
        {
          data: {
            type: 'io.cozy.settings',
            id: 'io.cozy.settings.notifications',
            meta: {},
            attributes: { mail }
          }
        }
      )
      expect(data._rev).toBe('1-abc')
    })

    it('should do the next saves on the dedicated route, with the last revision', async () => {
      jest
        .spyOn(stackClient, 'fetchJSON')
        .mockResolvedValue(makeResponse({ rev: '2-def' }))
      const newMail = { ...mail, frequency: 'weekly' }

      const { data } = await collection.update(
        makeStoredDocument({
          _rev: '1-abc',
          meta: { rev: '1-abc' },
          mail: newMail
        })
      )

      expect(stackClient.fetchJSON).toHaveBeenCalledTimes(1)
      expect(stackClient.fetchJSON).toHaveBeenCalledWith(
        'PUT',
        '/settings/notifications',
        {
          data: {
            type: 'io.cozy.settings',
            id: 'io.cozy.settings.notifications',
            meta: { rev: '1-abc' },
            attributes: { mail: newMail }
          }
        }
      )
      expect(data._rev).toBe('2-def')
    })

    it('should keep the data API for the creation of the other settings', async () => {
      jest.spyOn(stackClient, 'fetchJSON').mockResolvedValue({ data: {} })

      await collection.create({
        _id: 'io.cozy.settings.bitwarden',
        _type: 'io.cozy.settings',
        extension_installed: true
      })

      expect(stackClient.fetchJSON).toHaveBeenCalledWith(
        'PUT',
        '/data/io.cozy.settings/io.cozy.settings.bitwarden',
        { extension_installed: true }
      )
    })
  })

  describe('normalize a document', () => {
    it('should flatten attributes', () => {
      const resp = {
        attributes: {
          public_name: 'John'
        }
      }
      const normDoc = normalizeSettings(resp)
      expect(normDoc.public_name).toBe('John')
      expect(normDoc.attributes.public_name).toBe('John')
    })
  })
})

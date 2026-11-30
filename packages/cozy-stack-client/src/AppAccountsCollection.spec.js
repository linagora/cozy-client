import AppAccountsCollection from './AppAccountsCollection'
import CozyStackClient from './CozyStackClient'

describe('AppAccountsCollection', () => {
  const setup = response => {
    const stackClient = new CozyStackClient()
    jest.spyOn(stackClient, 'fetchJSON').mockResolvedValue(response)
    const collection = new AppAccountsCollection(stackClient)

    return { stackClient, collection }
  }

  it('lets a failed listing reach the caller instead of an empty list', async () => {
    const { stackClient, collection } = setup()
    stackClient.fetchJSON.mockRejectedValue(new Error('not_found'))

    await expect(collection.all()).rejects.toThrow('not_found')
  })

  it('creates an account from its name', async () => {
    const { stackClient, collection } = setup({
      data: {
        type: 'io.cozy.app_accounts',
        id: 'alice_c1',
        attributes: { name: 'Outlook', password: 'secret' }
      }
    })

    const { data, meta } = await collection.create({ name: 'Outlook' })

    expect(stackClient.fetchJSON).toHaveBeenCalledWith(
      'POST',
      '/settings/app-accounts',
      {
        data: { type: 'io.cozy.app_accounts', attributes: { name: 'Outlook' } }
      }
    )
    expect(data._id).toBe('alice_c1')
    expect(data).not.toHaveProperty('password')
    expect(meta.password).toBe('secret')
  })

  it('revokes an account by its id', async () => {
    const { stackClient, collection } = setup(null)

    await collection.destroy({ _id: 'alice_c1' })

    expect(stackClient.fetchJSON).toHaveBeenCalledWith(
      'DELETE',
      '/settings/app-accounts/alice_c1'
    )
  })
})

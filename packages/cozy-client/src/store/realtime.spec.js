import { dispatchCreate, dispatchUpdate, dispatchDelete } from './realtime'

describe('realtime document identity', () => {
  const doc = {
    _id: 'contact:42',
    _rev: '2-b',
    id: 'ext-123',
    _type: 'other',
    fullname: 'Alice'
  }

  it.each([
    ['dispatchCreate', dispatchCreate],
    ['dispatchUpdate', dispatchUpdate],
    ['dispatchDelete', dispatchDelete]
  ])('%s keys the document by _id', async (_name, dispatch) => {
    const client = { dispatch: jest.fn(), generateRandomId: () => 'r1' }
    await dispatch(client, 'io.cozy.contacts', doc)
    const data = client.dispatch.mock.calls[0][0].response.data
    expect(data.id).toBe('contact:42')
    expect(data._id).toBe('contact:42')
    expect(data._type).toBe('io.cozy.contacts')
    expect(data.fullname).toBe('Alice')
  })

  it('keeps the document own id when it has no _id', async () => {
    const client = { dispatch: jest.fn(), generateRandomId: () => 'r1' }
    await dispatchUpdate(client, 'io.cozy.contacts', { id: 'only-id' })
    const data = client.dispatch.mock.calls[0][0].response.data
    expect(data.id).toBe('only-id')
  })
})

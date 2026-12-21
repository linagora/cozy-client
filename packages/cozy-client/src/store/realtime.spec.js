import CozyStackClient from '../../../cozy-stack-client/src/CozyStackClient'
import CozyClient from '../CozyClient'
import { dispatchDelete, dispatchUpdate } from './realtime'

const TODOS_DOCTYPE = 'io.cozy.todos'

const setup = () => {
  const stackClient = new CozyStackClient({ uri: 'https://ben.example' })
  const client = new CozyClient({ stackClient })
  client.ensureStore()
  const fetchJSON = jest.spyOn(stackClient, 'fetchJSON')
  return { client, fetchJSON }
}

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
})

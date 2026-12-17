import { cancelable, stableStringify } from './utils'

describe('cancelable', () => {
  const setup = () => {
    let original, resolve, reject
    original = new Promise((_resolve, _reject) => {
      resolve = _resolve
      reject = _reject
    })
    const wrapped = cancelable(original)
    return { resolve, reject, wrapped }
  }

  it('should resolve with the result of the promise', done => {
    const { resolve, wrapped } = setup()
    expect.assertions(1)
    wrapped.then(res => {
      expect(res).toBe(5)
      done()
    })
    resolve(5)
  })

  it('should reject with the rejection of the promise', done => {
    jest.spyOn(console, 'log').mockImplementation()
    const error = 'normal-rejection-from-cancelable-test'
    const { reject, wrapped } = setup()
    expect.assertions(1)
    wrapped.catch(res => {
      expect(res).toBe(error)
      done()
    })
    reject(error)
  })

  it('should reject with canceled: true if canceled', done => {
    const { wrapped } = setup()
    expect.assertions(1)
    wrapped.catch(res => {
      expect(res).toEqual({ canceled: true })
      done()
    })
    wrapped.cancel()
  })
})

describe('stableStringify', () => {
  it('gives the same JSON whatever the order of the keys', () => {
    const a = {
      doctype: 'io.cozy.files',
      selector: { dir_id: '1', trashed: false }
    }
    const b = {
      selector: { trashed: false, dir_id: '1' },
      doctype: 'io.cozy.files'
    }

    expect(stableStringify(a)).toBe(stableStringify(b))
    expect(stableStringify(a)).toBe(
      '{"doctype":"io.cozy.files","selector":{"dir_id":"1","trashed":false}}'
    )
  })

  it('keeps the order of arrays and skips undefined values', () => {
    expect(
      stableStringify({
        sort: [{ name: 'asc' }, { date: 'desc' }],
        limit: undefined
      })
    ).toBe('{"sort":[{"name":"asc"},{"date":"desc"}]}')
  })

  it('serializes class instances and values with toJSON', () => {
    class Definition {
      constructor() {
        this.id = 'abc'
        this.date = new Date('2026-01-02T00:00:00.000Z')
      }
    }

    expect(stableStringify(new Definition())).toBe(
      '{"date":"2026-01-02T00:00:00.000Z","id":"abc"}'
    )
  })
})

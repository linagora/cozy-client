import { stringify } from './querystring'

describe('stringify', () => {
  it('leaves out undefined values and keeps false and empty ones', () => {
    expect(
      stringify({
        since: undefined,
        include_docs: false,
        limit: 0,
        filter: null
      })
    ).toBe('include_docs=false&limit=0&filter=')
  })

  it('escapes keys and values as RFC 3986 requires', () => {
    expect(stringify({ "a b!'()*": 'é&=/?#' })).toBe(
      'a%20b%21%27%28%29%2A=%C3%A9%26%3D%2F%3F%23'
    )
  })

  it('writes nested arrays and objects with brackets', () => {
    expect(stringify({ a: ['x', { b: 1 }], c: { d: [] } })).toBe(
      'a%5B0%5D=x&a%5B1%5D%5Bb%5D=1'
    )
  })

  it('writes dates as ISO strings', () => {
    expect(stringify({ since: new Date('2024-01-01T00:00:00.000Z') })).toBe(
      'since=2024-01-01T00%3A00%3A00.000Z'
    )
  })
})

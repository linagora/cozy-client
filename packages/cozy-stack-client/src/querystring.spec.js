import { buildURL } from './querystring'

describe('buildURL', () => {
  it('round-trips keys containing JSON special characters', () => {
    const keys = ['a","b', 'a\\b', 'line\nbreak', 'tab\tkey']
    const url = buildURL('/_all_docs', { keys })
    const params = new URL(url, 'https://example.org').searchParams

    expect(JSON.parse(params.get('keys'))).toEqual(keys)
  })

  it('keeps array delimiters and string coercion without quoting scalars', () => {
    expect(buildURL('/docs', { keys: [['a,b', 42]], q: 'a,b' })).toBe(
      '/docs?keys=[[%22a%2Cb%22,%2242%22]]&q=a%2Cb'
    )
  })
})

import { mergeDocument } from './mergeDocument'

describe('mergeDocument', () => {
  it('merges the objects of both documents key by key', () => {
    const target = { _id: '1', name: 'a', metadata: { width: 1, height: 2 } }
    const source = { name: 'b', metadata: { height: 3 }, size: 10 }

    expect(mergeDocument(target, source)).toEqual({
      _id: '1',
      name: 'b',
      metadata: { width: 1, height: 3 },
      size: 10
    })
  })

  it('replaces an array by the array of the source', () => {
    const target = { tags: ['a', 'b'], referenced_by: [{ id: '1' }] }
    const source = { tags: ['c'], referenced_by: [] }

    expect(mergeDocument(target, source)).toEqual({
      tags: ['c'],
      referenced_by: []
    })
  })

  it('replaces a value by a value of another kind', () => {
    const target = { a: { b: 1 }, c: 'text', d: ['x'], e: { f: 1 } }
    const source = { a: null, c: { g: 1 }, d: { h: 1 }, e: ['y'] }

    expect(mergeDocument(target, source)).toEqual(source)
  })

  it('keeps a key of the source whose value is undefined', () => {
    const result = mergeDocument({ a: 1 }, { a: undefined })

    expect(Object.prototype.hasOwnProperty.call(result, 'a')).toBe(true)
    expect(result.a).toBeUndefined()
  })

  it('shares no object nor array with its arguments', () => {
    const target = { kept: { a: [1] }, merged: { b: 1 } }
    const source = { merged: { c: { d: 1 } }, added: [{ e: 1 }] }

    const result = mergeDocument(target, source)

    expect(result).not.toBe(target)
    expect(result.kept).not.toBe(target.kept)
    expect(result.kept.a).not.toBe(target.kept.a)
    expect(result.merged.c).not.toBe(source.merged.c)
    expect(result.added).not.toBe(source.added)
    expect(result.added[0]).not.toBe(source.added[0])
  })

  it('keeps Date and RegExp values of the source as they are', () => {
    const date = new Date()
    const regexp = /a/

    const result = mergeDocument({ date: '2024-01-01' }, { date, regexp })

    expect(result.date).toBe(date)
    expect(result.regexp).toBe(regexp)
  })

  it('ignores the keys that could pollute a prototype', () => {
    const source = JSON.parse(
      '{"__proto__": {"polluted": true}, "constructor": {"prototype": {"polluted": true}}, "a": 1}'
    )

    const result = mergeDocument({ b: 2 }, source)

    expect(result).toEqual({ a: 1, b: 2 })
    expect({}.polluted).toBeUndefined()
    expect(result.polluted).toBeUndefined()
  })
})

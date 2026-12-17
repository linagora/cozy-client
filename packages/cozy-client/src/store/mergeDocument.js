// This follows the merge of @fastify/deepmerge, which the store used with an
// option replacing arrays, without its `typeof Buffer` check: it made the
// apps that polyfill Node's globals bundle the buffer package.

const isNotPrototypeKey = key =>
  key !== 'constructor' && key !== 'prototype' && key !== '__proto__'

const isMergeableObject = value =>
  typeof value === 'object' &&
  value !== null &&
  !(value instanceof RegExp) &&
  !(value instanceof Date)

const isPrimitive = value => typeof value !== 'object' || value === null

const isPrimitiveOrBuiltIn = value =>
  isPrimitive(value) || value instanceof RegExp || value instanceof Date

const cloneArray = value => {
  const result = new Array(value.length)
  for (let i = 0; i < value.length; i++) {
    result[i] = clone(value[i])
  }
  return result
}

const cloneObject = value => {
  const result = {}
  const keys = Object.keys(value)
  for (let i = 0; i < keys.length; i++) {
    const key = keys[i]
    if (isNotPrototypeKey(key)) {
      result[key] = clone(value[key])
    }
  }
  return result
}

const clone = value => {
  if (!isMergeableObject(value)) {
    return value
  }
  return Array.isArray(value) ? cloneArray(value) : cloneObject(value)
}

const mergeObject = (target, source) => {
  const result = {}
  const targetKeys = Object.keys(target)
  const sourceKeys = Object.keys(source)

  for (let i = 0; i < targetKeys.length; i++) {
    const key = targetKeys[i]
    if (isNotPrototypeKey(key) && sourceKeys.indexOf(key) === -1) {
      result[key] = clone(target[key])
    }
  }
  for (let i = 0; i < sourceKeys.length; i++) {
    const key = sourceKeys[i]
    if (!isNotPrototypeKey(key)) {
      continue
    }
    if (!(key in target)) {
      result[key] = clone(source[key])
    } else if (targetKeys.indexOf(key) !== -1) {
      result[key] = mergeDocument(target[key], source[key])
    }
  }
  return result
}

/**
 * Deeply merges a document received from the stack into the one in the store.
 *
 * The result shares no object nor array with its arguments. Objects are
 * merged key by key. Any other value of the source, an array included,
 * replaces the one of the target: we do not know how to apply a partial
 * update of an array, so the array of the new data is kept.
 *
 * @param {any} target - Document in the store
 * @param {any} source - Document received
 * @returns {any} Merged document
 */
export const mergeDocument = (target, source) => {
  if (isPrimitive(source)) {
    return source
  }
  if (
    isPrimitiveOrBuiltIn(target) ||
    Array.isArray(source) ||
    Array.isArray(target)
  ) {
    return clone(source)
  }
  return mergeObject(target, source)
}

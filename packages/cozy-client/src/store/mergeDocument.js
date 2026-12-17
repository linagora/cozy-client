const hasOwn = (object, key) =>
  Object.prototype.hasOwnProperty.call(object, key)

const isMergeableObject = value =>
  typeof value === 'object' &&
  value !== null &&
  !(value instanceof RegExp) &&
  !(value instanceof Date)

const isNotPrototypeKey = key =>
  key !== 'constructor' && key !== 'prototype' && key !== '__proto__'

const clone = value => {
  if (!isMergeableObject(value)) {
    return value
  }
  if (Array.isArray(value)) {
    return value.map(clone)
  }
  const result = {}
  for (const key of Object.keys(value)) {
    if (isNotPrototypeKey(key)) {
      result[key] = clone(value[key])
    }
  }
  return result
}

/**
 * Deeply merges a document received from the stack into the one in the store.
 *
 * The result is a new object that shares nothing with its arguments. Objects
 * are merged key by key. Any other value of the source, an array included,
 * replaces the one of the target: we do not know how to apply a partial update
 * of an array, so the array of the new data is kept.
 *
 * @param {any} target - Document in the store
 * @param {any} source - Document received
 * @returns {any} Merged document
 */
export const mergeDocument = (target, source) => {
  if (
    !isMergeableObject(source) ||
    !isMergeableObject(target) ||
    Array.isArray(source) ||
    Array.isArray(target)
  ) {
    return clone(source)
  }

  const result = {}
  for (const key of Object.keys(target)) {
    if (isNotPrototypeKey(key) && !hasOwn(source, key)) {
      result[key] = clone(target[key])
    }
  }
  for (const key of Object.keys(source)) {
    if (isNotPrototypeKey(key)) {
      result[key] = hasOwn(target, key)
        ? mergeDocument(target[key], source[key])
        : clone(source[key])
    }
  }
  return result
}

import pickBy from 'lodash/pickBy'

/**
 * Encode a value of any type into a URI search param compatible string with a specific treatment for arrays which will keep their brackets (they do not with standard `toString()` method).
 *
 * Examples:
 *
 *   encodeValues([['io.cozy.files', 'abcd1234'], '12345'])
 *   // → '[[%22io.cozy.files%22,%22abcd1234%22],%2212345%22]'
 *
 *   encodeValues([['io.cozy.files', 'abcd1234'], '12345'].toString(), true)
 *   // → '%22io.cozy.files%2Cabcd1234%2C12345%22'
 *
 *   encodeValues([['io.cozy.files', 'abcd1234'], '12345'].toString(), false)
 *   // → 'io.cozy.files%2Cabcd1234%2C12345'
 *
 *   encodeValues('[1234]')
 *   // → %5B1234%5D
 *
 * @function
 * @private
 */
const encodeValues = (values, fromArray = false) => {
  if (Array.isArray(values)) {
    return '[' + values.map(v => encodeValues(v, true)).join(',') + ']'
  }
  return fromArray
    ? encodeURIComponent(`"${values}"`)
    : encodeURIComponent(values)
}

/**
 * Encode an object as querystring, values are encoded as
 * URI components, keys are not.
 *
 * @function
 * @private
 */
export const encode = data => {
  return Object.entries(data)
    .map(([k, v]) => {
      const encodedValue = encodeValues(v)
      return `${k}=${encodedValue}`
    })
    .join('&')
}

// Like qs, escapes every character but the unreserved ones of RFC 3986,
// which encodeURIComponent leaves for these ones
const RFC3986_ESCAPES = {
  '!': '%21',
  "'": '%27',
  '(': '%28',
  ')': '%29',
  '*': '%2A'
}

const encodeComponent = value =>
  encodeURIComponent(value).replace(/[!'()*]/g, char => RFC3986_ESCAPES[char])

const flattenParam = (key, value) => {
  if (value === undefined || typeof value === 'function') {
    return []
  }
  if (value === null) {
    return [[key, '']]
  }
  if (value instanceof Date) {
    return [[key, value.toISOString()]]
  }
  if (typeof value === 'object') {
    return Object.keys(value).reduce(
      (params, subKey) =>
        params.concat(flattenParam(`${key}[${subKey}]`, value[subKey])),
      []
    )
  }
  return [[key, String(value)]]
}

/**
 * Encode an object as querystring as qs.stringify does with its default
 * options: undefined values are left out, null values are empty, nested
 * arrays and objects use brackets (`a[0]=b`, `a[b]=c`), and keys and values
 * are escaped as RFC 3986 requires.
 *
 * @function
 * @private
 */
export const stringify = data =>
  Object.keys(data)
    .reduce((params, key) => params.concat(flattenParam(key, data[key])), [])
    .map(([key, value]) => `${encodeComponent(key)}=${encodeComponent(value)}`)
    .join('&')

/**
 * Returns a URL from base url and a query parameter object.
 * Any undefined parameter is removed.
 *
 * @function
 * @private
 */
export const buildURL = (url, params) => {
  const qs = encode(pickBy(params))
  if (qs) {
    return `${url}?${qs}`
  } else {
    return url
  }
}

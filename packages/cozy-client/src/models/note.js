import { generateWebLink } from '../helpers'
import logger from '../logger'

/**
 * @typedef {Object} FetchURLOptions
 * @property {string} [pathname] - Pathname to use in the URL
 * @property {string} [driveId] - Shared drive ID used to fetch the URL
 * @property {string} [returnUrl] - Return URL to add in query string
 */

/**
 *
 * @param {string} notesAppUrl URL to the Notes App (https://notes.foo.mycozy.cloud)
 * @param {import('../types').CozyClientDocument} file io.cozy.files object
 */
export const generatePrivateUrl = (notesAppUrl, file, options = {}) => {
  const { returnUrl } = options
  const url = new URL(notesAppUrl)
  if (returnUrl) {
    url.searchParams.set('returnUrl', returnUrl)
  }
  url.hash = `#/n/${file.id}`
  return url.toString()
}
export const generateUrlForNote = (notesAppUrl, file) => {
  logger.warn(
    'generateUrlForNote is deprecated. Please use models.note.generatePrivateUrl instead'
  )
  return generatePrivateUrl(notesAppUrl, file)
}
/**
 * Fetch and build an URL to open a note.
 *
 * @param {import('../CozyClient').default} client CozyClient instance
 * @param {import('../types').CozyClientDocument} file io.cozy.file object
 * @param {FetchURLOptions} [options] Options
 * @returns {Promise<string>} url
 */
export const fetchURL = async (
  client,
  file,
  { pathname, driveId, returnUrl } = {}
) => {
  const {
    data: { note_id, subdomain, protocol, instance, sharecode, public_name }
  } = await client
    .getStackClient()
    .collection('io.cozy.notes', { driveId })
    .fetchURL({ _id: file.id })
  if (sharecode) {
    const searchParams = [['id', note_id]]
    searchParams.push(['sharecode', sharecode])

    if (public_name) {
      searchParams.push(['username', public_name])
    }

    if (returnUrl) {
      searchParams.push(['returnUrl', returnUrl])
    }

    return generateWebLink({
      cozyUrl: `${protocol}://${instance}`,
      searchParams,
      pathname: pathname ?? '/public/',
      slug: 'notes',
      subDomainType: subdomain
    })
  } else {
    return generateWebLink({
      cozyUrl: `${protocol}://${instance}`,
      pathname: pathname ?? '',
      slug: 'notes',
      subDomainType: subdomain,
      hash: `/n/${note_id}`
    })
  }
}

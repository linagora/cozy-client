import { spawnSync } from 'child_process'
import fs from 'fs'
import os from 'os'
import path from 'path'

// TypeScript 7 has no compiler API to call from JavaScript: the consumer is
// written to a file and checked by the compiler of the package
const tsc = path.join(
  path.dirname(require.resolve('typescript/package.json')),
  'bin/tsc'
)
const types = path.resolve(__dirname, '../types')

/**
 * Type checks a consumer of the published types
 *
 * @param {string} source - The content of the consumer
 * @returns {{ status: number, stdout: string }} The exit code and the errors of the compiler
 */
const check = source => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'cozy-client-types-'))
  try {
    fs.writeFileSync(path.join(directory, 'consumer.js'), source)
    const { status, stdout } = spawnSync(
      process.execPath,
      [
        tsc,
        '--allowJs',
        '--checkJs',
        '--noEmit',
        '--skipLibCheck',
        '--esModuleInterop',
        '--strict',
        'false',
        '--target',
        'es2018',
        '--module',
        'esnext',
        '--moduleResolution',
        'bundler',
        // The packages of the workspace are read as an application reads them
        // once installed
        '--preserveSymlinks',
        '--pretty',
        'false',
        'consumer.js'
      ],
      { cwd: directory, encoding: 'utf8' }
    )

    return { status, stdout }
  } finally {
    fs.rmSync(directory, { recursive: true, force: true })
  }
}

it('accepts supported create and mutate options in the published types', () => {
  const source = `
    import CozyClient from '${types}/CozyClient'
    import { Q } from '${types}/queries/dsl'
    import { dispatchCreate } from '${types}/store/realtime'

    const client = new CozyClient({})
    client.create('io.cozy.todos', {}, null, {
      updateQueries: {
        todos: (documents, response) => documents.concat(response.data)
      }
    })
    client.create('io.cozy.files', {}, null, { forceStack: true })
    client.create('io.cozy.files', {}, null, {
      driveId: 'shared-drive', forceLink: 'stack', as: 'create-directory'
    })
    client.create('io.cozy.todos', {})

    const mutation = {
      mutationType: 'CREATE_DOCUMENT',
      document: { _type: 'io.cozy.todos', title: 'A task' }
    }
    client.mutate(mutation)
    client.mutate(mutation, { driveId: 'shared-drive' })
    client.mutate(mutation, { forceLink: 'stack' })
    client.mutate(mutation, { forceStack: true })
    client.query(Q('io.cozy.files'), { driveId: 'shared-drive' })
    dispatchCreate(client, 'io.cozy.files', { _id: 'file-id', _rev: '1-created' }, { driveId: 'shared-drive' })
    // @ts-expect-error Query drive identifiers must be strings.
    client.query(Q('io.cozy.files'), { driveId: false })
    // @ts-expect-error Realtime drive identifiers must be strings.
    dispatchCreate(client, 'io.cozy.files', { _id: 'file-id', _rev: '1-created' }, { driveId: false })
    client.mutate(mutation, {
      as: 'create-task',
      update: document => document,
      updateQueries: {
        todos: (documents, response) => documents.concat(response.data)
      },
      options: {}
    })

    // @ts-expect-error Drive identifiers must be strings.
    client.mutate(mutation, { driveId: false })
    // @ts-expect-error Link names must be strings.
    client.mutate(mutation, { forceLink: false })
    // @ts-expect-error The legacy routing flag must be a boolean.
    client.mutate(mutation, { forceStack: 'stack' })
    // @ts-expect-error Each query updater must be a function.
    client.mutate(mutation, { updateQueries: { todos: 'invalid' } })

    // @ts-expect-error Drive identifiers must be strings.
    client.create('io.cozy.files', {}, null, { driveId: false })
    // @ts-expect-error Each query updater must be a function.
    client.create('io.cozy.todos', {}, null, { updateQueries: { todos: 'invalid' } })
  `
  const { status, stdout } = check(source)

  expect(stdout).toBe('')
  expect(status).toBe(0)
})

it('accepts functions in place of links in the published types', () => {
  const source = `
    import CozyClient from '${types}/CozyClient'
    import CozyLink from '${types}/links/CozyLink'
    import { MutationTypes } from '${types}/queries/dsl'

    const handler = (operation, options, result, forward) =>
      forward(operation, options, result)
    const client = new CozyClient({ links: [handler, new CozyLink()] })
    client.setLinks([handler])
    new CozyClient({ link: handler })
    // The links are returned as they were given
    client.links.find(link => link instanceof CozyLink)

    // @ts-expect-error A link is a link or a function.
    client.setLinks(['stack'])
    // @ts-expect-error A link is a link or a function.
    new CozyClient({ links: ['stack'] })

    /** @type {'CREATE_DOCUMENT'} */
    const createDocument = MutationTypes.CREATE_DOCUMENT
    // @ts-expect-error The mutation types are literals.
    /** @type {'UPDATE_DOCUMENT'} */ const updateDocument = MutationTypes.CREATE_DOCUMENT
  `
  const { status, stdout } = check(source)

  expect(stdout).toBe('')
  expect(status).toBe(0)
})

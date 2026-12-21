const path = require('path')

const distDir = path.join(__dirname, '..', 'dist')
const queriesModule = require(path.join(distDir, 'store', 'queries.js'))
const dsl = require(path.join(distDir, 'queries', 'dsl.js'))
const { defaultPerformanceApi } = require(path.join(
  distDir,
  'performances',
  'defaultPerformanceApi.js'
))

const siftPath = require.resolve('sift', {
  paths: [path.join(__dirname, '..')]
})
const siftModule = require(siftPath)
const sift = siftModule.default || siftModule

const queries = queriesModule.default
const { receiveQueryResult, updateData, getQueryFromSlice } = queriesModule
const { Q } = dsl

const DOCTYPE = 'io.cozy.files'
const N_DOCS = 10000
const N_GET_BY_ID = 1000
const N_SELECTOR = 200
const N_DIRS = 50

const makeFilesFixture = nDocs => {
  const docs = []
  const slice = {}
  for (let i = 0; i < nDocs; i++) {
    const _id = `file_${i}`
    const doc = {
      _id,
      id: _id,
      _type: DOCTYPE,
      _rev: `1-${i}`,
      type: 'file',
      name: `document-${i}.txt`,
      dir_id: `dir_${i % N_DIRS}`,
      class: 'text',
      size: 1024 + i,
      updated_at: '2024-01-01T00:00:00Z'
    }
    docs.push(doc)
    slice[_id] = doc
  }
  return { docs, documents: { [DOCTYPE]: slice } }
}

const makeQueryState = (id, definition, data) => ({
  id,
  definition,
  fetchStatus: 'loaded',
  isFetching: null,
  lastFetch: 1,
  lastUpdate: 1,
  hasMore: false,
  count: data.length,
  fetchedPagesCount: 1,
  data,
  options: null
})

const makeGetByIdHeavyState = () => {
  const state = {}
  for (let i = 0; i < N_GET_BY_ID; i++) {
    const docId = `file_${i}`
    const definition = Q(DOCTYPE).getById(docId)
    const queryId = `${DOCTYPE}/${docId}`
    state[queryId] = makeQueryState(queryId, definition, [docId])
  }
  for (let i = 0; i < N_SELECTOR; i++) {
    const definition = Q(DOCTYPE).where({
      dir_id: `dir_${i % N_DIRS}`,
      type: 'file',
      name: { $gt: null }
    })
    const queryId = `selector_${i}`
    state[queryId] = makeQueryState(queryId, definition, [])
  }
  return state
}

const makeDirectoryQuery = (dirId, children) => ({
  ...makeQueryState(`${DOCTYPE}/${dirId}`, Q(DOCTYPE).getById(dirId), [dirId]),
  included: children.map(doc => ({ _id: doc._id, _type: DOCTYPE }))
})

const makeDirectory = dirId => ({
  _id: dirId,
  id: dirId,
  _type: DOCTYPE,
  _rev: '1-a',
  type: 'directory',
  name: dirId,
  dir_id: 'io.cozy.files.root-dir'
})

const getSpecs = () => {
  const { docs, documents } = makeFilesFixture(N_DOCS)

  const heavyState = makeGetByIdHeavyState()
  const receiveAction = receiveQueryResult(null, { data: docs })
  const mixedDocs = docs.map((doc, index) => ({
    ...doc,
    ...(index % 3 ? { driveId: `drive-${index % 3}` } : {})
  }))
  const mixedAction = receiveQueryResult(null, { data: mixedDocs })
  const mixedState = Object.fromEntries(
    Object.entries(heavyState).map(([id, query], index) => [
      id,
      {
        ...query,
        definition:
          index % 3
            ? query.definition.sharingById(`drive-${index % 3}`)
            : query.definition
      }
    ])
  )
  const mixedDocuments = {
    [DOCTYPE]: Object.fromEntries(mixedDocs.map(doc => [doc._id, doc]))
  }

  const selectorDefinition = Q(DOCTYPE).where({
    dir_id: 'dir_7',
    type: 'file',
    name: { $gt: null }
  })
  const selectorQuery = makeQueryState('selector_bench', selectorDefinition, [])

  const directoryState = {
    ...heavyState,
    'io.cozy.files/dir_7': makeDirectoryQuery(
      'dir_7',
      docs.filter(doc => doc.dir_id === 'dir_7')
    )
  }
  const directoryDocuments = {
    [DOCTYPE]: { ...documents[DOCTYPE], dir_7: makeDirectory('dir_7') }
  }

  const bigDirectoryQueries = {
    'io.cozy.files/big_dir': makeDirectoryQuery('big_dir', docs)
  }
  const bigDirectoryDocuments = {
    [DOCTYPE]: { ...documents[DOCTYPE], big_dir: makeDirectory('big_dir') }
  }

  const siftSelector = sift({
    class: 'text',
    dir_id: 'dir_7',
    name: { $exists: true }
  })

  return [
    {
      name: 'store-queries:receiveQueryResult-getById-heavy',
      description:
        'queries() reducer applying a RECEIVE_QUERY_RESULT of 10k io.cozy.files ' +
        'against 1000 getById queries + 200 selector queries',
      warmup: 1,
      runs: 5,
      regressionThresholdPct: 25,
      run: () => {
        queries(
          defaultPerformanceApi,
          heavyState,
          receiveAction,
          documents,
          true
        )
      }
    },
    {
      name: 'store-queries:receiveQueryResult-mixed-drives',
      description:
        'queries() reducer applying 10k files from personal storage and two drives ' +
        'against 1000 getById queries + 200 selector queries across those scopes',
      warmup: 1,
      runs: 5,
      regressionThresholdPct: 25,
      run: () => {
        queries(
          defaultPerformanceApi,
          mixedState,
          mixedAction,
          mixedDocuments,
          true
        )
      }
    },
    {
      name: 'store-queries:receiveQueryResult-directory-children',
      description:
        'queries() reducer applying a RECEIVE_QUERY_RESULT of 10k io.cozy.files ' +
        'against the getById-heavy store plus a directory query that keeps ' +
        'its 200 children in included',
      warmup: 1,
      runs: 5,
      regressionThresholdPct: 25,
      run: () => {
        queries(
          defaultPerformanceApi,
          directoryState,
          receiveAction,
          directoryDocuments,
          true
        )
      }
    },
    {
      name: 'store-queries:getQueryFromSlice-directory-10k-children',
      description:
        'getQueryFromSlice() resolving the 10k included children of a ' +
        'directory query from the documents slice (run on every useQuery render)',
      warmup: 3,
      runs: 15,
      run: () => {
        getQueryFromSlice(
          bigDirectoryQueries,
          'io.cozy.files/big_dir',
          bigDirectoryDocuments
        )
      }
    },
    {
      name: 'store-queries:selector-eval-folder-listing',
      description:
        'updateData() evaluating a { dir_id, type, name: { $gt: null } } ' +
        'folder-listing selector over 10k documents (sift + $gtnull)',
      warmup: 3,
      runs: 15,
      run: () => {
        updateData(selectorQuery, docs, documents)
      }
    },
    {
      name: 'store-queries:sift-compiled-exec-10k',
      description:
        'Pure sift canary: execute a pre-compiled selector over 10k documents',
      warmup: 3,
      runs: 15,
      run: () => {
        let matched = 0
        for (let i = 0; i < docs.length; i++) {
          if (siftSelector(docs[i])) {
            matched++
          }
        }
        return matched
      }
    }
  ]
}

module.exports = { getSpecs }

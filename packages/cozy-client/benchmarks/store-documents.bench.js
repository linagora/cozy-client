const path = require('path')

const distDir = path.join(__dirname, '..', 'dist')
const { extractAndMergeDocument } = require(path.join(
  distDir,
  'store',
  'documents.js'
))

const DOCTYPE = 'io.cozy.files'
const N_DOCS = 10000

const makeFile = (i, rev) => ({
  _id: `file_${i}`,
  id: `file_${i}`,
  _type: DOCTYPE,
  _rev: `${rev}-${i}`,
  type: 'file',
  name: `document-${i}.jpg`,
  dir_id: `dir_${i % 50}`,
  class: 'image',
  size: 1024 + i,
  updated_at: `2024-01-0${rev}T00:00:00Z`,
  tags: ['a', 'b'],
  metadata: { width: 800, height: 600, datetime: '2024-01-01T00:00:00Z' },
  cozyMetadata: {
    updatedAt: `2024-01-0${rev}T00:00:00Z`,
    uploadedBy: { slug: 'drive' }
  },
  relationships: {
    referenced_by: {
      data: [{ id: `album_${i % 10}`, type: 'io.cozy.photos.albums' }]
    }
  },
  links: { tiny: `/files/${i}/tiny`, small: `/files/${i}/small` }
})

const getSpecs = () => {
  const state = {
    [DOCTYPE]: Object.fromEntries(
      Array.from({ length: N_DOCS }, (_, i) => [`file_${i}`, makeFile(i, 1)])
    )
  }
  const updatedDocs = Array.from({ length: N_DOCS }, (_, i) => makeFile(i, 2))

  return [
    {
      name: 'store-documents:merge-10k-updated-files',
      description:
        'extractAndMergeDocument() merging 10k updated io.cozy.files into a ' +
        'store holding their previous revision',
      warmup: 1,
      runs: 7,
      regressionThresholdPct: 25,
      run: () => {
        extractAndMergeDocument(updatedDocs, state)
      }
    }
  ]
}

module.exports = { getSpecs }

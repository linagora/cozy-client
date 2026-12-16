#!/usr/bin/env node

// Types the files of dist/. The declarations of a package are in types/, so
// an import of `<package>/dist/models/file` finds none. Each file of dist/
// gets a declaration next to it, which re-exports the one of types/.

const fs = require('fs')
const path = require('path')

const DECLARATION_EXT = '.d.ts'

const listDeclarations = dir =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const entryPath = path.join(dir, entry.name)
    if (entry.isDirectory()) return listDeclarations(entryPath)
    return entry.name.endsWith(DECLARATION_EXT) ? [entryPath] : []
  })

const isModule = source => /^(export|import)\b/m.test(source)

const hasDefaultExport = source => {
  if (/^export default\b/m.test(source)) return true
  const clauses = source.match(/^export \{[^}]*\}/gm) || []
  return clauses.some(clause =>
    clause
      .slice(clause.indexOf('{') + 1, -1)
      .split(',')
      .map(specifier => specifier.trim())
      .some(specifier => /(^| as )default$/.test(specifier))
  )
}

const writeStub = (declaration, { typesDir, distDir }) => {
  const source = fs.readFileSync(declaration, 'utf8')
  if (!isModule(source)) return false

  const stub = path.join(distDir, path.relative(typesDir, declaration))
  const target = path
    .relative(path.dirname(stub), declaration)
    .slice(0, -DECLARATION_EXT.length)
    .split(path.sep)
    .join('/')
  const lines = [`export * from '${target}'`]
  if (hasDefaultExport(source)) {
    lines.push(`export { default } from '${target}'`)
  }

  fs.mkdirSync(path.dirname(stub), { recursive: true })
  fs.writeFileSync(stub, lines.join('\n') + '\n')
  return true
}

/**
 * Writes in `distDir` a declaration for each declaration of `typesDir`
 *
 * @param {object} dirs - The directories of the package
 * @param {string} dirs.typesDir - The directory of the declarations
 * @param {string} dirs.distDir - The directory of the built files
 * @returns {number} The count of declarations written
 */
const writeDeclarationStubs = ({ typesDir, distDir }) =>
  listDeclarations(typesDir).filter(declaration =>
    writeStub(declaration, { typesDir, distDir })
  ).length

if (require.main === module) {
  const count = writeDeclarationStubs({ typesDir: 'types', distDir: 'dist' })
  console.log(`${count} declarations written to dist/`)
}

module.exports = { writeDeclarationStubs }

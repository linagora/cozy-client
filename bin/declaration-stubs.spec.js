const fs = require('fs')
const os = require('os')
const path = require('path')

const { writeDeclarationStubs } = require('./declaration-stubs')

describe('writeDeclarationStubs', () => {
  let root, typesDir, distDir

  const writeDeclaration = (name, source) => {
    const file = path.join(typesDir, name)
    fs.mkdirSync(path.dirname(file), { recursive: true })
    fs.writeFileSync(file, source)
  }

  const readStub = name => fs.readFileSync(path.join(distDir, name), 'utf8')

  beforeEach(() => {
    root = fs.mkdtempSync(path.join(os.tmpdir(), 'declaration-stubs-'))
    typesDir = path.join(root, 'types')
    distDir = path.join(root, 'dist')
    fs.mkdirSync(typesDir)
  })

  afterEach(() => {
    fs.rmSync(root, { recursive: true, force: true })
  })

  it('should re-export the named exports of a declaration', () => {
    writeDeclaration(
      'models/file.d.ts',
      'export function isFile(file: object): boolean;\n'
    )

    expect(writeDeclarationStubs({ typesDir, distDir })).toBe(1)
    expect(readStub('models/file.d.ts')).toBe(
      "export * from '../../types/models/file'\n"
    )
  })

  it('should re-export a default export', () => {
    writeDeclaration(
      'hooks/useClient.d.ts',
      'export default useClient;\ndeclare function useClient(): object;\n'
    )
    writeDeclaration('index.d.ts', 'export { default } from "./CozyClient";\n')
    writeDeclaration('store.d.ts', 'export { reducer as default, a };\n')

    writeDeclarationStubs({ typesDir, distDir })

    expect(readStub('hooks/useClient.d.ts')).toBe(
      "export * from '../../types/hooks/useClient'\nexport { default } from '../../types/hooks/useClient'\n"
    )
    expect(readStub('index.d.ts')).toBe(
      "export * from '../types/index'\nexport { default } from '../types/index'\n"
    )
    expect(readStub('store.d.ts')).toContain('export { default }')
  })

  it('should not take a default re-exported under a name as a default export', () => {
    writeDeclaration(
      'index.d.ts',
      'export { default as Query } from "./Query";\n'
    )

    writeDeclarationStubs({ typesDir, distDir })

    expect(readStub('index.d.ts')).toBe("export * from '../types/index'\n")
  })

  it('should skip a declaration that is not a module', () => {
    writeDeclaration('globals.d.ts', 'declare const VERSION: string;\n')

    expect(writeDeclarationStubs({ typesDir, distDir })).toBe(0)
    expect(fs.existsSync(path.join(distDir, 'globals.d.ts'))).toBe(false)
  })
})

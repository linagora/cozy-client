/**
 * Router of the API documentation: names the pages as typedoc names
 * them in its HTML output, in one directory per kind
 * (`classes/CozyClient.md`, `modules/models.file.md`), where the router
 * of typedoc-plugin-markdown nests one directory per namespace.
 */
import { ReflectionKind } from 'typedoc'
import { MemberRouter } from 'typedoc-plugin-markdown'

class FlatRouter extends MemberRouter {
  getIdealBaseName(reflection) {
    const directory = reflection.kindOf(ReflectionKind.SomeModule)
      ? 'modules'
      : this.directories.get(reflection.kind)
    const names = []
    for (let current = reflection; !current.isProject(); current = current.parent) {
      names.unshift(current.name)
    }
    return `${directory}/${names.join('.')}`
  }
}

export function load(app) {
  app.renderer.defineRouter('flat', FlatRouter)
}

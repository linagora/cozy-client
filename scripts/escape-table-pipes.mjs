import fs from 'node:fs'
import path from 'node:path'

const splitCells = line => {
  const trimmed = line.trim()
  if (!trimmed.startsWith('|') || !trimmed.endsWith('|')) {
    return null
  }
  return trimmed
    .slice(1, -1)
    .split(/(?<!\\)\|/)
}

const escapeTableRows = contents => {
  const lines = contents.split('\n')
  let inTwoColumnTable = false
  for (let i = 0; i < lines.length; i++) {
    const cells = splitCells(lines[i])
    if (!cells) {
      inTwoColumnTable = false
      continue
    }
    if (!inTwoColumnTable) {
      inTwoColumnTable = cells.length === 2
      continue
    }
    if (cells.length > 2) {
      const line = lines[i]
      const firstPipe = line.indexOf('|')
      const secondPipe = line.indexOf('|', firstPipe + 1)
      const lastPipe = line.lastIndexOf('|')
      const firstCell = line.slice(firstPipe + 1, secondPipe)
      const typeCell = line
        .slice(secondPipe + 1, lastPipe)
        .replace(/(?<!\\)\|/g, '\\|')
      lines[i] = `|${firstCell}|${typeCell}|`
    }
  }
  return lines.join('\n')
}

const walk = dir => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      walk(full)
    } else if (entry.name.endsWith('.md')) {
      const contents = fs.readFileSync(full, 'utf8')
      const escaped = escapeTableRows(contents)
      if (escaped !== contents) {
        fs.writeFileSync(full, escaped)
      }
    }
  }
}

for (const dir of process.argv.slice(2)) {
  walk(dir)
}

import fs from 'node:fs'
import path from 'node:path'

const isEscaped = (line, index) => {
  let slashes = 0
  for (let i = index - 1; i >= 0 && line[i] === '\\'; i--) {
    slashes++
  }
  return slashes % 2 === 1
}

const findUnescapedPipe = (line, from = 0) => {
  for (let i = from; i < line.length; i++) {
    if (line[i] === '|' && !isEscaped(line, i)) {
      return i
    }
  }
  return -1
}

const findLastUnescapedPipe = line => {
  for (let i = line.length - 1; i >= 0; i--) {
    if (line[i] === '|' && !isEscaped(line, i)) {
      return i
    }
  }
  return -1
}

const splitCells = line => {
  const trimmed = line.trim()
  if (!trimmed.startsWith('|') || !trimmed.endsWith('|')) {
    return null
  }
  if (isEscaped(trimmed, trimmed.length - 1)) {
    return null
  }
  const cells = []
  let start = 1
  for (let i = 1; i < trimmed.length - 1; i++) {
    if (trimmed[i] === '|' && !isEscaped(trimmed, i)) {
      cells.push(trimmed.slice(start, i))
      start = i + 1
    }
  }
  cells.push(trimmed.slice(start, -1))
  return cells
}

const escapePipes = text => {
  let out = ''
  for (let i = 0; i < text.length; i++) {
    if (text[i] === '|' && !isEscaped(text, i)) {
      out += '\\|'
    } else {
      out += text[i]
    }
  }
  return out
}

const escapeTableRows = contents => {
  const lines = contents.split('\n')
  let inTwoColumnTable = false
  let fence = null
  for (let i = 0; i < lines.length; i++) {
    const fenceMatch = lines[i].match(/^ {0,3}(`{3,}|~{3,})/)
    if (fence) {
      if (
        fenceMatch &&
        fenceMatch[1][0] === fence[0] &&
        fenceMatch[1].length >= fence.length &&
        lines[i].slice(fenceMatch.index + fenceMatch[1].length).trim() === ''
      ) {
        fence = null
      }
      continue
    }
    if (fenceMatch) {
      fence = fenceMatch[1]
      inTwoColumnTable = false
      continue
    }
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
      const firstPipe = findUnescapedPipe(line)
      const secondPipe = findUnescapedPipe(line, firstPipe + 1)
      const lastPipe = findLastUnescapedPipe(line)
      const firstCell = line.slice(firstPipe + 1, secondPipe)
      const typeCell = escapePipes(line.slice(secondPipe + 1, lastPipe))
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

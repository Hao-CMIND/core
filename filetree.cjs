const fs = require('fs')
const path = require('path')

const root = process.argv[2] || process.cwd()

const MAX_FILES = Infinity

const INCLUDE_ROOT_FILES = false
const IGNORE_DIRS = new Set([
  'node_modules',
  '.git',
  '.vs',
  '.vscode',
  'bin',
  'obj',
  'build',
  'router',
  'public',
  'doc',
  'fetch',
  'scss',
  'origin',
  '.ai-handoff',
  'logs',
  'md',
  'dist',
  'assets',
  'pages',
  'data',
  'vue_dist',
  'react'
])

const lines = []

function printTree(dir, prefix = '') {
  let entries

  try {
    entries = fs.readdirSync(dir, { withFileTypes: true })
  } catch {
    return
  }

  const dirs = entries
    .filter(e => e.isDirectory() && !IGNORE_DIRS.has(e.name))
    .sort((a, b) => a.name.localeCompare(b.name))

  const isRoot = path.resolve(dir) === path.resolve(root)

  const files = entries
    .filter(e =>
      e.isFile() &&
      e.name !== 'filetree.md' &&
      (INCLUDE_ROOT_FILES || !isRoot)
    )
    .sort((a, b) => a.name.localeCompare(b.name))

  const visibleFiles = files //.slice(0, MAX_FILES)

  const items = [
    ...dirs.map(entry => ({ type: 'dir', entry })),
    ...visibleFiles.map(entry => ({ type: 'file', entry }))
  ]

  if (files.length > MAX_FILES) {
    items.push({
      type: 'more',
      count: files.length - MAX_FILES
    })
  }

  items.forEach((item, index) => {
    const isLast = index === items.length - 1
    const branch = isLast ? '└── ' : '├── '
    const nextPrefix = prefix + (isLast ? '    ' : '│   ')

    if (item.type === 'dir') {
      lines.push(`${prefix}${branch}${item.entry.name}/`)

      printTree(path.join(dir, item.entry.name), nextPrefix)
    }

    if (item.type === 'file') {
      lines.push(`${prefix}${branch}${item.entry.name}`)
    }

    if (item.type === 'more') {
      lines.push(`${prefix}${branch}... (${item.count} more files)`)
    }
  })
}

lines.push(`# Project Structure`)
lines.push('')
lines.push('```text')
lines.push(`${path.basename(root)}/`)

printTree(root)

lines.push('```')
lines.push('')

const output = path.join(root, 'filetree.md')

fs.writeFileSync(output, lines.join('\n'), 'utf8')

console.log(`已產生：${output}`)
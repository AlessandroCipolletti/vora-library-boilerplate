import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const pkgPath = path.join(root, 'packages/sdk/capabilities.json')
const docsPath = path.join(root, 'docs/agents/capabilities.json')

function canon(value) {
  if (Array.isArray(value)) return `[${value.map((item) => canon(item)).join(',')}]`
  if (value && typeof value === 'object') {
    return `{${Object.keys(value)
      .sort()
      .map((key) => `${JSON.stringify(key)}:${canon(value[key])}`)
      .join(',')}}`
  }
  return JSON.stringify(value)
}

const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'))
const docs = JSON.parse(readFileSync(docsPath, 'utf8'))

if (canon(pkg) !== canon(docs)) {
  console.error('capabilities.json mismatch: packages/sdk/capabilities.json and docs/agents/capabilities.json must stay identical.')
  process.exit(1)
}
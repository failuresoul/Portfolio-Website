// Lists every "TODO: ..." value left in src/data/*.json, one line per entry. Runs before each build.
// It only informs: the site hides these values, so they never stop the build.

import { readdir, readFile } from 'node:fs/promises'

const DATA = new URL('../src/data/', import.meta.url)

function findTodos(value, path = []) {
  if (typeof value === 'string') return value.startsWith('TODO') ? [path] : []
  if (value === null || typeof value !== 'object') return []
  return Object.entries(value).flatMap(([key, child]) => {
    const name = child?.id ?? child?.slug ?? child?.org ?? child?.title ?? key
    return findTodos(child, [...path, Array.isArray(value) ? name : key])
  })
}

try {
  const files = (await readdir(DATA)).filter((name) => name.endsWith('.json') && !/\.(generated|snapshot)\.json$/.test(name))
  let total = 0
  for (const file of files) {
    const entries = new Map()
    for (const path of findTodos(JSON.parse(await readFile(new URL(file, DATA), 'utf8')))) {
      total += 1
      // The last named part is the field; a number means an item of a plain list, such as authors
      const field = /^\d+$/.test(path.at(-1)) ? path.at(-2) : path.at(-1)
      const entry = path.slice(0, path.lastIndexOf(field)).join(' > ') || '(top level)'
      entries.set(entry, [...(entries.get(entry) ?? []), field])
    }
    for (const [entry, fields] of entries) console.warn(`[todo] ${file}: ${entry}: ${fields.join(', ')}`)
  }
  console.log(`[todo] ${total} TODO fields left in src/data`)
} catch (error) {
  console.warn(`[todo] Warning: could not check the data files (${error.message})`)
}

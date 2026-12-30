// Vite plugin: gives the app the data that scripts/fetch-*.mjs collected.

import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { readmeToHtml } from './readme.mjs'

const DATA = fileURLToPath(new URL('../src/data/', import.meta.url))

// Fresh data from the prebuild scripts if it is there and readable, otherwise the committed snapshot
export function readData(name, empty, directory = DATA) {
  for (const kind of ['generated', 'snapshot']) {
    try {
      return JSON.parse(readFileSync(path.join(directory, `${name}.${kind}.json`), 'utf8'))
    } catch {
      // Missing or damaged, try the next one
    }
  }
  return empty
}

// Provides the output of scripts/fetch-*.mjs to src/lib as modules. Each README is its own module, already
// converted to HTML, so a project page loads only the one it shows.
// No "#" in these names: in development they become URLs, and browsers drop everything after it.
const README = 'virtual:github-readme/'
const getRepos = () => readData('github', { repos: [] }).repos

const dataModules = {
  'virtual:github-data': () => {
    const repos = getRepos().map(({ name, homepage, stargazers_count, language, pushed_at, topics, languages, readme }) => ({
      name, homepage, stargazers_count, language, pushed_at, topics, languages, hasReadme: Boolean(readme),
    }))
    return `export default ${JSON.stringify({ repos })}`
  },
  'virtual:github-readmes': () => {
    const loaders = getRepos()
      .filter((repo) => repo.readme)
      .map(({ name }) => `${JSON.stringify(name.toLowerCase())}: () => import(${JSON.stringify(README + name)})`)
    return `export default { ${loaders.join(', ')} }`
  },
  'virtual:cp-data': () => `export default ${JSON.stringify(readData('cp', { profiles: [] }))}`,
}

export default function buildData() {
  return {
    name: 'build-data',
    resolveId: (id) => (id in dataModules || id.startsWith(README) ? `\0${id}` : undefined),
    load(id) {
      const name = id.slice(1)
      if (name in dataModules) return dataModules[name]()
      if (!name.startsWith(README)) return
      const repo = getRepos().find((item) => item.name === name.slice(README.length))
      return `export default ${JSON.stringify(readmeToHtml(repo.readme, repo.name))}`
    },
  }
}

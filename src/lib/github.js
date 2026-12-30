// GitHub data collected at build time by scripts/fetch-github.mjs.
// "virtual:github-data" and "virtual:github-readmes" are provided by scripts/build-data-plugin.mjs.
import data from 'virtual:github-data'
import readmes from 'virtual:github-readmes'

// All public repos, most recently pushed first
export function getRepos() {
  return [...data.repos].sort((a, b) => b.pushed_at.localeCompare(a.pushed_at))
}

// One repo by name (case does not matter), or undefined
export function getRepo(name) {
  return data.repos.find((repo) => repo.name.toLowerCase() === name.toLowerCase())
}

// README of a configured project as sanitized HTML, or undefined. Each one is a separate file, loaded on demand.
export async function getReadme(name) {
  const module = await readmes[name.toLowerCase()]?.()
  return module?.default
}

// Total bytes per language over all repos, largest first: [{ name, bytes }]
export function getLanguages() {
  const totals = {}
  for (const repo of data.repos) {
    for (const [name, bytes] of Object.entries(repo.languages)) {
      totals[name] = (totals[name] ?? 0) + bytes
    }
  }
  return Object.entries(totals)
    .map(([name, bytes]) => ({ name, bytes }))
    .sort((a, b) => b.bytes - a.bytes)
}

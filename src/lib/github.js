// GitHub data collected at build time by scripts/fetch-github.mjs.
// "virtual:github-data" and "virtual:github-readmes" are provided by the githubData plugin in vite.config.js.
import data from 'virtual:github-data'

// All public repos, most recently pushed first
export function getRepos() {
  return [...data.repos].sort((a, b) => b.pushed_at.localeCompare(a.pushed_at))
}

// One repo by name (case does not matter), or undefined
export function getRepo(name) {
  return data.repos.find((repo) => repo.name.toLowerCase() === name.toLowerCase())
}

// README of a configured project as markdown, or undefined. Loaded on demand because the texts are long.
export async function getReadme(name) {
  const { default: readmes } = await import('virtual:github-readmes')
  return readmes[name.toLowerCase()]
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

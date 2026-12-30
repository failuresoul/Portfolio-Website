// Fetches public GitHub data at build time and writes src/data/github.generated.json.
//   npm run data                  fetch, or fall back to the committed snapshot
//   npm run data -- --snapshot    also update src/data/github.snapshot.json when the fetch succeeds
// Always exits with code 0: a GitHub problem must never break the build.

import { readFile, writeFile } from 'node:fs/promises'
import { loadEnvFile } from 'node:process'
import { fileURLToPath } from 'node:url'

const USER = 'failuresoul'
const TIMEOUT_MS = 10_000
const PARALLEL_REQUESTS = 8

const pathTo = (file) => fileURLToPath(new URL(`../${file}`, import.meta.url))
const GENERATED = pathTo('src/data/github.generated.json')
const SNAPSHOT = pathTo('src/data/github.snapshot.json')
const PROJECTS = pathTo('src/data/projects.config.json')

try {
  loadEnvFile(pathTo('.env')) // same parser as node --env-file; variables that are already set win
} catch {
  // No .env file, for example on Netlify
}

const token = process.env.GITHUB_TOKEN?.trim()

async function api(path, { allowMissing = false, accept = 'application/vnd.github+json' } = {}) {
  const headers = { Accept: accept, 'X-GitHub-Api-Version': '2022-11-28' }
  if (token) headers.Authorization = `Bearer ${token}`
  const response = await fetch(`https://api.github.com${path}`, {
    headers,
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  if (allowMissing && response.status === 404) return null
  if (!response.ok) {
    const limited = response.headers.get('x-ratelimit-remaining') === '0'
    throw new Error(limited ? 'rate limit reached' : `HTTP ${response.status} for ${path}`)
  }
  return response
}

async function mapInParallel(items, task) {
  const results = []
  let next = 0
  const worker = async () => {
    while (next < items.length) {
      const index = next++
      results[index] = await task(items[index])
    }
  }
  await Promise.all(Array.from({ length: PARALLEL_REQUESTS }, worker))
  return results
}

async function fetchRepoList() {
  const repos = []
  for (let page = 1; ; page++) {
    const response = await api(`/users/${USER}/repos?type=owner&sort=pushed&per_page=100&page=${page}`)
    const batch = await response.json()
    repos.push(...batch)
    if (batch.length < 100) break
  }
  return repos.filter((repo) => !repo.private && !repo.fork && !repo.archived)
}

// Some READMEs list demo logins. Leave those sections out so they are not copied to this site.
function withoutCredentials(markdown) {
  let inCodeBlock = false
  let skippedLevel = 0
  return markdown
    .split('\n')
    .filter((line) => {
      if (/^\s*(```|~~~)/.test(line)) inCodeBlock = !inCodeBlock
      const heading = !inCodeBlock && /^(#{1,6})\s+(.*)/.exec(line)
      if (heading) {
        const level = heading[1].length
        if (/credentials/i.test(heading[2])) {
          if (!skippedLevel || level <= skippedLevel) skippedLevel = level
        } else if (level <= skippedLevel) {
          skippedLevel = 0
        }
      }
      return !skippedLevel
    })
    .join('\n')
}

async function fetchReadme(name) {
  // The raw file host does not count towards the API rate limit
  const raw = await fetch(`https://raw.githubusercontent.com/${USER}/${name}/HEAD/README.md`, {
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  if (raw.ok) return withoutCredentials(await raw.text())
  // The file may have another name, such as readme.md; the API finds it
  const response = await api(`/repos/${USER}/${name}/readme`, {
    allowMissing: true,
    accept: 'application/vnd.github.raw+json',
  })
  return response && withoutCredentials(await response.text())
}

// Repos named in projects.config.json; entries whose repo is still a TODO are returned separately
async function readProjectRepos() {
  const projects = JSON.parse(await readFile(PROJECTS, 'utf8'))
  const named = []
  const unset = []
  for (const project of projects) {
    for (const repo of [project.repo, ...(project.moreRepos ?? []).map((item) => item.repo)]) {
      if (!repo || repo.startsWith('TODO')) unset.push(project.slug)
      else named.push(repo)
    }
  }
  return { named, unset }
}

function warnAboutMissingRepos(repos, { named, unset }) {
  for (const slug of unset) console.warn(`[projects] Warning: "${slug}" has no repo name yet`)
  if (repos.length === 0) return // no GitHub data at all, so nothing can be checked
  const found = new Set(repos.map((repo) => repo.name.toLowerCase()))
  for (const name of named) {
    if (!found.has(name.toLowerCase())) {
      console.warn(`[projects] Warning: repo "${name}" was not found among the public repos of ${USER}`)
    }
  }
}

async function fetchAll(projectRepos) {
  const list = await fetchRepoList()
  const projectNames = new Set(projectRepos.named.map((name) => name.toLowerCase()))

  const repos = await mapInParallel(list, async (repo) => {
    const languages = await (await api(`/repos/${USER}/${repo.name}/languages`)).json()
    const readme = projectNames.has(repo.name.toLowerCase()) ? await fetchReadme(repo.name) : null
    return {
      name: repo.name,
      description: repo.description,
      topics: repo.topics ?? [],
      homepage: repo.homepage || null,
      stargazers_count: repo.stargazers_count,
      language: repo.language,
      pushed_at: repo.pushed_at,
      html_url: repo.html_url,
      languages,
      readme,
    }
  })
  return { fetched_at: new Date().toISOString(), repos }
}

async function readSnapshot() {
  try {
    return JSON.parse(await readFile(SNAPSHOT, 'utf8'))
  } catch {
    console.warn('[github] Warning: no usable snapshot, continuing without GitHub data')
    return { fetched_at: null, repos: [] }
  }
}

const save = (file, data) => writeFile(file, `${JSON.stringify(data, null, 2)}\n`)

async function main() {
  const projectRepos = await readProjectRepos()
  let data
  let source = 'fetched'
  try {
    data = await fetchAll(projectRepos)
  } catch (error) {
    const reason = error.cause?.code ?? error.message
    console.warn(`[github] Warning: could not fetch from GitHub (${reason}), using the snapshot`)
    data = await readSnapshot()
    source = 'fallback'
  }

  await save(GENERATED, data)
  if (source === 'fetched' && process.argv.includes('--snapshot')) await save(SNAPSHOT, data)

  warnAboutMissingRepos(data.repos, projectRepos)

  const readmes = data.repos.filter((repo) => repo.readme).length
  console.log(
    `[github] ${source}: ${data.repos.length} repos, ${readmes} READMEs, data from ${data.fetched_at ?? 'nowhere'}` +
      ` (token: ${token ? 'yes' : 'no'})`
  )
}

try {
  await main()
} catch (error) {
  console.warn(`[github] Warning: ${error.message}`)
}

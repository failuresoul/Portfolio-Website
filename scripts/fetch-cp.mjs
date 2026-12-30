// Fetches competitive programming numbers at build time and writes src/data/cp.generated.json.
//   npm run data:cp                  fetch, or fall back to the committed snapshot
//   npm run data:cp -- --snapshot    also update src/data/cp.snapshot.json
// Each platform falls back on its own. Always exits with code 0, so it never breaks the build.
// Only Codeforces and AtCoder Problems are documented APIs. LeetCode, CodeChef and VJudge can change without
// notice or block servers, so run the --snapshot command on your own computer now and then.

import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const TIMEOUT_MS = 20_000
const pathTo = (file) => fileURLToPath(new URL(`../src/data/${file}`, import.meta.url))
const GENERATED = pathTo('cp.generated.json')
const SNAPSHOT = pathTo('cp.snapshot.json')

async function get(url, options) {
  const response = await fetch(url, { ...options, signal: AbortSignal.timeout(TIMEOUT_MS) })
  if (!response.ok) throw new Error(`HTTP ${response.status} from ${new URL(url).host}`)
  return response
}

const getJson = async (url, options) => (await get(url, options)).json()

// Ratings are null on a platform without ratings; anything else must be a whole number
function check(profile) {
  if (!Number.isInteger(profile.solved)) throw new Error('unexpected solved count in the response')
  for (const key of ['rating', 'maxRating']) {
    if (profile[key] !== null && !Number.isInteger(profile[key])) throw new Error(`unexpected ${key} in the response`)
  }
  return profile
}

async function fetchCodeforces(handle) {
  const call = async (path) => {
    const body = await getJson(`https://codeforces.com/api/${path}`)
    if (body.status !== 'OK') throw new Error(body.comment ?? 'API error')
    return body.result
  }
  // One after the other: the API allows one request every two seconds
  const [user] = await call(`user.info?handles=${handle}`)
  const submissions = await call(`user.status?handle=${handle}`)
  const solved = new Set(
    submissions
      .filter((submission) => submission.verdict === 'OK')
      .map(({ problem }) => `${problem.contestId ?? problem.problemsetName}-${problem.index}`)
  )
  return { rating: user.rating, maxRating: user.maxRating, rank: user.rank, solved: solved.size }
}

async function fetchAtcoder(handle) {
  // AtCoder Problems has the solved count but no rating; the rating is in AtCoder's contest history
  const [accepted, history] = await Promise.all([
    getJson(`https://kenkoooo.com/atcoder/atcoder-api/v3/user/ac_rank?user=${handle}`),
    getJson(`https://atcoder.jp/users/${handle}/history/json`),
  ])
  const ratings = history.filter((contest) => contest.IsRated).map((contest) => contest.NewRating)
  return { rating: ratings.at(-1), maxRating: Math.max(...ratings), rank: null, solved: accepted.count }
}

async function fetchCodechef(handle) {
  const html = await (await get(`https://www.codechef.com/users/${handle}`)).text()
  const history = JSON.parse(/all_rating = (\[.*?\]);/s.exec(html)?.[1] ?? 'null')
  const solved = /Total Problems Solved:\s*(\d+)/.exec(html)?.[1]
  if (!history?.length || !solved) throw new Error('the profile page has changed')
  const ratings = history.map((contest) => Number(contest.rating))
  return { rating: ratings.at(-1), maxRating: Math.max(...ratings), rank: null, solved: Number(solved) }
}

async function fetchLeetcode(handle) {
  const query = `query ($user: String!) {
    matchedUser(username: $user) { submitStatsGlobal { acSubmissionNum { difficulty count } } }
    userContestRankingHistory(username: $user) { attended rating }
  }`
  const { data } = await getJson('https://leetcode.com/graphql', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Referer: 'https://leetcode.com' },
    body: JSON.stringify({ query, variables: { user: handle } }),
  })
  const accepted = data.matchedUser.submitStatsGlobal.acSubmissionNum
  const ratings = (data.userContestRankingHistory ?? [])
    .filter((contest) => contest.attended)
    .map((contest) => Math.round(contest.rating))
  return {
    rating: ratings.at(-1) ?? null,
    maxRating: ratings.length > 0 ? Math.max(...ratings) : null,
    rank: null,
    solved: accepted.find((item) => item.difficulty === 'All').count,
  }
}

async function fetchVjudge(handle) {
  // VJudge has no ratings, and its count covers problems from many judges. An unknown handle returns an HTML page, which fails to parse.
  const { acRecords } = await getJson(`https://vjudge.net/user/solveDetail/${handle}`)
  const solved = Object.values(acRecords).reduce((sum, problems) => sum + new Set(problems).size, 0)
  return { rating: null, maxRating: null, rank: null, solved }
}

const PLATFORMS = [
  {
    platform: 'Codeforces',
    handle: 'failure_soul',
    url: 'https://codeforces.com/profile/failure_soul',
    load: fetchCodeforces,
  },
  {
    platform: 'AtCoder',
    handle: 'failure_soul',
    url: 'https://atcoder.jp/users/failure_soul',
    load: fetchAtcoder,
  },
  {
    platform: 'CodeChef',
    handle: 'failure_soul',
    url: 'https://www.codechef.com/users/failure_soul',
    load: fetchCodechef,
  },
  {
    platform: 'LeetCode',
    handle: 'ajolbelai_absar',
    url: 'https://leetcode.com/u/ajolbelai_absar/',
    load: fetchLeetcode,
  },
  {
    platform: 'VJudge',
    handle: 'noob_shadik',
    url: 'https://vjudge.net/user/noob_shadik',
    load: fetchVjudge,
  },
]

async function readSnapshot() {
  try {
    return JSON.parse(await readFile(SNAPSHOT, 'utf8')).profiles
  } catch {
    return []
  }
}

async function main() {
  const snapshot = await readSnapshot()
  const profiles = await Promise.all(
    PLATFORMS.map(async ({ platform, handle, url, load }) => {
      if (!handle) {
        console.warn(`[cp] Warning: ${platform} has no handle yet, so it is left out`)
        return undefined
      }
      try {
        const numbers = check(await load(handle))
        console.log(`[cp] ${platform} fetched: rating ${numbers.rating ?? 'none'}, max ${numbers.maxRating ?? 'none'}, solved ${numbers.solved}`)
        return { platform, handle, url, ...numbers, fetchedAt: new Date().toISOString() }
      } catch (error) {
        const saved = snapshot.find((profile) => profile.platform === platform)
        const next = saved ? `using the snapshot from ${saved.fetchedAt}` : 'no snapshot, so it is left out'
        console.warn(`[cp] Warning: ${platform} failed (${error.cause?.code ?? error.message}), ${next}`)
        return saved
      }
    })
  )

  const json = `${JSON.stringify({ profiles: profiles.filter(Boolean) }, null, 2)}\n`
  await writeFile(GENERATED, json)
  if (process.argv.includes('--snapshot')) await writeFile(SNAPSHOT, json)
}

try {
  await main()
} catch (error) {
  console.warn(`[cp] Warning: ${error.message}`)
}

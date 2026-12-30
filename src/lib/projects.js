import config from '../data/projects.config.json'
import isFilled from '../data/isFilled'
import { getRepo } from './github'

const repoUrl = (name) => `https://github.com/failuresoul/${name}`

// Joins one config entry with its GitHub repo, which is undefined if it was not found.
// Anything set in the config wins.
export function mergeProject(entry, repo) {
  return {
    ...entry,
    links: { ...entry.links, demo: entry.links.demo ?? repo?.homepage ?? null },
    repoLinks: isFilled(entry.repo)
      ? [
          { label: entry.repoLabel ?? 'Code', url: repoUrl(entry.repo) },
          ...(entry.moreRepos ?? []).map(({ label, repo: name }) => ({ label, url: repoUrl(name) })),
        ]
      : [],
    language: repo?.language ?? null,
    topics: repo?.topics ?? [],
    hasReadme: repo?.hasReadme ?? false,
    stars: repo?.stargazers_count ?? null,
    updatedAt: repo?.pushed_at ?? null,
    // Entries without a description are kept in the list but not shown on the site
    draft: !isFilled(entry.oneLiner),
  }
}

const projects = config.map((entry) => mergeProject(entry, isFilled(entry.repo) ? getRepo(entry.repo) : undefined))

// Every project in config order, drafts included. scripts/fetch-github.mjs logs missing repos during the build.
export function getProjects() {
  return projects
}

export function getProject(slug) {
  return projects.find((project) => project.slug === slug)
}

// Projects to show on the site: featured ones first in config order, then the rest by latest update
export function getListedProjects() {
  const listed = projects.filter((project) => !project.draft)
  const byUpdate = (a, b) => (b.updatedAt ?? '').localeCompare(a.updatedAt ?? '')
  return [
    ...listed.filter((project) => project.featured),
    ...listed.filter((project) => !project.featured).sort(byUpdate),
  ]
}

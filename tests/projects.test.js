import { describe, expect, it } from 'vitest'
import { getListedProjects, getProject, getProjects, mergeProject } from '../src/lib/projects'

const entry = {
  slug: 'demo',
  repo: 'Demo',
  title: 'Demo',
  oneLiner: 'A demo project.',
  links: { demo: null, paper: null, video: null },
}
const repo = {
  name: 'Demo',
  homepage: 'https://from-github.example',
  language: 'Python',
  topics: ['ml'],
  stargazers_count: 3,
  pushed_at: '2026-09-01T00:00:00Z',
  hasReadme: true,
}

describe('mergeProject', () => {
  it('adds the GitHub data to the config entry', () => {
    expect(mergeProject(entry, repo)).toMatchObject({
      title: 'Demo',
      language: 'Python',
      updatedAt: '2026-09-01T00:00:00Z',
      stars: 3,
      hasReadme: true,
      links: { demo: 'https://from-github.example' },
    })
  })

  it('prefers the config over GitHub', () => {
    const custom = { ...entry, links: { ...entry.links, demo: 'https://from-config.example' } }
    expect(mergeProject(custom, repo).links.demo).toBe('https://from-config.example')
  })

  it('still works when the repo was not found on GitHub', () => {
    const project = mergeProject(entry, undefined)
    expect(project).toMatchObject({ title: 'Demo', language: null, updatedAt: null, hasReadme: false, draft: false })
    expect(project.repoLinks).toEqual([{ label: 'Code', url: 'https://github.com/failuresoul/Demo' }])
  })

  it('has no code link while the repo name is a TODO', () => {
    expect(mergeProject({ ...entry, repo: 'TODO: repo name' }, undefined).repoLinks).toEqual([])
  })

  it('marks an entry without a description as a draft', () => {
    expect(mergeProject({ ...entry, oneLiner: 'TODO: one sentence' }, repo).draft).toBe(true)
  })
})

describe('project lookup', () => {
  it('finds every configured project by its slug', () => {
    for (const project of getProjects()) expect(getProject(project.slug)).toBe(project)
  })

  it('returns undefined for an unknown slug', () => {
    expect(getProject('does-not-exist')).toBeUndefined()
  })

  it('uses each slug once', () => {
    const slugs = getProjects().map((project) => project.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('lists featured projects first and leaves out drafts', () => {
    const listed = getListedProjects()
    const firstOther = listed.findIndex((project) => !project.featured)
    expect(listed.every((project) => !project.draft)).toBe(true)
    expect(listed.slice(firstOther).some((project) => project.featured)).toBe(false)
  })
})

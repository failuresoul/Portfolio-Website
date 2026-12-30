import { createHash } from 'node:crypto'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { readData } from '../scripts/build-data-plugin.mjs'
import { readmeToHtml } from '../scripts/readme.mjs'

const readFile = (name) => readFileSync(new URL(`../${name}`, import.meta.url), 'utf8').replace(/\r\n/g, '\n')

describe('readData', () => {
  let directory
  const write = (kind, text) => writeFileSync(path.join(directory, `github.${kind}.json`), text)

  beforeEach(() => {
    directory = mkdtempSync(path.join(tmpdir(), 'data-'))
  })
  afterEach(() => rmSync(directory, { recursive: true }))

  it('prefers fresh data', () => {
    write('generated', '{"repos":["new"]}')
    write('snapshot', '{"repos":["old"]}')
    expect(readData('github', null, directory).repos).toEqual(['new'])
  })

  it('falls back to the snapshot when fresh data is missing or damaged', () => {
    write('snapshot', '{"repos":["old"]}')
    expect(readData('github', null, directory).repos).toEqual(['old'])
    write('generated', '{"repos":')
    expect(readData('github', null, directory).repos).toEqual(['old'])
  })

  it('returns the empty value when there is no data at all', () => {
    expect(readData('github', { repos: [] }, directory)).toEqual({ repos: [] })
  })
})

describe('readmeToHtml', () => {
  it('removes unsafe HTML', () => {
    const html = readmeToHtml(
      '<script>alert(1)</script><img src="x.png" onerror="alert(1)">\n\n[a](javascript:alert(1)) <iframe src="https://evil.example"></iframe>',
      'Demo'
    )
    expect(html).not.toMatch(/<script|onerror|javascript:|<iframe/)
  })

  it('has no style attributes, because the Content-Security-Policy blocks them', () => {
    const html = readmeToHtml('| a | b |\n|:-:|--:|\n| 1 | 2 |', 'Demo')
    expect(html).not.toContain('style=')
    expect(html).toContain('<td align="center">1</td>')
  })

  it('points relative links and images to GitHub', () => {
    const html = readmeToHtml('![shot](docs/a.png) [guide](docs/guide.md)', 'Demo')
    expect(html).toContain('src="https://raw.githubusercontent.com/failuresoul/Demo/HEAD/docs/a.png"')
    expect(html).toContain('href="https://github.com/failuresoul/Demo/blob/HEAD/docs/guide.md"')
  })
})

describe('netlify.toml', () => {
  // The browser blocks the theme script in index.html if its hash is not in the Content-Security-Policy
  it('allows the inline script of index.html', () => {
    const script = /<script>([\s\S]*?)<\/script>/.exec(readFile('index.html'))[1]
    const hash = createHash('sha256').update(script).digest('base64')
    expect(readFile('netlify.toml')).toContain(`'sha256-${hash}'`)
  })
})

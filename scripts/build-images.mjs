// Makes public/og.png (the picture shown when the site is shared) and public/apple-touch-icon.png.
// Run "npm run images" after changing the name, the introduction or favicon.svg, then commit the files.
// It runs only on your computer, not on Netlify, because it needs a browser.

import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { launchBrowser } from './browser.mjs'

const publicFile = (name) => fileURLToPath(new URL(`../public/${name}`, import.meta.url))
const resume = JSON.parse(await readFile(new URL('../src/data/resume.json', import.meta.url), 'utf8'))
const tokens = await readFile(new URL('../src/styles/tokens.css', import.meta.url), 'utf8')
const inter = await readFile(new URL('../src/assets/fonts/inter-latin.woff2', import.meta.url), 'base64')
const icon = await readFile(publicFile('favicon.svg'), 'utf8')

const escape = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;')

const ogHtml = `<!doctype html>
<html data-theme="light">
<style>
  @font-face { font-family: Inter; font-weight: 400 700; src: url(data:font/woff2;base64,${inter}) }
  ${tokens}
  body {
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    justify-content: center;
    width: 1200px;
    height: 630px;
    margin: 0;
    padding: 0 96px;
    border-left: 24px solid var(--color-accent);
    background: var(--color-bg);
    color: var(--color-text);
    font-family: var(--font-body);
  }
  h1 { margin: 0 0 28px; font-size: 84px; font-weight: 600; line-height: 1.1; letter-spacing: -0.02em; }
  p { margin: 0; color: var(--color-text-muted); font-size: 38px; line-height: 1.45; }
</style>
<h1>${escape(resume.name)}</h1>
<p>${escape(resume.home.intro)}</p>
</html>`

const iconHtml = `<!doctype html><style>body { margin: 0 } svg { display: block; width: 180px; height: 180px }</style>
${icon.replace(/ rx="\d+"/, '')}` // iOS rounds the corners itself

const browser = await launchBrowser()
try {
  for (const [name, html, width, height] of [
    ['og.png', ogHtml, 1200, 630],
    ['apple-touch-icon.png', iconHtml, 180, 180],
  ]) {
    const page = await browser.newPage({ viewport: { width, height } })
    await page.setContent(html, { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    await page.screenshot({ path: publicFile(name) })
    console.log(`[images] Saved public/${name} (${width}x${height})`)
  }
} finally {
  await browser.close()
}

// Prints /resume to public/Nurul_Absar_Shadik_CV.pdf. Run "npm run cv:pdf" after changing the data,
// then commit the PDF. It runs only on your computer, not on Netlify, because it needs a browser.

import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import { preview } from 'vite'

const MAX_PAGES = 2
const root = fileURLToPath(new URL('..', import.meta.url))
const { name, pdf } = JSON.parse(await readFile(new URL('../src/data/resume.json', import.meta.url), 'utf8'))

// Use Playwright's own browser if it is installed, otherwise Chrome or Edge
async function launch() {
  for (const channel of [undefined, 'chrome', 'msedge']) {
    try {
      return await chromium.launch({ channel })
    } catch {
      // Not installed, try the next one
    }
  }
  throw new Error('No browser found. Run: npx playwright install chromium')
}

const server = await preview({ root, logLevel: 'error', preview: { port: 4178, open: false } })
let browser
try {
  browser = await launch()
  const page = await browser.newPage({ colorScheme: 'light' })
  await page.goto(new URL('/resume', server.resolvedUrls.local[0]).href, { waitUntil: 'networkidle' })
  await page.getByRole('heading', { level: 1, name }).waitFor()
  await page.evaluate(() => document.fonts.ready)

  const file = await page.pdf({ preferCSSPageSize: true, tagged: true })
  const pages = file.toString('latin1').match(/\/Type\s*\/Page\b/g).length
  if (pages > MAX_PAGES) throw new Error(`The CV has ${pages} pages, the limit is ${MAX_PAGES}. The PDF was not saved.`)

  await writeFile(new URL(`../public${pdf}`, import.meta.url), file)
  console.log(`[cv] Saved public${pdf} (${pages} pages, ${Math.round(file.length / 1024)} KB)`)
} catch (error) {
  console.error(`[cv] ${error.message}`)
  process.exitCode = 1
} finally {
  await browser?.close()
  await server.close()
}

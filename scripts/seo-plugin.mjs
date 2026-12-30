// Vite plugin: writes one HTML file per route with its own title, description, canonical link and
// Open Graph tags, plus sitemap.xml and robots.txt. Without it, every route would send the tags of the
// home page to search engines and link previews, because they do not run the app.

import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import resume from '../src/data/resume.json' with { type: 'json' }
import { getPage, PAGES } from '../src/lib/pages.js'

const PLACEHOLDER = '<!-- page tags -->'

const escape = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// data-page marks the tags that change per route, see main.jsx
function pageTags(page, siteUrl) {
  const url = escape(siteUrl + page.path)
  const title = escape(page.title)
  const description = escape(page.description)
  return [
    `<title data-page>${title}</title>`,
    `<meta data-page name="description" content="${description}" />`,
    `<link data-page rel="canonical" href="${url}" />`,
    `<meta data-page property="og:title" content="${title}" />`,
    `<meta data-page property="og:description" content="${description}" />`,
    `<meta data-page property="og:url" content="${url}" />`,
  ].join('\n    ')
}

function sharedTags(siteUrl) {
  const image = escape(`${siteUrl}/og.png`)
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: resume.name,
    url: siteUrl,
    alumniOf: { '@type': 'CollegeOrUniversity', name: resume.education[0].school },
    sameAs: resume.home.links.filter((link) => ['github', 'linkedin'].includes(link.id)).map((link) => link.href),
    knowsAbout: resume.knowsAbout,
  }
  return [
    '<meta property="og:type" content="website" />',
    `<meta property="og:site_name" content="${escape(resume.name)}" />`,
    `<meta property="og:image" content="${image}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    `<meta property="og:image:alt" content="${escape(resume.name)}" />`,
    // X uses the og: tags for the title, description and image
    '<meta name="twitter:card" content="summary_large_image" />',
    `<script type="application/ld+json">${JSON.stringify(person).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ')
}

export default function seo(siteUrl) {
  let outDir

  return {
    name: 'seo',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
    },
    transformIndexHtml: {
      order: 'pre',
      handler(html, { originalUrl = '/' }) {
        const page = getPage(originalUrl.replace(/[?#].*$/, '').replace(/(.)\/$/, '$1')) ?? getPage('/')
        return html.replace(PLACEHOLDER, () => `${pageTags(page, siteUrl)}\n    ${sharedTags(siteUrl)}`)
      },
    },
    writeBundle: {
      sequential: true,
      async handler() {
        const homeTags = pageTags(getPage('/'), siteUrl)
        const html = await readFile(path.join(outDir, 'index.html'), 'utf8')
        if (!html.includes(homeTags)) throw new Error('The page tags were not found in index.html')

        for (const page of PAGES.filter((item) => item.path !== '/')) {
          // projects.html, not projects/index.html: Netlify then serves /projects without a redirect
          const file = path.join(outDir, `${page.path}.html`)
          await mkdir(path.dirname(file), { recursive: true })
          await writeFile(file, html.replace(homeTags, () => pageTags(page, siteUrl)))
        }

        const urls = PAGES.map((page) => `  <url><loc>${escape(siteUrl + page.path)}</loc></url>`).join('\n')
        await writeFile(
          path.join(outDir, 'sitemap.xml'),
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
        )
        await writeFile(path.join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`)
      },
    },
  }
}

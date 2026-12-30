import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Serves /styleguide in development. It uses the same index.html as the site, but swaps the
// entry script and links the new styles, so the old index.css is never loaded there.
function styleguide() {
  return {
    name: 'styleguide',
    apply: 'serve',
    transformIndexHtml: {
      order: 'pre',
      handler(html, { originalUrl = '' }) {
        if (!/^\/styleguide\/?(\?|$)/.test(originalUrl)) return html
        const styles = ['tokens', 'base']
          .map((name) => `<link rel="stylesheet" href="/src/styles/${name}.css" />`)
          .join('\n    ')
        return html
          .replace('/src/main.jsx', '/src/styleguide.jsx')
          .replace('</head>', `  ${styles}\n  </head>`)
      },
    },
  }
}

const dataFile = (name) => fileURLToPath(new URL(`./src/data/${name}`, import.meta.url))

// Provides the output of scripts/fetch-github.mjs to src/lib/github.js as two modules, so the long
// READMEs are only downloaded when a page needs them. A fresh clone has only the snapshot.
function githubData() {
  // No "#" in these names: in development they become URLs, and browsers drop everything after it
  const ids = ['virtual:github-data', 'virtual:github-readmes']
  return {
    name: 'github-data',
    resolveId: (id) => (ids.includes(id) ? `\0${id}` : undefined),
    load(id) {
      if (!ids.includes(id.slice(1))) return
      const file = [dataFile('github.generated.json'), dataFile('github.snapshot.json')].find(existsSync)
      const { repos } = file ? JSON.parse(readFileSync(file, 'utf8')) : { repos: [] }
      const data = id.endsWith('readmes')
        ? Object.fromEntries(repos.filter((repo) => repo.readme).map((repo) => [repo.name.toLowerCase(), repo.readme]))
        : { repos: repos.map(({ readme, ...repo }) => ({ ...repo, hasReadme: Boolean(readme) })) }
      return `export default ${JSON.stringify(data)}`
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), styleguide(), githubData()],
  define: {
    // Shown in the footer as "Last updated"
    __BUILD_DATE__: JSON.stringify(new Date().toISOString().slice(0, 10)),
  },
})

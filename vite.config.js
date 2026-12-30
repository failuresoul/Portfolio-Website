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

// Fresh data from the prebuild scripts if it exists, otherwise the committed snapshot
function readData(name, empty) {
  const file = [dataFile(`${name}.generated.json`), dataFile(`${name}.snapshot.json`)].find(existsSync)
  return file ? JSON.parse(readFileSync(file, 'utf8')) : empty
}

// Provides the output of scripts/fetch-*.mjs to src/lib as modules. The READMEs are a separate module,
// because they are long and only needed on project pages.
// No "#" in these names: in development they become URLs, and browsers drop everything after it.
const dataModules = {
  'virtual:github-data': () => ({
    repos: readData('github', { repos: [] }).repos.map(({ readme, ...repo }) => ({ ...repo, hasReadme: Boolean(readme) })),
  }),
  'virtual:github-readmes': () =>
    Object.fromEntries(
      readData('github', { repos: [] })
        .repos.filter((repo) => repo.readme)
        .map((repo) => [repo.name.toLowerCase(), repo.readme])
    ),
  'virtual:cp-data': () => readData('cp', { profiles: [] }),
}

function buildData() {
  return {
    name: 'build-data',
    resolveId: (id) => (id in dataModules ? `\0${id}` : undefined),
    load(id) {
      const read = dataModules[id.slice(1)]
      if (read) return `export default ${JSON.stringify(read())}`
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), styleguide(), buildData()],
  define: {
    // Shown in the footer as "Last updated"
    __BUILD_DATE__: JSON.stringify(new Date().toISOString().slice(0, 10)),
  },
})

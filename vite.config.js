import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import buildData from './scripts/build-data-plugin.mjs'
import seo from './scripts/seo-plugin.mjs'

// Serves /styleguide in development. It uses the same index.html as the site, but swaps the
// entry script and links the global styles directly, so there is no flash of unstyled content.
function styleguide() {
  return {
    name: 'styleguide',
    apply: 'serve',
    transformIndexHtml: {
      order: 'pre',
      handler(html, { originalUrl = '' }) {
        if (!/^\/styleguide\/?(\?|$)/.test(originalUrl)) return html
        const styles = ['fonts', 'tokens', 'base']
          .map((name) => `<link rel="stylesheet" href="/src/styles/${name}.css" />`)
          .join('\n    ')
        return html
          .replace('/src/main.jsx', '/src/styleguide.jsx')
          .replace('</head>', `  ${styles}\n  </head>`)
      },
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Only SITE_URL is read from .env, so the GitHub token can never end up in the site
  const env = loadEnv(mode, import.meta.dirname, 'SITE_URL')
  const siteUrl = (env.SITE_URL || 'https://shadikwebsite.netlify.app').replace(/\/+$/, '')

  return {
    plugins: [react(), styleguide(), buildData(), seo(siteUrl)],
    define: {
      // Shown in the footer as "Last updated"
      __BUILD_DATE__: JSON.stringify(new Date().toISOString().slice(0, 10)),
      __SITE_URL__: JSON.stringify(siteUrl),
    },
    test: {
      include: ['tests/**/*.test.js'],
    },
  }
})

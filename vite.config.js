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

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), styleguide()],
  define: {
    // Shown in the footer as "Last updated"
    __BUILD_DATE__: JSON.stringify(new Date().toISOString().slice(0, 10)),
  },
})

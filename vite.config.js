import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'

// Swaps <!-- drawing: name --> in a page for src/drawings/name.svg. The drawings
// go into the page itself so that site.css can colour and move them.
const drawings = {
  name: 'drawings',
  transformIndexHtml: {
    order: 'pre',
    handler: (html) => html.replace(/<!-- drawing: ([a-z0-9-]+) -->/g, (_, name) =>
      readFileSync(new URL(`./src/drawings/${name}.svg`, import.meta.url), 'utf8').trim()),
  },
}

export default defineConfig({
  appType: 'mpa',
  plugins: [drawings],
  build: {
    rollupOptions: {
      input: ['src/analytics.js', 'index.html', 'lessons/index.html', 'recall-quiz/index.html', 'recall-starters/index.html', 'simulations/index.html'],
      output: {
        entryFileNames: ({ facadeModuleId }) =>
          facadeModuleId?.endsWith('/src/analytics.js') ? 'analytics.js' : 'assets/[name]-[hash].js',
      },
    },
  },
})

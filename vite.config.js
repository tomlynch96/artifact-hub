import { defineConfig } from 'vite'

export default defineConfig({
  appType: 'mpa',
  build: {
    rollupOptions: {
      input: ['index.html', 'recall-starters/index.html', 'simulations/index.html'],
    },
  },
})

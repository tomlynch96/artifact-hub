// Counts page visits with Vercel Web Analytics. Built to /analytics.js, a fixed
// address, so the simulations in public/ can load it as well as the main pages.
import { inject } from '@vercel/analytics'

inject(
  { mode: import.meta.env.DEV ? 'development' : 'production' },
  import.meta.env.VITE_VERCEL_OBSERVABILITY_CLIENT_CONFIG,
)

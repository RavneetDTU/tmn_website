import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://translateme.network',
  output: 'static',
  redirects: {
    '/data-catalog': {
      status: 301,
      destination: '/data-api#catalog',
    },
  },
});

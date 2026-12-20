import { defineConfig } from 'astro/config';

// GitHub Pages project site: https://shaha01.github.io/demo-portfolio/
// When the repository is renamed to "shaha01.github.io", delete the `base` line (and set SITE.base to '').
export default defineConfig({
  site: 'https://shaha01.github.io',
  base: '/demo-portfolio',
  build: { inlineStylesheets: 'auto' },
  vite: { build: { chunkSizeWarningLimit: 1000 } },
});

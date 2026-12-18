// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages: SITE is the Pages origin, BASE the repo path ("/" for a custom domain or a user site).
export default defineConfig({
  site: process.env.SITE ?? 'https://suhasbhandari-pm.github.io',
  base: process.env.BASE ?? '/portfolio-site',
  trailingSlash: 'ignore',
});

import { defineConfig } from 'astro/config';
import { createRequire } from 'node:module';
import process from 'node:process';
import { pathToFileURL } from 'node:url';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const siteUrl = process.env.PUBLIC_SITE_URL || 'https://seeuglobalexim.com';
const require = createRequire(import.meta.url);

/**
 * Fallback for strict pnpm layouts (e.g. pnpm 11+ ignoring `.npmrc` `public-hoist-pattern`)
 * where Astro's bundled `dist/chunks/sharp_*.mjs` cannot resolve `sharp` from the project root.
 */
function resolvePnpmSharp() {
  return {
    name: 'resolve-pnpm-sharp',
    apply: 'build',
    enforce: 'pre',
    resolveId(source, _importer, options) {
      if (source !== 'sharp' || !options?.ssr) return null;
      try {
        require.resolve('sharp');
        return null;
      } catch {
        const astroPkg = require.resolve('astro/package.json');
        const sharpEntry = createRequire(astroPkg).resolve('sharp');
        return { id: pathToFileURL(sharpEntry).href, external: true };
      }
    },
  };
}

export default defineConfig({
  site: siteUrl,
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  vite: {
    plugins: [resolvePnpmSharp(), tailwindcss()],
    build: {
      cssMinify: true,
    },
  },
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp',
    },
  },
});

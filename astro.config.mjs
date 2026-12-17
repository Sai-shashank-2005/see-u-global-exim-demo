import { defineConfig } from 'astro/config';
import { createRequire } from 'node:module';
import process from 'node:process';
import { pathToFileURL } from 'node:url';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const siteUrl = process.env.PUBLIC_SITE_URL || 'https://seeuglobalexim.com';
const require = createRequire(import.meta.url);

/**
 * Always resolve `sharp` from Astro's dependency tree to a concrete `file://` URL during SSR builds.
 * Relying on bare `import("sharp")` fails under strict pnpm layouts, and checking `require.resolve('sharp')`
 * first is unsafe because pnpm v9 sets `NODE_PATH` (which CJS `require.resolve` uses, while Node ESM ignores).
 */
function resolvePnpmSharp() {
  return {
    name: 'resolve-pnpm-sharp',
    apply: 'build',
    enforce: 'pre',
    resolveId(source, _importer, options) {
      if (source !== 'sharp' || !options?.ssr) return null;
      const astroPkg = require.resolve('astro/package.json');
      let sharpEntry;
      try {
        sharpEntry = createRequire(astroPkg).resolve('sharp');
      } catch {
        sharpEntry = require.resolve('sharp');
      }
      return { id: pathToFileURL(sharpEntry).href, external: true };
    },
  };
}

export default defineConfig({
  site: siteUrl,
  output: 'static',
  trailingSlash: 'ignore',
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },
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

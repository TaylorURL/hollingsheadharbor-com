import { readFileSync, writeFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { SITE_ROUTES } from './src/constants/seo/SEOConstants.js';
import { SITE_ORIGIN } from './src/constants/companies/CompanyConstants.js';

const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'));

/* Writes public/sitemap.xml from SITE_ROUTES, not the file tree, so an unmounted page
   never gets listed. It goes in public/ so the committed file is what crawlers get. */
function sitemapPlugin() {
  return {
    name: 'hollingshead-sitemap',
    apply: 'build',
    buildStart() {
      const entries = SITE_ROUTES.map(
        (route) => `  <url>\n    <loc>${SITE_ORIGIN}${route}</loc>\n  </url>`
      ).join('\n');

      writeFileSync(
        new URL('./public/sitemap.xml', import.meta.url),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`
      );
    },
  };
}

/* Preloads the home chunk so the browser fetches it alongside the main bundle, not after.
   The name has a hash, so it is read from the bundle; keep the path below matched to HomeView. */
function preloadHomeChunk() {
  return {
    name: 'hollingshead-preload-home',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        const chunk = Object.values(ctx.bundle ?? {}).find(
          (file) => file.type === 'chunk' && file.facadeModuleId?.endsWith('/views/home/HomeView.jsx')
        );
        if (!chunk) return [];
        return [
          {
            tag: 'link',
            attrs: { rel: 'modulepreload', crossorigin: true, href: `/${chunk.fileName}` },
            injectTo: 'head',
          },
        ];
      },
    },
  };
}

export default defineConfig({
  plugins: [react(), sitemapPlugin(), preloadHomeChunk()],
  // The footer rail shows this version, read from package.json.
  define: {
    __BUILD_VERSION__: JSON.stringify(pkg.version),
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
  },
  build: {
    // The default target is older than any browser that visits, and adds polyfills.
    target: 'es2022',
    rollupOptions: {
      output: {
        // Libraries change less than pages, so they get their own cached chunk. Matching
        // node_modules also catches deep imports like react-dom/client.
        manualChunks(id) {
          if (id.includes('node_modules')) return 'vendor';
          return undefined;
        },
      },
    },
  },
});

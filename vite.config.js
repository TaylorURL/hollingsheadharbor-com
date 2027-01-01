import { readFileSync, writeFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { prerenderPages } from './scripts/PrerenderService.js';
import { SITE_ROUTES } from './src/constants/seo/SEOConstants.js';
import { SITE_ORIGIN } from './src/constants/companies/CompanyConstants.js';

const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'));

// The footer rail shows this version, read from package.json.
const define = { __BUILD_VERSION__: JSON.stringify(pkg.version) };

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

// The chunk each page needs, by path; home is in the main bundle. Keep it matched to PAGES in src/services/loading/PageLoadService.js.
const PAGE_MODULES = {
  '/about': 'about/AboutView',
  '/equipment': 'equipment/EquipmentView',
  '/careers': 'careers/CareersView',
  '/contact': 'contact/ContactView',
  '/privacy-policy': 'legal/PrivacyPolicyView',
  '/terms': 'legal/TermsView',
};

// A picture in a page's first screen, with the srcset and sizes its <img> uses.
const PAGE_PICTURES = {
  '/about': [
    '/company-team-400.webp 400w, /company-team.webp 653w',
    '(min-width: 1280px) 550px, (min-width: 1024px) 44vw, 92vw',
  ],
  '/equipment': [
    '/towboat-barges-768.webp 768w, /towboat-barges-1280.webp 1280w, /towboat-barges.webp 1920w',
    '(min-width: 1280px) 1216px, (min-width: 768px) 94vw, 128vw',
  ],
  '/careers': [
    '/hard-hat-768.webp 768w, /hard-hat-1280.webp 1280w, /hard-hat.webp 1920w',
    '(min-width: 1280px) 1216px, (min-width: 768px) 94vw, 660px',
  ],
};

/* Every page's file is made from the one index.html, so a short script in it names the files the
   current path needs and the browser fetches them alongside the main bundle, not after it. */
function preloadPageFiles() {
  return {
    name: 'hollingshead-preload-page',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        const bundle = ctx.bundle ?? {};
        const chunks = Object.values(bundle).filter((file) => file.type === 'chunk');
        const entry = chunks.find((chunk) => chunk.isEntry);
        const loaded = new Set([entry?.fileName, ...(entry?.imports ?? [])]);
        const files = {};
        for (const [path, module] of Object.entries(PAGE_MODULES)) {
          const page = chunks.find((chunk) =>
            chunk.facadeModuleId?.endsWith(`/views/${module}.jsx`)
          );
          if (!page) throw new Error(`No chunk for ${path}: ${module}`);
          files[path] = [page.fileName, ...page.imports]
            .filter((name) => !loaded.has(name))
            .map((name) => `/${name}`);
        }
        const script = `(function(){var path=location.pathname.replace(/\\/$/,'')||'/';function add(rel,set){var link=document.createElement('link');link.rel=rel;for(var key in set)link.setAttribute(key,set[key]);document.head.appendChild(link)}var picture=${JSON.stringify(PAGE_PICTURES)}[path];if(picture)add('preload',{as:'image',imagesrcset:picture[0],imagesizes:picture[1],fetchpriority:'high'});(${JSON.stringify(files)}[path]||[]).forEach(function(href){add('modulepreload',{href:href,crossorigin:''})})})()`;
        return [{ tag: 'script', children: script, injectTo: 'head' }];
      },
    },
  };
}

/* Puts the stylesheet inside index.html, so the heading there paints as soon as the page arrives
   and does not wait for a second file. */
function inlineStyles() {
  return {
    name: 'hollingshead-inline-styles',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        return html.replace(/<link rel="stylesheet"[^>]* href="\/([^"]+)">/g, (_link, fileName) => {
          const file = ctx.bundle?.[fileName];
          if (!file) throw new Error(`No stylesheet ${fileName}`);
          delete ctx.bundle[fileName];
          return `<style>${file.source}</style>`;
        });
      },
    },
  };
}

export default defineConfig({
  plugins: [
    react(),
    sitemapPlugin(),
    preloadPageFiles(),
    inlineStyles(),
    prerenderPages({ routes: SITE_ROUTES, define }),
  ],
  define,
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

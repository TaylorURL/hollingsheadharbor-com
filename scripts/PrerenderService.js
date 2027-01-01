/* Writes every page to its own HTML file after the browser build, so its heading, text and head
   tags arrive without JavaScript and an address with no page answers 404. */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';
import react from '@vitejs/plugin-react';

const RENDERER = 'src/services/rendering/PageRenderService.jsx';
// Inside node_modules so the built renderer still finds React.
const RENDERER_FOLDER = 'node_modules/.prerender';

const HEAD_MARK = '<!--page-head-->';
const BODY_MARK = '<!--page-body-->';

// Vercel serves this file, with status 404, for any address that has no file.
const NOT_FOUND_PATH = '/404';
const NOT_FOUND_FILE = '404.html';

// A folder's index.html is served at the folder's own address, with no redirect.
const fileFor = (path) =>
  path === NOT_FOUND_PATH ? NOT_FOUND_FILE : join(path.slice(1), 'index.html');

function fill(template, mark, markup) {
  if (!template.includes(mark)) throw new Error(`index.html has no ${mark}`);
  return template.replace(mark, () => markup);
}

async function loadRenderer(root, define) {
  const outDir = join(root, RENDERER_FOLDER);
  await build({
    root,
    configFile: false,
    logLevel: 'warn',
    plugins: [react()],
    define,
    build: {
      ssr: RENDERER,
      outDir,
      emptyOutDir: true,
      copyPublicDir: false,
      rollupOptions: { output: { entryFileNames: 'PageRenderService.mjs' } },
    },
  });
  const url = pathToFileURL(join(outDir, 'PageRenderService.mjs'));
  return { ...(await import(url.href)), remove: () => rmSync(outDir, { recursive: true }) };
}

export function prerenderPages({ routes, define }) {
  let config;
  return {
    name: 'hollingshead-prerender',
    apply: 'build',
    configResolved(resolved) {
      config = resolved;
    },
    async closeBundle() {
      const outDir = join(config.root, config.build.outDir);
      const template = readFileSync(join(outDir, 'index.html'), 'utf8');
      const renderer = await loadRenderer(config.root, define);
      for (const path of [...routes, NOT_FOUND_PATH]) {
        const { head, body } = await renderer.renderPage(path);
        if (!head || !body.includes('<h1')) throw new Error(`${path} rendered without its page`);
        const file = join(outDir, fileFor(path));
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, fill(fill(template, HEAD_MARK, head), BODY_MARK, body));
      }
      renderer.remove();
    },
  };
}

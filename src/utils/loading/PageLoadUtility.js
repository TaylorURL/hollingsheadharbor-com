import { lazy } from 'react';
import { withBuildRefresh } from './ChunkRecoveryUtility';

/* A lazy page that can also be loaded ahead of its first render. Once loaded it renders at once:
   React shows a fallback for any real promise, even a settled one, and then holds the page back
   for a moment, so a loaded module is handed over without one. */
export function lazyPage(loader) {
  const load = withBuildRefresh(loader);
  let loaded = null;
  const Page = lazy(() => (loaded ? { then: (done) => done(loaded) } : load()));
  Page.load = () =>
    load().then((module) => {
      loaded = module;
    });
  return Page;
}

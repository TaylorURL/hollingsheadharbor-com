import { lazy } from 'react';
import { withBuildRefresh } from './ChunkRecoveryService';

/* A lazy page with a `load` to call ahead of its first render. A loaded module is handed over
   without a real promise, because React shows the fallback even for a settled one. */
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

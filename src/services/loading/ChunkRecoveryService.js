/* A tab open across a deploy asks for chunk names that no longer exist; one reload per tab
   fetches the new build without looping on a chunk that is truly missing. */

const RELOAD_MARK = 'hollingshead.build-refresh.v1';

/* Named in index.html, where the reporter listens for it. */
const REFRESH_EVENT = 'hollingshead:build-refresh';

/* An unreadable store counts as spent: without the mark, a reload over a chunk
   that never arrives would never stop. */
function reloadSpent() {
  try {
    return sessionStorage.getItem(RELOAD_MARK) === '1';
  } catch {
    return true;
  }
}

function spendReload() {
  try {
    sessionStorage.setItem(RELOAD_MARK, '1');
  } catch {
    // Nothing to spend when sessionStorage is blocked.
  }
}

function releaseReload() {
  try {
    sessionStorage.removeItem(RELOAD_MARK);
  } catch {
    // Nothing to release when sessionStorage is blocked.
  }
}

/* Takes a dynamic-import loader and returns one that reloads the page when its chunk is
   missing. Rejects with the loader's error once the tab's one reload is spent. */
export function withBuildRefresh(loader) {
  return () =>
    loader().then(
      (module) => {
        releaseReload();
        return module;
      },
      (error) => {
        if (typeof window === 'undefined' || reloadSpent()) throw error;
        spendReload();
        window.dispatchEvent(new Event(REFRESH_EVENT));
        window.location.reload();
        /* The reload is already under way. Settling this promise either way
           would only put something on screen for the instant before it. */
        return new Promise(() => {});
      }
    );
}

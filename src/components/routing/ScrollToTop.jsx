import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { MAIN_CONTENT_ID } from '../../constants/navigation/NavigationConstants';

// A hash link can arrive before its route's chunk has loaded the section, so look
// for the target for this long.
const HASH_LOOKUP_MS = 2000;
const HASH_POLL_MS = 60;

/* Router navigations keep the old scroll and focus, so move both to the new page or the
   hash target. Skips the first load so the browser's own focus stays. */
function ScrollToTop() {
  const { pathname, hash, key } = useLocation();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current && !hash) {
      isFirstRender.current = false;
      return undefined;
    }
    isFirstRender.current = false;

    if (!hash) {
      window.scrollTo(0, 0);
      document.getElementById(MAIN_CONTENT_ID)?.focus({ preventScroll: true });
      return undefined;
    }

    const id = decodeURIComponent(hash.slice(1));
    const deadline = Date.now() + HASH_LOOKUP_MS;
    let timer = 0;

    // A timer, not every frame: checking 60 times a second slows the render it waits for.
    const settle = () => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ block: 'start' });
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
        return;
      }
      if (Date.now() < deadline) timer = window.setTimeout(settle, HASH_POLL_MS);
    };

    settle();
    return () => window.clearTimeout(timer);
    // The key changes on every navigation, so a link pressed twice works twice.
  }, [pathname, hash, key]);

  return null;
}

export default ScrollToTop;

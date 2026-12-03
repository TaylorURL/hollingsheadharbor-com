import { useEffect, useState } from 'react';

/* Whether the page is scrolled past `offsetPx`. Watches a hidden strip of that height at the
   top of the page, so it runs once per crossing instead of on every scroll frame. */
function useScrolledPast(offsetPx) {
  const [passed, setPassed] = useState(false);

  useEffect(() => {
    const sentinel = document.createElement('div');
    sentinel.setAttribute('aria-hidden', 'true');
    sentinel.style.cssText = `position:absolute;top:0;left:0;width:1px;height:${offsetPx}px;pointer-events:none;visibility:hidden;`;
    document.body.appendChild(sentinel);

    const observer = new IntersectionObserver(([entry]) => setPassed(!entry.isIntersecting), {
      threshold: 0,
    });
    observer.observe(sentinel);

    return () => {
      observer.disconnect();
      sentinel.remove();
    };
  }, [offsetPx]);

  return passed;
}

export default useScrolledPast;

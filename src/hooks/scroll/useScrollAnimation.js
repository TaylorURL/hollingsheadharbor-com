import { useEffect } from 'react';

/* Disconnects on teardown instead of unobserving each element: a node removed
   before cleanup is not in the captured list and would stay held. */
export function useScrollAnimation() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { root: null, rootMargin: '0px', threshold: 0.1 }
    );

    document
      .querySelectorAll('.scroll-animate, .scroll-animate-left, .scroll-animate-right')
      .forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);
}

export default useScrollAnimation;

import { useEffect, useState } from 'react';

// A chunk that loads within this time never shows the placeholder, so it does not flash.
const PLACEHOLDER_DELAY_MS = 200;

/* The exact sizes below are measured from HeroSection.jsx so nothing shifts when the page
   loads; change them when that file's spacing changes. `withCta` matches heroes with buttons. */
function RouteFallback({ withCta = false }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), PLACEHOLDER_DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label="Loading"
      className="min-h-dvh"
    >
      <div
        data-skeleton="hero"
        className="relative flex min-h-[440px] items-center overflow-hidden border-b-4 border-red-600 bg-hull pt-[var(--header-offset)] md:pt-[var(--header-offset-wide)] lg:min-h-[560px]"
      >
        <div className="container-page relative w-full py-16 md:py-20">
          <div className={`max-w-2xl pt-[9.6px] ${isVisible ? 'animate-pulse' : 'opacity-0'}`}>
            <div data-skeleton="eyebrow" className="h-4 w-[246.34px] bg-white/15" />
            <div data-skeleton="headline" className="mt-4 h-12 w-full bg-white/15" />
            <div data-skeleton="subtitle" className="mt-5 h-[52.7px] w-full max-w-xl bg-white/10" />
            {withCta && <div data-skeleton="cta" className="mt-7 h-11 w-56 bg-white/15" />}
          </div>
        </div>
      </div>
    </div>
  );
}

export default RouteFallback;

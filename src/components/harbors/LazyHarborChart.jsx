import { Suspense, lazy, useEffect, useState } from 'react';

/* The chart and its outlines are one chunk, so neither is part of what the heading needs.
   A failed load leaves only the list, never a reload: that would empty a half-filled application. */
const HarborChart = lazy(() => import('./HarborChart').catch(() => ({ default: () => null })));

// True from the second frame, which comes after the first paint.
function useHasPainted() {
  const [hasPainted, setHasPainted] = useState(false);

  useEffect(() => {
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => setHasPainted(true));
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return hasPainted;
}

function LazyHarborChart(props) {
  const hasPainted = useHasPainted();
  if (!hasPainted) return null;
  return (
    <Suspense fallback={null}>
      <HarborChart {...props} />
    </Suspense>
  );
}

export default LazyHarborChart;

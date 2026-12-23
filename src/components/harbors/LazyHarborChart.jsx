import { Suspense, lazy, useEffect, useState } from 'react';
import { withBuildRefresh } from '../../utils/loading/ChunkRecoveryUtility';

/* The chart and its outlines are one chunk, so neither is part of what the heading needs.
   If it cannot be loaded, the list beside it still works without it. */
const loadChart = withBuildRefresh(() => import('./HarborChart'));
const HarborChart = lazy(() => loadChart().catch(() => ({ default: () => null })));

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

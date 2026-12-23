// Holds the first screen's height, so the footer never shows above a page still loading.
function RouteFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label="Loading"
      className="min-h-dvh"
    />
  );
}

export default RouteFallback;

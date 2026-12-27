/**
 * Pure CSS non-blocking top arrival hairline loader.
 * Zero JS timers, zero React state updates, zero LCP delay.
 */
export function PageLoader() {
  return (
    <div
      aria-hidden="true"
      className="page-loader-rail pointer-events-none fixed inset-x-0 top-0 z-[90] h-[2px] overflow-hidden"
    >
      <div className="page-loader-bar h-full w-full origin-left bg-accent" />
    </div>
  );
}

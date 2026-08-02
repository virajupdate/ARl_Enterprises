/**
 * Route-level loading UI streamed while the page is being generated.
 * Shows the same heartbeat skeleton as the initial LoadingScreen for
 * visual continuity during route transitions.
 */
export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading"
      className="flex min-h-[60dvh] items-center justify-center"
    >
      <div className="relative flex w-48 items-center justify-center">
        <svg viewBox="0 0 400 80" className="w-full">
          <path
            d="M0 40 L120 40 L140 20 L160 60 L180 10 L200 70 L220 40 L400 40"
            stroke="rgb(28,108,255)"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="animate-pulse"
          />
        </svg>
      </div>
    </div>
  );
}

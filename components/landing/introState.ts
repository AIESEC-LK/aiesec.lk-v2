/**
 * Shared between the loader and the hero. Module state resets on every full page load, so the
 * departures board plays on each visit, but not again when navigating back to home in-app.
 */
export const intro = {
  played: false,
  /** performance.now() time at which the hero may reveal; 0 when no loader is running. */
  revealAt: 0,
};

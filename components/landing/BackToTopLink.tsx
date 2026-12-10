"use client";

import { scrollToTop } from "./SmoothScroll";

/** A quiet text link back to the top, for the footer. */
export function BackToTopLink() {
  return (
    <button type="button" onClick={scrollToTop} className="inline-flex items-center gap-1.5 font-bold text-white/85 hover:text-white">
      Back to top
      <svg aria-hidden viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}

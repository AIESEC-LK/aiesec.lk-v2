"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/** The running Lenis instance, if any, so other components can scroll with it. */
export const smooth: { lenis: Lenis | null } = { lenis: null };

/** Scroll back to the very top, smoothly unless the visitor prefers reduced motion. */
export function scrollToTop() {
  if (smooth.lenis) {
    smooth.lenis.scrollTo(0, { duration: 1.8 });
    return;
  }
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
}

/** Inertial smooth scrolling for the landing page. Skipped for reduced motion and touch devices. */
export function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduce || coarse) return;

    const lenis = new Lenis({ lerp: 0.1, anchors: { offset: -72 } });
    smooth.lenis = lenis;
    let frame = requestAnimationFrame(function raf(time) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    });
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      smooth.lenis = null;
    };
  }, []);
  return null;
}

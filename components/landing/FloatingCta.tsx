"use client";

import { useEffect, useState } from "react";
import { GoAbroadButton, PartnerButton } from "./CtaButtons";
import { scrollToTop } from "./SmoothScroll";

/**
 * Keeps the two main calls to action within reach once the first screen has scrolled away,
 * and steps aside when the contact section or footer is on screen.
 */
export function FloatingCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const past = window.scrollY > window.innerHeight * 0.9;
      const end = document.getElementById("contact")?.getBoundingClientRect().top ?? Infinity;
      setShow(past && end > window.innerHeight * 0.85);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      aria-hidden={!show}
      inert={!show}
      className={`fixed inset-x-0 bottom-[max(14px,env(safe-area-inset-bottom))] z-[60] flex justify-center px-4 transition-[transform,opacity] duration-500 ease-[var(--ease-out-expo)] ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[140%] opacity-0"
      }`}
    >
      <div className="flex items-center gap-2 rounded-full bg-white/85 p-2 pb-2.5 shadow-[0_18px_40px_-16px_rgb(11_27_46/0.45)] ring-1 ring-ink/10 backdrop-blur-md">
        <GoAbroadButton className="!text-[15px] max-[380px]:!pl-3.5" />
        <PartnerButton className="!text-[15px] max-[380px]:!pl-3.5" />
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to the top"
          title="Back to the top"
          className="group grid h-[42px] w-[42px] shrink-0 place-items-center rounded-full bg-paper text-ink ring-1 ring-ink/10 transition-colors hover:bg-white"
        >
          <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 19V5M5 12l7-7 7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}

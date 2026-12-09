"use client";

import { useEffect, useState } from "react";
import { GoAbroadButton, PartnerButton } from "./CtaButtons";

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
      </div>
    </div>
  );
}

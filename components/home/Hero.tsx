"use client";

import { useEffect, useState } from "react";
import { Photo } from "./Photo";
import { spotlightPhotos } from "@/constants/photos";

const slides = [
  { photo: spotlightPhotos.greenJerseyDance, caption: "Opening night energy, NLDS 2026" },
  { photo: spotlightPhotos.delegateBraids, caption: "Delegates from across the network" },
  { photo: spotlightPhotos.dinukaSession, caption: "Sessions run by members, for members" },
  { photo: spotlightPhotos.mcTeamPortrait, caption: "The people behind the work" },
];

const INTERVAL_MS = 6500;

export function Hero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  // Only the current and next slide are fetched, so the first paint downloads one photo.
  const [mounted, setMounted] = useState(() => slides.map((_, i) => i === 0));

  useEffect(() => {
    setMounted((m) => m.map((v, i) => v || i === active || i === (active + 1) % slides.length));
  }, [active]);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % slides.length), INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink text-white">
      {slides.map((slide, i) => (
        <div
          key={slide.photo.name}
          aria-hidden={i !== active}
          className={`absolute inset-0 -z-10 transition-opacity duration-[1400ms] ease-out ${
            i === active ? "opacity-100" : "opacity-0"
          }`}
        >
          {mounted[i] && (
          <Photo
            photo={slide.photo}
            priority={i === 0}
            className={`h-full w-full object-cover transition-transform duration-[8000ms] ease-out motion-reduce:transition-none ${
              i === active ? "scale-[1.06]" : "scale-100"
            }`}
          />
          )}
        </div>
      ))}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(11_27_46/0.55)_0%,rgb(11_27_46/0)_28%,rgb(11_27_46/0.25)_55%,rgb(11_27_46/0.92)_100%)]" />

      <div className="mx-auto w-full max-w-[1440px] px-5 pb-10 pt-32 md:px-10 md:pb-14">
        <p className="eyebrow mb-6 text-white/80">AIESEC in Sri Lanka &middot; Since 1995</p>
        <h1 className="display max-w-[14ch] text-[clamp(3.25rem,10.5vw,10rem)]">
          Go further than you <span className="font-serif font-normal italic tracking-[-0.02em]">planned.</span>
        </h1>

        <div className="mt-10 grid gap-10 border-t border-white/25 pt-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <div className="max-w-xl">
            <p className="text-lg leading-relaxed text-white/90 md:text-xl">
              For thirty years we have helped Sri Lankan students volunteer, intern and teach abroad, and
              lead real teams on their own campus. Your turn.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#programmes"
                className="rounded-full bg-white px-6 py-3.5 font-bold text-ink transition-colors hover:bg-paper"
              >
                Find your exchange
              </a>
              <a
                href="#partners"
                className="rounded-full px-6 py-3.5 font-bold text-white ring-1 ring-white/60 transition-colors hover:bg-white/10"
              >
                Partner with us
              </a>
            </div>
          </div>

          <div className="flex items-end gap-6 md:min-w-[320px] md:justify-end">
            <p className="text-sm text-white/75" aria-live="polite">
              <span className="font-display font-semibold text-white">
                {String(active + 1).padStart(2, "0")}
              </span>
              <span className="mx-1.5">/</span>
              {String(slides.length).padStart(2, "0")}
              <span className="ml-3">{slides[active].caption}</span>
            </p>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="shrink-0 text-xs font-bold uppercase tracking-[0.14em] text-white/75 underline-offset-4 hover:text-white hover:underline"
            >
              {paused ? "Play" : "Pause"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

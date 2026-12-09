"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

/** PEARL 2027 runs 2 to 6 February 2027 in Chilaw. The pearl only hides on the site in the run-up. */
const SEASON_START = Date.parse("2026-11-01T00:00:00+05:30");
const EVENT_START = Date.parse("2027-02-02T00:00:00+05:30");
const EVENT_END = Date.parse("2027-02-07T00:00:00+05:30");
const PEARL_URL = "https://pearl.aiesec.lk";
const SECRET = "pearl";

/**
 * A seasonal easter egg: a small pearl hides beside the Dear world letter. Click it, or type
 * "pearl" anywhere on the page, to open an invitation to PEARL 2027.
 */
export function PearlSeason() {
  const [now, setNow] = useState<number | null>(null);
  const [host, setHost] = useState<HTMLElement | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setNow(Date.now());
    setHost(document.getElementById("experience"));
  }, []);

  const inSeason = now !== null && now >= SEASON_START && now < EVENT_END;

  // Type the secret word anywhere (outside form fields) to open it.
  useEffect(() => {
    if (!inSeason) return;
    let typed = "";
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
      if (e.key.length !== 1) return;
      typed = (typed + e.key.toLowerCase()).slice(-SECRET.length);
      if (typed === SECRET) setOpen(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [inSeason]);

  if (!inSeason) return null;

  return (
    <>
      {host &&
        createPortal(
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Something shiny is hiding here"
            title="Something shiny..."
            className="pearl-beacon group absolute bottom-[3%] left-[48%] z-30 grid h-14 w-14 place-items-center rounded-full max-lg:bottom-4 max-lg:left-auto max-lg:right-6"
          >
            <span aria-hidden className="pearl-sparkle left-0 top-1" />
            <span aria-hidden className="pearl-sparkle right-0 top-0 [animation-delay:0.7s]" />
            <span aria-hidden className="pearl-sparkle bottom-0 right-2 [animation-delay:1.4s]" />
            <span className="pearl relative block h-9 w-9 transition-transform duration-300 group-hover:scale-125" />
          </button>,
          host,
        )}
      <PearlPeek onOpen={() => setOpen(true)} />
      {open && <PearlCard now={now ?? Date.now()} onClose={() => setOpen(false)} />}
    </>
  );
}

/**
 * The visible half of the egg: a pearl floating in the corner from the first screen. It says
 * hello once per visit, then settles into a gentle bob until someone taps it.
 */
function PearlPeek({ onOpen }: { onOpen: () => void }) {
  const [hint, setHint] = useState(false);
  useEffect(() => {
    if (sessionStorage.getItem("aiesec-pearl-hint")) return;
    const show = window.setTimeout(() => setHint(true), 4200);
    const hide = window.setTimeout(() => {
      setHint(false);
      sessionStorage.setItem("aiesec-pearl-hint", "1");
    }, 11000);
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
    };
  }, []);

  return (
    <div className="fixed bottom-6 right-5 z-[65] flex items-center gap-2 max-sm:bottom-24">
      <span
        aria-hidden
        className={`pointer-events-none rounded-full bg-white px-3.5 py-2 font-friendly text-sm font-semibold text-ink shadow-[0_10px_24px_-12px_rgb(11_27_46/0.5)] ring-1 ring-ink/10 transition-[opacity,transform] duration-500 ${
          hint ? "translate-x-0 opacity-100" : "translate-x-3 opacity-0"
        }`}
      >
        Psst... something shiny is coming
      </span>
      <button
        type="button"
        onClick={onOpen}
        onMouseEnter={() => setHint(true)}
        onMouseLeave={() => setHint(false)}
        aria-label="Open the PEARL 2027 surprise"
        className="group relative grid h-14 w-14 place-items-center rounded-full bg-white/80 shadow-[0_14px_30px_-14px_rgb(11_27_46/0.6)] ring-1 ring-ink/10 backdrop-blur transition-transform duration-300 hover:scale-110"
      >
        <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-[#f6c9b8]/40 [animation-duration:2.6s]" />
        <span className="pearl relative block h-8 w-8" />
      </button>
    </div>
  );
}

function PearlCard({ now, onClose }: { now: number; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const onKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose],
  );

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      previous?.focus();
    };
  }, [onKey]);

  const days = Math.ceil((EVENT_START - now) / 86_400_000);
  const when = now >= EVENT_START ? "Happening right now in Chilaw" : days === 1 ? "Starts tomorrow" : `${days} days to go`;

  return (
    <div className="fixed inset-0 z-[120] grid place-items-center p-4" role="presentation">
      <button type="button" aria-label="Close" tabIndex={-1} onClick={onClose} className="absolute inset-0 bg-ink/60 backdrop-blur-sm" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="pearl-title"
        className="pearl-pop relative grid w-full max-w-[720px] overflow-hidden rounded-[28px] bg-[#fbf3ea] text-ink shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)] sm:grid-cols-[1fr_200px]"
      >
        <div className="p-7 sm:p-9">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/pearl/emblem.webp" alt="" width={480} height={278} className="h-20 w-auto" />
          <p className="mt-5 font-friendly text-sm font-semibold text-[#e2725b]">You found a pearl!</p>
          <h2 id="pearl-title" className="mt-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/pearl/wordmark.webp" alt="PEARL 2027" width={700} height={109} className="h-9 w-auto sm:h-11" />
          </h2>
          <p className="mt-4 leading-relaxed text-ink/80">
            Partnerships for Exchange Acceleration and Regional Leadership: the international AIESEC conference,
            hosted by Sri Lanka. 2 to 6 February 2027 at Carolina Beach Resort, Chilaw.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-friendly font-semibold text-[#1f6f8b] ring-1 ring-ink/10">
            <span className="pearl inline-block h-3.5 w-3.5" aria-hidden />
            {when}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={PEARL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-btn bg-[#e2725b] py-3 pr-5 text-white"
            >
              Visit pearl.aiesec.lk &#8599;
            </a>
            <button ref={closeRef} type="button" onClick={onClose} className="font-friendly font-semibold text-ink/60 hover:text-ink">
              Back to the site
            </button>
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/pearl/welcome.webp"
          alt=""
          width={900}
          height={1878}
          className="hidden h-full max-h-[460px] w-full self-end object-contain object-bottom sm:block"
        />
      </div>
    </div>
  );
}

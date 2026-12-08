"use client";

import { useEffect, useState } from "react";
import { spotlightPhotos as s } from "@/constants/photos";
import { Photo } from "@/components/home/Photo";

const greetings = [
  { lang: "Sinhala", word: "Āyubōvan" },
  { lang: "Tamil", word: "Vaṇakkam" },
  { lang: "English", word: "Hello" },
];
const stack = [s.mcTeamPortrait, s.delegateBraids, s.greenJerseyDance, s.threeFriends, s.outdoorLaughter];
const DURATION = 2600;

/**
 * Opening curtain: counts to 100 while photos flip past and the island says hello
 * in its three languages, then lifts away. Shown once per session.
 */
export function Loader() {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"run" | "lift" | "done">("run");

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || sessionStorage.getItem("aiesec-intro-seen")) {
      setPhase("done");
      return;
    }
    document.documentElement.style.overflow = "hidden";
    const start = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const t = Math.min(1, (now - start) / DURATION);
      setProgress(Math.round((1 - Math.pow(1 - t, 3)) * 100));
      if (t < 1) frame = requestAnimationFrame(tick);
      else {
        sessionStorage.setItem("aiesec-intro-seen", "1");
        setPhase("lift");
        window.setTimeout(() => {
          document.documentElement.style.overflow = "";
          setPhase("done");
        }, 900);
      }
    });
    return () => {
      cancelAnimationFrame(frame);
      document.documentElement.style.overflow = "";
    };
  }, []);

  if (phase === "done") return null;
  const greeting = greetings[Math.min(greetings.length - 1, Math.floor((progress / 100) * greetings.length))];
  const shown = Math.min(stack.length, Math.floor(progress / (100 / stack.length)) + 1);

  return (
    <div
      role="status"
      aria-label={`Loading, ${progress} percent`}
      className={`fixed inset-0 z-[100] overflow-hidden bg-blue text-white transition-transform duration-[900ms] ease-[cubic-bezier(.77,0,.18,1)] ${
        phase === "lift" ? "-translate-y-full" : ""
      }`}
    >
      <p className="loader-corner left-[clamp(16px,3vw,44px)] top-[clamp(18px,3vw,40px)]">AIESEC in Sri Lanka</p>
      <p className="loader-corner right-[clamp(16px,3vw,44px)] top-[clamp(18px,3vw,40px)] text-right">
        7.87° N &middot; 80.77° E
      </p>
      <p className="loader-corner bottom-[clamp(22px,3.4vw,48px)] right-[clamp(16px,3vw,44px)] text-right">
        Youth leadership
        <br />
        since 1995
      </p>
      <p className="absolute bottom-[clamp(22px,3.4vw,48px)] left-[clamp(16px,3vw,44px)] flex items-start font-display font-extrabold leading-[0.8] [font-stretch:70%]">
        <span className="text-[clamp(56px,9vw,150px)] tabular-nums tracking-[-0.02em]">
          {String(progress).padStart(3, "0")}
        </span>
        <span className="ml-1 mt-1 text-[clamp(24px,3.6vw,60px)] opacity-85">%</span>
      </p>

      <div className="absolute left-1/2 top-1/2 aspect-[4/5] w-[clamp(170px,min(24vw,38vh),400px)] -translate-x-1/2 -translate-y-1/2">
        {stack.slice(0, shown).map((photo, i) => (
          <figure
            key={photo.name}
            className="loader-polaroid absolute inset-0 rounded-[4px] bg-white p-[3.2%] pb-[14%] shadow-[0_24px_60px_rgb(0_20_60/0.35)]"
            style={{ rotate: `${(i % 2 ? 1 : -1) * (3 + i * 2)}deg` }}
          >
            <Photo photo={photo} sizes="400px" priority={i === 0} className="h-full w-full object-cover" />
          </figure>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-1/2 grid -translate-y-1/2 justify-items-center gap-2">
        <span className="rounded-full bg-sun px-3 py-1 text-xs font-bold uppercase tracking-[0.1em] text-ink">
          {greeting.lang}
        </span>
        <span
          key={greeting.word}
          className="loader-word font-serif text-[clamp(54px,8vw,128px)] italic leading-none [text-shadow:0_3px_18px_rgb(0_20_70/0.5)]"
        >
          {greeting.word}
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-1 bg-white/20">
        <div className="h-full origin-left bg-white" style={{ transform: `scaleX(${progress / 100})` }} />
      </div>
    </div>
  );
}

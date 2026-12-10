"use client";

import { useEffect, useState } from "react";
import { intro } from "./introState";

/** Cities the board flips through before it settles on the one that matters. */
const stops = ["COLOMBO", "ISTANBUL", "NAIROBI", "HANOI", "LIMA", "BERLIN", "THE WORLD"];
const CELLS = 9;
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
/** Time each city holds on the board, and the time the final one holds before the board splits. */
const STEP = 300;
const HOLD = 700;
const SPLIT = 950;
const TOTAL = STEP * (stops.length - 1) + HOLD;

const pad = (word: string) => word.padEnd(CELLS, " ").slice(0, CELLS);

/**
 * Opening curtain styled as an airport departures board. The flaps clatter through cities
 * around the world, land on THE WORLD, and the board splits open onto the site.
 * Plays on every visit, but not on in-app navigation back to home.
 */
export function Loader() {
  const [phase, setPhase] = useState<"run" | "split" | "done">("run");
  const [cells, setCells] = useState<string[]>(() => pad("").split(""));
  const [stop, setStop] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || intro.played) {
      setPhase("done");
      return;
    }
    intro.played = true;
    // The hero starts its reveal as the board splits.
    intro.revealAt = performance.now() + TOTAL + 250;
    document.documentElement.style.overflow = "hidden";
    const start = performance.now();
    let last = 0;
    let frame = requestAnimationFrame(function tick(now) {
      const t = Math.max(0, now - start);
      // Redraw at flap speed rather than every frame.
      if (now - last > 55) {
        last = now;
        const index = Math.min(stops.length - 1, Math.floor(t / STEP));
        const local = t - index * STEP;
        const target = pad(stops[index]);
        setStop(index);
        setCells((prev) =>
          prev.map((_, i) =>
            // Each cell settles a beat after the one to its left.
            local > 90 + i * 22 ? target[i] : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
          ),
        );
      }
      if (t < TOTAL) frame = requestAnimationFrame(tick);
      else {
        setCells(pad(stops[stops.length - 1]).split(""));
        setPhase("split");
        window.setTimeout(() => {
          document.documentElement.style.overflow = "";
          setPhase("done");
        }, SPLIT);
      }
    });
    return () => {
      cancelAnimationFrame(frame);
      document.documentElement.style.overflow = "";
    };
  }, []);

  if (phase === "done") return null;
  const split = phase === "split";
  const final = stop === stops.length - 1;
  const ease = "ease-[cubic-bezier(.77,0,.18,1)]";

  return (
    <div role="status" aria-label="Loading AIESEC in Sri Lanka" className="pointer-events-none fixed inset-0 z-[100]">
      {/* The two halves of the board slide apart to open the site. */}
      <div
        className={`absolute inset-x-0 top-0 h-1/2 bg-ink transition-transform duration-[950ms] ${ease} ${split ? "-translate-y-full" : ""}`}
      />
      <div
        className={`absolute inset-x-0 bottom-0 h-1/2 bg-ink transition-transform duration-[950ms] ${ease} ${split ? "translate-y-full" : ""}`}
      />

      <div
        className={`absolute inset-0 flex flex-col items-center justify-center px-[var(--gutter)] text-white transition-[opacity,transform] duration-500 ${
          split ? "scale-[0.96] opacity-0" : ""
        }`}
      >
        <div className="flex w-full max-w-[min(1100px,94vw)] items-end justify-between border-b border-white/15 pb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-white/60 md:text-xs">
          <span>Departures</span>
          <span className="hidden sm:inline">AIESEC in Sri Lanka</span>
          <span className="tabular-nums">Flight AI 1948</span>
        </div>

        <div className="mt-[clamp(18px,4vh,40px)] flex gap-[clamp(3px,0.6vw,8px)]" aria-hidden>
          {cells.map((ch, i) => (
            <span
              key={i}
              className="flap relative grid aspect-[3/4] w-[clamp(28px,8.6vw,108px)] place-items-center overflow-hidden rounded-[clamp(4px,0.6vw,9px)] bg-[#0f2742] font-display text-[clamp(22px,6.6vw,84px)] font-black leading-none shadow-[inset_0_-2px_0_rgb(0_0_0/0.35)] [font-stretch:80%]"
            >
              <span key={`${i}-${ch}`} className={`flap-char ${final && ch !== " " ? "text-sun" : ""}`}>
                {ch === " " ? " " : ch}
              </span>
              <span className="absolute inset-x-0 top-1/2 h-px bg-black/50" />
            </span>
          ))}
        </div>

        <div className="mt-[clamp(18px,4vh,40px)] grid w-full max-w-[min(1100px,94vw)] grid-cols-3 gap-4 border-t border-white/15 pt-3 text-[11px] font-bold uppercase tracking-[0.14em] md:text-xs">
          <span className="text-white/60">
            From <span className="block pt-1 text-white">Your campus</span>
          </span>
          <span className="text-center text-white/60">
            Gate <span className="block pt-1 text-white">100+ countries</span>
          </span>
          <span className="text-right text-white/60">
            Status
            <span className={`block pt-1 ${final ? "text-sun" : "animate-pulse text-white"}`}>
              {final ? "Now boarding: you" : "Boarding"}
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}

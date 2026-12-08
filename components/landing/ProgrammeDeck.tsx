"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { programmes, type Programme } from "@/constants/programmes";
import { Photo } from "@/components/home/Photo";

const n = programmes.length;
// Scroll share per card once the headline has played.
const START = 0.12;
const STEP = (1 - START - 0.06) / n;

/** Exchange programmes as a deck that deals itself out of the screen, one card per scroll step. */
export function ProgrammeDeck() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useMotionValueEvent(p, "change", (v) => {
    setActive(Math.min(n - 1, Math.max(0, Math.floor((v - START) / STEP))));
  });

  const headScale = useTransform(p, [0, START], [1.15, 1]);
  const headOpacity = useTransform(p, [0, 0.04, START, START + STEP], [0, 1, 1, 0.12]);

  if (reduce) return <StaticDeck />;

  return (
    <section
      id="programmes"
      ref={ref}
      aria-labelledby="programmes-heading"
      className="sheet relative z-20 -mt-[100vh] bg-paper text-ink"
      style={{ height: `${100 + n * 90 + 90}vh` }}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden [perspective:1500px]">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_55%,rgb(3_126_243/0.12),transparent_70%)]" />
        <p className="eyebrow absolute left-[var(--gutter)] top-[10vh] text-blue">Exchange programmes &middot; {String(n).padStart(2, "0")}</p>

        <motion.h2
          id="programmes-heading"
          style={{ scale: headScale, opacity: headOpacity }}
          className="absolute inset-0 grid place-content-center text-center font-display text-[min(14vw,20vh)] font-black uppercase leading-[0.8] tracking-[-0.01em] [font-stretch:68%]"
        >
          {n === 5 ? "Five" : n} exchanges.
          <span className="font-serif font-normal normal-case italic tracking-[-0.03em] text-blue">Pick yours.</span>
        </motion.h2>

        <div className="absolute inset-0 [transform-style:preserve-3d]">
          {programmes.map((programme, i) => (
            <Card key={programme.id} programme={programme} index={i} progress={p} />
          ))}
        </div>

        <p className="absolute bottom-[5vh] left-1/2 -translate-x-1/2 text-[13px] font-extrabold uppercase tracking-[0.08em] tabular-nums text-ink/60" aria-live="polite">
          {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
        </p>
      </div>
    </section>
  );
}

function Card({ programme, index, progress }: { programme: Programme; index: number; progress: MotionValue<number> }) {
  const arrive = START + index * STEP;
  const leave = arrive + STEP;
  const last = index === n - 1;
  // Each card rises from deep in the screen, holds, then flips up and away for the next one.
  const z = useTransform(progress, [arrive - STEP * 0.9, arrive], [-1400, 0]);
  const y = useTransform(progress, [arrive - STEP * 0.9, arrive, leave - STEP * 0.15, leave], ["40vh", "0vh", "0vh", last ? "0vh" : "-110vh"]);
  const rotateX = useTransform(progress, [arrive - STEP * 0.9, arrive, leave - STEP * 0.15, leave], [28, 0, 0, last ? 0 : -24]);
  const rotateZ = useTransform(progress, [arrive - STEP * 0.9, arrive], [index % 2 ? 6 : -6, 0]);
  const opacity = useTransform(progress, [arrive - STEP * 0.9, arrive - STEP * 0.6], [0, 1]);

  return (
    <motion.article
      style={{ z, y, rotateX, rotate: rotateZ, opacity, backgroundColor: programme.color }}
      className="absolute left-1/2 top-[54%] flex h-[min(70vh,640px)] w-[min(88vw,980px)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-[28px] text-white shadow-[0_40px_90px_-30px_rgb(11_27_46/0.55)] md:flex-row"
    >
      <div className="relative h-[42%] md:h-auto md:w-[52%]">
        <Photo photo={programme.photo} sizes="(min-width: 768px) 50vw, 90vw" className="h-full w-full object-cover" />
        <span className="absolute left-5 top-5 rounded-full bg-white/95 px-3 py-1 font-display text-xs font-bold uppercase tracking-[0.08em] text-ink">
          {programme.direction}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-10">
        <p className="font-display text-[clamp(3rem,7vw,6.5rem)] font-black leading-[0.8] [font-stretch:70%]">{programme.code}</p>
        <h3 className="mt-4 font-serif text-[clamp(1.6rem,2.8vw,2.6rem)] italic leading-tight">{programme.pitch}</h3>
        <p className="mt-3 max-w-[40ch] leading-relaxed text-white/90 max-md:text-sm">{programme.detail}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-white/30 pt-5">
          <p className="text-sm">
            <span className="text-white/70">{programme.direction} {programme.name} &middot; </span>
            <span className="font-bold">{programme.duration}</span>
          </p>
          <a href={programme.href} className="rounded-full bg-white px-5 py-3 text-sm font-bold text-ink transition-transform hover:-translate-y-0.5">
            {programme.cta} &rarr;
          </a>
        </div>
      </div>
    </motion.article>
  );
}

function StaticDeck() {
  return (
    <section id="programmes" aria-labelledby="programmes-heading" className="bg-paper px-[var(--gutter)] py-24 text-ink">
      <h2 id="programmes-heading" className="font-display text-[clamp(3rem,8vw,7rem)] font-black uppercase leading-[0.85] [font-stretch:68%]">
        Five exchanges. Pick yours.
      </h2>
      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {programmes.map((pr) => (
          <article key={pr.id} className="overflow-hidden rounded-3xl text-white" style={{ backgroundColor: pr.color }}>
            <Photo photo={pr.photo} sizes="33vw" className="aspect-[16/10] w-full object-cover" />
            <div className="p-6">
              <p className="font-display text-5xl font-black">{pr.code}</p>
              <h3 className="font-serif text-2xl italic">{pr.pitch}</h3>
              <p className="mt-2 text-white/90">{pr.detail}</p>
              <a href={pr.href} className="mt-5 inline-block rounded-full bg-white px-5 py-3 font-bold text-ink">{pr.cta}</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { albumPhotos as a, spotlightPhotos as s, type PhotoAsset } from "@/constants/photos";
import { Photo } from "@/components/home/Photo";

const reasons: { word: string; note: string; photo: PhotoAsset; tilt: number }[] = [
  { word: "Self-aware", note: "know what you stand for, and why", photo: s.speakerProfile, tilt: -4 },
  { word: "Solution-oriented", note: "see a problem, move first", photo: a.stickyNotes, tilt: 5 },
  { word: "World citizen", note: "at home in any culture", photo: s.micConversation, tilt: -3 },
  { word: "Empowering others", note: "lift the people around you", photo: s.rajarataLineDance, tilt: 4 },
];

/** Degrees between neighbouring qualities on the wheel, and the wheel's radius in viewport heights. */
const STEP = 55;
const RADIUS = 150;
/** The rim runs this far below the cards, so they look like they ride on top of the wheel. */
const RIM_GAP = 36;

/**
 * A pinned blue world where the four qualities of the AIESEC leadership model ride a giant
 * wheel: each one rises from the right, rests upright in the middle while you read it, then
 * tips away to the left as the next one comes over the top.
 */
export function WhyWeExist() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const introOpacity = useTransform(p, [0, 0.1, 0.16], [1, 1, 0]);
  const introScale = useTransform(p, [0.08, 0.16], [1, 0.9]);
  // Turn, rest, turn, rest: each quality pauses at the top long enough to be read.
  const turn = useTransform(
    p,
    [0.12, 0.22, 0.32, 0.4, 0.5, 0.58, 0.68, 0.76],
    [-1, 0, 0, 1, 1, 2, 2, 3],
  );
  const rim = useTransform(turn, (t) => `${-t * STEP}deg`);

  if (reduce) return <StaticReasons />;

  return (
    <section ref={ref} aria-labelledby="why-heading" className="sheet relative z-10 -mt-[100vh] h-[480vh] bg-blue text-white">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div aria-hidden className="grain absolute inset-0 opacity-40" />

        {/* The wheel itself: a faint dotted rim and spokes turning under the cards. */}
        <motion.div
          aria-hidden
          style={{ rotate: rim, width: `${(RADIUS + RIM_GAP) * 2}vh`, height: `${(RADIUS + RIM_GAP) * 2}vh`, top: `calc(50% + ${RADIUS}vh)` }}
          className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-dashed border-white/20"
        >
          {Array.from({ length: 12 }, (_, k) => (
            <span
              key={k}
              className="absolute left-1/2 top-0 h-1/2 w-px origin-bottom bg-white/10"
              style={{ rotate: `${k * 30}deg` }}
            />
          ))}
        </motion.div>

        <motion.div
          style={{ opacity: introOpacity, scale: introScale }}
          className="absolute inset-0 grid place-content-center justify-items-center px-[var(--gutter)] text-center"
        >
          <p className="mb-[3vh] rounded-lg bg-white px-3 py-1.5 font-display text-sm font-bold uppercase tracking-[0.04em] text-blue">
            The AIESEC leadership model
          </p>
          <h2
            id="why-heading"
            className="font-display text-[min(13vw,15vh)] font-black uppercase leading-[0.8] tracking-[-0.01em] [font-stretch:72%]"
          >
            Every term,
            <br />
            we build leaders
            <br />
            <span className="font-serif font-normal normal-case italic tracking-[-0.03em] text-sun">who are&hellip;</span>
          </h2>
        </motion.div>

        {reasons.map((reason, i) => (
          <Reason key={reason.word} reason={reason} index={i} turn={turn} />
        ))}
      </div>
    </section>
  );
}

function Reason({ reason, index, turn }: { reason: (typeof reasons)[number]; index: number; turn: MotionValue<number> }) {
  const angle = useTransform(turn, (t) => (index - t) * STEP);
  const x = useTransform(angle, (deg) => `${(Math.sin((deg * Math.PI) / 180) * RADIUS).toFixed(2)}vh`);
  const y = useTransform(angle, (deg) => `${((1 - Math.cos((deg * Math.PI) / 180)) * RADIUS).toFixed(2)}vh`);
  const rotate = useTransform(angle, (deg) => `${deg.toFixed(2)}deg`);
  const opacity = useTransform(angle, (deg) => Math.round(Math.max(0, Math.min(1, 1 - (Math.abs(deg) - 50) / 30)) * 1000) / 1000);

  // Break only after spaces and hyphens, so a long quality wraps cleanly.
  const tokens = reason.word.split(/(?<=[- ])/);
  let n = 0;
  return (
    <motion.div
      style={{ x, y, rotate, opacity }}
      className="absolute left-1/2 top-1/2 -ml-[min(560px,45vw)] -mt-[32vh] flex h-[64vh] w-[min(1120px,90vw)] items-center gap-[5vh] max-md:flex-col max-md:items-start max-md:justify-center max-md:gap-[3vh]"
    >
      <div className="min-w-0 flex-1">
        <span className="block font-display text-[6vh] font-black text-white/35 [font-stretch:70%]">
          {String(index + 1).padStart(2, "0")}
        </span>
        <p className="font-display text-[min(17vh,10.5vw)] font-black uppercase leading-[0.82] tracking-[-0.02em] [font-stretch:72%] max-md:text-[15vw]">
          {tokens.map((token) => (
            <span key={token} className="inline-block whitespace-nowrap">
              {token.split("").map((ch) => {
                const at = index - 0.4 + n++ * 0.018;
                return (
                  <Letter key={at} turn={turn} at={at}>
                    {ch}
                  </Letter>
                );
              })}
            </span>
          ))}
        </p>
        <p className="mt-[2.5vh] font-serif text-[clamp(20px,3.4vh,34px)] italic leading-tight text-white/90">{reason.note}</p>
      </div>
      <figure
        className="relative aspect-square w-[40vh] shrink-0 rounded-[22%] shadow-[-1.4vh_1.6vh_0_#0257b5] max-md:ml-[4vw] max-md:w-[min(56vw,30vh)]"
        style={{ rotate: `${reason.tilt}deg` }}
      >
        <Photo photo={reason.photo} sizes="40vh" className="h-full w-full rounded-[22%] object-cover" />
        <span aria-hidden className="tape absolute -top-[5%] left-1/2 h-[16%] w-[62%] -translate-x-1/2 -rotate-3" />
      </figure>
    </motion.div>
  );
}

function Letter({ children, turn, at }: { children: string; turn: MotionValue<number>; at: number }) {
  const y = useTransform(turn, [at - 0.3, at], ["60%", "0%"]);
  const opacity = useTransform(turn, [at - 0.3, at], [0, 1]);
  return (
    <motion.span style={{ y, opacity }} className="inline-block whitespace-pre">
      {children}
    </motion.span>
  );
}

function StaticReasons() {
  return (
    <section aria-labelledby="why-heading" className="bg-blue px-[var(--gutter)] py-24 text-white">
      <h2 id="why-heading" className="font-display text-[clamp(3rem,9vw,8rem)] font-black uppercase leading-[0.85] [font-stretch:72%]">
        Every term, we build leaders who are self-aware, solution-oriented, world citizens and empowering others.
      </h2>
      <ul className="mt-12 grid gap-8 md:grid-cols-4">
        {reasons.map((r) => (
          <li key={r.word}>
            <Photo photo={r.photo} sizes="25vw" className="aspect-square w-full rounded-3xl object-cover" />
            <p className="mt-4 font-display text-3xl font-black uppercase">{r.word}</p>
            <p className="font-serif italic">{r.note}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

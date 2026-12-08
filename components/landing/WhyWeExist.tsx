"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { albumPhotos as a, spotlightPhotos as s, type PhotoAsset } from "@/constants/photos";
import { Photo } from "@/components/home/Photo";

const reasons: { word: string; note: string; photo: PhotoAsset; tilt: number }[] = [
  { word: "Self-aware", note: "know what you stand for, and why", photo: s.speakerProfile, tilt: -4 },
  { word: "Solution-oriented", note: "see a problem, move first", photo: a.stickyNotes, tilt: 5 },
  { word: "World citizen", note: "at home in any culture", photo: s.micConversation, tilt: -3 },
  { word: "Empowering others", note: "lift the people around you", photo: s.rajarataLineDance, tilt: 4 },
];

/** A pinned blue world: the four qualities of the AIESEC leadership model travel sideways, letter by letter. */
export function WhyWeExist() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (track) setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const introOpacity = useTransform(p, [0, 0.1, 0.16], [1, 1, 0]);
  const introScale = useTransform(p, [0.08, 0.16], [1, 0.9]);
  const x = useTransform(p, [0.14, 0.78], [0, -distance]);

  if (reduce) return <StaticReasons />;

  return (
    <section
      ref={ref}
      aria-labelledby="why-heading"
      className="sheet relative z-10 -mt-[100vh] h-[600vh] bg-blue text-white"
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div aria-hidden className="grain absolute inset-0 opacity-40" />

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

        <motion.div
          ref={trackRef}
          style={{ x }}
          className="absolute left-0 top-1/2 flex w-max -translate-y-1/2 items-center gap-[6vh] pl-[100vw] pr-[20vw]"
        >
          {reasons.map((reason, i) => (
            <Reason key={reason.word} reason={reason} index={i} progress={p} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Reason({
  reason,
  index,
  progress,
}: {
  reason: (typeof reasons)[number];
  index: number;
  progress: MotionValue<number>;
}) {
  const start = 0.18 + index * 0.14;
  // Break only after spaces and hyphens, so a long quality wraps cleanly on phones.
  const tokens = reason.word.split(/(?<=[- ])/);
  let n = 0;
  return (
    <div className="relative flex items-center gap-[3vh] max-md:w-[84vw] max-md:flex-col max-md:items-start max-md:gap-[4vh]">
      <span className="absolute left-0 -top-[20vh] font-display max-md:-top-[8vh] text-[6vh] font-black text-white/35 [font-stretch:70%]">
        {String(index + 1).padStart(2, "0")}
      </span>
      <p className="whitespace-nowrap font-display text-[min(24vh,17vw)] font-black uppercase leading-[0.8] tracking-[-0.02em] [font-stretch:72%] max-md:whitespace-normal max-md:text-[16vw] max-md:leading-[0.85]">
        {tokens.map((token) => (
          <span key={token} className="inline-block whitespace-nowrap">
            {token.split("").map((ch) => {
              const at = start + n++ * 0.008;
              return (
                <Letter key={at} progress={progress} at={at}>
                  {ch}
                </Letter>
              );
            })}
          </span>
        ))}
      </p>
      <figure
        className="relative aspect-square w-[44vh] shrink-0 rounded-[22%] shadow-[-1.4vh_1.6vh_0_#0257b5] max-md:ml-[6vw] max-md:w-[min(62vw,34vh)]"
        style={{ rotate: `${reason.tilt}deg` }}
      >
        <Photo photo={reason.photo} sizes="44vh" className="h-full w-full rounded-[22%] object-cover" />
        <span aria-hidden className="tape absolute -top-[5%] left-1/2 h-[16%] w-[62%] -translate-x-1/2 -rotate-3" />
        <figcaption className="absolute -bottom-[16vh] left-[10%] w-[34vh] font-serif text-[3.4vh] italic leading-tight text-white max-md:-bottom-[12vh] max-md:w-[60vw] max-md:text-[2.6vh]">
          {reason.note}
        </figcaption>
      </figure>
    </div>
  );
}

function Letter({ children, progress, at }: { children: string; progress: MotionValue<number>; at: number }) {
  const y = useTransform(progress, [at - 0.06, at], ["60%", "0%"]);
  const opacity = useTransform(progress, [at - 0.06, at], [0, 1]);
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

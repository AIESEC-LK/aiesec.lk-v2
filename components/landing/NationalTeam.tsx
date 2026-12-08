"use client";

import { useRef } from "react";
import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { spotlightPhotos as s } from "@/constants/photos";
import { Photo } from "@/components/home/Photo";

/** One big frame for the national committee: the photo opens to full bleed, then the copy lands on it. */
export function NationalTeam() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const open: [number, number] = [0.02, 0.3];
  const inset = useTransform(p, open, [10, 0]);
  const side = useTransform(p, open, [6, 0]);
  const radius = useTransform(p, open, [28, 0]);
  const clipPath = useMotionTemplate`inset(${inset}% ${side}% ${inset}% ${side}% round ${radius}px)`;
  const photoScale = useTransform(p, [0, 0.55], [1.12, 1]);
  const shade = useTransform(p, [0.22, 0.36], [0, 1]);
  const copyOpacity = useTransform(p, [0.3, 0.4], [0, 1]);
  const copyY = useTransform(p, [0.3, 0.4], ["6vh", "0vh"]);
  const frameScale = useTransform(p, [0.6, 1], [1, 0.92]);
  const frameRadius = useTransform(p, [0.6, 1], [0, 40]);

  const copy = <Copy />;

  if (reduce) {
    return (
      <section aria-labelledby="team-heading" className="relative overflow-hidden bg-ink text-white">
        <Photo photo={s.dinukaSession} sizes="100vw" className="absolute inset-0 h-full w-full object-cover object-[38%_center]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(11_27_46/0.2),rgb(11_27_46/0.85))]" />
        <div className="relative px-[var(--gutter)] py-32">{copy}</div>
      </section>
    );
  }

  return (
    <section ref={ref} aria-labelledby="team-heading" className="sheet relative z-[15] -mt-[100vh] h-[320vh] bg-paper">
      <motion.div style={{ scale: frameScale, borderRadius: frameRadius }} className="sticky top-0 h-[100svh] overflow-hidden bg-paper">
        <motion.div style={{ clipPath }} className="absolute inset-0 overflow-hidden bg-ink">
          <motion.div style={{ scale: photoScale }} className="h-full w-full">
            <Photo
              photo={s.dinukaSession}
              sizes="100vw"
              className="h-full w-full object-cover object-[38%_center]"
            />
          </motion.div>
          <motion.div
            aria-hidden
            style={{ opacity: shade }}
            className="absolute inset-0 bg-[linear-gradient(90deg,rgb(11_27_46/0.05)_20%,rgb(11_27_46/0.82)_62%),linear-gradient(0deg,rgb(11_27_46/0.7),transparent_45%)]"
          />
        </motion.div>

        <motion.div
          style={{ opacity: copyOpacity, y: copyY }}
          className="absolute inset-0 flex items-end px-[var(--gutter)] pb-[9vh] text-white md:items-center md:justify-end md:pb-0"
        >
          {copy}
        </motion.div>
      </motion.div>
    </section>
  );
}

function Copy() {
  return (
    <div className="max-w-[34rem] md:mr-[2vw]">
      <p className="eyebrow text-white/75">National Committee &middot; Term 26.27</p>
      <h2 id="team-heading" className="mt-5 font-display text-[clamp(3rem,7vw,7.5rem)] font-black uppercase leading-[0.82] [font-stretch:68%]">
        Run by students.
        <span className="block font-serif font-normal normal-case italic tracking-[-0.03em] text-sun">Built for the island.</span>
      </h2>
      <p className="mt-7 max-w-[30em] text-[clamp(16px,1.25vw,19px)] leading-relaxed text-white/85">
        Every term a national committee of students takes the lead: setting the direction, backing every chapter
        and opening doors with partners across the country. Young people
        trusting young people.
      </p>
      <p className="mt-8 border-l-2 border-sun pl-4 text-sm text-white/75">
        <span className="font-bold text-white">Dinuka</span>, Member Committee President 26.27
      </p>
    </div>
  );
}

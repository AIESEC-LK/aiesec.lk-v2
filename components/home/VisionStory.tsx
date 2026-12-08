"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Photo } from "./Photo";
import { spotlightPhotos } from "@/constants/photos";
import { vision } from "@/constants/site";

const leadWords = vision.lead.split(" ");
const photo = spotlightPhotos.rajarataLineDance;

/**
 * The term vision told on scroll: a narrow doorway of light opens until the
 * photo behind it fills the screen. Pinned with position: sticky, driven by
 * framer-motion scroll progress, and rendered static for reduced motion.
 */
export function VisionStory() {
  const reduce = useReducedMotion();
  return (
    <section aria-label="Our vision for this term" className="bg-ink text-white">
      {reduce ? <StaticVision /> : <ScrollVision />}
    </section>
  );
}

function ScrollVision() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // The doorway starts wider on small screens so it still reads as a door.
  const [doorInset, setDoorInset] = useState(40);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setDoorInset(mq.matches ? 30 : 40);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const open: [number, number] = [0.3, 0.72];
  const insetX = useTransform(p, open, [doorInset, 0]);
  const insetTop = useTransform(p, open, [24, 0]);
  const insetBottom = useTransform(p, open, [16, 0]);
  const radius = useTransform(p, open, [1000, 0]);
  const clipPath = useMotionTemplate`inset(${insetTop}% ${insetX}% ${insetBottom}% ${insetX}% round ${radius}px ${radius}px 0px 0px)`;

  const photoScale = useTransform(p, [0.2, 0.8], [1.3, 1]);
  const glow = useTransform(p, [0.12, 0.3, 0.6], [1, 0.85, 0]);
  const spill = useTransform(p, [0.1, 0.3, 0.5], [0.2, 1, 0]);
  const doorOpacity = useTransform(p, [0.04, 0.14], [0, 1]);

  // The walking figures from the AIESEC logo cross the floor and step through the door.
  const walkX = useTransform(p, [0, 0.3], ["-55vw", "0vw"]);
  const walkScale = useTransform(p, [0.12, 0.32], [1, 0.5]);
  const walkOpacity = useTransform(p, [0, 0.04, 0.26, 0.33], [0, 1, 1, 0]);

  const leadOpacity = useTransform(p, [0.3, 0.42], [1, 0]);
  const leadY = useTransform(p, [0.3, 0.42], ["0%", "-30%"]);
  const payoffOpacity = useTransform(p, [0.74, 0.84], [0, 1]);
  const payoffY = useTransform(p, [0.74, 0.86], ["30%", "0%"]);
  const shade = useTransform(p, [0.7, 0.84], [0, 1]);
  const progress = useTransform(p, [0, 1], [0, 1]);

  return (
    <div ref={ref} className="relative h-[340vh] md:h-[420vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <p className="eyebrow absolute left-5 top-24 z-20 text-white/70 md:left-10 md:top-28">
          Our vision for this term
        </p>

        {/* Light spilling out of the doorway onto the floor. */}
        <motion.div
          aria-hidden
          style={{ opacity: spill }}
          className="absolute inset-x-0 bottom-0 h-[24%] bg-[radial-gradient(60%_100%_at_50%_0%,rgb(255_244_222/0.35),transparent_70%)]"
        />

        <motion.div
          aria-hidden
          style={{ x: walkX, scale: walkScale, opacity: walkOpacity }}
          className="absolute bottom-[16%] left-1/2 z-10 -ml-[min(18vw,180px)] w-[min(36vw,360px)] origin-bottom mix-blend-difference"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/navigation/aiesec-walkers-white.png" alt="" width={389} height={169} className="w-full" />
        </motion.div>

        <motion.div style={{ clipPath, opacity: doorOpacity }} className="absolute inset-0 will-change-[clip-path]">
          <motion.div style={{ scale: photoScale }} className="h-full w-full">
            <Photo photo={photo} sizes="100vw" className="h-full w-full object-cover" />
          </motion.div>
          <motion.div aria-hidden style={{ opacity: glow }} className="absolute inset-0 bg-[#fff4de]" />
          <motion.div
            aria-hidden
            style={{ opacity: shade }}
            className="absolute inset-0 bg-[linear-gradient(180deg,rgb(11_27_46/0.2),rgb(11_27_46/0.75))]"
          />
        </motion.div>

        <motion.h2
          style={{ opacity: leadOpacity, y: leadY }}
          className="display absolute inset-x-5 top-[38%] z-10 text-center text-[clamp(3rem,9vw,8.5rem)] mix-blend-difference md:inset-x-10"
        >
          {leadWords.map((word, i) => (
            <Word key={word} progress={p} index={i} total={leadWords.length}>
              {word}
            </Word>
          ))}
        </motion.h2>

        <motion.div
          style={{ opacity: payoffOpacity, y: payoffY }}
          className="absolute inset-x-5 bottom-[14%] z-10 md:inset-x-10"
        >
          <p className="display text-[clamp(3rem,10vw,9.5rem)]">
            Unlock the <span className="font-serif font-normal italic tracking-[-0.02em]">growth.</span>
          </p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
            Growth lives past the edge of what you know: a new country, a team you have never led, a room
            full of strangers. This term, every chapter, exchange and project starts with that first step.
          </p>
        </motion.div>

        <div aria-hidden className="absolute inset-x-5 bottom-6 z-20 h-px bg-white/20 md:inset-x-10">
          <motion.div style={{ scaleX: progress }} className="h-px origin-left bg-white" />
        </div>
      </div>
    </div>
  );
}

function Word({
  children,
  progress,
  index,
  total,
}: {
  children: string;
  progress: MotionValue<number>;
  index: number;
  total: number;
}) {
  const start = 0.02 + (index / total) * 0.16;
  const opacity = useTransform(progress, [start, start + 0.06], [0.12, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block whitespace-pre">
      {children}{" "}
    </motion.span>
  );
}

function StaticVision() {
  return (
    <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
      <p className="eyebrow mb-8 text-white/70">Our vision for this term</p>
      <h2 className="display text-[clamp(3rem,9vw,8.5rem)]">{vision.lead}</h2>
      <Photo photo={photo} sizes="100vw" className="my-12 aspect-[16/9] w-full object-cover" />
      <p className="display text-[clamp(3rem,9vw,8.5rem)]">
        Unlock the <span className="font-serif font-normal italic">growth.</span>
      </p>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
        Growth lives past the edge of what you know: a new country, a team you have never led, a room full of
        strangers. This term, every chapter, exchange and project starts with that first step.
      </p>
    </div>
  );
}

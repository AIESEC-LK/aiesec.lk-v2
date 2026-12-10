"use client";

import { useRef, type CSSProperties } from "react";
import {
  easeIn,
  easeInOut,
  easeOut,
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useSpring,
  useTime,
  useTransform,
  type MotionStyle,
  type MotionValue,
} from "framer-motion";
import {
  albumPhotos as a,
  congressPhotos as c,
  hostPhotos as h,
  islandPhotos as i,
  spotlightPhotos as s,
  type PhotoAsset,
} from "@/constants/photos";
import { entities } from "@/constants/entities";
import { Photo } from "@/components/home/Photo";

/**
 * Each scene (the intro, then every number) gets its own ring of photos orbiting the copy in 3D.
 * The rings drift slowly on their own; scrolling only nudges them, eased through a spring, and
 * each one settles away as the next rises in. Calm enough to linger on, never a spinning top.
 */
const rings: PhotoAsset[][] = [
  // From campus to the world
  [a.walkingTogether, a.courtyardLaugh, s.threeFriends, a.threeDelegates, a.smilingTrio, s.outdoorLaughter, a.handsUp, a.selfieCrowd],
  // Students leading right now
  [s.akeshSpeaking, a.igniteShirt, s.imTrioLaptop, a.twoFriends, s.dinukaSession, a.teamPose, a.biggestFear, s.mcTeamPortrait],
  // University chapters
  [s.wayambaLegacy, a.greenTeam, a.maroonTeam, s.rajarataLineDance, a.threeFriendsRed, a.greenJerseys, s.showcaserShirt, a.redCrowd],
  // Exchanges, in and out
  [h.boat, i.beach, h.sarongTrio, c.sarongPair, h.waterfall, i.schoolVisit, a.vietnamDance, h.lineup],
  // Years building leaders
  [h.garden, c.everyone, h.selfie, a.cheer, h.sweets, c.friends, h.trio, a.purpleLight],
];

const beats = [
  { target: 1800, plus: true, label: "students leading right now" },
  { target: entities.length, plus: false, label: "university chapters, Jaffna to Ruhuna" },
  { target: 1500, plus: true, label: "exchanges, in and out of Sri Lanka" },
  { target: 30, plus: true, label: "years building leaders" },
];

const format = (n: number, plus: boolean) => `${Math.round(n).toLocaleString("en-US")}${plus ? "+" : ""}`;

/** Scroll windows: the intro, then one per number. The last one holds to the end. */
const SPAN = 0.16;
const windows = rings.map((_, k) => ({
  from: k === 0 ? 0 : 0.24 + (k - 1) * SPAN,
  to: k === 0 ? 0.22 : k === rings.length - 1 ? 1 : 0.24 + k * SPAN,
  last: k === rings.length - 1,
}));

export function FirstSteps() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const introOpacity = useTransform(p, [0, 0.05, 0.18, 0.22], [0, 1, 1, 0]);
  const introY = useTransform(p, [0.18, 0.22], ["0%", "-20%"]);

  if (reduce) return <StaticSteps />;

  return (
    <section ref={ref} aria-labelledby="steps-heading" className="sheet relative z-30 -mt-[100vh] h-[620vh] bg-paper text-ink">
      <div className="sticky top-0 h-[100svh] overflow-hidden [perspective:1600px] max-md:[perspective:900px]">
        {rings.map((photos, k) => (
          <Ring key={k} photos={photos} scene={k} progress={p} {...windows[k]} />
        ))}

        <motion.div
          style={{ opacity: introOpacity, y: introY }}
          className="halo absolute left-1/2 top-1/2 z-20 w-[min(860px,88vw)] -translate-x-1/2 -translate-y-1/2 text-center"
        >
          <h2 id="steps-heading" className="font-serif text-[clamp(34px,4.4vw,78px)] leading-[1.04] tracking-[-0.012em]">
            From campus to the world. <em className="text-blue">And the world to campus.</em>
          </h2>
          <p className="mx-auto mt-[4vh] max-w-[38em] font-serif text-[clamp(18px,1.5vw,26px)] leading-normal text-ink/80">
            Join a chapter at your university and you could be leading a team by your second semester. Then
            cross a border: every year our members head out on exchange, and young people from across the
            world come to live, work and volunteer on the island.
          </p>
        </motion.div>

        {beats.map((beat, k) => (
          <Beat key={beat.label} beat={beat} index={k} progress={p} />
        ))}
      </div>
    </section>
  );
}

/** Slow ambient drift, in degrees per second: about one full lap every two and a half minutes. */
const DRIFT = 2.4;
/** How far scrolling through a whole scene turns its ring. Small on purpose: scroll guides, it never spins. */
const SCROLL_TURN = 26;
/** Hand-off between rings: the old one settles up and away, then the new one rises in. */
const FADE = 0.04;
/** A gentle, uneven lift per seat so the orbit feels hand placed rather than machined. */
const lifts = [-6, 4, -2, 7, -5, 2, -7, 5];

function Ring({
  photos,
  scene,
  from,
  to,
  last,
  progress,
}: {
  photos: PhotoAsset[];
  scene: number;
  from: number;
  to: number;
  last: boolean;
  progress: MotionValue<number>;
}) {
  const time = useTime();
  // Scroll is eased through a soft spring, so a fast flick on a trackpad still glides.
  const smooth = useSpring(progress, { stiffness: 55, damping: 22, mass: 0.6, restDelta: 0.0001 });
  const start = scene * 17;
  const first = scene === 0;

  const spin = useTransform([smooth, time], ([v, t]: number[]) => {
    const local = Math.min(1, Math.max(0, (v - from) / (to - from)));
    return Math.round((start + (DRIFT * t) / 1000 + local * SCROLL_TURN) * 100) / 100;
  });

  // One ring finishes leaving before the next arrives, so two never blur into each other.
  const inStart = from;
  const inEnd = from + (first ? 0.04 : FADE);
  const outStart = to - FADE;
  const outEnd = to;
  const ease = [easeOut, easeInOut, easeIn];

  const opacity = useTransform(progress, last ? [inStart, inEnd] : [inStart, inEnd, outStart, outEnd], last ? [0, 1] : [0, 1, 1, 0], {
    ease: last ? [easeOut] : ease,
  });
  const scale = useTransform(progress, last ? [inStart, inEnd] : [inStart, inEnd, outStart, outEnd], last ? [0.9, 1] : [0.9, 1, 1, 1.08], {
    ease: last ? [easeOut] : ease,
  });
  const rise = useTransform(progress, last ? [inStart, inEnd] : [inStart, inEnd, outStart, outEnd], last ? [5, 0] : [5, 0, 0, -5], {
    ease: last ? [easeOut] : ease,
  });
  // The camera breathes very slightly over the scene instead of swinging.
  const tilt = useTransform(progress, [from, to], [-15, -11]);
  const transform = useMotionTemplate`translate(-50%, -50%) translateY(${rise}vh) scale(${scale}) rotateX(${tilt}deg)`;

  return (
    <motion.div
      aria-hidden
      style={{ transform, opacity, "--spin": spin } as MotionStyle}
      className="ring-stage pointer-events-none absolute left-1/2 top-1/2 h-0 w-0 [transform-style:preserve-3d]"
    >
      {photos.map((photo, k) => (
        <figure
          key={photo.name}
          style={{ "--seat": (k * 360) / photos.length, "--lift": `${lifts[k % lifts.length]}%` } as CSSProperties}
          className="ring-card absolute left-0 top-0 w-[var(--ring-card)] overflow-hidden rounded-[14px] bg-[#e6ded6] shadow-[0_24px_48px_-22px_rgb(11_27_46/0.5)] ring-[3px] ring-white"
        >
          <Photo photo={photo} sizes="(min-width: 768px) 14vw, 28vw" className="aspect-[4/5] w-full object-cover" />
        </figure>
      ))}
    </motion.div>
  );
}

function Beat({ beat, index, progress }: { beat: (typeof beats)[number]; index: number; progress: MotionValue<number> }) {
  const start = 0.24 + index * SPAN;
  const last = index === beats.length - 1;
  const opacity = useTransform(progress, [start, start + 0.035, start + SPAN - 0.03, start + SPAN], [0, 1, 1, last ? 1 : 0]);
  const scale = useTransform(progress, [start, start + 0.06], [0.94, 1], { ease: easeOut });
  const y = useTransform(progress, [start + SPAN - 0.03, start + SPAN], ["0%", last ? "0%" : "-12%"], { ease: easeIn });
  // The number rolls up from zero as its ring swings in.
  const count = useTransform(progress, [start, start + 0.09], [0, beat.target], { clamp: true, ease: easeOut });
  const text = useTransform(count, (n) => format(n, beat.plus));
  return (
    <motion.div
      style={{ opacity, scale, y }}
      className="halo pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 px-[6vw] py-[5vh] text-center max-md:w-[96vw]"
    >
      <p className="sr-only">{format(beat.target, beat.plus)}</p>
      <motion.p
        aria-hidden
        className="font-display text-[min(30vw,34vh)] font-black leading-[0.8] tracking-[-0.02em] text-blue tabular-nums [font-stretch:68%]"
      >
        {text}
      </motion.p>
      <p className="mt-4 font-serif text-[clamp(22px,2.4vw,40px)] italic">{beat.label}</p>
    </motion.div>
  );
}

function StaticSteps() {
  return (
    <section aria-labelledby="steps-heading" className="bg-paper px-[var(--gutter)] py-24 text-ink">
      <h2 id="steps-heading" className="max-w-4xl font-serif text-[clamp(2.2rem,4.4vw,4.8rem)] leading-tight">
        From campus to the world. <em className="text-blue">And the world to campus.</em>
      </h2>
      <dl className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {beats.map((b) => (
          <div key={b.label} className="border-t border-ink/20 pt-5">
            <dt className="font-display text-6xl font-black text-blue">{format(b.target, b.plus)}</dt>
            <dd className="mt-2 font-serif text-xl italic">{b.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

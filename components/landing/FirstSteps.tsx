"use client";

import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useTransform,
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
 * Each scene (the intro, then every number) gets its own carousel of photos that orbits the copy
 * in 3D as you scroll. A ring swings in, turns while its number counts up, then flies past the
 * camera so the next one can take its place.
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
  // Alternate the spin so consecutive rings feel like different rides, not one long loop.
  const dir = scene % 2 ? -1 : 1;
  const start = scene * 23;
  const enterEnd = from + 0.06;
  const exitStart = to - 0.05;

  const spin = useTransform(progress, [from, to], [start, start + dir * (last ? 150 : 120)]);
  const tilt = useTransform(progress, [from, enterEnd], [-48, -16]);
  const scale = useTransform(progress, [from, enterEnd, exitStart, to], [0.45, 1, 1, last ? 1 : 1.9]);
  const opacity = useTransform(progress, [from, from + 0.035, exitStart, to], [0, 1, 1, last ? 1 : 0]);
  const transform = useMotionTemplate`translate(-50%, -50%) scale(${scale}) rotateX(${tilt}deg)`;

  return (
    <motion.div
      aria-hidden
      style={{ transform, opacity }}
      className="ring-stage pointer-events-none absolute left-1/2 top-1/2 h-0 w-0 [transform-style:preserve-3d]"
    >
      {photos.map((photo, k) => (
        <RingCard key={photo.name} photo={photo} offset={(k * 360) / photos.length} spin={spin} />
      ))}
    </motion.div>
  );
}

function RingCard({ photo, offset, spin }: { photo: PhotoAsset; offset: number; spin: MotionValue<number> }) {
  // Each card rides the ring but turns back to face the viewer, like a carousel seat.
  const transform = useTransform(spin, (v) => {
    const angle = (v + offset).toFixed(2);
    return `translate(-50%, -50%) rotateY(${angle}deg) translateZ(var(--ring-r)) rotateY(-${angle}deg)`;
  });
  // Cards at the back of the ring fade a little, so the eye reads the depth.
  const opacity = useTransform(spin, (v) => Math.round((0.4 + 0.6 * ((Math.cos(((v + offset) * Math.PI) / 180) + 1) / 2)) * 1000) / 1000);
  return (
    <motion.figure
      style={{ transform, opacity }}
      className="absolute left-0 top-0 w-[var(--ring-card)] overflow-hidden rounded-[12px] bg-[#e6ded6] shadow-[0_22px_44px_-20px_rgb(11_27_46/0.55)] ring-4 ring-white"
    >
      <Photo photo={photo} sizes="(min-width: 768px) 14vw, 28vw" className="aspect-[4/5] w-full object-cover" />
    </motion.figure>
  );
}

function Beat({ beat, index, progress }: { beat: (typeof beats)[number]; index: number; progress: MotionValue<number> }) {
  const start = 0.24 + index * SPAN;
  const last = index === beats.length - 1;
  const opacity = useTransform(progress, [start, start + 0.035, start + SPAN - 0.03, start + SPAN], [0, 1, 1, last ? 1 : 0]);
  const scale = useTransform(progress, [start, start + 0.06], [0.8, 1]);
  const y = useTransform(progress, [start + SPAN - 0.03, start + SPAN], ["0%", last ? "0%" : "-30%"]);
  // The number rolls up from zero as its ring swings in.
  const count = useTransform(progress, [start, start + 0.08], [0, beat.target], { clamp: true });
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

"use client";

import { useRef } from "react";
import {
  easeIn,
  easeInOut,
  easeOut,
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useSpring,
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
 * Each scene (the intro, then every number) gets its own set of big photos that float up past the
 * copy as you scroll. Nearer photos are larger and rise faster, farther ones drift slower, so the
 * page reads as depth. Scroll is eased through a spring, so it floats rather than races.
 */
const scenes: PhotoAsset[][] = [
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
const windows = scenes.map((_, k) => ({
  from: k === 0 ? 0 : 0.24 + (k - 1) * SPAN,
  to: k === 0 ? 0.22 : k === scenes.length - 1 ? 1 : 0.24 + k * SPAN,
  last: k === scenes.length - 1,
}));

export function FirstSteps() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // The photos ride an eased copy of scroll, so they float a beat behind the page.
  const smooth = useSpring(p, { stiffness: 60, damping: 20, mass: 0.7, restDelta: 0.0001 });
  const introOpacity = useTransform(p, [0, 0.05, 0.18, 0.22], [0, 1, 1, 0]);
  const introY = useTransform(p, [0.18, 0.22], ["0%", "-20%"]);

  if (reduce) return <StaticSteps />;

  return (
    <section ref={ref} aria-labelledby="steps-heading" className="sheet relative z-30 -mt-[100vh] h-[620vh] bg-paper text-ink">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {scenes.map((photos, k) => (
          <Gallery key={k} photos={photos} scene={k} progress={p} smooth={smooth} {...windows[k]} />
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

/**
 * Where each photo floats, as a share of the screen. Nearer photos (higher depth) are bigger and
 * travel faster, farther ones drift slower and sit back a little, so scrolling reads as depth.
 * The centre column stays mostly clear for the number.
 */
type Slot = { x: number; y: number; w: number; depth: number };
const desktopSlots: Slot[] = [
  { x: 2, y: 8, w: 18, depth: 1 },
  { x: 25, y: 60, w: 13, depth: 0.65 },
  { x: 76, y: 2, w: 16, depth: 0.85 },
  { x: 81, y: 50, w: 17, depth: 1.15 },
  { x: 7, y: 72, w: 15, depth: 0.8 },
  { x: 57, y: 80, w: 19, depth: 1.25 },
  { x: 39, y: -16, w: 12, depth: 0.55 },
  { x: 47, y: 102, w: 13, depth: 0.6 },
];
const mobileSlots: Slot[] = [
  { x: 2, y: 4, w: 42, depth: 1 },
  { x: 56, y: 12, w: 40, depth: 0.8 },
  { x: -8, y: 42, w: 34, depth: 0.65 },
  { x: 72, y: 46, w: 34, depth: 0.75 },
  { x: 4, y: 70, w: 40, depth: 1.15 },
  { x: 54, y: 76, w: 42, depth: 1.2 },
  { x: 30, y: -14, w: 32, depth: 0.55 },
  { x: 28, y: 98, w: 34, depth: 0.6 },
];
/** How far a photo of depth 1 travels across its scene, in vh. Close to scroll speed: it floats, never races. */
const TRAVEL = 58;
/** Photos arrive just before their number and leave just after, with a short breath between sets. */
const PAD = 0.012;

function Gallery({
  photos,
  scene,
  from,
  to,
  last,
  progress,
  smooth,
}: {
  photos: PhotoAsset[];
  scene: number;
  from: number;
  to: number;
  last: boolean;
  progress: MotionValue<number>;
  smooth: MotionValue<number>;
}) {
  // Mirror every other scene so each number gets a fresh arrangement.
  const mirror = scene % 2 === 1;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {photos.map((photo, k) => (
        <FloatingPhoto
          key={photo.name}
          photo={photo}
          desktop={desktopSlots[k % desktopSlots.length]}
          mobile={mobileSlots[k % mobileSlots.length]}
          mirror={mirror}
          tilt={(k % 2 ? 1 : -1) * (1 + (k % 3) * 0.6)}
          from={from}
          to={to}
          last={last}
          first={scene === 0}
          progress={progress}
          smooth={smooth}
        />
      ))}
    </div>
  );
}

function FloatingPhoto({
  photo,
  desktop,
  mobile,
  mirror,
  tilt,
  from,
  to,
  last,
  first,
  progress,
  smooth,
}: {
  photo: PhotoAsset;
  desktop: Slot;
  mobile: Slot;
  mirror: boolean;
  tilt: number;
  from: number;
  to: number;
  last: boolean;
  first: boolean;
  progress: MotionValue<number>;
  smooth: MotionValue<number>;
}) {
  const depth = desktop.depth;
  const a = first ? from : from - PAD;
  const b = last ? 1 : to + PAD;
  // Rise through the frame on the eased scroll, faster the nearer it is. The last scene comes to rest.
  const y = useTransform(smooth, [a, b], [TRAVEL * depth, last ? 0 : -TRAVEL * depth]);
  const rotate = useTransform(smooth, [a, b], [tilt, last ? tilt * 0.4 : -tilt * 0.4]);
  const fade = 0.04;
  const opacity = useTransform(
    progress,
    last ? [a, a + fade] : [a, a + fade, b - fade, b],
    last ? [0, 1] : [0, 1, 1, 0],
    { ease: easeInOut },
  );
  const transform = useMotionTemplate`translate3d(0, ${y}vh, 0) rotate(${rotate}deg)`;
  const near = depth >= 1;
  const mx = (slot: Slot) => (mirror ? 100 - slot.x - slot.w : slot.x);

  return (
    <motion.figure
      style={
        {
          transform,
          opacity,
          zIndex: Math.round(depth * 10),
          "--x": `${mx(desktop)}vw`,
          "--y": `${desktop.y}vh`,
          "--w": `${desktop.w}vw`,
          "--xm": `${mx(mobile)}vw`,
          "--ym": `${mobile.y}vh`,
          "--wm": `${mobile.w}vw`,
        } as MotionStyle
      }
      className={`absolute left-[var(--x)] top-[var(--y)] w-[var(--w)] overflow-hidden rounded-[18px] bg-[#e6ded6] ring-[5px] ring-white will-change-transform max-md:left-[var(--xm)] max-md:top-[var(--ym)] max-md:w-[var(--wm)] max-md:rounded-[12px] max-md:ring-[3px] ${
        near ? "shadow-[0_40px_80px_-30px_rgb(11_27_46/0.55)]" : "shadow-[0_24px_50px_-28px_rgb(11_27_46/0.45)] brightness-[0.97] saturate-[0.9]"
      }`}
    >
      <Photo photo={photo} sizes="(min-width: 768px) 20vw, 42vw" className="aspect-[4/5] w-full object-cover" />
    </motion.figure>
  );
}

function Beat({ beat, index, progress }: { beat: (typeof beats)[number]; index: number; progress: MotionValue<number> }) {
  const start = 0.24 + index * SPAN;
  const last = index === beats.length - 1;
  const opacity = useTransform(progress, [start, start + 0.035, start + SPAN - 0.03, start + SPAN], [0, 1, 1, last ? 1 : 0]);
  const scale = useTransform(progress, [start, start + 0.06], [0.94, 1], { ease: easeOut });
  const y = useTransform(progress, [start + SPAN - 0.03, start + SPAN], ["0%", last ? "0%" : "-12%"], { ease: easeIn });
  // The number rolls up from zero as its photos float in.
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

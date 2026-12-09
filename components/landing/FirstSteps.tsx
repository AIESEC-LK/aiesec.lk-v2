"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { albumPhotos as a, hostPhotos as h, spotlightPhotos as s, type PhotoAsset } from "@/constants/photos";
import { entities } from "@/constants/entities";
import { Photo } from "@/components/home/Photo";

type Shot = { photo: PhotoAsset; x: number; y: number; w: number; tilt: number };

/**
 * One small group of photos per scene (the intro, then each number). A group arrives with its
 * number, drifts gently while it is on screen and leaves as the next number takes over, so the
 * photos always move in step with the story. Corners only: the centre stays clear for the copy.
 */
const shotsByScene: Shot[][] = [
  [
    { photo: s.threeFriends, x: 4, y: 10, w: 15, tilt: -4 },
    { photo: a.smilingTrio, x: 70, y: 8, w: 12, tilt: 3 },
    { photo: s.outdoorLaughter, x: 7, y: 64, w: 13, tilt: 2 },
    { photo: a.handsUp, x: 74, y: 60, w: 14, tilt: -3 },
  ],
  [
    { photo: s.akeshSpeaking, x: 8, y: 12, w: 12, tilt: 3 },
    { photo: a.igniteShirt, x: 78, y: 14, w: 11, tilt: -5 },
    { photo: a.twoFriends, x: 70, y: 64, w: 13, tilt: 4 },
  ],
  [
    { photo: s.wayambaLegacy, x: 72, y: 8, w: 15, tilt: 4 },
    { photo: h.lineup, x: 4, y: 58, w: 15, tilt: -3 },
    { photo: h.trio, x: 10, y: 10, w: 11, tilt: 2 },
  ],
  [
    { photo: h.boat, x: 5, y: 12, w: 14, tilt: -3 },
    { photo: h.sarongTrio, x: 78, y: 10, w: 10, tilt: 4 },
    { photo: h.waterfall, x: 74, y: 60, w: 11, tilt: -4 },
  ],
  [
    { photo: h.garden, x: 70, y: 10, w: 14, tilt: 3 },
    { photo: h.selfie, x: 6, y: 62, w: 14, tilt: -2 },
    { photo: h.sweets, x: 8, y: 12, w: 10, tilt: 5 },
  ],
];

const beats = [
  { value: "1,800+", label: "students leading right now" },
  { value: String(entities.length), label: "university chapters, Jaffna to Ruhuna" },
  { value: "1,500+", label: "exchanges, in and out of Sri Lanka" },
  { value: "30+", label: "years building leaders" },
];

/** Scroll windows: the intro, then one window per number. The last one holds to the end. */
const SPAN = 0.16;
const scenes = shotsByScene.map((shots, i) => ({
  shots,
  from: i === 0 ? 0 : 0.24 + (i - 1) * SPAN,
  to: i === 0 ? 0.22 : i === shotsByScene.length - 1 ? 1 : 0.24 + i * SPAN,
  last: i === shotsByScene.length - 1,
}));

export function FirstSteps() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const introOpacity = useTransform(p, [0, 0.06, 0.18, 0.22], [0, 1, 1, 0]);
  const introY = useTransform(p, [0.18, 0.22], ["0%", "-20%"]);

  if (reduce) return <StaticSteps />;

  return (
    <section ref={ref} aria-labelledby="steps-heading" className="sheet relative z-30 -mt-[100vh] h-[560vh] bg-paper text-ink">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {scenes.map((scene) =>
          scene.shots.map((shot, k) => (
            <SceneShot key={shot.photo.name} shot={shot} order={k} from={scene.from} to={scene.to} last={scene.last} progress={p} />
          )),
        )}

        <motion.div
          style={{ opacity: introOpacity, y: introY }}
          className="absolute left-1/2 top-1/2 z-20 w-[min(860px,88vw)] -translate-x-1/2 -translate-y-1/2 text-center"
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

        {beats.map((beat, i) => (
          <Beat key={beat.label} beat={beat} index={i} progress={p} />
        ))}
      </div>
    </section>
  );
}

function SceneShot({
  shot,
  order,
  from,
  to,
  last,
  progress,
}: {
  shot: Shot;
  order: number;
  from: number;
  to: number;
  last: boolean;
  progress: MotionValue<number>;
}) {
  // A small stagger so a group settles one photo after another rather than all at once.
  const d = order * 0.012;
  const inEnd = from + 0.05 + d;
  const outStart = to - 0.045;
  const opacity = useTransform(progress, [from + d, inEnd, outStart, to], [0, 1, 1, last ? 1 : 0]);
  const scale = useTransform(progress, [from + d, inEnd + 0.01, outStart, to], [0.86, 1, 1, last ? 1 : 1.05]);
  // One continuous, gentle drift across the whole window, a little quicker on the way out.
  const y = useTransform(progress, [from, outStart, to], ["7vh", "-3vh", last ? "-3vh" : "-11vh"]);
  return (
    <motion.figure
      style={{
        y,
        opacity,
        scale,
        left: `${shot.x}%`,
        width: `${shot.w}vw`,
        rotate: `${shot.tilt}deg`,
        // Phones stack the copy taller, so the lower photos sit further down there.
        ["--top" as string]: `${shot.y}%`,
        ["--top-phone" as string]: `${shot.y >= 50 ? 74 : shot.y}%`,
      }}
      className="absolute top-[var(--top-phone)] md:top-[var(--top)] min-w-[96px] overflow-hidden rounded-[10px] bg-[#e6ded6] shadow-[0_18px_40px_-18px_rgb(11_27_46/0.45)] will-change-transform md:min-w-[110px]"
    >
      <Photo photo={shot.photo} sizes="(min-width: 768px) 16vw, 30vw" className="aspect-[4/5] w-full object-cover" />
    </motion.figure>
  );
}

function Beat({ beat, index, progress }: { beat: (typeof beats)[number]; index: number; progress: MotionValue<number> }) {
  const span = SPAN;
  const start = 0.24 + index * span;
  const last = index === beats.length - 1;
  const opacity = useTransform(progress, [start, start + 0.04, start + span - 0.03, start + span], [0, 1, 1, last ? 1 : 0]);
  const scale = useTransform(progress, [start, start + 0.06], [0.8, 1]);
  const y = useTransform(progress, [start + span - 0.03, start + span], ["0%", last ? "0%" : "-30%"]);
  return (
    <motion.div
      style={{ opacity, scale, y }}
      className="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 text-center max-md:w-[92vw] max-md:bg-[radial-gradient(closest-side,rgb(247_241_234)_55%,rgb(247_241_234/0.85)_75%,transparent)] max-md:py-14"
    >
      <p className="font-display text-[min(30vw,34vh)] font-black leading-[0.8] tracking-[-0.02em] text-blue [font-stretch:68%]">
        {beat.value}
      </p>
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
            <dt className="font-display text-6xl font-black text-blue">{b.value}</dt>
            <dd className="mt-2 font-serif text-xl italic">{b.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

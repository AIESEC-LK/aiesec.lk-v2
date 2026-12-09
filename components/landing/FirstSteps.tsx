"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { albumPhotos as a, hostPhotos as h, spotlightPhotos as s, type PhotoAsset } from "@/constants/photos";
import { entities } from "@/constants/entities";
import { Photo } from "@/components/home/Photo";

/** Photos scattered around the frame; depth sets size and how fast they float. */
const floaters: { photo: PhotoAsset; x: number; y: number; w: number; depth: number; tilt: number }[] = [
  { photo: s.threeFriends, x: 4, y: 58, w: 17, depth: 1, tilt: -4 },
  { photo: a.smilingTrio, x: 18, y: 4, w: 13, depth: 0.6, tilt: 3 },
  { photo: s.wayambaLegacy, x: 74, y: 6, w: 19, depth: 1.1, tilt: 4 },
  { photo: a.handsUp, x: 80, y: 52, w: 15, depth: 0.8, tilt: -3 },
  { photo: s.akeshSpeaking, x: 6, y: 14, w: 12, depth: 0.5, tilt: 2 },
  { photo: a.twoFriends, x: 72, y: 78, w: 13, depth: 0.7, tilt: 5 },
  { photo: s.outdoorLaughter, x: 12, y: 84, w: 16, depth: 1.2, tilt: -2 },
  { photo: a.igniteShirt, x: 88, y: 26, w: 10, depth: 0.5, tilt: -6 },
  // A second wave that drifts up later, so the later numbers are not left on an empty page.
  { photo: h.sweets, x: 70, y: 82, w: 8, depth: 0.7, tilt: 6 },
  { photo: h.boat, x: 2, y: 92, w: 11, depth: 0.9, tilt: 3 },
  { photo: h.waterfall, x: 88, y: 100, w: 9, depth: 1, tilt: -5 },
  { photo: h.sarongTrio, x: 20, y: 108, w: 9, depth: 1.1, tilt: -4 },
  { photo: h.lineup, x: 73, y: 116, w: 12, depth: 1.2, tilt: 3 },
  { photo: h.garden, x: 3, y: 122, w: 12, depth: 1.25, tilt: -3 },
  { photo: h.selfie, x: 87, y: 128, w: 11, depth: 1.3, tilt: 2 },
  { photo: h.trio, x: 17, y: 134, w: 10, depth: 1.3, tilt: 4 },
];

const beats = [
  { value: "1,800+", label: "students leading right now" },
  { value: String(entities.length), label: "university chapters, Jaffna to Ruhuna" },
  { value: "1,500+", label: "exchanges, in and out of Sri Lanka" },
  { value: "30+", label: "years building leaders" },
];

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
        {floaters.map((f) => (
          <Floater key={f.photo.name} floater={f} progress={p} />
        ))}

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

function Floater({ floater, progress }: { floater: (typeof floaters)[number]; progress: MotionValue<number> }) {
  const y = useTransform(progress, [0, 1], [`${30 * floater.depth}vh`, `${-60 * floater.depth}vh`]);
  const opacity = useTransform(progress, [0, 0.08, 0.86, 0.95], [0, 1, 1, 0]);
  const scale = useTransform(progress, [0, 0.12], [0.85, 1]);
  return (
    <motion.figure
      style={{ y, opacity, scale, left: `${floater.x}%`, top: `${floater.y}%`, width: `${floater.w}vw`, rotate: `${floater.tilt}deg` }}
      className="absolute min-w-[84px] overflow-hidden md:min-w-[110px] rounded-[10px] bg-[#e6ded6] shadow-[0_18px_40px_-18px_rgb(11_27_46/0.45)]"
    >
      <Photo photo={floater.photo} sizes="20vw" className="aspect-[4/5] w-full object-cover" />
    </motion.figure>
  );
}

function Beat({ beat, index, progress }: { beat: (typeof beats)[number]; index: number; progress: MotionValue<number> }) {
  const span = 0.16;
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

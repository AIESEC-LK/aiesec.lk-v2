"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { congressPhotos as c, islandPhotos as i, spotlightPhotos as s, type PhotoAsset } from "@/constants/photos";
import { GoAbroadButton, PartnerButton } from "./CtaButtons";
import { intro } from "./introState";
import { HelloCycle } from "./HelloCycle";
import { Photo } from "@/components/home/Photo";
import { entities } from "@/constants/entities";

type Rect = { top: number; left: number; width: number; height: number };
type Say = { text: string; tone: string; at: string };
type Tile = Rect & {
  photo: PhotoAsset;
  drift: [number, number];
  delay: number;
  say?: Say;
};

const hello = (text: string, tone: string, at = "left-3 top-3"): Say => ({
  text,
  tone,
  at,
});

/**
 * Layouts in percent of the viewport: a bento of members and visitors around the video tile,
 * which then opens up to fill the screen.
 */
const layouts: Record<"wide" | "narrow", { video: Rect; headline: Rect; info: Rect; tiles: Tile[] }> = {
  wide: {
    headline: { top: 11, left: 3, width: 50, height: 37 },
    info: { top: 51, left: 3, width: 29.5, height: 38 },
    video: { top: 51, left: 34, width: 26, height: 38 },
    tiles: [
      {
        photo: c.batikTrio,
        top: 11,
        left: 54.5,
        width: 20.5,
        height: 37,
        drift: [30, -40],
        delay: 0.1,
        say: hello("welcome home!", "bg-sun text-ink"),
      },
      {
        photo: c.hug,
        top: 11,
        left: 76.5,
        width: 20.5,
        height: 37,
        drift: [50, -20],
        delay: 0.2,
        say: hello("ayubowan!", "bg-blue text-white", "right-3 top-3"),
      },
      {
        photo: c.selfie,
        top: 51,
        left: 61.5,
        width: 20.5,
        height: 38,
        drift: [40, 30],
        delay: 0.3,
        say: hello("vanakkam!", "bg-white text-ink", "left-3 bottom-4"),
      },
      {
        photo: s.delegateBraids,
        top: 51,
        left: 83.5,
        width: 13.5,
        height: 18.5,
        drift: [60, 10],
        delay: 0.4,
      },
      {
        photo: i.beach,
        top: 70.5,
        left: 83.5,
        width: 13.5,
        height: 18.5,
        drift: [60, 40],
        delay: 0.5,
      },
    ],
  },
  narrow: {
    headline: { top: 9.5, left: 5, width: 90, height: 24 },
    info: { top: 52.5, left: 5, width: 90, height: 19 },
    video: { top: 73, left: 5, width: 58, height: 17 },
    tiles: [
      {
        photo: c.batikTrio,
        top: 35,
        left: 5,
        width: 44,
        height: 16,
        drift: [-40, -20],
        delay: 0.1,
        say: hello("welcome home!", "bg-sun text-ink"),
      },
      {
        photo: c.hug,
        top: 35,
        left: 51,
        width: 44,
        height: 16,
        drift: [40, -20],
        delay: 0.2,
        say: hello("ayubowan!", "bg-blue text-white", "right-3 top-3"),
      },
      {
        photo: c.selfie,
        top: 73,
        left: 65,
        width: 30,
        height: 17,
        drift: [40, 20],
        delay: 0.3,
      },
    ],
  },
};

const stats = [
  { value: "1995", label: "Founded" },
  { value: String(entities.length), label: "Chapters" },
  { value: "100+", label: "Countries" },
];

const box = (r: Rect) => ({
  top: `${r.top}%`,
  left: `${r.left}%`,
  width: `${r.width}%`,
  height: `${r.height}%`,
});

export function IntroHero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [mode, setMode] = useState<"wide" | "narrow">("wide");
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px)");
    const update = () => setMode(mq.matches ? "wide" : "narrow");
    update();
    mq.addEventListener("change", update);
    // Let the loader lift before the tiles wipe in.
    const wait = Math.max(80, intro.revealAt - performance.now());
    const t = window.setTimeout(() => setRevealed(true), wait);
    return () => {
      mq.removeEventListener("change", update);
      window.clearTimeout(t);
    };
  }, []);

  const { scrollYProgress: p } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const layout = layouts[mode];
  const v = layout.video;

  // Video tile grows from its slot to the full screen.
  const grow: [number, number] = [0.03, 0.28];
  const iTop = useTransform(p, grow, [v.top, 0]);
  const iRight = useTransform(p, grow, [100 - v.left - v.width, 0]);
  const iBottom = useTransform(p, grow, [100 - v.top - v.height, 0]);
  const iLeft = useTransform(p, grow, [v.left, 0]);
  const iRadius = useTransform(p, grow, [22, 0]);
  const clipPath = useMotionTemplate`inset(${iTop}% ${iRight}% ${iBottom}% ${iLeft}% round ${iRadius}px)`;
  const videoScale = useTransform(p, grow, [1.08, 1]);

  const cardX = useTransform(p, [0.02, 0.24], ["0%", "-60%"]);
  const cardOpacity = useTransform(p, [0.06, 0.2], [1, 0]);
  const shade = useTransform(p, [0.26, 0.36, 0.72], [0, 0.45, 0.6]);

  const leadIn = useTransform(p, [0.3, 0.38], [0, 1]);
  const leadOut = useTransform(p, [0.46, 0.52], [1, 0]);
  const leadOpacity = useTransform([leadIn, leadOut], ([a, b]: number[]) => Math.min(a, b));
  const leadY = useTransform(p, [0.3, 0.38, 0.46, 0.52], ["40%", "0%", "0%", "-40%"]);
  const payOpacity = useTransform(p, [0.54, 0.62], [0, 1]);
  const payY = useTransform(p, [0.54, 0.62], ["40%", "0%"]);

  // The pinned frame recedes as the next section slides over it.
  const frameScale = useTransform(p, [0.72, 1], [1, 0.92]);
  const frameRadius = useTransform(p, [0.72, 1], [0, 40]);

  if (reduce) return <StaticHero />;

  return (
    <section ref={ref} aria-label="Welcome" className="relative h-[400vh] bg-paper">
      <motion.div
        style={{ scale: frameScale, borderRadius: frameRadius }}
        className="sticky top-0 h-[100svh] overflow-hidden bg-paper"
      >
        <motion.div style={{ clipPath }} className="absolute inset-0 z-10 bg-ink">
          <motion.div style={{ scale: videoScale }} className="h-full w-full">
            <HeroVideo />
          </motion.div>
          <motion.div aria-hidden style={{ opacity: shade }} className="absolute inset-0 bg-ink" />
        </motion.div>

        {layout.tiles.map((tile, i) => (
          <DriftTile key={tile.photo.name + mode} tile={tile} progress={p} revealed={revealed} index={i} />
        ))}

        <motion.div
          style={{ ...box(layout.headline), x: cardX, opacity: cardOpacity }}
          className={`reveal-wipe absolute z-20 flex flex-col justify-end gap-[3.2vh] text-ink ${revealed ? "is-in" : ""}`}
        >
          <Faces />
          <div>
            <p className="inline-flex items-center gap-2.5 font-friendly text-[clamp(13px,1.15vw,18px)] font-semibold text-ink/70">
              <HelloCycle className="min-w-[5.5em] justify-items-center rounded-full bg-blue px-3.5 py-1.5 text-white shadow-[0_8px_18px_-10px_rgb(3_126_243/0.8)]" />
              from AIESEC in Sri Lanka{" "}
              <span className="max-[899px]:hidden">
                <span aria-hidden className="text-sun">&#9679;</span> since 1995
              </span>
            </p>
            <h1 className="mt-[1.2vh] font-friendly text-[min(10vw,5.2vh)] font-bold leading-[0.98] tracking-[-0.02em] min-[900px]:text-[min(4.85vw,9.6vh)]">
              <span className="sr-only">AIESEC in Sri Lanka. </span>
              Leaders aren&apos;t born.
              <br />
              They&apos;re{" "}
              <span className="relative inline-block text-blue">
                made here
                <svg
                  aria-hidden
                  viewBox="0 0 300 20"
                  preserveAspectRatio="none"
                  className="absolute -bottom-[0.12em] left-0 h-[0.22em] w-full text-sun"
                >
                  <path
                    d="M3 14c40-10 80-10 120-3s90 8 174-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              .
            </h1>
          </div>
        </motion.div>

        <motion.div
          style={{
            ...box(layout.info),
            x: cardX,
            opacity: cardOpacity,
            transitionDelay: "0.1s",
          }}
          className={`reveal-wipe absolute z-20 flex flex-col justify-between gap-3 text-ink ${revealed ? "is-in" : ""}`}
        >
          <p className="text-[clamp(14px,1.05vw,17px)] leading-relaxed text-ink/80 max-[899px]:hidden">
            Find your people, lead real teams, live and work abroad and welcome the world to Sri Lanka. Since 1948 AIESEC has trusted
            young people early, for peace and the fulfilment of humankind&apos;s potential.
          </p>
          <dl className="grid grid-cols-3 rounded-2xl bg-white/70 px-1 py-3 ring-1 ring-ink/10">
            {stats.map((stat) => (
              <div key={stat.label} className="border-r border-ink/10 px-3 last:border-r-0">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-friendly text-[clamp(1.3rem,2vw,2.1rem)] font-bold leading-none text-blue">
                  {stat.value}
                </dd>
                <dd className="mt-1 font-friendly text-[11px] font-medium text-ink/60">{stat.label}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap items-center gap-2.5 pb-1">
            <GoAbroadButton />
            <PartnerButton />
          </div>
        </motion.div>

        <motion.h2
          style={{ opacity: leadOpacity, y: leadY }}
          className="pointer-events-none absolute inset-x-0 top-1/2 z-30 -translate-y-1/2 px-[var(--gutter)] text-center font-friendly text-[min(13vw,17vh)] font-bold leading-[0.92] tracking-[-0.02em] text-white"
        >
          Find your
          <br />
          <span className="text-sun">people.</span>
        </motion.h2>

        <motion.div
          style={{ opacity: payOpacity, y: payY }}
          className="pointer-events-none absolute inset-x-0 top-1/2 z-30 -translate-y-1/2 px-[var(--gutter)] text-center text-white"
        >
          <p className="mb-5 font-friendly text-[clamp(15px,1.4vw,20px)] font-medium text-white/85">
            Lead real teams. Live and work abroad. Host the world at home. Grow for life.
          </p>
          <p className="font-friendly text-[min(13vw,17vh)] font-bold leading-[0.92] tracking-[-0.02em]">
            Then change
            <br />
            <span className="text-sun">the world.</span>
          </p>
        </motion.div>

        <ChapterTicker progress={p} revealed={revealed} />
      </motion.div>
    </section>
  );
}

/** A little row of faces: members and visitors, side by side. */
function Faces() {
  const faces = [s.threeFriends, i.arrivals, s.delegateBraids, i.gardenSelfie, i.firstDayKoggala];
  return (
    <div className="flex items-center gap-3 max-[899px]:hidden">
      <div aria-hidden className="flex -space-x-3">
        {faces.map((face) => (
          <span
            key={face.name}
            className="block h-11 w-11 overflow-hidden rounded-full bg-paper ring-[3px] ring-[#f7f1ea]"
          >
            <Photo photo={face} sizes="44px" className="h-full w-full object-cover" />
          </span>
        ))}
      </div>
      <p className="font-friendly text-[15px] font-medium leading-tight text-ink/70">
        Members and visitors
        <br />
        from 100+ countries
      </p>
    </div>
  );
}

function DriftTile({
  tile,
  progress,
  revealed,
  index,
}: {
  tile: Tile;
  progress: MotionValue<number>;
  revealed: boolean;
  index: number;
}) {
  const x = useTransform(progress, [0.02, 0.28], ["0vw", `${tile.drift[0]}vw`]);
  const y = useTransform(progress, [0.02, 0.28], ["0vh", `${tile.drift[1]}vh`]);
  const opacity = useTransform(progress, [0.14, 0.26], [1, 0]);
  return (
    <motion.figure
      style={{ ...box(tile), x, y, opacity, transitionDelay: `${tile.delay}s` }}
      className={`reveal-wipe absolute z-20 overflow-hidden rounded-[22px] bg-[#e6ded6] ${revealed ? "is-in" : ""}`}
    >
      <Photo photo={tile.photo} sizes="(min-width: 900px) 22vw, 45vw" priority className="h-full w-full object-cover" />
      {tile.say && <span className={`say ${tile.say.tone} ${tile.say.at}`}>{tile.say.text}</span>}
    </motion.figure>
  );
}

/** Every chapter we back, running along the foot of the first screen. */
function ChapterTicker({ progress, revealed }: { progress: MotionValue<number>; revealed: boolean }) {
  const opacity = useTransform(progress, [0, 0.08], [1, 0]);
  const names = entities.map((e) => `AIESEC in ${e.lc}`);
  return (
    <motion.div
      aria-hidden
      style={{ opacity }}
      className={`absolute inset-x-0 bottom-0 z-20 flex h-[9%] items-center overflow-hidden transition-opacity duration-700 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] ${
        revealed ? "" : "!opacity-0"
      }`}
    >
      <div className="marquee flex w-max shrink-0 items-center">
        {[0, 1].map((copy) => (
          <p key={copy} className="flex shrink-0 items-center">
            {names.map((name) => (
              <span
                key={name}
                className="flex items-center whitespace-nowrap px-5 font-display text-[13px] font-bold uppercase tracking-[0.12em] text-ink/55"
              >
                {name}
                <span className="ml-10 inline-block h-1.5 w-1.5 rounded-full bg-blue" />
              </span>
            ))}
          </p>
        ))}
      </div>
    </motion.div>
  );
}

function HeroVideo() {
  return (
    <video
      className="h-full w-full object-cover"
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      poster="/videos/hero-poster.webp"
      aria-label="Moments from AIESEC in Sri Lanka"
    >
      <source src="/videos/hero-1080.webm" type="video/webm" media="(min-width: 900px)" />
      <source src="/videos/hero-1080.mp4" type="video/mp4" media="(min-width: 900px)" />
      <source src="/videos/hero-720.mp4" type="video/mp4" />
    </video>
  );
}

function StaticHero() {
  return (
    <section aria-label="Welcome" className="relative min-h-[100svh] overflow-hidden bg-ink text-white">
      <div className="absolute inset-0">
        <HeroVideo />
        <div className="absolute inset-0 bg-ink/55" />
      </div>
      <div className="relative mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-end px-[var(--gutter)] pb-16 pt-32">
        <p className="font-friendly font-semibold text-white/85">Hello from AIESEC in Sri Lanka &middot; since 1995</p>
        <h1 className="mt-4 font-friendly text-[clamp(3rem,8vw,7rem)] font-bold leading-[0.95]">
          <span className="sr-only">AIESEC in Sri Lanka. </span>Leaders aren&apos;t born. They&apos;re made here.
        </h1>
        <p className="mt-6 font-friendly text-[clamp(1.6rem,4vw,3.2rem)] font-bold leading-tight text-sun">
          Find your people. Then change the world.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <GoAbroadButton />
          <PartnerButton />
        </div>
      </div>
    </section>
  );
}

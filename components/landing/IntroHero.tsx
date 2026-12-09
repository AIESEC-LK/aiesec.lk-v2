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
import { islandPhotos as i, type PhotoAsset } from "@/constants/photos";
import { Photo } from "@/components/home/Photo";
import { entities } from "@/constants/entities";

type Rect = { top: number; left: number; width: number; height: number };
type Tile = Rect & { photo: PhotoAsset; drift: [number, number]; delay: number };

/** Layouts in percent of the viewport. The video tile opens up to fill the screen. */
const layouts: Record<"wide" | "narrow", { video: Rect; headline: Rect; info: Rect; tiles: Tile[] }> = {
  wide: {
    headline: { top: 11, left: 3, width: 68, height: 38 },
    info: { top: 52, left: 48.5, width: 23, height: 36 },
    video: { top: 52, left: 3, width: 44, height: 36 },
    tiles: [
      { photo: i.arrivalsPair, top: 11, left: 73, width: 24, height: 38, drift: [40, -30], delay: 0.15 },
      { photo: i.beach, top: 52, left: 73, width: 11.5, height: 36, drift: [30, 40], delay: 0.3 },
      { photo: i.gardenSelfie, top: 52, left: 85.5, width: 11.5, height: 36, drift: [60, 30], delay: 0.4 },
    ],
  },
  narrow: {
    headline: { top: 10, left: 4, width: 92, height: 26 },
    info: { top: 37, left: 4, width: 92, height: 22 },
    video: { top: 61, left: 4, width: 58, height: 28 },
    tiles: [
      { photo: i.arrivalsPair, top: 61, left: 64, width: 32, height: 13, drift: [50, -10], delay: 0.2 },
      { photo: i.beach, top: 76, left: 64, width: 32, height: 13, drift: [50, 20], delay: 0.35 },
    ],
  },
};

const stats = [
  { value: "1995", label: "Founded" },
  { value: String(entities.length), label: "Chapters" },
  { value: "100+", label: "Countries" },
];

const box = (r: Rect) => ({ top: `${r.top}%`, left: `${r.left}%`, width: `${r.width}%`, height: `${r.height}%` });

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
    const seen = sessionStorage.getItem("aiesec-intro-seen");
    const t = window.setTimeout(() => setRevealed(true), seen ? 80 : 3300);
    return () => {
      mq.removeEventListener("change", update);
      window.clearTimeout(t);
    };
  }, []);

  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const layout = layouts[mode];
  const v = layout.video;

  // Video tile grows from its slot to the full screen.
  const grow: [number, number] = [0.03, 0.28];
  const iTop = useTransform(p, grow, [v.top, 0]);
  const iRight = useTransform(p, grow, [100 - v.left - v.width, 0]);
  const iBottom = useTransform(p, grow, [100 - v.top - v.height, 0]);
  const iLeft = useTransform(p, grow, [v.left, 0]);
  const iRadius = useTransform(p, grow, [18, 0]);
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
    <section ref={ref} aria-label="Welcome" className="relative h-[460vh] bg-paper">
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
          className={`reveal-wipe absolute z-20 flex flex-col justify-end text-ink ${revealed ? "is-in" : ""}`}
        >
          <p className="eyebrow text-blue">AIESEC in Sri Lanka &middot; since 1995</p>
          <h1 className="mt-[1.6vh] font-display text-[min(12.5vw,8.6vh)] font-black uppercase leading-[0.84] tracking-[-0.015em] [font-stretch:66%] min-[900px]:text-[min(7.4vw,14.5vh)]">
            <span className="sr-only">AIESEC in Sri Lanka. </span>
            <span className="block">Leaders aren&apos;t born.</span>
            <span className="block font-serif font-normal normal-case italic tracking-[-0.035em] text-blue">
              They&apos;re made here.
            </span>
          </h1>
        </motion.div>

        <motion.div
          style={{ ...box(layout.info), x: cardX, opacity: cardOpacity, transitionDelay: "0.1s" }}
          className={`reveal-wipe absolute z-20 flex flex-col text-ink ${revealed ? "is-in" : ""}`}
        >
          <p className="text-[clamp(14px,1.05vw,17px)] leading-relaxed text-ink/80">
            Four or six weeks abroad, a team to lead at home and friends in 100+ countries. Since 1948 AIESEC has
            trusted young people early, for peace and the fulfilment of humankind&apos;s potential.
          </p>
          <dl className="mt-auto grid grid-cols-3 border-t border-ink/15 pt-3 max-[899px]:mt-4">
            {stats.map((stat) => (
              <div key={stat.label} className="border-r border-ink/15 pr-2 last:border-r-0 [&:not(:first-child)]:pl-3">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-[clamp(1.4rem,2.2vw,2.3rem)] font-black leading-none text-blue [font-stretch:70%]">{stat.value}</dd>
                <dd className="mt-1 text-[10px] font-bold uppercase tracking-[0.12em] text-ink/60">{stat.label}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <a href="#programmes" className="rounded-full bg-blue px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-blue-deep">
              Go abroad
            </a>
            <a href="#partners" className="rounded-full px-5 py-3 text-sm font-bold ring-1 ring-ink/30 transition-colors hover:bg-ink/5">
              Partner with us
            </a>
          </div>
        </motion.div>

        <motion.h2
          style={{ opacity: leadOpacity, y: leadY }}
          className="pointer-events-none absolute inset-x-0 top-1/2 z-30 -translate-y-1/2 px-[var(--gutter)] text-center font-display text-[min(15vw,19vh)] font-black uppercase leading-[0.82] tracking-[-0.01em] text-white [font-stretch:68%]"
        >
          Walk into
          <br />
          the <span className="font-serif font-normal normal-case italic tracking-[-0.03em] text-sun">unknown.</span>
        </motion.h2>

        <motion.div
          style={{ opacity: payOpacity, y: payY }}
          className="pointer-events-none absolute inset-x-0 top-1/2 z-30 -translate-y-1/2 px-[var(--gutter)] text-center text-white"
        >
          <p className="eyebrow mb-5 text-white/75">Four weeks. Six weeks. A different you.</p>
          <p className="font-display text-[min(15vw,19vh)] font-black uppercase leading-[0.82] tracking-[-0.01em] [font-stretch:68%]">
            Come back
            <br />
            <span className="font-serif font-normal normal-case italic tracking-[-0.03em] text-sun">changed.</span>
          </p>
        </motion.div>

        <ChapterTicker progress={p} revealed={revealed} />
      </motion.div>
    </section>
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
      className={`reveal-wipe absolute z-20 overflow-hidden rounded-[14px] bg-[#e6ded6] ${revealed ? "is-in" : ""}`}
    >
      <Photo
        photo={tile.photo}
        sizes="(min-width: 900px) 26vw, 45vw"
        priority
        className="h-full w-full object-cover"
      />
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
              <span key={name} className="flex items-center whitespace-nowrap px-5 font-display text-[13px] font-bold uppercase tracking-[0.12em] text-ink/55">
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
        <p className="eyebrow text-white/80">AIESEC in Sri Lanka &middot; since 1995</p>
        <h1 className="mt-4 font-serif text-[clamp(3.5rem,10vw,9rem)] italic leading-[0.86]">
          <span className="sr-only">AIESEC in Sri Lanka. </span>Leaders aren&apos;t born. They&apos;re made here.
        </h1>
        <p className="mt-8 font-display text-[clamp(2rem,6vw,5rem)] font-black uppercase leading-[0.9] [font-stretch:68%]">
          Walk into the unknown. Come back changed.
        </p>
      </div>
    </section>
  );
}

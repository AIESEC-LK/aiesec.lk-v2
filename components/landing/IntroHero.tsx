"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { spotlightPhotos as s, type PhotoAsset } from "@/constants/photos";
import { Photo } from "@/components/home/Photo";

type Rect = { top: number; left: number; width: number; height: number };
type Tile = Rect & { photo: PhotoAsset; drift: [number, number]; delay: number };

/** Layouts in percent of the viewport. The video tile opens up to fill the screen. */
const layouts: Record<"wide" | "narrow", { video: Rect; card: Rect; tiles: Tile[] }> = {
  wide: {
    card: { top: 15, left: 4, width: 30, height: 74 },
    video: { top: 15, left: 36, width: 32, height: 52 },
    tiles: [
      { photo: s.greenJerseyDance, top: 15, left: 70, width: 26, height: 30, drift: [40, -30], delay: 0.15 },
      { photo: s.delegateBraids, top: 48, left: 70, width: 12, height: 41, drift: [30, 40], delay: 0.3 },
      { photo: s.imTrioLaptop, top: 48, left: 84, width: 12, height: 20, drift: [60, 10], delay: 0.4 },
      { photo: s.showcaserShirt, top: 71, left: 84, width: 12, height: 18, drift: [50, 50], delay: 0.5 },
      { photo: s.mcTeamPortrait, top: 70, left: 36, width: 15, height: 19, drift: [-10, 60], delay: 0.35 },
      { photo: s.outdoorLaughter, top: 70, left: 53, width: 15, height: 19, drift: [10, 60], delay: 0.45 },
    ],
  },
  narrow: {
    card: { top: 11, left: 4, width: 92, height: 40 },
    video: { top: 53, left: 4, width: 60, height: 32 },
    tiles: [
      { photo: s.greenJerseyDance, top: 53, left: 66, width: 30, height: 15, drift: [50, -10], delay: 0.2 },
      { photo: s.delegateBraids, top: 70, left: 66, width: 30, height: 15, drift: [50, 20], delay: 0.35 },
      { photo: s.mcTeamPortrait, top: 87, left: 4, width: 44, height: 11, drift: [-20, 40], delay: 0.4 },
      { photo: s.outdoorLaughter, top: 87, left: 52, width: 44, height: 11, drift: [20, 40], delay: 0.5 },
    ],
  },
};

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
  const videoScale = useTransform(p, grow, [1.25, 1]);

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
          style={{ ...box(layout.card), x: cardX, opacity: cardOpacity }}
          className={`reveal-wipe absolute z-20 flex flex-col rounded-[18px] bg-blue p-[clamp(20px,3vw,44px)] text-white ${
            revealed ? "is-in" : ""
          }`}
        >
          <p className="eyebrow text-white/80">Empowering youth since 1995</p>
          <h1 className="mt-4 font-serif text-[min(16vw,9vh)] italic leading-[0.86] tracking-[-0.035em] min-[900px]:text-[min(6vw,12vh)]">
            <span className="block">AIESEC</span>
            <span className="block pl-[0.6em] not-italic font-display font-black uppercase [font-stretch:70%] tracking-[-0.01em]">
              in Sri Lanka
            </span>
          </h1>
          <p className="mt-auto max-w-[30em] pt-6 text-[15px] leading-relaxed text-white/90 min-[900px]:text-base">
            Young people grow into leaders here. We send Sri Lankan students to volunteer, intern and teach
            abroad, welcome the world to the island, and run it all ourselves.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold uppercase tracking-[0.06em]">
            <a href="#programmes" className="link-underline">Go abroad</a>
            <Link href="/sincerely-sri-lankan" className="link-underline">Come to Sri Lanka</Link>
            <a href="#contact" className="link-underline">Partner with us</a>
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
          <p className="eyebrow mb-5 text-white/75">Our vision, term 26.27</p>
          <p className="font-display text-[min(15vw,19vh)] font-black uppercase leading-[0.82] tracking-[-0.01em] [font-stretch:68%]">
            Unlock the
            <br />
            <span className="font-serif font-normal normal-case italic tracking-[-0.03em] text-sun">growth.</span>
          </p>
        </motion.div>

        <ScrollCue progress={p} />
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
        priority={index < 2}
        className="h-full w-full object-cover"
      />
    </motion.figure>
  );
}

function ScrollCue({ progress }: { progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [0, 0.04], [1, 0]);
  return (
    <motion.p
      aria-hidden
      style={{ opacity }}
      className="absolute bottom-5 left-1/2 z-30 -translate-x-1/2 text-xs font-bold uppercase tracking-[0.16em] text-ink/60"
    >
      Scroll
    </motion.p>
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
      <source src="/videos/hero-loop.webm" type="video/webm" />
      <source src="/videos/hero-loop.mp4" type="video/mp4" />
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
        <p className="eyebrow text-white/80">Empowering youth since 1995</p>
        <h1 className="mt-4 font-serif text-[clamp(3.5rem,10vw,9rem)] italic leading-[0.86]">AIESEC in Sri Lanka</h1>
        <p className="mt-8 font-display text-[clamp(2rem,6vw,5rem)] font-black uppercase leading-[0.9] [font-stretch:68%]">
          Walk into the unknown. Unlock the growth.
        </p>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import Link from "next/link";
import { congressPhotos as c, islandPhotos as i, type PhotoAsset } from "@/constants/photos";
import { Photo } from "@/components/home/Photo";
import { links } from "@/constants/site";

/** Young people from around the world in Sri Lanka, as a wall of snaps in three drifting columns. */
const columns: { photo: PhotoAsset; place: string }[][] = [
  [
    { photo: i.gateGroup, place: "Out exploring" },
    { photo: c.maskDance, place: "Sri Lankan Night" },
  ],
  [
    { photo: i.bus, place: "On the road" },
    { photo: i.prepSeminar, place: "Welcome seminar" },
  ],
  [
    { photo: c.sarongPair, place: "Sarongs on" },
    { photo: c.dinner, place: "A taste of home" },
  ],
];

/** One big frame of the network: the wall opens to full bleed, then the copy lands on it. */
export function WorldWide() {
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
      <section aria-labelledby="world-heading" className="relative overflow-hidden bg-ink text-white">
        <Wall />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(11_27_46/0.2),rgb(11_27_46/0.85))]" />
        <div className="relative px-[var(--gutter)] py-32">{copy}</div>
      </section>
    );
  }

  return (
    <section ref={ref} aria-labelledby="world-heading" className="sheet relative z-[15] -mt-[100vh] h-[320vh] bg-paper">
      <motion.div style={{ scale: frameScale, borderRadius: frameRadius }} className="sticky top-0 h-[100svh] overflow-hidden bg-paper">
        <motion.div style={{ clipPath }} className="absolute inset-0 overflow-hidden bg-ink">
          <motion.div style={{ scale: photoScale }} className="h-full w-full">
            <Wall progress={p} />
          </motion.div>
          <motion.div
            aria-hidden
            style={{ opacity: shade }}
            className="absolute inset-0 bg-[linear-gradient(0deg,rgb(11_27_46/0.96)_0%,rgb(11_27_46/0.92)_58%,rgb(11_27_46/0.2)_80%)] md:bg-[linear-gradient(90deg,rgb(11_27_46/0.1)_30%,rgb(11_27_46/0.88)_64%),linear-gradient(0deg,rgb(11_27_46/0.7),transparent_45%)]"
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
      <p className="eyebrow text-white/75">100+ countries &middot; one network</p>
      <h2 id="world-heading" className="mt-5 font-display text-[clamp(3rem,7vw,7.5rem)] font-black uppercase leading-[0.82] [font-stretch:68%]">
        Borders are
        <span className="block font-serif font-normal normal-case italic tracking-[-0.03em] text-sun">just lines.</span>
      </h2>
      <p className="mt-7 max-w-[30em] text-[clamp(16px,1.25vw,19px)] leading-relaxed text-white/85">
        Every year young people from across the world land in Sri Lanka to volunteer and intern, and our
        members fly out to do the same. Different passports, the same late nights, friends in every time zone.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Link href="/#programmes" className="rounded-full bg-white px-6 py-3.5 font-bold text-ink transition-transform hover:-translate-y-0.5">
          Go abroad
        </Link>
        <a href={links.sincerely} className="rounded-full px-6 py-3.5 font-bold ring-1 ring-white/60 transition-colors hover:bg-white/10">
          Come to Sri Lanka
        </a>
      </div>
      <p className="mt-8 border-l-2 border-sun pl-4 text-sm text-white/75">Exchange participants and delegates from across the world, here in Sri Lanka</p>
    </div>
  );
}

function Wall({ progress }: { progress?: MotionValue<number> }) {
  return (
    <div className="grid h-full w-full grid-cols-3 gap-[clamp(8px,1vw,16px)] p-[clamp(8px,1vw,16px)] md:w-[54%]">
      {columns.map((col, i) => (
        <WallColumn key={i} items={col} extra={columns[(i + 1) % columns.length]} index={i} progress={progress} />
      ))}
    </div>
  );
}

function WallColumn({
  items,
  extra,
  index,
  progress,
}: {
  items: { photo: PhotoAsset; place: string }[];
  /** More photos shown only on phones, where narrow columns would leave the wall half empty. */
  extra: { photo: PhotoAsset; place: string }[];
  index: number;
  progress?: MotionValue<number>;
}) {
  // Neighbouring columns drift in opposite directions, like a board of snaps sliding past.
  const fallback = useTransform(() => 0);
  const y = useTransform(progress ?? fallback, [0, 1], index % 2 ? ["-14%", "4%"] : ["2%", "-16%"]);
  return (
    <motion.div style={progress ? { y } : undefined} className="flex flex-col gap-[clamp(8px,1vw,16px)]">
      {[...items.map((item) => ({ ...item, phoneOnly: false })), ...extra.map((item) => ({ ...item, phoneOnly: true }))].map(({ photo, place, phoneOnly }) => (
        <figure key={photo.name + phoneOnly} className={`relative overflow-hidden ${phoneOnly ? "md:hidden" : ""} rounded-[clamp(10px,1.2vw,18px)] bg-white/10`}>
          <Photo photo={photo} sizes="(min-width: 768px) 21vw, 33vw" className="aspect-[4/5] w-full object-cover" />
          <figcaption className="absolute bottom-2 left-2 rounded-full bg-sun px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-ink md:text-[11px]">
            {place}
          </figcaption>
        </figure>
      ))}
    </motion.div>
  );
}

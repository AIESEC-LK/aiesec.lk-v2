"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { albumPhotos as a, congressPhotos as c, featurePhotos as f, worldPhotos as w, type PhotoAsset } from "@/constants/photos";
import { links } from "@/constants/site";
import { Photo } from "@/components/home/Photo";

/** National conference moments interleaved with the International Congress we hosted. */
const flyers: PhotoAsset[] = [
  a.cheer, c.laugh, a.stageDance, a.courtyardCrowd, a.walkingTogether, c.game, a.greenJerseys, c.clapping,
  w.natconDance, c.dancersBw, a.danceSmile, c.friends, a.phoneHuddle, c.cheer,
];

/** Finale: the photos fly past like a tunnel, then the page hands over to the reader. */
export function TakeFlight() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const headOpacity = useTransform(p, [0.01, 0.08, 0.5, 0.58], [0, 1, 1, 0]);
  const headScale = useTransform(p, [0.05, 0.58], [0.9, 1.15]);
  const ctaOpacity = useTransform(p, [0.62, 0.72], [0, 1]);
  const ctaY = useTransform(p, [0.62, 0.72], ["30%", "0%"]);
  const dim = useTransform(p, [0.52, 0.66], [0, 1]);

  if (reduce) return <Finale />;

  return (
    <section ref={ref} aria-labelledby="flight-heading" className="sheet relative z-50 -mt-[20vh] h-[420vh] bg-ink text-white">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {flyers.map((photo, i) => (
          <Flyer key={photo.name} photo={photo} index={i} progress={p} />
        ))}
        <motion.div aria-hidden style={{ opacity: dim }} className="absolute inset-0">
          <Photo photo={f.sessionFloor} sizes="100vw" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(11_27_46/0.55),rgb(11_27_46/0.8))]" />
        </motion.div>

        <motion.h2
          id="flight-heading"
          style={{ opacity: headOpacity, scale: headScale }}
          className="absolute inset-0 grid place-content-center text-center font-display text-[min(16vw,22vh)] font-black uppercase leading-[0.8] tracking-[-0.01em] [font-stretch:68%]"
        >
          Where will you
          <span className="font-serif font-normal normal-case italic tracking-[-0.03em] text-sun">go next?</span>
        </motion.h2>

        <motion.div style={{ opacity: ctaOpacity, y: ctaY }} className="absolute inset-0 grid place-content-center justify-items-center px-[var(--gutter)] text-center">
          <Finale inline />
        </motion.div>
      </div>
    </section>
  );
}

function Flyer({ photo, index, progress }: { photo: PhotoAsset; index: number; progress: MotionValue<number> }) {
  const angle = (index / flyers.length) * Math.PI * 2 + (index % 2) * 0.4;
  const phase = (index % 6) * 0.07;
  const local = useTransform(progress, (v) => Math.min(1, Math.max(0, (v - phase) / 0.6)));
  const scale = useTransform(local, (t) => 0.15 + t * t * 3.2);
  const x = useTransform(local, (t) => `${(Math.cos(angle) * (8 + t * t * 70)).toFixed(3)}vw`);
  const y = useTransform(local, (t) => `${(Math.sin(angle) * (6 + t * t * 55)).toFixed(3)}vh`);
  const opacity = useTransform(local, [0, 0.15, 0.8, 1], [0, 1, 1, 0]);
  return (
    <motion.figure
      style={{ x, y, scale, opacity }}
      className="absolute left-1/2 top-1/2 -ml-[9vw] -mt-[6vw] w-[18vw] min-w-[140px] overflow-hidden rounded-xl"
    >
      <Photo photo={photo} sizes="30vw" className="aspect-[3/2] w-full object-cover" />
    </motion.figure>
  );
}

function Finale({ inline = false }: { inline?: boolean }) {
  const body = (
    <>
      <p className="eyebrow text-white/70">Term 26.27 is open</p>
      <p className="mt-5 font-display text-[clamp(4rem,13vw,12rem)] font-black uppercase leading-[0.8] [font-stretch:68%]">
        Your <span className="font-serif font-normal normal-case italic text-sun">turn.</span>
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <a href="#programmes" className="rounded-full bg-white px-6 py-3.5 font-bold text-ink transition-transform hover:-translate-y-0.5">
          Go abroad
        </a>
        <Link href="/sincerely-sri-lankan" className="rounded-full bg-blue px-6 py-3.5 font-bold text-white transition-transform hover:-translate-y-0.5">
          Come to Sri Lanka
        </Link>
        <a href={links.signup} className="rounded-full px-6 py-3.5 font-bold ring-1 ring-white/50 transition-colors hover:bg-white/10">
          Join a chapter
        </a>
      </div>
    </>
  );
  if (inline) return body;
  return <section aria-labelledby="flight-heading" className="bg-ink px-[var(--gutter)] py-28 text-center text-white">{body}</section>;
}

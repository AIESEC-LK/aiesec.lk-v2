"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { albumPhotos as a, spotlightPhotos as s, type PhotoAsset } from "@/constants/photos";
import { links, photoCredit } from "@/constants/site";
import { Photo } from "./Photo";

const columns: PhotoAsset[][] = [
  [a.greenJerseys, s.showcaserShirt, a.stickyNotes, a.twoFriends],
  [a.handsUp, a.igniteShirt, s.micConversation, a.selfieCrowd],
  [s.outdoorLaughter, a.vietnamDance, a.purpleLight, a.teamPose],
  [a.silverJacket, s.wayambaLegacy, a.dareToDream, a.threeFriendsRed],
];
// Columns drift at different speeds so the wall feels layered.
const drift = [-80, 60, -140, 20];

export function PhotoWall() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  return (
    <section ref={ref} aria-labelledby="wall-heading" className="overflow-hidden bg-ink text-white">
      <div className="mx-auto max-w-[1440px] px-5 pt-24 md:px-10 md:pt-36">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-white/60">National Leadership Development Seminar</p>
            <h2 id="wall-heading" className="display mt-6 text-[clamp(3.5rem,11vw,11rem)]">
              NLDS <span className="text-blue">2026</span>
            </h2>
          </div>
          <div className="max-w-sm pb-3">
            <p className="text-lg leading-relaxed text-white/80">
              Every chapter in the country, in one room. This is what a weekend of AIESEC looks like.
            </p>
            <a
              href={links.photoAlbum}
              className="mt-5 inline-block font-bold underline decoration-white/40 underline-offset-[6px] hover:decoration-white"
            >
              See the full album
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-16 grid max-w-[1600px] grid-cols-2 gap-3 px-3 md:mt-20 md:grid-cols-4 md:gap-4 md:px-4">
        {columns.map((column, i) => (
          <WallColumn
            key={i}
            photos={column}
            progress={scrollYProgress}
            offset={reduce ? 0 : drift[i]}
            className={i > 1 ? "hidden md:flex" : "flex"}
          />
        ))}
      </div>

      <p className="mx-auto max-w-[1440px] px-5 pb-16 pt-10 text-sm text-white/55 md:px-10">{photoCredit}.</p>
    </section>
  );
}

function WallColumn({
  photos,
  progress,
  offset,
  className,
}: {
  photos: PhotoAsset[];
  progress: MotionValue<number>;
  offset: number;
  className: string;
}) {
  const y = useTransform(progress, [0, 1], [-offset, offset]);
  return (
    <motion.div style={{ y }} className={`flex-col gap-3 md:gap-4 ${className}`}>
      {photos.map((photo, i) => (
        <Photo
          key={photo.name}
          photo={photo}
          sizes="(min-width: 768px) 25vw, 50vw"
          className={`w-full rounded-xl object-cover ${i % 2 ? "aspect-[4/5]" : "aspect-[3/2]"}`}
        />
      ))}
    </motion.div>
  );
}

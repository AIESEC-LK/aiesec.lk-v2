"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { albumPhotos as a, spotlightPhotos as s } from "@/constants/photos";
import { links } from "@/constants/site";
import { Photo } from "@/components/home/Photo";
import { Postmark } from "./Postmark";

/** The inbound (iCX) invitation, written as a letter from the island to the world. */
export function DearWorld() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const cardA = useTransform(p, [0, 1], ["12vh", "-14vh"]);
  const cardB = useTransform(p, [0, 1], ["24vh", "-24vh"]);
  const stamp = useTransform(p, [0.15, 0.5], [-40, 0]);

  return (
    <section
      ref={ref}
      id="experience"
      aria-labelledby="dear-world-heading"
      className="sheet relative z-40 -mt-[100vh] overflow-hidden bg-[#fbf7f0] text-ink"
    >
      <div className="mx-auto grid max-w-[1440px] gap-16 px-[var(--gutter)] py-28 md:py-40 lg:grid-cols-12">
        <div className="relative lg:col-span-7">
          <p className="eyebrow text-blue">Sincerely Sri Lankan &middot; for international youth</p>
          <h2 id="dear-world-heading" className="mt-6 font-serif text-[clamp(3.5rem,9vw,9rem)] italic leading-[0.85] tracking-[-0.035em]">
            Dear world,
          </h2>
          <div className="mt-10 max-w-[34em] space-y-5 font-serif text-[clamp(19px,1.6vw,26px)] leading-normal text-ink/85">
            <p>
              Come for six weeks, or for a year. We&apos;ll meet you when you land, help you settle in, and hand
              you work that matters here.
            </p>
            <p>
              You&apos;ll learn to say <em>āyubōvan</em> and <em>vaṇakkam</em>, eat rice and curry with your
              hands, and leave with friends on the other side of the world.
            </p>
            <p className="pt-2 not-italic">
              Sincerely,
              <br />
              <span className="font-display text-xl font-black uppercase tracking-[0.02em] [font-stretch:80%]">
                The youth of Sri Lanka
              </span>
            </p>
          </div>

          <div className="mt-12 grid max-w-xl gap-3 sm:grid-cols-2">
            <a id="volunteer" href={links.igvSearch} className="group rounded-2xl bg-blue p-5 text-white transition-transform hover:-translate-y-1">
              <span className="font-display text-3xl font-black [font-stretch:70%]">iGV</span>
              <span className="mt-1 block font-bold">Volunteer in Sri Lanka</span>
              <span className="mt-4 block text-sm text-white/80">Search projects &rarr;</span>
            </a>
            <a id="intern" href={links.igtSearch} className="group rounded-2xl bg-ink p-5 text-white transition-transform hover:-translate-y-1">
              <span className="font-display text-3xl font-black [font-stretch:70%]">iGT</span>
              <span className="mt-1 block font-bold">Intern in Sri Lanka</span>
              <span className="mt-4 block text-sm text-white/80">Search internships &rarr;</span>
            </a>
          </div>
          <Link href="/sincerely-sri-lankan" className="link-underline mt-6 inline-block font-bold">
            Visit Sincerely Sri Lankan
          </Link>
        </div>

        <div className="relative min-h-[560px] lg:col-span-5">
          <motion.figure style={{ y: cardA, rotate: -5 }} className="postcard absolute left-0 top-4 w-[78%]">
            <Photo photo={s.delegateBraids} sizes="(min-width: 1024px) 34vw, 78vw" className="aspect-[4/3] w-full object-cover" />
            <figcaption>Greetings from the island</figcaption>
          </motion.figure>
          <motion.figure style={{ y: cardB, rotate: 6 }} className="postcard absolute bottom-0 right-0 w-[64%]">
            <Photo photo={a.vietnamDance} sizes="(min-width: 1024px) 28vw, 64vw" className="aspect-[4/3] w-full object-cover" />
            <figcaption>Friends from AIESEC in Vietnam</figcaption>
          </motion.figure>
          <motion.div style={{ rotate: stamp }} className="absolute right-[6%] top-0 w-[38%] max-w-[200px] text-blue">
            <Postmark />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { programmes, type Programme } from "@/constants/programmes";
import { Photo } from "./Photo";

/**
 * Exchange programmes. On large screens the panels scroll sideways while the
 * section is pinned; on small screens, or with reduced motion, they stack.
 */
export function Programmes() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () => {
      const wide = window.matchMedia("(min-width: 1024px)").matches;
      setDistance(wide && !reduce ? Math.max(0, track.scrollWidth - window.innerWidth) : 0);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [reduce]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0.05, 0.95], [0, -distance]);
  const pinned = distance > 0;

  return (
    <section
      id="programmes"
      ref={sectionRef}
      aria-labelledby="programmes-heading"
      className="relative bg-paper text-ink"
      style={pinned ? { height: `calc(100vh + ${distance}px)` } : undefined}
    >
      <div className={pinned ? "sticky top-0 flex h-screen flex-col justify-center overflow-hidden" : ""}>
        <motion.div
          ref={trackRef}
          style={pinned ? { x } : undefined}
          className="flex flex-col gap-6 px-5 py-24 md:px-10 lg:w-max lg:flex-row lg:items-stretch lg:gap-8 lg:py-0"
        >
          <header className="flex flex-col justify-between lg:w-[34vw] lg:max-w-[520px] lg:pr-8">
            <div>
              <p className="eyebrow text-blue">Go abroad</p>
              <h2 id="programmes-heading" className="display mt-6 text-[clamp(3.25rem,7vw,7rem)]">
                Pick your <span className="font-serif font-normal italic tracking-[-0.02em]">unknown.</span>
              </h2>
            </div>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-ink-soft">
              Three ways to spend time abroad with AIESEC. Every exchange comes with preparation before you
              leave, a host team when you land, and a debrief when you come home.
            </p>
          </header>

          {programmes.map((programme, i) => (
            <ProgrammePanel key={programme.id} programme={programme} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function ProgrammePanel({ programme, index }: { programme: Programme; index: number }) {
  return (
    <article
      className="group relative flex min-h-[540px] flex-col overflow-hidden rounded-[28px] text-white lg:h-[78vh] lg:min-h-0 lg:w-[min(46vw,720px)]"
      style={{ backgroundColor: programme.color }}
    >
      <div className="relative h-[46%] min-h-[240px] overflow-hidden">
        <Photo
          photo={programme.photo}
          sizes="(min-width: 1024px) 46vw, 100vw"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <span className="absolute left-6 top-6 font-display text-sm font-semibold text-white drop-shadow">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-7 md:p-10">
        <div className="flex items-start justify-between gap-6">
          <h3 className="display text-[clamp(2.4rem,4.2vw,4.25rem)]">{programme.name}</h3>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={programme.icon} alt="" width={56} height={56} className="mt-1 h-12 w-12 shrink-0 md:h-14 md:w-14" />
        </div>
        <p className="mt-4 font-display text-xl font-semibold">{programme.pitch}</p>
        <p className="mt-3 max-w-[46ch] leading-relaxed text-white/90">{programme.detail}</p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-white/35 pt-6">
          <p className="text-sm">
            <span className="text-white/75">Duration </span>
            <span className="font-bold">{programme.duration}</span>
          </p>
          <a
            href={programme.href}
            className="rounded-full bg-white px-6 py-3 font-bold text-ink transition-transform hover:-translate-y-0.5"
          >
            Apply for {programme.name}
          </a>
        </div>
      </div>
    </article>
  );
}

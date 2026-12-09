"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { albumPhotos as a, congressPhotos as c, islandPhotos as i } from "@/constants/photos";
import { links } from "@/constants/site";
import { Photo } from "@/components/home/Photo";

/** The inbound (iGV and iGT) invitation, written as a handwritten note from the island to the world. */
export function DearWorld() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const cardA = useTransform(p, [0, 1], ["6vh", "-8vh"]);
  const cardB = useTransform(p, [0, 1], ["14vh", "-12vh"]);
  const cardC = useTransform(p, [0, 1], ["20vh", "-16vh"]);

  return (
    <section
      ref={ref}
      id="experience"
      aria-labelledby="dear-world-heading"
      className="sheet relative z-40 -mt-[100vh] overflow-hidden bg-[#fbf7f0] text-ink"
    >
      <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-[var(--gutter)] py-20 md:py-24 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <p className="eyebrow text-blue">Come to Sri Lanka &middot; for international youth</p>

          {/* The note itself: white paper, faint ruled lines, taped to the page. */}
          <article className="relative mt-6 -rotate-[0.6deg] rounded-[6px] bg-white px-[clamp(22px,3.4vw,52px)] pb-[clamp(26px,3vw,44px)] pt-[clamp(30px,3.6vw,56px)] shadow-[0_30px_60px_-30px_rgb(11_27_46/0.45)] [background-image:repeating-linear-gradient(transparent_0,transparent_calc(1.75em_-_1px),rgb(3_126_243/0.09)_calc(1.75em_-_1px),rgb(3_126_243/0.09)_1.75em)] [background-position:0_2.6em]">
            <span aria-hidden className="tape absolute -top-3 left-1/2 h-7 w-28 -translate-x-1/2 rotate-[-3deg]" />
            <h2 id="dear-world-heading" className="font-serif text-[clamp(2.8rem,5.4vw,5.4rem)] italic leading-[0.9] tracking-[-0.03em]">
              Dear world,
            </h2>
            <div className="mt-6 space-y-4 font-serif text-[clamp(17px,1.35vw,22px)] italic leading-[1.75em] text-ink/85">
              <p>
                Somewhere in Sri Lanka, <Mark>a group of students is already counting down to the day you land</Mark>.
                We will be the ones <Mark>waving at arrivals</Mark>, your name on a sign and a little too much excitement
                on our faces.
              </p>
              <p>
                However long you stay, we will find you <Mark>work that matters</Mark>, <Mark>a home that feels like
                one</Mark>, and <Mark>a seat at every table</Mark>: rice and curry, eaten with your hands, the way it is
                meant to be.
              </p>
              <p>
                You will learn to say <span className="font-semibold not-italic">āyubōvan</span> and{" "}
                <span className="font-semibold not-italic">vaṇakkam</span>. You will watch the sun rise from a
                mountain and set into the sea. And when it is time to go, you will take a whole <Mark>island of friends home with you</Mark>.
              </p>
              <p className="text-[1.15em]">
                We are <Mark>sincerely</Mark> waiting for you.
              </p>
            </div>
            <p className="mt-6 font-serif text-[clamp(17px,1.35vw,22px)] italic text-ink/85">
              With love,
              <span className="mt-1 block font-display text-xl font-black not-italic uppercase tracking-[0.02em] text-blue [font-stretch:80%]">
                The youth of Sri Lanka
              </span>
            </p>
          </article>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <a
              id="volunteer"
              href={links.igvSearch}
              className="group rounded-2xl bg-blue p-5 text-white transition-transform hover:-translate-y-1"
            >
              <span className="font-display text-3xl font-black [font-stretch:70%]">iGV</span>
              <span className="mt-1 block font-bold">Volunteer in Sri Lanka</span>
              <span className="mt-3 block text-sm text-white/80">Open the iGV search tool &rarr;</span>
            </a>
            <a
              id="intern"
              href={links.igtSearch}
              className="group rounded-2xl bg-ink p-5 text-white transition-transform hover:-translate-y-1"
            >
              <span className="font-display text-3xl font-black [font-stretch:70%]">iGT</span>
              <span className="mt-1 block font-bold">Intern in Sri Lanka</span>
              <span className="mt-3 block text-sm text-white/80">Open the iGT search tool &rarr;</span>
            </a>
          </div>
          <a href={links.sincerely} target="_blank" rel="noopener noreferrer" className="link-underline mt-5 inline-block font-bold">
            Visit Sincerely Sri Lankan &#8599;
          </a>
        </div>

        {/* Postcards from people who already made the trip, overlapping so there is no dead space. */}
        <div className="relative h-[min(142vw,720px)] lg:col-span-6 lg:h-[min(86vh,780px)]">
          <motion.figure style={{ y: cardA, rotate: -4 }} className="postcard absolute left-[2%] top-0 z-10 w-[54%]">
            <Photo photo={i.arrivals} sizes="(min-width: 1024px) 26vw, 54vw" className="aspect-[4/5] w-full object-cover" />
            <figcaption>We&apos;ll be at arrivals</figcaption>
          </motion.figure>
          <motion.figure style={{ y: cardB, rotate: 5 }} className="postcard absolute right-0 top-[8%] w-[50%]">
            <Photo photo={c.nightDance} sizes="(min-width: 1024px) 24vw, 50vw" className="aspect-[4/3] w-full object-cover" />
            <figcaption>Dancing at Sri Lankan Night</figcaption>
          </motion.figure>
          <motion.figure style={{ y: cardC, rotate: -2 }} className="postcard absolute bottom-[4%] right-[8%] z-20 w-[56%]">
            <Photo photo={c.maskYellow} sizes="(min-width: 1024px) 26vw, 56vw" className="aspect-[4/3] w-full object-cover" />
            <figcaption>A welcome, island style</figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}

/** A highlighter stroke for the lines a skimming reader should still catch. */
function Mark({ children }: { children: React.ReactNode }) {
  return (
    <strong className="font-semibold text-ink [box-decoration-break:clone] bg-[linear-gradient(transparent_58%,rgb(255_200_69/0.55)_58%)] [-webkit-box-decoration-break:clone]">
      {children}
    </strong>
  );
}

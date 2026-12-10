import { entities } from "@/constants/entities";
import { links } from "@/constants/site";
import { Reveal } from "./Reveal";
import { EntitySlider } from "./EntitySlider";

export function Chapters() {
  return (
    <section id="chapters" aria-labelledby="chapters-heading" className="overflow-hidden bg-paper text-ink">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-[var(--gutter)] pt-24 md:grid-cols-12 md:items-end md:pt-24">
        <div className="md:col-span-7">
          <p className="eyebrow text-blue">Our entities &middot; {entities.length}</p>
          <Reveal>
            <h2 id="chapters-heading" className="mt-6 font-display text-[clamp(3rem,6.5vw,6.5rem)] font-black uppercase leading-[0.85] [font-stretch:68%]">
              It starts on <span className="font-serif font-normal normal-case italic tracking-[-0.02em] text-blue">campus.</span>
            </h2>
          </Reveal>
        </div>
        <div className="md:col-span-5">
          <p className="max-w-md text-lg leading-relaxed text-ink-soft">
            Every member belongs to a local committee at their university. Join in your first year and you could
            be running a team, a conference or a whole entity before you graduate.
          </p>
          <a
            href={links.signup}
            className="mt-8 inline-flex rounded-full bg-blue px-6 py-3.5 font-bold text-white transition-colors hover:bg-blue-deep"
          >
            Become a member
          </a>
        </div>
      </div>

      <ul className="sr-only">
        {entities.map((e) => (
          <li key={e.name}>
            AIESEC in {e.lc}, {e.name}
          </li>
        ))}
      </ul>

      <div className="mt-10 pb-16 md:mt-12 md:pb-20">
        <EntitySlider />
      </div>
    </section>
  );
}

import { entities } from "@/constants/entities";
import { links } from "@/constants/site";
import { Reveal } from "./Reveal";

type Entity = (typeof entities)[number];

export function Chapters() {
  const half = Math.ceil(entities.length / 2);
  const rows = [entities.slice(0, half), entities.slice(half)];

  return (
    <section id="chapters" aria-labelledby="chapters-heading" className="overflow-hidden bg-paper text-ink">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-[var(--gutter)] pt-24 md:grid-cols-12 md:items-end md:pt-36">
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

      <div aria-hidden className="mt-16 space-y-4 pb-24 md:mt-20 md:pb-36 [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
        {rows.map((row, i) => (
          <div key={i} className="flex overflow-hidden">
            <div className={`marquee-row flex w-max shrink-0 gap-4 pr-4 ${i % 2 ? "marquee-reverse" : ""}`}>
              {[...row, ...row].map((entity, j) => (
                <EntityCard key={`${entity.name}-${j}`} entity={entity} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function EntityCard({ entity }: { entity: Entity }) {
  return (
    <div className="flex w-[min(78vw,340px)] shrink-0 items-center gap-4 rounded-2xl bg-white p-4 pr-6 shadow-[0_1px_0_rgb(11_27_46/0.06),0_12px_32px_-20px_rgb(11_27_46/0.35)]">
      <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-paper">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={entity.logo} alt="" loading="lazy" width={40} height={40} className="h-10 w-10 object-contain" />
      </span>
      <span className="min-w-0">
        <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-blue">AIESEC in</span>
        <span className="block truncate font-display text-2xl font-black uppercase leading-none [font-stretch:72%]">
          {entity.lc}
        </span>
        <span className="mt-1 block truncate text-[13px] text-ink-soft">{entity.name}</span>
      </span>
    </div>
  );
}

import { albumPhotos, spotlightPhotos } from "@/constants/photos";
import { links } from "@/constants/site";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";

const facts = [
  { term: "Volunteer", detail: "Six to eight weeks on community projects linked to the Sustainable Development Goals." },
  { term: "Intern", detail: "Professional roles with Sri Lankan companies and our national partners." },
  { term: "Teach", detail: "Placements in schools and institutes, from Colombo to the provinces." },
];

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="bg-white text-ink">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 py-24 md:px-10 md:py-36 lg:grid-cols-12 lg:gap-10">
        <div className="relative lg:col-span-7">
          <Photo
            photo={spotlightPhotos.delegateBraids}
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="aspect-[4/5] w-full rounded-[28px] object-cover md:aspect-[5/4]"
          />
          <figure className="absolute -bottom-10 right-5 w-[46%] max-w-[300px] md:right-10">
            <Photo
              photo={albumPhotos.vietnamSpeaking}
              sizes="300px"
              className="aspect-[4/5] w-full rounded-2xl border-[6px] border-white object-cover shadow-[0_24px_60px_-20px_rgb(11_27_46/0.45)]"
            />
            <figcaption className="mt-3 text-sm text-ink-soft">
              A delegate from AIESEC in Vietnam at NLDS 2026.
            </figcaption>
          </figure>
        </div>

        <div className="flex flex-col pt-10 lg:col-span-5 lg:pl-6 lg:pt-0">
          <p className="eyebrow text-blue">For international youth</p>
          <Reveal>
            <h2 id="experience-heading" className="display mt-6 text-[clamp(3rem,6vw,6rem)]">
              Come to <span className="font-serif font-normal italic tracking-[-0.02em]">Sri Lanka.</span>
            </h2>
            <p className="mt-8 text-lg leading-relaxed text-ink-soft">
              Every year young people from across the AIESEC network spend their exchange here. You will be
              met at the airport, live alongside local members, and see the island the way we do: beaches and
              hill country, yes, but mostly the people.
            </p>
          </Reveal>

          <dl className="mt-10 divide-y divide-ink/15 border-y border-ink/15">
            {facts.map((fact) => (
              <div key={fact.term} className="grid grid-cols-[7.5rem_1fr] gap-4 py-5">
                <dt className="font-display font-semibold">{fact.term}</dt>
                <dd className="text-ink-soft">{fact.detail}</dd>
              </div>
            ))}
          </dl>

          <a
            href={links.aiesecOrg}
            className="mt-10 self-start rounded-full bg-ink px-6 py-3.5 font-bold text-white transition-colors hover:bg-blue"
          >
            Browse opportunities on aiesec.org
          </a>
        </div>
      </div>
    </section>
  );
}

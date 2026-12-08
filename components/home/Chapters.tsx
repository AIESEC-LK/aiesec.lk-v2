import { entities } from "@/constants/entities";
import { links } from "@/constants/site";
import { Reveal } from "./Reveal";

export function Chapters() {
  const chapters = [...entities].sort((a, b) => a.name.localeCompare(b.name));
  return (
    <section id="chapters" aria-labelledby="chapters-heading" className="bg-paper text-ink">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-36">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-blue">Join a chapter</p>
            <Reveal>
              <h2 id="chapters-heading" className="display mt-6 text-[clamp(3rem,6vw,6rem)]">
                It starts on <span className="font-serif font-normal italic tracking-[-0.02em]">campus.</span>
              </h2>
              <p className="mt-8 max-w-md text-lg leading-relaxed text-ink-soft">
                Every AIESEC member belongs to a chapter at their university. Join in your first year and you
                could be running a team, a conference or a whole chapter before you graduate.
              </p>
            </Reveal>
            <a
              href={links.signup}
              className="mt-10 inline-flex rounded-full bg-blue px-6 py-3.5 font-bold text-white transition-colors hover:bg-blue-deep"
            >
              Become a member
            </a>
          </div>

          <ol className="grid content-start sm:grid-cols-2 lg:col-span-7">
            {chapters.map((chapter, i) => (
              <li
                key={chapter.name}
                className="group flex items-center gap-4 border-t border-ink/15 py-4 sm:odd:pr-6 sm:even:pl-6"
              >
                <span className="w-6 shrink-0 font-display text-xs font-semibold text-ink/45">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={chapter.logo}
                  alt=""
                  loading="lazy"
                  width={36}
                  height={36}
                  className="h-9 w-9 shrink-0 object-contain grayscale transition-[filter] duration-300 group-hover:grayscale-0"
                />
                <span className="font-display text-[15px] font-semibold leading-snug">{chapter.name}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

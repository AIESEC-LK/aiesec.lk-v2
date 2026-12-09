import Link from "next/link";
import { globalPartners, nationalPartners } from "@/constants/patners";
import type { Partner } from "@/types/partner";
import { islandPhotos as i, worldPhotos as w, type PhotoAsset } from "@/constants/photos";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";

/** What a partnership looks like on the ground, so organisations see the work before the pitch. */
const proof: { photo: PhotoAsset; label: string; span: string }[] = [
  { photo: i.firstDay, label: "International volunteers on day one", span: "md:col-span-5 md:row-span-2" },
  { photo: i.schoolVisit, label: "Community projects in schools", span: "md:col-span-4" },
  { photo: w.apacGroup, label: "Delegates from across Asia Pacific", span: "md:col-span-3" },
  { photo: w.globalVillage, label: "Events that fill a hall", span: "md:col-span-3" },
  { photo: i.prepSeminar, label: "Trained, prepared participants", span: "md:col-span-4" },
];

const reach = [
  { value: "21", label: "University chapters" },
  { value: "100+", label: "Countries in the network" },
  { value: "1995", label: "In Sri Lanka since" },
];

const offers = [
  { title: "International talent", detail: "Host interns from our global network for roles that need a different perspective." },
  { title: "Youth-led CSR", detail: "Run community projects with members who plan, deliver and report on the work." },
  { title: "Employer brand", detail: "Meet students on campuses across the island, years before they graduate." },
];

export function Partners() {
  return (
    <section id="partners" aria-labelledby="partners-heading" className="bg-white text-ink">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-36">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-blue">For organisations</p>
            <Reveal>
              <h2 id="partners-heading" className="display mt-6 text-[clamp(3rem,6vw,6rem)]">
                Grow with <span className="font-serif font-normal italic tracking-[-0.02em]">us.</span>
              </h2>
            </Reveal>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="rounded-full bg-blue px-6 py-3.5 font-bold text-white transition-colors hover:bg-blue-deep"
              >
                Talk to our partnerships team
              </a>
              <Link
                href="/partner-portal"
                className="rounded-full px-6 py-3.5 font-bold ring-1 ring-ink/25 transition-colors hover:bg-paper"
              >
                Partner portal
              </Link>
            </div>
          </div>
          <dl className="grid gap-8 sm:grid-cols-3 lg:col-span-7">
            {offers.map((offer) => (
              <div key={offer.title} className="border-t-2 border-ink pt-5">
                <dt className="font-display text-xl font-semibold">{offer.title}</dt>
                <dd className="mt-3 leading-relaxed text-ink-soft">{offer.detail}</dd>
              </div>
            ))}
          </dl>
        </div>

        <dl className="mt-16 grid grid-cols-3 border-y border-ink/15">
          {reach.map((r) => (
            <div key={r.label} className="border-r border-ink/15 px-4 py-6 last:border-r-0 md:px-8">
              <dt className="sr-only">{r.label}</dt>
              <dd className="font-display text-[clamp(2.2rem,5vw,4.5rem)] font-black leading-none text-blue [font-stretch:70%]">{r.value}</dd>
              <dd className="mt-2 text-[11px] font-bold uppercase tracking-[0.12em] text-ink-soft md:text-xs">{r.label}</dd>
            </div>
          ))}
        </dl>

        <ul className="mt-6 grid auto-rows-[38vw] grid-cols-2 gap-3 md:auto-rows-[15vw] md:grid-cols-12 xl:auto-rows-[220px]">
          {proof.map((item, idx) => (
            <li key={item.photo.name} className={`group relative overflow-hidden rounded-2xl bg-paper ${item.span} ${idx === 0 ? "col-span-2" : ""}`}>
              <Photo
                photo={item.photo}
                sizes="(min-width: 768px) 40vw, 50vw"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-4 pt-10 text-sm font-bold text-white">
                {item.label}
              </span>
            </li>
          ))}
        </ul>

        <LogoGrid title="National partners" partners={nationalPartners} large />
        <LogoGrid title="Global partners" partners={globalPartners} />
      </div>
    </section>
  );
}

function LogoGrid({ title, partners, large = false }: { title: string; partners: Partner[]; large?: boolean }) {
  return (
    <div className="mt-24">
      <h3 className="eyebrow border-b border-ink/15 pb-4 text-ink-soft">{title}</h3>
      <ul
        className={`grid border-l border-ink/15 ${
          large ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4" : "grid-cols-3 sm:grid-cols-4 lg:grid-cols-6"
        }`}
      >
        {partners.map((partner) => {
          const logo = (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={partner.logo}
              alt={partner.name}
              loading="lazy"
              className="h-[62%] w-[88%] object-contain"
            />
          );
          const cell = `flex items-center justify-center border-b border-r border-ink/15 ${large ? "h-36" : "h-28"}`;
          return (
            <li key={partner.name}>
              {partner.slug ? (
                <Link
                  href={`/partner/${partner.slug}`}
                  className={`${cell} transition-colors hover:bg-paper`}
                  title={`${partner.name}: opportunities and partnership`}
                >
                  {logo}
                </Link>
              ) : (
                <div className={cell}>{logo}</div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

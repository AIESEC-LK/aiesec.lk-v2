import Link from "next/link";
import { globalPartners, nationalPartners } from "@/constants/patners";
import type { Partner } from "@/types/partner";
import { congressPhotos as c, islandPhotos as i, type PhotoAsset } from "@/constants/photos";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";

/** What a partnership looks like on the ground, so organisations see the work before the pitch. */
const proof: { photo: PhotoAsset; label: string; span: string }[] = [
  { photo: i.firstDay, label: "International volunteers on day one", span: "md:col-span-5 md:row-span-2" },
  { photo: i.schoolVisit, label: "Community projects in schools", span: "md:col-span-4" },
  { photo: c.welcomeWalk, label: "Hosting AIESEC's International Congress 2025", span: "md:col-span-3" },
  { photo: c.cheer, label: "Events that fill a hall", span: "md:col-span-3" },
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
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-24">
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

        <dl className="mt-12 grid grid-cols-3 border-y border-ink/15">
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

        <PartnerWall />
      </div>
    </section>
  );
}

/** Interleave national and global partners so no group is ranked above the other. */
function mixed(): Partner[] {
  const out: Partner[] = [];
  const n = Math.max(nationalPartners.length, globalPartners.length);
  for (let k = 0; k < n; k++) {
    if (globalPartners[k]) out.push(globalPartners[k]);
    if (nationalPartners[k]) out.push(nationalPartners[k]);
  }
  return out;
}

/** Every partner on equal footing: three rows of logo cards drifting in alternating directions. */
function PartnerWall() {
  const all = mixed();
  const rows = [0, 1, 2].map((r) => all.filter((_, k) => k % 3 === r));
  return (
    <div className="relative mt-14 overflow-hidden rounded-[32px] bg-[radial-gradient(120%_140%_at_0%_0%,#e8f3ff_0%,#d6e9ff_45%,#fdf3dc_100%)] py-12 md:py-16">
      <div className="flex flex-col items-center gap-2 px-6 text-center">
        <p className="eyebrow text-blue">In good company</p>
        <h3 className="font-friendly text-[clamp(1.6rem,3vw,2.6rem)] font-semibold tracking-[-0.02em] text-ink">
          {all.length} organisations grow with us
        </h3>
        <p className="max-w-md text-ink-soft">In Sri Lanka and around the world. Tap a logo to see what we do together.</p>
      </div>
      <div className="partner-wall mt-10 space-y-4 [mask-image:linear-gradient(90deg,transparent,#000_7%,#000_93%,transparent)]">
        {rows.map((row, r) => (
          <div key={r} className="partner-row flex overflow-hidden">
            <ul className={`marquee flex w-max shrink-0 gap-4 pr-4 ${r % 2 ? "marquee-reverse" : ""}`} style={{ animationDuration: `${55 + r * 12}s` }}>
              {[...row, ...row].map((partner, k) => (
                <li key={`${partner.name}-${k}`} aria-hidden={k >= row.length || undefined}>
                  <LogoCard partner={partner} hidden={k >= row.length} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function LogoCard({ partner, hidden }: { partner: Partner; hidden: boolean }) {
  const inner = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={partner.logo}
      alt={hidden ? "" : partner.name}
      loading="lazy"
      className="max-h-[58%] max-w-[72%] object-contain transition-transform duration-500 group-hover:scale-110"
    />
  );
  const cls =
    "group grid h-24 w-44 place-items-center rounded-2xl bg-white shadow-[0_8px_24px_-16px_rgb(11_27_46/0.45)] ring-1 ring-ink/5 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_30px_-18px_rgb(3_126_243/0.6)] md:h-28 md:w-52";
  return partner.slug ? (
    <Link href={`/partner/${partner.slug}`} className={cls} tabIndex={hidden ? -1 : undefined} title={partner.name}>
      {inner}
    </Link>
  ) : (
    <div className={cls} title={partner.name}>
      {inner}
    </div>
  );
}

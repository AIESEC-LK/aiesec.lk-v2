import { entities } from "@/constants/entities";
import { Reveal } from "./Reveal";

const stats = [
  { value: "30+", label: "years in Sri Lanka", note: "Founded as a member of AIESEC International in 1995." },
  { value: "1,800+", label: "active members", note: "Students running every project, event and exchange." },
  { value: String(entities.length), label: "university chapters", note: "From Jaffna to Ruhuna, on campuses across the island." },
  { value: "1,500+", label: "exchanges delivered", note: "Sri Lankans abroad and international youth hosted here." },
];

export function Impact() {
  return (
    <section aria-labelledby="impact-heading" className="bg-paper text-ink">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-36">
        <div className="grid gap-10 md:grid-cols-12">
          <p className="eyebrow text-blue md:col-span-3">Who we are</p>
          <Reveal className="md:col-span-9">
            <h2 id="impact-heading" className="font-display text-[clamp(1.9rem,3.6vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.025em]">
              AIESEC is the world&apos;s largest youth-run organisation, in more than 100 countries and
              territories. In Sri Lanka, it is where students learn to lead by actually doing it.
            </h2>
          </Reveal>
        </div>

        <dl className="mt-20 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.08} className="border-t border-ink/20 pt-6">
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="display block text-[clamp(3.5rem,6vw,5.5rem)] text-blue">{stat.value}</span>
                <span className="mt-3 block font-display text-lg font-semibold">{stat.label}</span>
                <span className="mt-2 block max-w-[30ch] text-ink-soft">{stat.note}</span>
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

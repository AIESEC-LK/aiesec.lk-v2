import type { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation/Navigation";
import Footer from "@/components/Footer/Footer";
import { Photo } from "@/components/home/Photo";
import { Postmark } from "@/components/landing/Postmark";
import { albumPhotos as a, spotlightPhotos as s } from "@/constants/photos";
import { links } from "@/constants/site";

const title = "Sincerely Sri Lankan";
const description =
  "Volunteer or intern in Sri Lanka with AIESEC. Find an iGV project or iGT internship and spend anywhere from six weeks to a year on the island.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/sincerely-sri-lankan" },
  openGraph: {
    title: `${title} · AIESEC in Sri Lanka`,
    description,
    images: ["/og.jpg"],
    url: "https://www.aiesec.lk/sincerely-sri-lankan",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: `${title} · AIESEC in Sri Lanka`, description, images: ["/og.jpg"] },
};

const paths = [
  {
    id: "volunteer",
    code: "iGV",
    name: "Volunteer in Sri Lanka",
    length: "6 weeks to a year",
    body: "Join a social project run with local partners: teaching, community work and the Sustainable Development Goals, side by side with Sri Lankan students.",
    href: links.igvSearch,
    cta: "Search volunteer projects",
    photo: s.delegateBraids,
    tone: "bg-blue text-white",
  },
  {
    id: "intern",
    code: "iGT",
    name: "Intern in Sri Lanka",
    length: "6 weeks to 18 months",
    body: "A paid professional internship with a Sri Lankan company in tech, marketing, business or teaching, with the visa and arrival handled alongside you.",
    href: links.igtSearch,
    cta: "Search internships",
    photo: a.vietnamSpeaking,
    tone: "bg-ink text-white",
  },
] as const;

const steps = [
  { n: "01", title: "Find your match", body: "Browse open projects and internships and pick the one that fits your dates." },
  { n: "02", title: "Apply on aiesec.org", body: "Create your profile and apply. It takes about ten minutes." },
  { n: "03", title: "Meet the team", body: "A short call with the chapter hosting you, so you both know it is the right fit." },
  { n: "04", title: "Land in Colombo", body: "We meet you on arrival and walk you through your first days on the island." },
];

export default function SincerelySriLankan() {
  return (
    <>
      <Navigation overlay />
      <main>
        <section aria-labelledby="ssl-heading" className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink text-white">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/videos/hero-poster.webp"
            aria-hidden
          >
            <source src="/videos/hero-1080.webm" type="video/webm" media="(min-width: 900px)" />
            <source src="/videos/hero-1080.mp4" type="video/mp4" media="(min-width: 900px)" />
            <source src="/videos/hero-720.mp4" type="video/mp4" />
          </video>
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgb(11_27_46/0.35)_0%,rgb(11_27_46/0.2)_40%,rgb(11_27_46/0.85)_100%)]" />
          <div className="relative mx-auto w-full max-w-[1440px] px-[var(--gutter)] pb-[10vh] pt-40">
            <p className="eyebrow text-white/80">AIESEC in Sri Lanka &middot; for international youth</p>
            <h1 id="ssl-heading" className="mt-6 font-display text-[clamp(3.6rem,12vw,11rem)] font-black uppercase leading-[0.8] [font-stretch:68%]">
              Sincerely
              <span className="block font-serif font-normal normal-case italic tracking-[-0.03em] text-sun">Sri Lankan.</span>
            </h1>
            <p className="mt-8 max-w-[34em] text-lg text-white/85 md:text-xl">
              Volunteer or intern on the island for as long as suits you. Real work, friends who know the island, and
              a country you will keep coming back to.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#volunteer" className="rounded-full bg-white px-6 py-3.5 font-bold text-ink transition-transform hover:-translate-y-0.5">
                Volunteer (iGV)
              </a>
              <a href="#intern" className="rounded-full px-6 py-3.5 font-bold ring-1 ring-white/60 transition-colors hover:bg-white/10">
                Intern (iGT)
              </a>
            </div>
          </div>
        </section>

        <section aria-labelledby="letter-heading" className="bg-[#fbf7f0] text-ink">
          <div className="mx-auto grid max-w-[1440px] items-center gap-16 px-[var(--gutter)] py-28 md:py-36 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 id="letter-heading" className="font-serif text-[clamp(3rem,7vw,7rem)] italic leading-[0.9] tracking-[-0.035em]">
                Dear world,
              </h2>
              <div className="mt-10 max-w-[34em] space-y-5 font-serif text-[clamp(19px,1.6vw,26px)] leading-normal text-ink/85">
                <p>
                  Come for as long as you like. We&apos;ll meet you when you land, help you settle in, and hand
                  you work that matters here.
                </p>
                <p>
                  You&apos;ll learn to say <em>āyubōvan</em> and <em>vaṇakkam</em>, eat rice and curry with your
                  hands, and leave with friends on the other side of the world.
                </p>
                <p className="pt-2">
                  Sincerely,
                  <br />
                  <span className="font-display text-xl font-black uppercase tracking-[0.02em] [font-stretch:80%]">
                    The youth of Sri Lanka
                  </span>
                </p>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-[460px] lg:col-span-5">
              <figure className="postcard rotate-[-4deg]">
                <Photo photo={s.threeFriends} sizes="(min-width: 1024px) 34vw, 90vw" className="aspect-[4/3] w-full object-cover" />
                <figcaption>Greetings from the island</figcaption>
              </figure>
              <div className="absolute -right-4 -top-10 w-[40%] max-w-[180px] text-blue">
                <Postmark />
              </div>
            </div>
          </div>
        </section>

        <section aria-label="Ways to come" className="bg-paper text-ink">
          <div className="mx-auto max-w-[1440px] space-y-6 px-[var(--gutter)] py-24 md:py-32">
            {paths.map((p) => (
              <article id={p.id} key={p.id} className={`scroll-mt-24 grid overflow-hidden rounded-[28px] md:grid-cols-2 ${p.tone}`}>
                <div className="relative min-h-[280px]">
                  <Photo photo={p.photo} sizes="(min-width: 768px) 50vw, 100vw" className="absolute inset-0 h-full w-full object-cover" />
                </div>
                <div className="flex flex-col justify-between gap-10 p-8 md:p-12">
                  <div>
                    <p className="font-display text-6xl font-black [font-stretch:68%] md:text-7xl">{p.code}</p>
                    <h2 className="mt-3 font-serif text-3xl italic md:text-4xl">{p.name}</h2>
                    <p className="mt-2 text-sm font-bold uppercase tracking-[0.14em] text-white/70">{p.length}</p>
                    <p className="mt-6 max-w-[32em] text-lg text-white/85">{p.body}</p>
                  </div>
                  <a
                    href={p.href}
                    className="self-start rounded-full bg-white px-6 py-3.5 font-bold text-ink transition-transform hover:-translate-y-0.5"
                  >
                    {p.cta} &rarr;
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="how-heading" className="bg-ink text-white">
          <div className="mx-auto max-w-[1440px] px-[var(--gutter)] py-24 md:py-32">
            <p className="eyebrow text-white/60">How it works</p>
            <h2 id="how-heading" className="mt-5 max-w-3xl font-serif text-[clamp(2.4rem,5vw,4.8rem)] leading-[1] tracking-[-0.02em]">
              From your screen to <em className="text-sun">the island</em> in four steps.
            </h2>
            <ol className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step) => (
                <li key={step.n} className="border-t border-white/20 pt-6">
                  <span className="font-display text-5xl font-black text-sun [font-stretch:68%]">{step.n}</span>
                  <h3 className="mt-4 text-xl font-bold">{step.title}</h3>
                  <p className="mt-2 text-white/70">{step.body}</p>
                </li>
              ))}
            </ol>
            <div className="mt-16 flex flex-wrap items-center gap-6">
              <a href={links.aiesecOrg} className="rounded-full bg-blue px-6 py-3.5 font-bold transition-colors hover:bg-blue-deep">
                Start on aiesec.org
              </a>
              <Link href="/#contact" className="link-underline font-bold">
                Questions? Talk to us
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

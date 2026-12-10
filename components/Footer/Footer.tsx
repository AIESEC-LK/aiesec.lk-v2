import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { contactInfo } from "@/constants/contact";
import { links, credits } from "@/constants/site";
import { BackToTopLink } from "@/components/landing/BackToTopLink";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/#programmes", label: "Opportunities" },
  { href: "/#chapters", label: "Chapters" },
  { href: "/#partners", label: "Partners" },
  { href: "/partner-portal", label: "Partner portal" },
  { href: "/#contact", label: "Contact" },
  { href: "/privacy-and-cookie-policy", label: "Privacy and cookie policy" },
];

const getInvolved = [
  { href: links.signup, label: "Become a member" },
  { href: links.signup, label: "Global Volunteer" },
  { href: links.apply, label: "Global Talent" },
  { href: links.apply, label: "Global Teacher" },
  { href: "/sincerely-sri-lankan", label: "Come to Sri Lanka" },
];

/** Brand marks (Simple Icons paths, 24x24). */
const socials = [
  {
    label: "Facebook",
    href: contactInfo.socialMedia.facebook,
    path: "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z",
  },
  {
    label: "Instagram",
    href: contactInfo.socialMedia.instagram,
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 1.17.054 1.805.249 2.227.415.56.217.96.477 1.382.896.419.42.679.822.896 1.381.164.422.36 1.057.413 2.227.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.054 1.17-.249 1.805-.413 2.227-.217.56-.477.96-.896 1.382-.42.419-.822.679-1.382.896-.422.164-1.057.36-2.227.413-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.17-.054-1.805-.249-2.227-.413a3.71 3.71 0 0 1-1.382-.896 3.71 3.71 0 0 1-.896-1.382c-.164-.422-.36-1.057-.413-2.227-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.054-1.17.249-1.805.413-2.227.217-.56.477-.96.896-1.381.42-.42.822-.68 1.382-.896.422-.166 1.057-.36 2.227-.415 1.266-.058 1.646-.07 4.85-.07M12 0C8.741 0 8.333.014 7.053.072 5.775.131 4.902.333 4.14.63a5.88 5.88 0 0 0-2.126 1.384A5.88 5.88 0 0 0 .63 4.14C.333 4.902.131 5.775.072 7.053.014 8.333 0 8.741 0 12s.014 3.668.072 4.948c.059 1.277.261 2.15.558 2.913.306.789.717 1.459 1.384 2.126a5.88 5.88 0 0 0 2.126 1.384c.763.297 1.636.499 2.913.558C8.333 23.986 8.741 24 12 24s3.668-.014 4.948-.072c1.277-.059 2.15-.261 2.913-.558a5.88 5.88 0 0 0 2.126-1.384 5.88 5.88 0 0 0 1.384-2.126c.297-.763.499-1.636.558-2.913.058-1.28.072-1.689.072-4.948s-.014-3.667-.072-4.947c-.059-1.277-.261-2.149-.558-2.913a5.88 5.88 0 0 0-1.384-2.126A5.88 5.88 0 0 0 19.86.63C19.098.333 18.225.131 16.948.072 15.668.014 15.259 0 12 0Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z",
  },
  {
    label: "LinkedIn",
    href: contactInfo.socialMedia.linkedin,
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125ZM7.119 20.452H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z",
  },
  {
    label: "X",
    href: contactInfo.socialMedia.twitter,
    path: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z",
  },
];

export default function Footer() {
  return (
    <footer id="footer" className="bg-ink text-white">
      <div className="mx-auto max-w-[1440px] px-[var(--gutter)] pt-20 md:pt-28">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/navigation/aiesec-logo-white.png"
              alt="AIESEC in Sri Lanka"
              width={1265}
              height={259}
              loading="lazy"
              className="h-7 w-auto"
            />
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-white/70">
              AIESEC is a global platform for young people to develop their leadership potential through
              international internships and volunteer opportunities. Founded in 1948 and present in 100+ countries
              and territories, AIESEC is a non-governmental, not-for-profit organisation run entirely by youth, for
              youth. AIESEC in Sri Lanka was established in 1995 as a member of AIESEC International.
            </p>
            <ul className="mt-7 flex gap-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`AIESEC in Sri Lanka on ${s.label}`}
                    className="grid h-11 w-11 place-items-center rounded-full bg-white/10 transition-colors hover:bg-blue"
                  >
                    <svg viewBox="0 0 24 24" aria-hidden className="h-[18px] w-[18px] fill-current">
                      <path d={s.path} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <FooterColumn title="Quick links" className="lg:col-span-2 lg:col-start-6">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="hover:underline">{link.label}</Link>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Get involved" className="lg:col-span-2">
            {getInvolved.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="hover:underline">{link.label}</a>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Contact us" className="lg:col-span-3">
            <li>
              <a href={`mailto:${contactInfo.email}`} className="flex items-start gap-3 hover:underline">
                <Mail aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-white/60" />
                {contactInfo.email}
              </a>
            </li>
            <li>
              <a href={`tel:${contactInfo.phone.replace(/\s/g, "")}`} className="flex items-start gap-3 hover:underline">
                <Phone aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-white/60" />
                {contactInfo.phone}
              </a>
            </li>
            <li className="flex items-start gap-3 text-white/70">
              <MapPin aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-white/60" />
              <span>{contactInfo.address}</span>
            </li>
          </FooterColumn>
        </div>

        <p
          aria-hidden
          className="mt-20 select-none whitespace-nowrap text-center font-display text-[clamp(2.4rem,9.6vw,9rem)] font-black uppercase leading-[0.8] text-white/[0.07] [font-stretch:68%] md:mt-28"
        >
          AIESEC in Sri Lanka
        </p>

        <div className="flex flex-col gap-6 border-t border-white/10 pb-44 pt-10 text-sm text-white/60 md:items-center md:gap-5 md:px-20 md:pb-10 md:text-center">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-3 leading-relaxed md:justify-center xl:flex-nowrap xl:whitespace-nowrap">
            Made with
            <svg viewBox="0 0 24 24" aria-label="love" role="img" className="love-heart h-4 w-4 shrink-0 fill-[#ff5c8a]">
              <path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.2 3.1 4.5 6.7 4.5c2.1 0 3.6 1.1 5.3 3 1.7-1.9 3.2-3 5.3-3 3.6 0 5.8 3.7 4.3 7.2C19.5 16.4 12 21 12 21z" />
            </svg>
            by
            <a href={credits.buildUrl} target="_blank" rel="noopener noreferrer" className="dev-tag" aria-label="Dev.Team, opens in a new tab">
              <span aria-hidden className="text-sun">&lt;/</span>
              Dev.Team
              <span aria-hidden className="text-sun">&gt;</span>
              <span aria-hidden className="dev-caret" />
            </a>
            of AIESEC in Sri Lanka
            <span aria-hidden className="mx-6 h-4 w-px bg-white/15 max-md:hidden" />
            <span className="max-md:basis-full">
              Photos and videos by{" "}
              <a href={credits.photographyUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-white/85 hover:text-white hover:underline">
                NST
              </a>{" "}
              and their original owners. All credit to them.
            </span>
          </p>
          <p className="flex flex-wrap items-center gap-x-8 gap-y-2 text-[13px] text-white/40 md:justify-center">
            <span>&copy; {new Date().getFullYear()} AIESEC in Sri Lanka. All rights reserved.</span>
            <BackToTopLink />
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, className, children }: { title: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <h2 className="eyebrow text-white/50">{title}</h2>
      <ul className="mt-5 space-y-3">{children}</ul>
    </div>
  );
}

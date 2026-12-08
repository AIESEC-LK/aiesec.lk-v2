import Link from "next/link";
import { contactInfo } from "@/constants/contact";
import { links, navLinks, photoCredit } from "@/constants/site";

const getInvolved = [
  { href: links.signup, label: "Become a member" },
  { href: links.signup, label: "Global Volunteer" },
  { href: links.apply, label: "Global Talent" },
  { href: links.apply, label: "Global Teacher" },
  { href: "/partner-portal", label: "Partner portal" },
];

const socials = [
  { label: "Instagram", href: contactInfo.socialMedia.instagram },
  { label: "LinkedIn", href: contactInfo.socialMedia.linkedin },
  { label: "Facebook", href: contactInfo.socialMedia.facebook },
  { label: "X", href: contactInfo.socialMedia.twitter },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-[1440px] px-5 pt-20 md:px-10 md:pt-28">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/navigation/aiesec-logo-white.png"
              alt="AIESEC"
              width={1265}
              height={259}
              loading="lazy"
              className="h-7 w-auto"
            />
            <p className="mt-6 max-w-sm leading-relaxed text-white/70">
              AIESEC is a non-political, independent, not-for-profit organisation run by young people. AIESEC in
              Sri Lanka has been part of the global network since 1995.
            </p>
          </div>

          <FooterColumn title="Explore" className="lg:col-span-2 lg:col-start-6">
            {navLinks.map((link) => (
              <li key={link.href}>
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

          <FooterColumn title="Reach us" className="lg:col-span-3">
            <li>
              <a href={`mailto:${contactInfo.email}`} className="hover:underline">{contactInfo.email}</a>
            </li>
            <li>
              <a href={`tel:${contactInfo.phone.replace(/\s/g, "")}`} className="hover:underline">{contactInfo.phone}</a>
            </li>
            <li className="text-white/70">{contactInfo.address}</li>
            <li className="flex flex-wrap gap-x-5 gap-y-1 pt-2">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  {s.label}
                </a>
              ))}
            </li>
          </FooterColumn>
        </div>

        <p
          aria-hidden
          className="display mt-20 select-none whitespace-nowrap text-[clamp(2.5rem,10.6vw,9.5rem)] leading-[0.8] text-white/[0.07] md:mt-28"
        >
          AIESEC Sri Lanka
        </p>

        <div className="flex flex-col gap-3 border-t border-white/15 py-8 text-sm text-white/60 md:flex-row md:items-center md:justify-between">
          <p>&copy; {new Date().getFullYear()} AIESEC in Sri Lanka</p>
          <p>{photoCredit}</p>
          <p className="flex gap-6">
            <Link href="/privacy-and-cookie-policy" className="hover:text-white">Privacy and cookies</Link>
            <span>Built by the Dev.Team</span>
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

import { contactInfo } from "@/constants/contact";
import { ContactForm } from "./ContactForm";

const socials = [
  { label: "Instagram", href: contactInfo.socialMedia.instagram },
  { label: "LinkedIn", href: contactInfo.socialMedia.linkedin },
  { label: "Facebook", href: contactInfo.socialMedia.facebook },
  { label: "X", href: contactInfo.socialMedia.twitter },
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="bg-blue text-white">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 py-24 md:px-10 md:py-36 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow text-white/75">Contact</p>
          <h2 id="contact-heading" className="display mt-6 text-[clamp(3rem,6vw,6rem)]">
            Say <span className="font-serif font-normal italic tracking-[-0.02em]">hello.</span>
          </h2>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-white/85">
            Joining, partnering, hosting or just curious, write to us and the right team will get back to you.
          </p>

          <dl className="mt-12 space-y-6">
            <div>
              <dt className="eyebrow text-white/65">Email</dt>
              <dd className="mt-1 text-xl font-bold">
                <a href={`mailto:${contactInfo.email}`} className="hover:underline">{contactInfo.email}</a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-white/65">Phone</dt>
              <dd className="mt-1 text-xl font-bold">
                <a href={`tel:${contactInfo.phone.replace(/\s/g, "")}`} className="hover:underline">{contactInfo.phone}</a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-white/65">Office</dt>
              <dd className="mt-1 text-lg">{contactInfo.address}</dd>
            </div>
            <div>
              <dt className="eyebrow text-white/65">Follow</dt>
              <dd className="mt-2 flex flex-wrap gap-x-6 gap-y-2 font-bold">
                {socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    {s.label}
                  </a>
                ))}
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

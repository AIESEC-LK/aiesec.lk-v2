import { faqs } from "@/constants/faq";

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="bg-paper text-ink">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-24 md:px-10 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow text-blue">Questions</p>
          <h2 id="faq-heading" className="display mt-6 text-[clamp(3rem,5vw,5rem)]">
            Good to <span className="font-serif font-normal italic tracking-[-0.02em]">know.</span>
          </h2>
        </div>
        <div className="border-t border-ink/20 lg:col-span-8">
          {faqs.map((faq) => (
            <details key={faq.question} className="group border-b border-ink/20">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-xl font-semibold md:text-2xl [&::-webkit-details-marker]:hidden">
                {faq.question}
                <span
                  aria-hidden
                  className="relative h-4 w-4 shrink-0 before:absolute before:left-0 before:top-1/2 before:h-0.5 before:w-4 before:-translate-y-1/2 before:bg-current after:absolute after:left-1/2 after:top-0 after:h-4 after:w-0.5 after:-translate-x-1/2 after:bg-current after:transition-transform after:duration-300 group-open:after:scale-y-0"
                />
              </summary>
              <p className="max-w-[62ch] pb-7 text-lg leading-relaxed text-ink-soft">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

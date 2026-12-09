"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { links, navGroups } from "@/constants/site";

type NavigationProps = {
  /** Start transparent with light text, for pages that open on a full-bleed photo. */
  overlay?: boolean;
};

export default function Navigation({ overlay = false }: NavigationProps) {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      // Tuck the bar away while reading down, bring it back on the way up.
      setHidden(y > 400 && y > lastY.current);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      setMenu(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const light = overlay && !scrolled && !open;

  return (
    <header
      onMouseLeave={() => setMenu(null)}
      className={`fixed inset-x-0 top-0 z-[60] transition-[transform,background-color,color,box-shadow] duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${
        hidden && !open && !menu ? "-translate-y-full" : ""
      } ${
        light
          ? "text-white"
          : open
            ? "bg-ink text-white"
            : scrolled || menu
              ? "bg-paper/90 text-ink shadow-[0_1px_0_rgb(11_27_46/0.08)] backdrop-blur-md"
              : "text-ink"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-[var(--gutter)] md:h-[72px]">
        <Link href="/" className="relative z-10 shrink-0" aria-label="AIESEC in Sri Lanka, home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/images/navigation/aiesec-logo-${light || open ? "white" : "blue"}.png`}
            alt=""
            width={1265}
            height={259}
            className="h-6 w-auto md:h-7"
          />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {navGroups.map((group) => (
            <div key={group.label} className="relative" onMouseEnter={() => setMenu(group.label)}>
              <button
                type="button"
                aria-expanded={menu === group.label}
                onClick={() => setMenu((m) => (m === group.label ? null : group.label))}
                className="flex items-center gap-1.5 rounded-full px-4 py-2 text-[15px] font-bold transition-colors hover:bg-ink/5"
              >
                {group.label}
                <span aria-hidden className={`text-[10px] transition-transform ${menu === group.label ? "rotate-180" : ""}`}>▾</span>
              </button>
              {menu === group.label && (
                <div className="absolute left-0 top-full w-[320px] pt-3">
                  <ul className="overflow-hidden rounded-2xl bg-white p-2 text-ink shadow-[0_24px_60px_-20px_rgb(11_27_46/0.35)] ring-1 ring-ink/5">
                    {group.items.map((item) => (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          onClick={() => setMenu(null)}
                          className="group block rounded-xl px-4 py-3 transition-colors hover:bg-paper"
                        >
                          <span className="flex items-center justify-between font-bold">
                            {item.label}
                            <span aria-hidden className="text-blue opacity-0 transition-opacity group-hover:opacity-100">&rarr;</span>
                          </span>
                          <span className="text-sm text-ink-soft">{item.note}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
          <Link href="/#contact" className="rounded-full px-4 py-2 text-[15px] font-bold transition-colors hover:bg-ink/5">
            Contact
          </Link>
          <Link
            href="/#partners"
            className={`group ml-2 inline-flex items-center gap-2 whitespace-nowrap rounded-full py-2 pl-4 pr-2 text-[15px] font-bold transition-colors ${
              light ? "text-white ring-1 ring-white/50 hover:bg-white/10" : "bg-ink text-white hover:bg-[#13304f]"
            }`}
          >
            Partner with us
            <PartnerArrow />
          </Link>
          <a
            href={links.signup}
            className={`ml-1 rounded-full px-5 py-2.5 text-[15px] font-bold transition-colors ${
              light ? "bg-white text-ink hover:bg-paper" : "bg-blue text-white hover:bg-blue-deep"
            }`}
          >
            Sign up
          </a>
        </nav>

        <Link
          href="/#partners"
          onClick={() => setOpen(false)}
          className={`group relative z-10 ml-auto mr-3 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full py-1.5 pl-3 pr-1.5 text-[13px] font-bold lg:hidden ${
            light || open ? "text-white ring-1 ring-white/50" : "bg-ink text-white"
          }`}
        >
          Partner with us
          <PartnerArrow small />
        </Link>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="relative z-10 -mr-2 flex h-11 items-center gap-3 px-2 text-sm font-bold uppercase tracking-[0.14em] lg:hidden"
        >
          <span className="max-[420px]:sr-only">{open ? "Close" : "Menu"}</span>
          <span aria-hidden className="relative block h-3 w-5">
            <span className={`absolute left-0 block h-0.5 w-5 bg-current transition-transform duration-300 ${open ? "top-[5px] rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 block h-0.5 w-5 bg-current transition-transform duration-300 ${open ? "top-[5px] -rotate-45" : "top-2.5"}`} />
          </span>
        </button>
      </div>

      <div id="mobile-menu" hidden={!open} className="h-[calc(100dvh-4rem)] overflow-y-auto bg-ink px-[var(--gutter)] pb-10 pt-4 text-white lg:hidden">
        {navGroups.map((group) => (
          <div key={group.label} className="border-b border-white/15 py-5">
            <p className="eyebrow text-white/50">{group.label}</p>
            <ul className="mt-3 space-y-1">
              {group.items.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} onClick={() => setOpen(false)} className="block py-1.5 font-display text-2xl font-bold">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={links.signup} className="rounded-full bg-blue px-6 py-3.5 font-bold">Sign up</a>
          <Link href="/#partners" onClick={() => setOpen(false)} className="rounded-full bg-sun px-6 py-3.5 font-bold text-ink">
            Partner with us
          </Link>
          <Link href="/#contact" onClick={() => setOpen(false)} className="rounded-full px-6 py-3.5 font-bold ring-1 ring-white/40">
            Contact
          </Link>
        </div>
      </div>
    </header>
  );
}

/** The sun chip with an up-right arrow, matching the Partner with us button on the page. */
function PartnerArrow({ small = false }: { small?: boolean }) {
  return (
    <span
      aria-hidden
      className={`grid place-items-center rounded-full bg-sun text-ink transition-transform duration-300 group-hover:rotate-[-8deg] ${small ? "h-6 w-6" : "h-7 w-7"}`}
    >
      <svg viewBox="0 0 24 24" className={small ? "h-3 w-3" : "h-3.5 w-3.5"} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 17 17 7M8 7h9v9" />
      </svg>
    </span>
  );
}

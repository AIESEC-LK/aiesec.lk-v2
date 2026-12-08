"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { links, navLinks } from "@/constants/site";

type NavigationProps = {
  /** Start transparent with light text, for pages that open on a full-bleed photo. */
  overlay?: boolean;
};

export default function Navigation({ overlay = false }: NavigationProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const light = overlay && !scrolled && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,box-shadow] duration-300 ${
        light
          ? "text-white"
          : open
            ? "bg-ink text-white"
            : "bg-paper/90 text-ink shadow-[0_1px_0_rgb(11_27_46/0.08)] backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:h-20 md:px-10">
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

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[15px] underline-offset-[6px] hover:underline"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={links.signup}
            className={`rounded-full px-5 py-2.5 text-[15px] font-bold transition-colors ${
              light ? "bg-white text-ink hover:bg-paper" : "bg-blue text-white hover:bg-blue-deep"
            }`}
          >
            Sign up
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="relative z-10 -mr-2 flex h-11 items-center gap-3 px-2 text-sm font-bold uppercase tracking-[0.14em] lg:hidden"
        >
          {open ? "Close" : "Menu"}
          <span aria-hidden className="relative block h-3 w-5">
            <span
              className={`absolute left-0 block h-0.5 w-5 bg-current transition-transform duration-300 ${
                open ? "top-[5px] rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 block h-0.5 w-5 bg-current transition-transform duration-300 ${
                open ? "top-[5px] -rotate-45" : "top-2.5"
              }`}
            />
          </span>
        </button>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100dvh-4rem)] overflow-y-auto bg-ink px-5 pb-10 pt-6 text-white lg:hidden"
      >
        <nav aria-label="Mobile" className="flex flex-col">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="display border-b border-white/15 py-5 text-[2.5rem]"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <a href={links.signup} className="mt-8 inline-flex rounded-full bg-blue px-6 py-3.5 font-bold">
          Sign up
        </a>
      </div>
    </header>
  );
}

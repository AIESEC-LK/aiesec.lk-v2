import type { ReactNode } from "react";

function Plane() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
    </svg>
  );
}

function Arrow() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

function Cta({ href, className, chip, icon, children }: { href: string; className: string; chip: string; icon: ReactNode; children: ReactNode }) {
  return (
    <a href={href} className={`cta-btn ${className}`}>
      {children}
      <span className={`chip ${chip}`}>{icon}</span>
    </a>
  );
}

/** The two calls to action every visitor should be able to find: going abroad, and partnering with us. */
export function GoAbroadButton({ className = "" }: { className?: string }) {
  return (
    <Cta href="/#programmes" className={`bg-blue text-white hover:bg-blue-deep ${className}`} chip="bg-white text-blue" icon={<Plane />}>
      Go abroad
    </Cta>
  );
}

export function PartnerButton({ className = "" }: { className?: string }) {
  return (
    <Cta href="/#partners" className={`bg-ink text-white hover:bg-[#13304f] ${className}`} chip="bg-sun text-ink" icon={<Arrow />}>
      Partner with us
    </Cta>
  );
}

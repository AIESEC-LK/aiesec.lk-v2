"use client";

import { useEffect, useRef } from "react";
import { entities } from "@/constants/entities";

type Entity = (typeof entities)[number];

/** Pixels per second the row drifts on its own. */
const SPEED = 48;
/** While a mouse rests on the row it keeps moving, just slower, so a card can be read. */
const HOVER_SPEED = 16;
/** How long the row waits after a drag or swipe before drifting again. */
const RESUME_MS = 1400;

/**
 * One row of entity cards, in the official order, that slides on its own and loops without a
 * seam, so every chapter gets its turn. It is moved with a transform (smooth at any speed) and
 * can still be dragged with a mouse or swiped on touch.
 */
export function EntitySlider() {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = viewport.current;
    const row = track.current;
    if (!box || !row) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let last = 0;
    let x = 0;
    let hovering = false;
    let dragging = false;
    let pointerId = -1;
    let dragX = 0;
    let moved = 0;
    let pausedUntil = 0;

    const half = () => row.scrollWidth / 2;
    const place = () => {
      const h = half();
      if (h > 0) {
        while (x <= -h) x += h;
        while (x > 0) x -= h;
      }
      row.style.transform = `translate3d(${x}px,0,0)`;
    };

    const tick = (t: number) => {
      const dt = last ? Math.min(t - last, 64) : 0;
      last = t;
      if (!dragging && t > pausedUntil) {
        const speed = reduce ? 10 : hovering ? HOVER_SPEED : SPEED;
        x -= (speed * dt) / 1000;
        place();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === "mouse") hovering = true;
    };
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType === "mouse") hovering = false;
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      dragging = true;
      pointerId = e.pointerId;
      dragX = e.clientX;
      moved = 0;
      box.classList.add("cursor-grabbing");
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging || e.pointerId !== pointerId) return;
      const dx = e.clientX - dragX;
      dragX = e.clientX;
      moved += Math.abs(dx);
      x += dx;
      place();
    };
    const onUp = (e: PointerEvent) => {
      if (!dragging || e.pointerId !== pointerId) return;
      dragging = false;
      box.classList.remove("cursor-grabbing");
      pausedUntil = performance.now() + RESUME_MS;
    };
    // Swallow the click that ends a drag so cards never act on it.
    const onClick = (e: MouseEvent) => {
      if (moved > 6) e.preventDefault();
      moved = 0;
    };

    box.addEventListener("pointerenter", onEnter);
    box.addEventListener("pointerleave", onLeave);
    box.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    box.addEventListener("click", onClick, true);
    return () => {
      cancelAnimationFrame(raf);
      box.removeEventListener("pointerenter", onEnter);
      box.removeEventListener("pointerleave", onLeave);
      box.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      box.removeEventListener("click", onClick, true);
    };
  }, []);

  return (
    <div
      ref={viewport}
      aria-hidden
      className="cursor-grab touch-pan-y select-none overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]"
    >
      <div ref={track} className="flex w-max gap-4 pr-4 will-change-transform">
        {[...entities, ...entities].map((entity, i) => (
          <EntityCard key={`${entity.name}-${i}`} entity={entity} />
        ))}
      </div>
    </div>
  );
}

function EntityCard({ entity }: { entity: Entity }) {
  return (
    <div className="flex w-[min(78vw,340px)] shrink-0 items-center gap-4 rounded-2xl bg-white p-4 pr-6 shadow-[0_1px_0_rgb(11_27_46/0.06),0_12px_32px_-20px_rgb(11_27_46/0.35)]">
      <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-paper">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={entity.logo}
          alt=""
          loading="lazy"
          draggable={false}
          width={40}
          height={40}
          className="h-10 w-10 object-contain"
        />
      </span>
      <span className="min-w-0">
        <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-blue">AIESEC in</span>
        <span className="block truncate font-display text-2xl font-black uppercase leading-none [font-stretch:72%]">
          {entity.lc}
        </span>
        <span className="mt-1 block truncate text-[13px] text-ink-soft">{entity.name}</span>
      </span>
    </div>
  );
}

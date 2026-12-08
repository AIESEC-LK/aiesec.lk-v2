"use client";

import { useEffect, useRef } from "react";
import { entities } from "@/constants/entities";

type Entity = (typeof entities)[number];

/** Pixels per second the row drifts on its own. */
const SPEED = 30;
/** How long the row waits after the visitor lets go before drifting again. */
const RESUME_MS = 1800;

/**
 * One row of entity cards, in the official order, that drifts slowly and loops without a seam.
 * Visitors can swipe it on touch, drag it with a mouse, or scroll it with a trackpad; it pauses
 * while they do and picks up again afterwards.
 */
export function EntitySlider() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let last = 0;
    let pos = el.scrollLeft;
    let pausedUntil = 0;
    let hovering = false;
    let dragging = false;
    let dragX = 0;
    let dragStart = 0;
    let moved = 0;

    const half = () => el.scrollWidth / 2;
    const wrap = () => {
      const h = half();
      if (h <= 0) return;
      if (el.scrollLeft >= h) el.scrollLeft -= h;
      else if (el.scrollLeft <= 0) el.scrollLeft += h;
    };
    const pause = (ms = RESUME_MS) => {
      pausedUntil = performance.now() + ms;
    };

    const tick = (t: number) => {
      const dt = last ? Math.min(t - last, 64) : 0;
      last = t;
      if (!reduce && !hovering && !dragging && t > pausedUntil && document.visibilityState === "visible") {
        // Keep a float position so slow speeds still move on high-density screens.
        pos += (SPEED * dt) / 1000;
        el.scrollLeft = pos;
        wrap();
        pos = el.scrollLeft + (pos % 1);
      } else {
        pos = el.scrollLeft;
      }
      raf = requestAnimationFrame(tick);
    };
    el.scrollLeft = 1;
    raf = requestAnimationFrame(tick);

    const onScroll = () => wrap();
    const onWheel = () => pause();
    const onEnter = () => (hovering = true);
    const onLeave = () => {
      hovering = false;
      dragging = false;
      el.classList.remove("cursor-grabbing");
    };
    const onTouch = () => pause(RESUME_MS + 600);

    // Mouse drag. Touch already scrolls natively, so it is left to the browser.
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      dragging = true;
      dragX = e.clientX;
      dragStart = el.scrollLeft;
      moved = 0;
      el.classList.add("cursor-grabbing");
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - dragX;
      moved = Math.max(moved, Math.abs(dx));
      el.scrollLeft = dragStart - dx;
      wrap();
      dragStart = el.scrollLeft + dx;
    };
    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      el.classList.remove("cursor-grabbing");
      pause();
    };
    // Swallow the click that ends a drag so cards never act on it.
    const onClick = (e: MouseEvent) => {
      if (moved > 6) e.preventDefault();
      moved = 0;
    };

    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("wheel", onWheel, { passive: true });
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("touchstart", onTouch, { passive: true });
    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    el.addEventListener("click", onClick, true);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("touchstart", onTouch);
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      el.removeEventListener("click", onClick, true);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="no-scrollbar flex cursor-grab touch-pan-x select-none gap-4 overflow-x-auto overscroll-x-contain py-2 [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]"
    >
      {[...entities, ...entities].map((entity, i) => (
        <EntityCard key={`${entity.name}-${i}`} entity={entity} />
      ))}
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

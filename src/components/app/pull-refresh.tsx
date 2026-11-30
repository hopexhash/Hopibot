"use client";

import { ArrowDown, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";

const TRIGGER = 72;

/**
 * Pull down from the top of the page to refresh it, like in other iPhone apps (the home-screen app
 * has no browser refresh). The indicator follows the finger; on release past the line the page data
 * is reloaded and the spinner shows until it is done.
 */
export function PullToRefresh() {
  const router = useRouter();
  const [pull, setPull] = useState(0);
  const [loading, start] = useTransition();
  const startY = useRef<number | null>(null);
  const dist = useRef(0);

  useEffect(() => {
    const blocked = (t: EventTarget | null) =>
      document.body.style.overflow === "hidden" || (t instanceof Element && Boolean(t.closest("textarea, input, select, [role=dialog], iframe, [data-no-pull]")));
    const down = (e: TouchEvent) => {
      startY.current = window.scrollY <= 0 && e.touches.length === 1 && !blocked(e.target) ? e.touches[0].clientY : null;
      dist.current = 0;
    };
    const move = (e: TouchEvent) => {
      if (startY.current === null) return;
      const dy = e.touches[0].clientY - startY.current;
      if (dy <= 0 || window.scrollY > 0) {
        if (dist.current) setPull(0);
        dist.current = 0;
        return;
      }
      // Resistance, like the native gesture.
      dist.current = Math.min(130, dy * 0.5);
      setPull(dist.current);
    };
    const up = () => {
      if (startY.current === null) return;
      startY.current = null;
      const go = dist.current >= TRIGGER;
      dist.current = 0;
      setPull(0);
      if (go) start(() => router.refresh());
    };
    document.addEventListener("touchstart", down, { passive: true });
    document.addEventListener("touchmove", move, { passive: true });
    document.addEventListener("touchend", up);
    document.addEventListener("touchcancel", up);
    return () => {
      document.removeEventListener("touchstart", down);
      document.removeEventListener("touchmove", move);
      document.removeEventListener("touchend", up);
      document.removeEventListener("touchcancel", up);
    };
  }, [router]);

  const shown = loading ? TRIGGER : pull;
  if (!shown) return null;
  const ready = pull >= TRIGGER;
  return (
    <div className="pointer-events-none fixed inset-x-0 top-[calc(64px+env(safe-area-inset-top))] z-40 flex justify-center" style={{ transform: `translateY(${Math.max(0, shown - 44)}px)`, transition: pull ? "none" : "transform .2s ease" }} aria-live="polite">
      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-black/[0.08] bg-[#fbf9f4] shadow-[0_8px_24px_-10px_rgba(12,12,13,0.35)]" style={{ opacity: Math.min(1, shown / 40) }}>
        {loading ? <Loader2 className="h-[18px] w-[18px] animate-spin text-brand" aria-label="Refreshing" /> : <ArrowDown className="h-[18px] w-[18px] transition-transform duration-150" style={{ transform: `rotate(${ready ? 180 : 0}deg)` }} />}
      </span>
    </div>
  );
}

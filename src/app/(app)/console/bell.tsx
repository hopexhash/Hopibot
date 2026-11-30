"use client";

import { Bell, CircleCheck, Eye, Mail, ShieldCheck, Sparkles, TriangleAlert } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { markNotificationsReadAction } from "@/server/actions/notifications";

export type BellItem = { id: string; kind: string; title: string; body: string | null; href: string | null; createdAt: string; readAt: string | null };

const ago = (iso: string) => {
  const m = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h}h ago`;
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
};

function Icon({ n }: { n: BellItem }) {
  const t = n.title.toLowerCase();
  const I = /e-mail|link clicked/.test(t) ? Mail : /opened|looking|viewed/.test(t) ? Eye : /lead|request|enquiry/.test(t) ? Sparkles : n.kind === "approval" ? ShieldCheck : n.kind === "warning" || n.kind === "error" ? TriangleAlert : n.kind === "success" ? CircleCheck : Bell;
  return (
    <span className={cn("mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full", n.readAt ? "bg-black/[0.05] text-[#55534d]" : "bg-brand/15 text-[#b83312]")}>
      <I className="h-4 w-4" />
    </span>
  );
}

/** The notification bell of the app: what HOPI told you (also sent to your phone), newest first. */
export function NotificationBell({ items, unread }: { items: BellItem[]; unread: number }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  // When you opened the bell: anything newer counts as new again (the server marks the rest read).
  const [seenAt, setSeenAt] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  // New notifications show up when you come back to the app, and every minute while it is open.
  useEffect(() => {
    const refresh = () => document.visibilityState === "visible" && router.refresh();
    document.addEventListener("visibilitychange", refresh);
    const t = setInterval(refresh, 60_000);
    return () => {
      document.removeEventListener("visibilitychange", refresh);
      clearInterval(t);
    };
  }, [router]);
  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  const toggle = () => {
    const next = !open;
    setOpen(next);
    if (next && unread > 0) {
      setSeenAt(Date.now());
      void markNotificationsReadAction().then(() => router.refresh());
    }
  };
  const badge = seenAt === null ? unread : items.filter((i) => !i.readAt && new Date(i.createdAt).getTime() > seenAt).length;

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-label={`Notifications${badge ? ` (${badge} new)` : ""}`}
        className="relative flex h-10 w-10 items-center justify-center rounded-full border border-black/10 hover:bg-black/[0.04]"
      >
        <Bell className="h-[18px] w-[18px]" />
        {badge > 0 && (
          <span className="absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-brand px-1 text-[10.5px] font-bold leading-none text-[#0c0c0d] ring-2 ring-[#f2eee6]">
            {badge > 9 ? "9+" : badge}
          </span>
        )}
      </button>
      {open && (
        <div className="fixed inset-x-3 top-[68px] z-40 max-h-[min(70dvh,560px)] animate-pop-in overflow-hidden rounded-3xl border border-black/[0.08] bg-[#fbf9f4] shadow-[0_24px_60px_-24px_rgba(12,12,13,0.45)] sm:absolute sm:inset-x-auto sm:right-0 sm:top-12 sm:w-[380px]">
          <p className="border-b border-black/[0.06] px-5 py-3.5 font-display text-[16px] font-semibold tracking-[-0.01em]">Notifications</p>
          {items.length === 0 ? (
            <p className="px-5 py-10 text-center text-[13.5px] text-[#55534d]">Nothing yet. New leads, requests, websites to approve and opened e-mails show up here.</p>
          ) : (
            <ul className="max-h-[calc(min(70dvh,560px)-52px)] divide-y divide-black/[0.06] overflow-y-auto overscroll-contain">
              {items.map((n) => {
                const inner = (
                  <>
                    <Icon n={n} />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-baseline justify-between gap-3">
                        <span className={cn("text-[13.5px] leading-snug", !n.readAt ? "font-semibold" : "font-medium")}>{n.title}</span>
                        <span className="shrink-0 text-[11.5px] text-[#8a877f]">{ago(n.createdAt)}</span>
                      </span>
                      {n.body && <span className="mt-0.5 block text-[12.5px] leading-snug text-[#55534d]">{n.body}</span>}
                    </span>
                  </>
                );
                return (
                  <li key={n.id}>
                    {n.href ? (
                      <Link href={n.href} onClick={() => setOpen(false)} className="flex gap-3 px-5 py-3.5 hover:bg-black/[0.03]">
                        {inner}
                      </Link>
                    ) : (
                      <div className="flex gap-3 px-5 py-3.5">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

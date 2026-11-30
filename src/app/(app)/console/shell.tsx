"use client";

import { BadgeCheck, Flag, LayoutGrid, LogOut, MoreHorizontal, Receipt, Settings, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { signOutAction } from "@/server/actions/auth";
import { NotificationBell, type BellItem } from "./bell";
import { PullToRefresh } from "@/components/app/pull-refresh";
import { NotificationBanner, NotificationMenuItem, useNotifications } from "./notifications";

const TABS = [
  { href: "/console", label: "Qualified Leads", short: "Leads", icon: Sparkles },
  { href: "/console/approvals", label: "Approvals", short: "Approvals", icon: ShieldCheck },
  { href: "/console/approved", label: "Approved Websites", short: "Approved", icon: BadgeCheck },
  { href: "/console/finished", label: "Finished", short: "Finished", icon: Flag },
  { href: "/console/invoices", label: "Invoices", short: "Invoices", icon: Receipt },
] as const;

function active(pathname: string, href: string) {
  return href === "/console" ? pathname === "/console" : pathname === href || pathname.startsWith(`${href}/`);
}

/** The whole app in four places: qualified leads, websites to approve, approved websites, finished (e-mailed). */
export function Shell({ children, vapidKey, bell }: { children: React.ReactNode; vapidKey: string | null; bell: { items: BellItem[]; unread: number } }) {
  const pathname = usePathname();
  const notifications = useNotifications(vapidKey);
  // Safari in a normal tab ignores "user-scalable=no": stop pinch-zoom there too.
  useEffect(() => {
    const stop = (e: Event) => e.preventDefault();
    document.addEventListener("gesturestart", stop);
    document.addEventListener("gesturechange", stop);
    return () => {
      document.removeEventListener("gesturestart", stop);
      document.removeEventListener("gesturechange", stop);
    };
  }, []);
  return (
    <div className="min-h-[100dvh] touch-manipulation bg-[#f2eee6] text-[#0c0c0d] print:min-h-0 print:bg-white">
      <header className="sticky top-0 z-30 border-b print:hidden border-black/[0.06] bg-[#f2eee6]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-8">
          <Link href="/console" className="font-display text-[22px] font-bold tracking-[-0.04em]">
            HOPI<span className="text-brand">.</span>
          </Link>
          <nav className="hidden items-center gap-1 rounded-full bg-black/[0.045] p-1 md:flex" aria-label="Main">
            {TABS.map((t) => (
              <Link
                key={t.href}
                href={t.href}
                aria-current={active(pathname, t.href) ? "page" : undefined}
                className={cn(
                  "rounded-full px-3.5 py-2 text-[13.5px] font-medium transition-colors duration-200",
                  active(pathname, t.href) ? "bg-[#fbf9f4] text-[#0c0c0d] shadow-[0_1px_2px_rgba(0,0,0,0.08)]" : "text-[#55534d] hover:text-[#0c0c0d]",
                )}
              >
                {t.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <NotificationBell items={bell.items} unread={bell.unread} />
            <Menu notifications={notifications} />
          </div>
        </div>
      </header>

      <PullToRefresh />
      <div className="pt-6 md:pt-8 print:hidden">
        <NotificationBanner n={notifications} />
      </div>
      <main className="mx-auto max-w-6xl px-4 pb-32 pt-2 sm:px-8 md:pb-20 md:pt-4">{children}</main>

      {/* Phones: the three places as a tab bar at the bottom */}
      <nav className="fixed inset-x-0 bottom-0 z-30 border-t print:hidden border-black/[0.07] bg-[#f2eee6]/92 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden" aria-label="Main">
        <div className="grid grid-cols-5">
          {TABS.map((t) => {
            const on = active(pathname, t.href);
            return (
              <Link key={t.href} href={t.href} aria-current={on ? "page" : undefined} className={cn("flex flex-col items-center gap-1 pb-2 pt-2.5 text-[11.5px] font-medium", on ? "text-[#0c0c0d]" : "text-[#8a877f]")}>
                <span className={cn("flex h-8 w-14 items-center justify-center rounded-full transition-colors duration-200", on && "bg-[#0c0c0d] text-[#f2eee6]")}>
                  <t.icon className="h-[18px] w-[18px]" />
                </span>
                {t.short}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

/** Everything else (the full dashboard, settings, signing out) behind one small button. */
function Menu({ notifications }: { notifications: ReturnType<typeof useNotifications> }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);
  const item = "flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-[13.5px] hover:bg-black/[0.05]";
  return (
    <div ref={ref} className="relative">
      <button type="button" aria-label="More" aria-expanded={open} onClick={() => setOpen((v) => !v)} className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 hover:bg-black/[0.04]">
        <MoreHorizontal className="h-[18px] w-[18px]" />
      </button>
      {open && (
        <div className="absolute right-0 top-12 w-56 animate-pop-in rounded-2xl border border-black/[0.08] bg-[#fbf9f4] p-1.5 shadow-[0_18px_50px_-20px_rgba(12,12,13,0.35)]">
          <NotificationMenuItem n={notifications} className={item} />
          <Link href="/settings" className={item} onClick={() => setOpen(false)}>
            <Settings className="h-4 w-4 text-[#55534d]" /> Settings
          </Link>
          <Link href="/command" className={item} onClick={() => setOpen(false)}>
            <LayoutGrid className="h-4 w-4 text-[#55534d]" /> Full dashboard
          </Link>
          <button type="button" className={item} onClick={() => void signOutAction()}>
            <LogOut className="h-4 w-4 text-[#55534d]" /> Sign out
          </button>
        </div>
      )}
    </div>
  );
}

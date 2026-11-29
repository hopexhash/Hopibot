"use client";

import { ArrowUpRight, CircleCheck, CircleSlash, Globe, LayoutGrid, Mail, MessageSquare, Pause, Radar, ScanSearch, ShieldCheck, Sparkles, Store } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import type { ActivityItem, ConsoleOverview as Overview } from "@/server/console/overview";

type Data = { overview: Overview; activity: ActivityItem[] };

const POLL_MS = 6000;

/** "just now", "4 min ago", "2 h ago", "3 d ago". */
function ago(iso: string, now: number) {
  const s = Math.max(0, Math.round((now - new Date(iso).getTime()) / 1000));
  if (s < 45) return "just now";
  const m = Math.round(s / 60);
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} h ago`;
  return `${Math.round(h / 24)} d ago`;
}

/** The icon and colour of an activity line, from the kind the agent recorded. */
function look(kind: string, status: string | null): { icon: React.ReactNode; tone: string } {
  if (kind.startsWith("discovery.search") || kind === "discovery.results") return { icon: <Radar />, tone: "text-[#0c0c0d]" };
  if (kind === "lead.discovered") return { icon: <Store />, tone: "text-[#0c0c0d]" };
  if (kind === "lead.qualified") return { icon: <CircleCheck />, tone: "text-[#1f7a4d]" };
  if (kind === "lead.skipped" || kind === "contact.none") return { icon: <CircleSlash />, tone: "text-[#8a877f]" };
  if (kind.startsWith("contact.")) return { icon: <Mail />, tone: "text-[#0c0c0d]" };
  if (kind.startsWith("build.")) return { icon: <ShieldCheck />, tone: "text-brand" };
  if (kind === "system.daily_limit" || kind === "discovery.limit") return { icon: <Pause />, tone: "text-[#8a877f]" };
  if (kind.startsWith("inspection.")) return { icon: status === "running" ? <ScanSearch /> : <Globe />, tone: kind === "inspection.done" && status === "completed" ? "text-[#1f7a4d]" : "text-[#0c0c0d]" };
  return { icon: <Sparkles />, tone: "text-[#0c0c0d]" };
}

/** The headline under the wordmark: what HOPI is doing right now, from the autopilot state. */
function headline(o: Overview): { title: string; live: boolean } {
  switch (o.status.state) {
    case "working":
      return { title: "HOPI is discovering customers right now.", live: true };
    case "standby":
      return { title: "Lead discovery is on. The next search starts shortly.", live: true };
    case "off_hours":
      return { title: "Lead discovery is on, outside working hours now.", live: false };
    case "limit_reached":
      return { title: "Today’s discovery limit is reached. It continues tomorrow.", live: false };
    case "blocked":
      return { title: "Lead discovery is on, but something is blocking it.", live: false };
    default:
      return { title: "Lead discovery is paused.", live: false };
  }
}

export function ConsoleOverview({ userName, initial }: { userName: string | null; initial: Data }) {
  const [data, setData] = useState<Data>(initial);
  const [fresh, setFresh] = useState<Set<number>>(new Set());
  const [now, setNow] = useState(() => Date.now());
  const [shown, setShown] = useState(12);
  const last = useRef<number>(initial.activity[0]?.id ?? 0);

  // Live: new activity and fresh numbers every few seconds while the page is visible.
  useEffect(() => {
    let stop = false;
    const tick = async () => {
      if (document.hidden) return;
      try {
        const r = await fetch(`/api/console?after=${last.current}`, { cache: "no-store" });
        if (!r.ok || stop) return;
        const next = (await r.json()) as Data;
        if (next.activity.length) {
          last.current = next.activity[0].id;
          setFresh(new Set(next.activity.map((a) => a.id)));
        }
        setData((d) => ({ overview: next.overview, activity: [...next.activity, ...d.activity].slice(0, 60) }));
      } catch {}
      setNow(Date.now());
    };
    const t = setInterval(tick, POLL_MS);
    const onShow = () => !document.hidden && void tick();
    document.addEventListener("visibilitychange", onShow);
    return () => {
      stop = true;
      clearInterval(t);
      document.removeEventListener("visibilitychange", onShow);
    };
  }, []);

  const o = data.overview;
  const h = headline(o);

  return (
    <div className="min-h-[100dvh] bg-[#f2eee6] text-[#0c0c0d]">
      <header className="sticky top-0 z-20 border-b border-black/[0.07] bg-[#f2eee6]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-8">
          <Link href="/console" className="font-display text-[22px] font-bold tracking-[-0.04em]">
            HOPI<span className="text-brand">.</span>
          </Link>
          <nav className="flex items-center gap-2">
            <Link href="/console/chat" className="flex h-10 items-center gap-1.5 rounded-full bg-[#0c0c0d] px-4 text-[13px] font-medium text-[#f2eee6] hover:bg-black">
              <MessageSquare className="h-4 w-4" /> <span>Ask the agents</span>
            </Link>
            <Link href="/command" aria-label="Dashboard" className="flex h-10 items-center gap-1.5 rounded-full border border-black/15 px-3.5 text-[13px] font-medium hover:bg-black/5">
              <LayoutGrid className="h-4 w-4" /> <span className="hidden sm:inline">Dashboard</span>
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-8 sm:pt-12">
        {/* What HOPI is doing */}
        <section className="animate-fade-in">
          <p className="flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.16em] text-[#55534d]">
            <span className={cn("inline-block h-2 w-2 rounded-full", h.live ? "animate-pulse-dot bg-brand text-brand" : "bg-[#b9b5ab]")} aria-hidden />
            Console{userName ? ` · ${userName}` : ""}
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-[clamp(30px,5.2vw,56px)] font-semibold leading-[1.03] tracking-[-0.035em]">{h.title}</h1>
          <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-[#55534d]">
            Today: <b className="font-semibold text-[#0c0c0d]">{o.found.today}</b> {o.found.today === 1 ? "company" : "companies"} discovered,{" "}
            <b className="font-semibold text-[#0c0c0d]">{o.status.today.qualified}</b> qualified
            {o.status.scope.cities.length ? ` · searching in ${o.status.scope.cities.slice(0, 4).join(", ")}${o.status.scope.cities.length > 4 ? ` and ${o.status.scope.cities.length - 4} more` : ""}` : ""}.
          </p>
          {o.status.state === "paused" && (
            <Link href="/settings?tab=autopilot" className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-brand px-5 text-[14px] font-semibold text-[#0c0c0d] hover:bg-brand-hover">
              Turn on lead discovery <ArrowUpRight className="h-4 w-4" />
            </Link>
          )}
          {o.status.blockers.length > 0 && o.status.state !== "paused" && (
            <ul className="mt-5 space-y-2">
              {o.status.blockers.map((b) => (
                <li key={b.key}>
                  <Link href={b.href} className="flex items-start gap-2 rounded-xl border border-[#e7c9bd] bg-[#fbeee8] px-3.5 py-2.5 text-[13.5px] leading-snug hover:border-brand">
                    <CircleSlash className="mt-0.5 h-4 w-4 shrink-0 text-brand" /> {b.text}
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-6 inline-flex max-w-full items-start gap-2 rounded-full border border-black/10 bg-white/50 px-3.5 py-1.5 text-[12.5px] leading-snug text-[#55534d]">
            <ShieldCheck className="mt-px h-3.5 w-3.5 shrink-0 text-[#0c0c0d]" />
            HOPI finds and analyses leads on its own. A website is only built after you approve it.
          </p>
        </section>

        {/* The four cards */}
        <section className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-label="Overview">
          <Card
            n="01"
            title="Requests"
            href="/websites/requests"
            value={o.requests.total}
            caption={o.requests.total === 1 ? "website request" : "website requests"}
            lines={[
              ["New this week", o.requests.newThisWeek],
              ["Waiting for approval", o.requests.pending],
              ["Approved", o.requests.approved],
            ]}
            delay={0}
          />
          <Card
            n="02"
            title="Approvals"
            href="/approvals"
            value={o.approvals.total}
            caption={o.approvals.total === 1 ? "decision waiting" : "decisions waiting"}
            highlight={o.approvals.total > 0}
            lines={[
              ["Websites for leads", o.approvals.leadBuilds],
              ["Customer requests", o.approvals.requestBuilds],
              ["Other actions", o.approvals.other],
            ]}
            delay={60}
          />
          <Card
            n="03"
            title="Qualified leads"
            href="/businesses?view=leads"
            value={o.qualified.total}
            caption={o.qualified.averageScore != null ? `average score ${o.qualified.averageScore}/100` : "passed the AI qualification"}
            lines={[["Waiting for your decision", o.qualified.waiting]]}
            extra={
              o.qualified.top.length > 0 && (
                <ul className="mt-3 space-y-1.5 border-t border-black/[0.08] pt-3">
                  {o.qualified.top.map((l) => (
                    <li key={l.id} className="flex items-center justify-between gap-2 text-[12.5px]">
                      <span className="min-w-0 truncate">{l.name}</span>
                      {l.score != null && <span className="shrink-0 font-mono text-[11.5px] text-[#55534d]">{l.score}</span>}
                    </li>
                  ))}
                </ul>
              )
            }
            delay={120}
          />
          <Card
            n="04"
            title="Found leads"
            href="/businesses?view=all"
            value={o.found.total}
            caption="companies discovered"
            lines={[
              ["Discovered today", o.found.today],
              ["Analysed", o.found.analysed],
              ["Not a fit", o.found.rejected],
            ]}
            delay={180}
          />
        </section>

        {/* Live discovery activity */}
        <section className="mt-12" aria-labelledby="activity-title">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-mono text-[11.5px] uppercase tracking-[0.16em] text-[#55534d]">Live</p>
              <h2 id="activity-title" className="mt-1 font-display text-[clamp(24px,3.2vw,34px)] font-semibold tracking-[-0.03em]">
                Lead discovery activity
              </h2>
            </div>
            <Link href="/terminal" className="inline-flex items-center gap-1 text-[13px] font-medium text-[#55534d] hover:text-[#0c0c0d]">
              All logs <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-4 overflow-hidden rounded-2xl border border-black/[0.08] bg-[#fbf9f4]">
            {data.activity.length === 0 ? (
              <div className="px-5 py-12 text-center">
                <Radar className="mx-auto h-6 w-6 text-[#8a877f]" />
                <p className="mt-3 font-medium">No discovery activity yet</p>
                <p className="mx-auto mt-1 max-w-sm text-[13.5px] text-[#55534d]">When lead discovery runs, every search, find and analysis appears here as it happens.</p>
              </div>
            ) : (
              <ol className="divide-y divide-black/[0.06]" aria-live="polite">
                {data.activity.slice(0, shown).map((a) => {
                  const l = look(a.kind, a.status);
                  const body = (
                    <>
                      <span className={cn("mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-black/[0.04] [&_svg]:size-[15px]", l.tone)}>{l.icon}</span>
                      <span className="min-w-0 flex-1 text-[13.5px] leading-snug">{a.message}</span>
                      <time dateTime={a.at} className="shrink-0 pt-0.5 font-mono text-[11px] text-[#8a877f]">
                        {ago(a.at, now)}
                      </time>
                    </>
                  );
                  return (
                    <li key={a.id} className={cn(fresh.has(a.id) && "animate-fade-in bg-[#fff4ee]", "transition-colors duration-1000")}>
                      {a.businessId ? (
                        <Link href={`/businesses/${a.businessId}`} className="flex items-start gap-3 px-4 py-3 hover:bg-black/[0.025] sm:px-5">
                          {body}
                        </Link>
                      ) : (
                        <div className="flex items-start gap-3 px-4 py-3 sm:px-5">{body}</div>
                      )}
                    </li>
                  );
                })}
              </ol>
            )}
            {data.activity.length > shown && (
              <button type="button" onClick={() => setShown((n) => n + 20)} className="w-full border-t border-black/[0.06] py-3 text-[13px] font-medium text-[#55534d] hover:bg-black/[0.025] hover:text-[#0c0c0d]">
                Show more
              </button>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

function Card({
  n,
  title,
  href,
  value,
  caption,
  lines,
  extra,
  highlight,
  delay,
}: {
  n: string;
  title: string;
  href: string;
  value: number;
  caption: string;
  lines: [string, number][];
  extra?: React.ReactNode;
  highlight?: boolean;
  delay: number;
}) {
  return (
    <Link
      href={href}
      style={{ animationDelay: `${delay}ms` }}
      className={cn(
        "group flex animate-fade-in flex-col rounded-2xl border p-5 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_40px_-24px_rgba(12,12,13,0.45)]",
        highlight ? "border-[#0c0c0d] bg-[#0c0c0d] text-[#f2eee6]" : "border-black/[0.08] bg-[#fbf9f4] hover:border-black/20",
      )}
    >
      <div className="flex items-center justify-between">
        <span className={cn("font-mono text-[11px] tracking-[0.14em]", highlight ? "text-[#f2eee6]/60" : "text-[#8a877f]")}>{n}</span>
        <ArrowUpRight className={cn("h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5", highlight ? "text-brand" : "text-[#8a877f]")} />
      </div>
      <p className="mt-6 text-[14px] font-semibold">{title}</p>
      <p className="mt-1 flex items-baseline gap-2">
        <span className="font-display text-[44px] font-semibold leading-none tracking-[-0.04em] tabular-nums">{value}</span>
        {highlight && <span className="inline-block h-2 w-2 animate-pulse-dot rounded-full bg-brand text-brand" aria-hidden />}
      </p>
      <p className={cn("mt-1.5 text-[12.5px]", highlight ? "text-[#f2eee6]/70" : "text-[#55534d]")}>{caption}</p>
      <dl className={cn("mt-4 space-y-1.5 border-t pt-3", highlight ? "border-white/15" : "border-black/[0.08]")}>
        {lines.map(([label, v]) => (
          <div key={label} className="flex items-center justify-between gap-2 text-[12.5px]">
            <dt className={highlight ? "text-[#f2eee6]/70" : "text-[#55534d]"}>{label}</dt>
            <dd className="font-mono tabular-nums">{v}</dd>
          </div>
        ))}
      </dl>
      {extra}
    </Link>
  );
}

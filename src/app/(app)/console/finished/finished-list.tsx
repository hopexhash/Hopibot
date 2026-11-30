"use client";

import { ArrowUpRight, Check, Copy } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import type { Finished } from "@/server/studio/queries";
import { Thumb } from "../approvals/thumb";
import { btn, card, Empty } from "../ui";

const when = (iso: string) => new Date(iso).toLocaleString("nl-NL", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

/** One line of the timeline: done (with time) or still open. */
function Step({ done, label, at, muted }: { done: boolean; label: string; at?: string | null; muted?: string }) {
  return (
    <li className="flex items-start gap-2.5 text-[13px] leading-snug">
      <span className={cn("mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full", done ? "bg-[#1f7a4d] text-white" : "border border-black/20")}>{done && <Check className="h-2.5 w-2.5" strokeWidth={3} />}</span>
      <span className={cn(!done && "text-[#8a877f]")}>
        {label}
        {at ? <span className="text-[#8a877f]"> · {when(at)}</span> : null}
        {muted ? <span className="block text-[12px] text-[#8a877f]">{muted}</span> : null}
      </span>
    </li>
  );
}

export function FinishedList({ sites }: { sites: Finished[] }) {
  if (!sites.length) {
    return (
      <Empty title="Nothing finished yet" text="When you e-mail a business its website from Approved Websites, it moves here.">
        <Link href="/console/approved" className={cn(btn.secondary, "mt-6")}>
          Go to Approved Websites
        </Link>
      </Empty>
    );
  }
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {sites.map((s, i) => (
        <SiteCard key={s.projectId} s={s} index={i} />
      ))}
    </ul>
  );
}

function SiteCard({ s, index }: { s: Finished; index: number }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(s.url);
      setCopied(true);
      toast.success("Link copied");
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Copying is not allowed in this browser.");
    }
  };
  const f = s.followUp;
  return (
    <li className={cn(card, "flex animate-fade-in flex-col overflow-hidden")} style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}>
      <a href={s.url} target="_blank" rel="noopener noreferrer" className="relative block aspect-[16/10] overflow-hidden border-b border-black/[0.06] bg-[#e9e4da]">
        <Thumb slug={s.slug} title={s.name} />
        {s.ordered && <span className="absolute left-3 top-3 rounded-full bg-brand px-3 py-1 text-[12px] font-semibold text-[#0c0c0d]">Order request received</span>}
      </a>
      <div className="flex flex-1 flex-col p-5">
        <h2 className="font-display text-[19px] font-semibold leading-tight tracking-[-0.02em]">{s.name}</h2>
        <p className="mt-1 text-[13px] text-[#55534d]">{[s.city, s.category].filter(Boolean).join(" · ")}</p>

        <ol className="mt-4 space-y-2.5">
          <Step done label={`E-mailed to ${s.to}`} at={s.sentAt} muted={s.alsoTo.length ? `Also sent to ${s.alsoTo.map((x) => x.to).join(", ")}. Opens are tracked for ${s.to}.` : undefined} />
          {s.bounced ? <Step done={false} label="The e-mail bounced" muted="The address does not accept mail. Call them or share the link yourself." /> : <Step done={s.delivered} label="Delivered" />}
          <Step done={Boolean(s.opened)} label={s.opened ? "Opened the e-mail" : "E-mail not opened yet"} at={s.opened} />
          <Step done={Boolean(s.viewed)} label={s.viewed ? "Looked at the website" : "Website not opened yet"} at={s.viewed} />
          {s.ordered ? (
            <Step done label="Sent an order request" at={s.ordered} />
          ) : f.state === "sent" ? (
            <Step done label="Reminder sent" at={f.at} />
          ) : f.state === "planned" ? (
            <Step done={false} label="Reminder planned" at={f.at} muted="Only if they have not replied or ordered by then." />
          ) : f.state === "skipped" ? (
            <Step done={false} label="No reminder sent" muted={f.note ?? undefined} />
          ) : null}
        </ol>

        <div className="mt-auto grid grid-cols-2 gap-2 pt-5">
          <a href={s.url} target="_blank" rel="noopener noreferrer" className={cn(btn.secondary, "h-10 gap-1.5 whitespace-nowrap px-2 text-[12.5px]")}>
            Open <ArrowUpRight className="h-4 w-4" />
          </a>
          <button type="button" onClick={copy} className={cn(btn.secondary, "h-10 gap-1.5 whitespace-nowrap px-2 text-[12.5px]")}>
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />} {copied ? "Copied" : "Copy link"}
          </button>
        </div>
      </div>
    </li>
  );
}

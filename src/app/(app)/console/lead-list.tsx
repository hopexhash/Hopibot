"use client";

import { ArrowUpRight, Contact, Mail, MailQuestion, Phone, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { createWebsiteForLeadAction } from "@/server/actions/websites";
import type { Lead } from "@/server/studio/queries";
import { CancelDialog } from "./approvals/cancel-dialog";
import { ContactDialog } from "./approvals/contact-dialog";
import { btn, card, Empty } from "./ui";

const domain = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/.*$/, "");

export function LeadList({ leads }: { leads: Lead[] }) {
  const [started, setStarted] = useState<Set<string>>(new Set());
  const visible = leads.filter((l) => !started.has(l.id));
  if (!visible.length) {
    return (
      <Empty title="No qualified leads right now" text="HOPI keeps searching. New businesses whose website needs a new design appear here by themselves.">
        {started.size > 0 && (
          <Link href="/console/approvals" className={cn(btn.secondary, "mt-6")}>
            See the websites being made
          </Link>
        )}
      </Empty>
    );
  }
  return (
    <ul className="grid gap-4 lg:grid-cols-2">
      {visible.map((l, i) => (
        <LeadCard key={l.id} lead={l} index={i} onStarted={() => setStarted((s) => new Set(s).add(l.id))} />
      ))}
    </ul>
  );
}

function LeadCard({ lead: l, index, onStarted }: { lead: Lead; index: number; onStarted: () => void }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [removing, setRemoving] = useState(false);
  const [contact, setContact] = useState(false);
  const create = () =>
    start(async () => {
      const r = await createWebsiteForLeadAction(l.id);
      if (!r.ok) return void toast.error(r.error);
      onStarted();
      toast.success(`HOPI is creating the website for ${l.name}`, {
        description: "It appears under Approvals when it is ready to look at.",
        action: { label: "Approvals", onClick: () => router.push("/console/approvals") },
      });
      router.refresh();
    });
  const low = l.quality != null && l.quality < 40;
  return (
    <li className={cn(card, "flex animate-fade-in flex-col p-5 sm:p-6")} style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}>
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          {l.requested && <p className="mb-1.5 inline-flex rounded-full bg-brand/15 px-2.5 py-0.5 text-[11.5px] font-semibold text-[#b83312]">Asked for a website</p>}
          <h2 className="font-display text-[21px] font-semibold leading-tight tracking-[-0.02em]">{l.name}</h2>
          <p className="mt-1 text-[13.5px] text-[#55534d]">{[l.city, l.category].filter(Boolean).join(" · ")}</p>
        </div>
        {l.quality != null && (
          <div className="shrink-0 text-right" aria-label={`Website quality ${l.quality} out of 100`}>
            <p className={cn("font-display text-[34px] font-semibold leading-none tracking-[-0.04em] tabular-nums", low && "text-[#d9401c]")}>
              {l.quality}
              <span className="text-[15px] font-medium text-[#8a877f]">/100</span>
            </p>
            <p className="mt-1 text-[11.5px] text-[#8a877f]">Website quality</p>
          </div>
        )}
      </div>

      {l.quality != null && (
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-black/[0.06]" aria-hidden>
          <div className={cn("h-full rounded-full", low ? "bg-brand" : "bg-[#0c0c0d]")} style={{ width: `${Math.max(4, l.quality)}%` }} />
        </div>
      )}

      <p className="mt-4 text-[13.5px]">
        <span className="text-[#8a877f]">Current website: </span>
        {l.website ? (
          <a href={l.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 font-medium underline decoration-black/20 underline-offset-2 hover:decoration-black">
            {domain(l.website)} <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        ) : (
          <span>none</span>
        )}
        {l.websiteDown && <span className="ml-2 text-[12.5px] font-medium text-[#d9401c]">currently offline</span>}
      </p>

      {l.problems.length > 0 && (
        <ul className="mt-3 space-y-1.5">
          {l.problems.map((p) => (
            <li key={p} className="flex gap-2 text-[13.5px] leading-snug text-[#3a3935]">
              <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-brand" aria-hidden />
              {p}
            </li>
          ))}
        </ul>
      )}
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13.5px]">
        {l.email ? (
          <a href={`mailto:${l.email}`} className="inline-flex min-w-0 items-center gap-1.5 font-medium underline decoration-black/20 underline-offset-2 hover:decoration-black">
            <Mail className="h-3.5 w-3.5 shrink-0 text-[#55534d]" /> <span className="truncate">{l.email}</span>
          </a>
        ) : (
          <button type="button" onClick={() => setContact(true)} className="inline-flex items-center gap-1.5 rounded-full bg-[#f6ecd6] px-2.5 py-1 text-[12.5px] font-semibold text-[#8a5a00]">
            <MailQuestion className="h-3.5 w-3.5" /> No e-mail yet: add it
          </button>
        )}
        {l.phone && (
          <a href={`tel:${l.phone.replace(/[^\d+]/g, "")}`} className="inline-flex items-center gap-1.5 text-[#3a3935] hover:underline">
            <Phone className="h-3.5 w-3.5 text-[#55534d]" /> {l.phone}
          </a>
        )}
      </div>
      {l.message && <p className="mt-3 rounded-2xl bg-black/[0.035] px-3.5 py-2.5 text-[13.5px] leading-relaxed text-[#3a3935]">“{l.message}”</p>}

      <div className="mt-auto flex flex-wrap gap-2 pt-5">
        <button type="button" onClick={create} disabled={pending} className={cn(btn.primary, "w-full sm:w-auto")}>
          <Sparkles className="h-4 w-4" /> {pending ? "Starting…" : "Create website"}
        </button>
        <button type="button" onClick={() => setContact(true)} className={cn(btn.secondary, "flex-1 px-4 sm:flex-none")}>
          <Contact className="h-4 w-4" /> Contact
        </button>
        <button type="button" onClick={() => setRemoving(true)} disabled={pending} className={cn(btn.secondary, "flex-1 px-4 text-[#55534d] sm:flex-none")}>
          <X className="h-4 w-4" /> Cancel
        </button>
      </div>
      {contact && <ContactDialog businessId={l.id} name={l.name} onClose={() => setContact(false)} />}
      {removing && <CancelDialog lead businessId={l.id} name={l.name} onClose={() => setRemoving(false)} />}
    </li>
  );
}

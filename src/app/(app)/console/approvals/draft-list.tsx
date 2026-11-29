"use client";

import { ArrowUpRight, Check, Contact, Loader2, PencilLine, RotateCcw, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { createWebsiteForLeadAction, regenerateWebsiteAction, setWebsiteApprovalAction } from "@/server/actions/websites";
import type { Draft } from "@/server/studio/queries";
import { btn, card, Empty } from "../ui";
import { CancelDialog } from "./cancel-dialog";
import { ContactDialog } from "./contact-dialog";
import { Thumb } from "./thumb";

export function DraftList({ drafts }: { drafts: Draft[] }) {
  const router = useRouter();
  const working = drafts.some((d) => d.state === "creating");
  // While a website is being made, the list refreshes itself so it appears as soon as it is ready.
  useEffect(() => {
    if (!working) return;
    const t = setInterval(() => !document.hidden && router.refresh(), 6000);
    return () => clearInterval(t);
  }, [working, router]);

  if (!drafts.length) {
    return (
      <Empty title="Nothing to approve" text="When you click “Create website” on a qualified lead, the new website appears here.">
        <Link href="/console" className={cn(btn.secondary, "mt-6")}>
          Go to Qualified Leads
        </Link>
      </Empty>
    );
  }
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {drafts.map((d, i) => (
        <DraftCard key={d.projectId ?? d.businessId} d={d} index={i} />
      ))}
    </ul>
  );
}

function DraftCard({ d, index }: { d: Draft; index: number }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [cancelling, setCancelling] = useState(false);
  const [contact, setContact] = useState(false);
  const approve = () =>
    start(async () => {
      const r = await setWebsiteApprovalAction(d.projectId!, true);
      if (!r.ok) return void toast.error(r.error);
      toast.success(`${d.name} is approved`, { description: "You find it under Approved Websites." });
      router.refresh();
    });
  const retry = () =>
    start(async () => {
      const r = d.projectId ? await regenerateWebsiteAction(d.projectId) : await createWebsiteForLeadAction(d.businessId);
      if (!r.ok) return void toast.error(r.error);
      toast.success("Trying again");
      router.refresh();
    });

  return (
    <li className={cn(card, "flex animate-fade-in flex-col overflow-hidden")} style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}>
      <div className="relative aspect-[16/10] overflow-hidden border-b border-black/[0.06] bg-[#e9e4da]">
        {d.state === "ready" && d.slug ? (
          <Thumb slug={d.slug} title={d.name} v={d.updatedAt} />
        ) : d.state === "creating" ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 text-[#55534d]">
            <Loader2 className="h-6 w-6 animate-spin text-brand" />
            <p className="px-6 text-center text-[13px]">{d.step}</p>
          </div>
        ) : (
          <div className="flex h-full items-center justify-center px-6 text-center text-[13px] text-[#55534d]">The website could not be built this time.</div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h2 className="font-display text-[19px] font-semibold leading-tight tracking-[-0.02em]">{d.name}</h2>
        <p className="mt-1 text-[13px] text-[#55534d]">{[d.city, d.category].filter(Boolean).join(" · ")}</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          {d.state === "ready" && d.projectId && d.slug && (
            <>
              <button type="button" onClick={approve} disabled={pending} className={cn(btn.primary, "h-10 px-4 text-[13.5px]")}>
                <Check className="h-4 w-4" /> Approve
              </button>
              <Link href={`/console/approvals/${d.projectId}`} className={cn(btn.secondary, "h-10 px-4 text-[13.5px]")}>
                <PencilLine className="h-4 w-4" /> Edit
              </Link>
              <a href={`/p/${d.slug}`} target="_blank" rel="noopener noreferrer" className={cn(btn.secondary, "h-10 px-4 text-[13.5px]")}>
                Open <ArrowUpRight className="h-4 w-4" />
              </a>
            </>
          )}
          {d.currentSite && (
            <a href={d.currentSite} target="_blank" rel="noopener noreferrer" className={cn(btn.secondary, "h-10 px-4 text-[13.5px] text-[#55534d]")}>
              Current website <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
          {d.state === "creating" && <p className="text-[13px] text-[#8a877f]">Being created. This usually takes a few minutes.</p>}
          {d.state === "failed" && (
            <button type="button" onClick={retry} disabled={pending} className={cn(btn.secondary, "h-10 px-4 text-[13.5px]")}>
              <RotateCcw className="h-4 w-4" /> Try again
            </button>
          )}
          <button type="button" onClick={() => setContact(true)} className={cn(btn.secondary, "h-10 px-4 text-[13.5px]")}>
            <Contact className="h-4 w-4" /> Contact
          </button>
          <button type="button" onClick={() => setCancelling(true)} disabled={pending} className={cn(btn.secondary, "h-10 px-4 text-[13.5px] text-[#55534d]")}>
            <X className="h-4 w-4" /> Cancel
          </button>
        </div>
      </div>
      {contact && <ContactDialog businessId={d.businessId} name={d.name} onClose={() => setContact(false)} />}
      {cancelling && <CancelDialog businessId={d.businessId} name={d.name} onClose={() => setCancelling(false)} />}
    </li>
  );
}

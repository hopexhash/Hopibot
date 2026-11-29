"use client";

import { ArrowUpRight, Check, Copy, Mail, PencilLine } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { logWebsiteShareAction, reopenWebsiteAction } from "@/server/actions/websites";
import type { Approved } from "@/server/studio/queries";
import { Thumb } from "../approvals/thumb";
import { btn, card, Empty } from "../ui";
import { EmailDialog } from "./email-dialog";

export function ApprovedList({ sites }: { sites: Approved[] }) {
  const [emailFor, setEmailFor] = useState<Approved | null>(null);
  if (!sites.length) {
    return (
      <Empty title="No approved websites yet" text="Approve a website under Approvals and it appears here, ready to share.">
        <Link href="/console/approvals" className={cn(btn.secondary, "mt-6")}>
          Go to Approvals
        </Link>
      </Empty>
    );
  }
  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sites.map((s, i) => (
          <SiteCard key={s.projectId} s={s} index={i} onEmail={() => setEmailFor(s)} />
        ))}
      </ul>
      {emailFor && <EmailDialog site={emailFor} onClose={() => setEmailFor(null)} />}
    </>
  );
}

function SiteCard({ s, index, onEmail }: { s: Approved; index: number; onEmail: () => void }) {
  const router = useRouter();
  const [copied, setCopied] = useState(false);
  const [reopening, startReopen] = useTransition();
  // Back to Approvals: open it in the editor to fix something, then approve it again.
  const reopen = () =>
    startReopen(async () => {
      const r = await reopenWebsiteAction(s.projectId);
      if (!r.ok) return void toast.error(r.error);
      toast.success(`${s.name} is back in Approvals`);
      router.push(`/console/approvals/${s.projectId}`);
    });
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(s.url);
      setCopied(true);
      toast.success("Link copied");
      setTimeout(() => setCopied(false), 1800);
      void logWebsiteShareAction(s.projectId, "link");
    } catch {
      toast.error("Copying is not allowed in this browser. Select the link and copy it by hand.");
    }
  };
  return (
    <li className={cn(card, "flex animate-fade-in flex-col overflow-hidden")} style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}>
      <a href={s.url} target="_blank" rel="noopener noreferrer" className="relative block aspect-[16/10] overflow-hidden border-b border-black/[0.06] bg-[#e9e4da]">
        <Thumb slug={s.slug} title={s.name} />
      </a>
      <div className="flex flex-1 flex-col p-5">
        <h2 className="font-display text-[19px] font-semibold leading-tight tracking-[-0.02em]">{s.name}</h2>
        <p className="mt-1 text-[13px] text-[#55534d]">{[s.city, s.category].filter(Boolean).join(" · ")}</p>
        <p className="mt-3 select-all truncate rounded-xl bg-black/[0.04] px-3 py-2 font-mono text-[12px] text-[#3a3935]">{s.url.replace(/^https?:\/\//, "")}</p>
        {s.emailedTo && (
          <p className="mt-2 flex items-center gap-1.5 text-[12.5px] text-[#1f7a4d]">
            <Check className="h-3.5 w-3.5" /> E-mailed to {s.emailedTo}
            {s.emailedAt ? ` on ${new Date(s.emailedAt).toLocaleDateString("nl-NL", { day: "numeric", month: "short" })}` : ""}
          </p>
        )}
        <div className="mt-auto grid grid-cols-3 gap-2 pt-5">
          <a href={s.url} target="_blank" rel="noopener noreferrer" className={cn(btn.secondary, "h-10 gap-1.5 whitespace-nowrap px-2 text-[12.5px]")}>
            Open <ArrowUpRight className="h-4 w-4" />
          </a>
          <button type="button" onClick={copy} className={cn(btn.secondary, "h-10 gap-1.5 whitespace-nowrap px-2 text-[12.5px]")}>
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />} {copied ? "Copied" : "Copy link"}
          </button>
          <button type="button" onClick={onEmail} className={cn(btn.primary, "h-10 gap-1.5 whitespace-nowrap px-2 text-[12.5px]")}>
            <Mail className="h-4 w-4" /> E-mail
          </button>
        </div>
        <button type="button" onClick={reopen} disabled={reopening} className="mt-3 inline-flex items-center justify-center gap-1.5 self-center text-[12.5px] font-medium text-[#55534d] hover:text-[#0c0c0d] disabled:opacity-50">
          <PencilLine className="h-3.5 w-3.5" /> {reopening ? "Moving back…" : "Make changes (back to Approvals)"}
        </button>
      </div>
    </li>
  );
}

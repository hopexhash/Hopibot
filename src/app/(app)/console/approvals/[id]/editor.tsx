"use client";

import { ArrowLeft, ArrowUp, ArrowUpRight, Check, Contact, Loader2, Monitor, Moon, Smartphone, Sun } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { improveWebsiteAction, setWebsiteApprovalAction, setWebsiteToneAction } from "@/server/actions/websites";
import { btn } from "../../ui";
import { ContactDialog } from "../contact-dialog";

const EXAMPLES = ["Make the website more luxurious", "Use a darker colour scheme", "Make the homepage more modern", "Shorten the texts", "Improve the mobile experience"];

type Change = { no: number; instruction: string; summary: string | null; at: string };

export function Editor({
  project,
  business,
  working,
  editFailed,
  changes,
}: {
  project: { id: string; slug: string; tone: "light" | "dark"; ready: boolean; approved: boolean; version: string | null };
  business: { id: string; name: string; sub: string; currentSite: string | null };
  working: boolean;
  editFailed: string | null;
  changes: Change[];
}) {
  const router = useRouter();
  const [prompt, setPrompt] = useState("");
  const [device, setDevice] = useState<"desktop" | "phone">("desktop");
  const [sending, start] = useTransition();
  const [approving, startApprove] = useTransition();
  const [asked, setAsked] = useState(false);
  const [contact, setContact] = useState(false);
  const box = useRef<HTMLTextAreaElement>(null);
  const busy = working || asked;

  // While the agent applies a change, check every few seconds; the preview reloads with the new version.
  useEffect(() => {
    if (!busy) return;
    const t = setInterval(() => !document.hidden && router.refresh(), 4000);
    return () => clearInterval(t);
  }, [busy, router]);
  useEffect(() => setAsked(false), [project.version, working]);
  // The prompt box grows with the text (up to a few lines), so a longer request stays readable.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 128)}px`;
  }, [prompt]);

  const apply = (text = prompt) => {
    const v = text.trim();
    if (v.length < 4 || busy) return;
    start(async () => {
      const r = await improveWebsiteAction(project.id, v);
      if (!r.ok) return void toast.error(r.error);
      setPrompt("");
      setAsked(true);
      toast.success("Applying your changes", { description: "The preview updates by itself when it is done." });
      router.refresh();
    });
  };
  const tone = (t: "light" | "dark") => {
    if (t === project.tone || busy) return;
    start(async () => {
      const r = await setWebsiteToneAction(project.id, t);
      if (!r.ok) return void toast.error(r.error);
      setAsked(true);
      toast.success(t === "dark" ? `Switching to dark mode (${r.data.design})` : `Switching to light mode (${r.data.design})`, { description: "Same texts and photos. The preview updates by itself." });
      router.refresh();
    });
  };
  const approve = () =>
    startApprove(async () => {
      const r = await setWebsiteApprovalAction(project.id, true);
      if (!r.ok) return void toast.error(r.error);
      toast.success(`${business.name} is approved`);
      router.push("/console/approved");
    });

  return (
    <div className="-mx-4 -mt-8 pb-36 sm:-mx-8 md:-mt-12 md:pb-0">
      {/* Bar: back, name, open, approve */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 pb-4 pt-5 sm:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <Link href="/console/approvals" aria-label="Back to Approvals" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/10 hover:bg-black/[0.04]">
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div className="min-w-0">
            <h1 className="truncate font-display text-[20px] font-semibold leading-tight tracking-[-0.02em]">{business.name}</h1>
            <p className="truncate text-[12.5px] text-[#55534d]">{business.sub}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-full bg-black/[0.045] p-1" role="group" aria-label="Light or dark website">
            {(["light", "dark"] as const).map((t) => (
              <button key={t} type="button" onClick={() => tone(t)} disabled={busy || sending} aria-pressed={project.tone === t} className={cn("flex h-8 items-center gap-1.5 rounded-full px-3 text-[13px] font-medium", project.tone === t ? "bg-[#fbf9f4] shadow-[0_1px_2px_rgba(0,0,0,0.08)]" : "text-[#55534d]")}>
                {t === "light" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                {t === "light" ? "Light" : "Dark"}
              </button>
            ))}
          </div>
          <div className="hidden rounded-full bg-black/[0.045] p-1 sm:flex" role="group" aria-label="Preview size">
            {(["desktop", "phone"] as const).map((d) => (
              <button key={d} type="button" onClick={() => setDevice(d)} aria-pressed={device === d} className={cn("flex h-8 w-9 items-center justify-center rounded-full", device === d && "bg-[#fbf9f4] shadow-[0_1px_2px_rgba(0,0,0,0.08)]")}>
                {d === "desktop" ? <Monitor className="h-4 w-4" /> : <Smartphone className="h-4 w-4" />}
                <span className="sr-only">{d === "desktop" ? "Computer" : "Phone"}</span>
              </button>
            ))}
          </div>
          <button type="button" onClick={() => setContact(true)} aria-label="Contact details" className={cn(btn.secondary, "h-10 px-3 text-[13.5px] sm:px-4")}>
            <Contact className="h-4 w-4" /> <span className="hidden sm:inline">Contact</span>
          </button>
          {business.currentSite && (
            <a href={business.currentSite} target="_blank" rel="noopener noreferrer" className={cn(btn.secondary, "h-10 px-4 text-[13.5px] text-[#55534d]")}>
              Current <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
          <a href={`/p/${project.slug}`} target="_blank" rel="noopener noreferrer" className={cn(btn.secondary, "h-10 px-4 text-[13.5px]")}>
            Open <ArrowUpRight className="h-4 w-4" />
          </a>
          {project.approved ? (
            <Link href="/console/approved" className={cn(btn.secondary, "h-10 px-4 text-[13.5px]")}>
              <Check className="h-4 w-4" /> Approved
            </Link>
          ) : (
            <button type="button" onClick={approve} disabled={!project.ready || busy || approving} className={cn(btn.primary, "h-10 px-4 text-[13.5px]")}>
              <Check className="h-4 w-4" /> Approve website
            </button>
          )}
        </div>
      </div>

      {/* Preview */}
      <div className="px-4 sm:px-8">
        <div className={cn("relative mx-auto overflow-hidden rounded-3xl border border-black/[0.08] bg-white shadow-[0_24px_60px_-34px_rgba(12,12,13,0.45)] transition-[max-width] duration-300", device === "phone" ? "max-w-[400px]" : "max-w-none")}>
          {project.version ? (
            <iframe key={project.version} src={`/p/${project.slug}?r=${project.version.slice(0, 8)}`} title={`Website for ${business.name}`} className="block h-[calc(100dvh-430px)] min-h-[300px] w-full border-0 md:h-[calc(100dvh-280px)] md:min-h-[440px]" />
          ) : (
            <div className="flex h-[60dvh] items-center justify-center text-[14px] text-[#55534d]">The website is not ready yet.</div>
          )}
          {busy && (
            <div className="absolute inset-0 flex animate-fade-in items-center justify-center bg-[#f2eee6]/70 backdrop-blur-[2px]">
              <div className="flex items-center gap-3 rounded-full bg-[#0c0c0d] px-5 py-3 text-[14px] font-medium text-[#f2eee6]">
                <Loader2 className="h-4 w-4 animate-spin text-brand" /> Applying your changes…
              </div>
            </div>
          )}
        </div>
      </div>

      {(changes.length > 0 || editFailed) && (
        <div className="mx-auto mt-5 max-w-3xl px-4 sm:px-8">
          {editFailed && <p className="mb-3 rounded-2xl border border-[#e7c9bd] bg-[#fbeee8] px-4 py-3 text-[13.5px]">Your last change did not go through: {editFailed}</p>}
          {changes.length > 0 && (
            <details className="group rounded-2xl border border-black/[0.07] bg-[#fbf9f4] px-4 py-3">
              <summary className="cursor-pointer list-none text-[13.5px] font-medium">
                Changes so far <span className="text-[#8a877f]">({changes.length})</span>
              </summary>
              <ol className="mt-3 space-y-3">
                {changes.map((c) => (
                  <li key={c.no} className="text-[13.5px]">
                    <p className="font-medium">“{c.instruction}”</p>
                    {c.summary && <p className="mt-0.5 text-[#55534d]">{c.summary}</p>}
                  </li>
                ))}
              </ol>
            </details>
          )}
        </div>
      )}

      {contact && <ContactDialog businessId={business.id} name={business.name} onClose={() => setContact(false)} />}

      {/* Prompt */}
      {/* Phones: a bar fixed just above the tab bar. Larger screens: it follows under the preview. */}
      <div className="fixed inset-x-0 bottom-[calc(68px+env(safe-area-inset-bottom))] z-20 border-t border-black/[0.07] bg-[#f2eee6]/95 px-3 pb-2.5 pt-2.5 backdrop-blur-md md:sticky md:bottom-0 md:mt-5 md:border-0 md:bg-transparent md:px-8 md:pb-4 md:pt-0 md:backdrop-blur-none">
        <div className="mx-auto max-w-3xl">
          {!busy && !prompt && (
            <div className="mb-2 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
              {EXAMPLES.map((e) => (
                <button key={e} type="button" onClick={() => setPrompt(e)} className="shrink-0 rounded-full border border-black/10 bg-[#fbf9f4] px-3 py-1.5 text-[12.5px] text-[#55534d] hover:border-black/25 hover:text-[#0c0c0d]">
                  {e}
                </button>
              ))}
            </div>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              apply();
            }}
            className="flex items-center gap-2 rounded-[26px] border border-black/[0.1] bg-[#fbf9f4] p-1.5 pl-2 shadow-[0_18px_50px_-24px_rgba(12,12,13,0.4)] md:p-2"
          >
            <textarea
              ref={box}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  apply();
                }
              }}
              rows={1}
              maxLength={1000}
              disabled={busy}
              placeholder={busy ? "Applying your changes…" : "Describe a change…"}
              aria-label="Describe the change you want"
              className="max-h-32 min-h-[40px] min-w-0 flex-1 resize-none bg-transparent px-2.5 py-2 text-[16px] leading-6 outline-none placeholder:text-[#8a877f] disabled:opacity-60"
            />
            <button type="submit" disabled={busy || sending || prompt.trim().length < 4} className={cn(btn.accent, "h-10 w-10 shrink-0 self-end px-0 md:h-11 md:w-auto md:px-4")}>
              <span className="hidden sm:inline">Apply changes</span>
              <ArrowUp className="h-4 w-4 sm:hidden" />
              <span className="sr-only sm:hidden">Apply changes</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

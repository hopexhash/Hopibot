import Link from "next/link";
import { cn } from "@/lib/utils";

/** Page heading of the simple dashboard. */
export function PageTitle({ title, intro, status }: { title: string; intro: string; status?: { live: boolean; text: string; href?: string } }) {
  const line = status && (
    <span className="inline-flex items-center gap-2 text-[12.5px] text-[#55534d]">
      <span className={cn("h-2 w-2 rounded-full", status.live ? "animate-pulse-dot bg-brand text-brand" : "bg-[#b9b5ab]")} aria-hidden />
      {status.text}
    </span>
  );
  return (
    <div className="mb-8 animate-fade-in sm:mb-10">
      <h1 className="font-display text-[clamp(32px,5vw,52px)] font-semibold leading-[1.02] tracking-[-0.035em]">{title}</h1>
      <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-[#55534d]">{intro}</p>
      {status && <div className="mt-4">{status.href ? <Link href={status.href} className="hover:underline">{line}</Link> : line}</div>}
    </div>
  );
}

export function Empty({ title, text, children }: { title: string; text: string; children?: React.ReactNode }) {
  return (
    <div className="animate-fade-in rounded-3xl border border-dashed border-black/15 px-6 py-16 text-center">
      <p className="font-display text-[22px] font-semibold tracking-[-0.02em]">{title}</p>
      <p className="mx-auto mt-2 max-w-md text-[14.5px] leading-relaxed text-[#55534d]">{text}</p>
      {children}
    </div>
  );
}

/** Buttons in the dashboard's style. */
export const btn = {
  primary: "inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#0c0c0d] px-5 text-[14px] font-semibold text-[#f2eee6] transition-colors hover:bg-black disabled:opacity-50",
  accent: "inline-flex h-11 items-center justify-center gap-2 rounded-full bg-brand px-5 text-[14px] font-semibold text-[#0c0c0d] transition-colors hover:bg-brand-hover disabled:opacity-50",
  secondary: "inline-flex h-11 items-center justify-center gap-2 rounded-full border border-black/15 bg-transparent px-5 text-[14px] font-medium transition-colors hover:bg-black/[0.04] disabled:opacity-50",
};

export const card = "rounded-3xl border border-black/[0.07] bg-[#fbf9f4] shadow-[0_1px_2px_rgba(12,12,13,0.04)]";

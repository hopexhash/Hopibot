"use client";

import { useState } from "react";

/**
 * A still of the website (the screenshot quality control took). Without one, the live page
 * is shown scaled down instead.
 */
export function Thumb({ slug, title, v }: { slug: string; title: string; v?: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <iframe src={`/p/${slug}`} title={title} loading="lazy" tabIndex={-1} className="h-[400%] w-[400%] origin-top-left scale-25 border-0" />
      </div>
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/api/preview-image/${slug}${v ? `?v=${encodeURIComponent(v)}` : ""}`} alt={`The new website for ${title}`} loading="lazy" onError={() => setFailed(true)} className="h-full w-full object-cover object-top" />;
}

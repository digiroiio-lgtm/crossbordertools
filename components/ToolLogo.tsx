"use client";

import { useEffect, useState } from "react";

/** Tool favicon from /public/logos, falling back to the first letter when there is no file. */
export function ToolLogo({ slug, name, size = 40 }: { slug: string; name: string; size?: number }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [slug]);
  const box = { width: size, height: size };
  if (failed) {
    return <span aria-hidden style={box} className="flex shrink-0 items-center justify-center rounded-xl bg-brand-50 text-lg font-extrabold text-brand-700 ring-1 ring-brand-100">{name.charAt(0)}</span>;
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/logos/${slug}.webp`} alt="" width={size} height={size} style={box} onError={() => setFailed(true)} className="shrink-0 rounded-xl bg-white object-contain p-1.5 ring-1 ring-slate-200" />;
}

import type { Tool } from "@/data/types";

/** All outbound partner links go through /go/[slug] so clicks can be tracked. */
export function AffiliateButton({ tool, source, label, className = "btn-primary" }: { tool: Tool; source: string; label?: string; className?: string }) {
  return (
    <a href={`/go/${tool.slug}?src=${encodeURIComponent(source)}`} rel="sponsored nofollow noopener" target="_blank" className={className}>
      {label ?? `Visit ${tool.name} →`}
    </a>
  );
}

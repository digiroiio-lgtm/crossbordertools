import Link from "next/link";
import type { Tool } from "@/data/types";
import { getCategory } from "@/data/categories";

export function ToolCard({ tool, showCategory = true }: { tool: Tool; showCategory?: boolean }) {
  return (
    <Link href={`/tools/${tool.slug}`} className="card flex h-full flex-col gap-2">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 font-bold text-brand-700">{tool.name[0]}</span>
        <div>
          <h3 className="font-semibold">{tool.name}</h3>
          {showCategory && <p className="text-xs text-slate-500">{getCategory(tool.category)?.name}</p>}
        </div>
      </div>
      <p className="text-sm text-slate-600">{tool.tagline}</p>
    </Link>
  );
}

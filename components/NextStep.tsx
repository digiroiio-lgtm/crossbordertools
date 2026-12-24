import Link from "next/link";
import { playbooks } from "@/data/playbooks";
import { guides } from "@/data/guides";
import { comparisons } from "@/data/comparisons";
import { getTool } from "@/data/tools";
import { isIneligible } from "@/lib/match/score";
import { parseIntent } from "@/lib/match/intent";
import { alternativePages } from "@/lib/alternatives";
import type { NeedId } from "@/data/types";
import { NEED_USECASES, USECASE_LABELS } from "@/lib/match/vocab";

interface Card { kicker: string; label: string; href: string }

/**
 * "Where to next?" — sends the reader to the next natural stop: a situation playbook,
 * a head-to-head comparison or buyer's guide, and the finder with their search filled in.
 * Built only from existing pages; the current page is never suggested.
 */
/** `compare`: comparison slugs the page already chose; the first one wins over the generic guide. */
export function NextStep({ tools, query, need, current, compare }: { tools: string[]; query?: string; need?: NeedId; current?: string; compare?: string[] }) {
  if (!query && need) query = USECASE_LABELS[NEED_USECASES[need].default];
  const set = new Set(tools);
  const cards: Card[] = [];
  // Tools a playbook would actually recommend (not those it names as turning the company down).
  const overlap = (p: (typeof playbooks)[number]) => new Set(p.steps.flatMap((s) => s.tools.filter((t) => set.has(t) && !isIneligible(getTool(t)!, { ...parseIntent(""), origin: s.origin })))).size;
  const pb = playbooks.filter((p) => `/playbooks/${p.slug}` !== current && overlap(p) > 0).sort((a, b) => overlap(b) - overlap(a))[0];
  if (pb) cards.push({ kicker: "See the full plan", label: pb.h1, href: `/playbooks/${pb.slug}` });
  const pinned = comparisons.find((c) => compare?.includes(c.slug) && `/compare/${c.slug}` !== current);
  const cmp = pinned ?? comparisons.find((c) => set.has(c.a) && set.has(c.b) && `/compare/${c.slug}` !== current);
  const guide = guides.find((g) => `/best/${g.slug}` !== current && g.tools.some((t) => set.has(t)));
  const alt = alternativePages().find((a) => set.has(a.base.slug) && `/alternatives/${a.base.slug}` !== current);
  if (cmp) cards.push({ kicker: "Compare head to head", label: `${getTool(cmp.a)!.name} vs ${getTool(cmp.b)!.name}`, href: `/compare/${cmp.slug}` });
  else if (guide) cards.push({ kicker: "Read the buyer's guide", label: guide.h1, href: `/best/${guide.slug}` });
  else if (alt) cards.push({ kicker: "Weigh the options", label: `${alt.base.name} alternatives`, href: `/alternatives/${alt.base.slug}` });
  if (!pinned && cards.length < 2 && guide && !cards.some((c) => c.href === `/best/${guide.slug}`)) cards.push({ kicker: "Read the buyer's guide", label: guide.h1, href: `/best/${guide.slug}` });
  cards.push({ kicker: "Still not sure?", label: "Tell us your situation and we'll pick the one tool for you", href: query ? `/find?q=${encodeURIComponent(query)}` : "/find" });

  return (
    <section className="mt-16">
      <h2 className="text-2xl font-bold">Where to next?</h2>
      <div className={`mt-4 grid gap-3 ${cards.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
        {cards.map((c) => (
          <Link key={c.href} href={c.href} className="rounded-2xl border border-slate-200 p-4 hover:border-brand-500">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{c.kicker}</p>
            <p className="mt-1 font-semibold">{c.label} →</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

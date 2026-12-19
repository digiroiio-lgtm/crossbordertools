import Link from "next/link";
import { questions } from "@/data/questions";
import { questionsDe } from "@/data/de/questions";

/** Links to Q&A pages that mention these tools; questions led by one of them come first. */
export function RelatedQuestions({ tools, locale = "en", limit = 4 }: { tools: string[]; locale?: "en" | "de"; limit?: number }) {
  const set = new Set(tools);
  const hits = questions
    .filter((q) => q.tools.some((t) => set.has(t)))
    .sort((a, b) => Number(set.has(b.tools[0])) - Number(set.has(a.tools[0])))
    .flatMap((q) => {
      if (locale === "en") return [{ href: `/questions/${q.slug}`, text: q.question }];
      const d = questionsDe.find((x) => x.en === q.slug);
      return d ? [{ href: `/de/fragen/${d.slug}`, text: d.question }] : [];
    })
    .slice(0, limit);
  if (!hits.length) return null;
  return (
    <section className="mt-12">
      <h2 className="text-2xl font-bold">{locale === "de" ? "Antworten auf häufige Fragen" : "Common questions, answered"}</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {hits.map((h) => (
          <li key={h.href}><Link href={h.href} className="card block font-semibold leading-snug hover:text-brand-700">{h.text} →</Link></li>
        ))}
      </ul>
    </section>
  );
}

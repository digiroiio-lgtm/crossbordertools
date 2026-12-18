export const scoreTone = (s: number) =>
  s >= 80 ? { dot: "🟢", cls: "bg-emerald-50 text-emerald-700 ring-emerald-200" }
  : s >= 70 ? { dot: "🟡", cls: "bg-amber-50 text-amber-700 ring-amber-200" }
  : s >= 60 ? { dot: "🟠", cls: "bg-orange-50 text-orange-700 ring-orange-200" }
  : { dot: "⚪", cls: "bg-slate-50 text-slate-600 ring-slate-200" };

export function ScoreBadge({ score, size = "md", locale = "en" }: { score: number; size?: "sm" | "md"; locale?: "en" | "de" }) {
  const t = scoreTone(score);
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full font-bold ring-1 ${t.cls} ${size === "sm" ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-sm"}`}>
      <span aria-hidden>{t.dot}</span>{locale === "de" ? `${score} % PASSUNG` : `${score}% MATCH`}
    </span>
  );
}

import type { Tool } from "@/data/types";
import { CouponSeen } from "@/components/CouponSeen";

const TEXT = {
  en: (code: string, pct: number) => <>Use code <strong className="font-mono text-ink">{code}</strong> for {pct}% off.</>,
  de: (code: string, pct: number) => <>Mit dem Code <strong className="font-mono text-ink">{code}</strong> erhalten Sie {pct} % Rabatt.</>,
  es: (code: string, pct: number) => <>Usa el código <strong className="font-mono text-ink">{code}</strong> para un {pct} % de descuento.</>,
};

/** Partner discount for readers, shown under the outbound button while our link is live. */
export function CouponNote({ tool, locale = "en" }: { tool: Tool; locale?: "en" | "de" | "es" }) {
  if (!tool.coupon || tool.status !== "approved" || !tool.affiliateUrl) return null;
  return <p className="mt-3 rounded-lg bg-emerald-50 px-3 py-2 text-center text-sm text-emerald-900">{TEXT[locale](tool.coupon.code, tool.coupon.percentOff)}<CouponSeen tool={tool.slug} /></p>;
}

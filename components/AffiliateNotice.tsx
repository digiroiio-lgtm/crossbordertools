import Link from "next/link";

/** Short, visible affiliate notice shown near the top of pages that carry partner links (FTC / ASA / CMA). */
export function AffiliateNotice() {
  return (
    <p className="mt-2 text-xs text-slate-500">
      We may earn a commission when you sign up through links on this page, at no extra cost to you. It never changes our scores or rankings.{" "}
      <Link href="/disclosure" className="underline hover:text-ink">How we make money</Link>
    </p>
  );
}

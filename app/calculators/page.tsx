import type { Metadata } from "next";
import Link from "next/link";
import { calculators } from "@/lib/calculators";

export const metadata: Metadata = { title: "Free Business Cost Calculators: EOR, UK LTD & 3PL", description: "Free calculators to estimate Employer of Record costs, UK limited company setup costs and 3PL fulfilment fees before you buy.", alternates: { canonical: "/calculators" } };

export default function CalculatorsPage() {
  return (
    <div className="container-page py-12">
      <h1 className="text-3xl font-extrabold">Free business cost calculators</h1>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {calculators.map((c) => (
          <Link key={c.slug} href={`/calculators/${c.slug}`} className="card">
            <h2 className="font-semibold">{c.title}</h2>
            <p className="mt-2 text-sm text-slate-600">{c.intro}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

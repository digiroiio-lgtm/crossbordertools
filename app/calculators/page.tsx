import type { Metadata } from "next";
import Link from "next/link";
import { calculators } from "@/lib/calculators";

export const metadata: Metadata = { title: "Free business calculators", description: "Free calculators for EOR hiring, UK company setup and 3PL fulfilment costs." };

export default function CalculatorsPage() {
  return (
    <div className="container-page py-12">
      <h1 className="text-3xl font-extrabold">Free business calculators</h1>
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

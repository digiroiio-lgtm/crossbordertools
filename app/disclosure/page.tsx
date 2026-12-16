import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Affiliate Disclosure", description: "How YourGrowthTools earns money from affiliate links, and why commissions never affect our Tool Match Score or the order of recommendations.", alternates: { canonical: "/disclosure" } };

export default function Disclosure() {
  return (
    <div className="container-page max-w-3xl py-12">
      <h1 className="text-3xl font-extrabold">Affiliate disclosure</h1>
      <div className="mt-6 space-y-4 leading-relaxed text-slate-700">
        <p>{site.name} is free to use. Some links on this site are affiliate links: if you sign up or buy through them, we may earn a commission from the provider at no extra cost to you.</p>
        <p>Commissions never decide which tools we list or how we rank them. Recommendations are based on fit for your market, business type and needs.</p>
        <p>Product details and pricing change often. Always confirm current terms on the provider&apos;s own website before you buy.</p>
      </div>
    </div>
  );
}

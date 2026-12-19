import type { Metadata } from "next";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { playbooks } from "@/data/playbooks";
import { breadcrumbLd, JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = seo("en", {
  title: "Playbooks: The Exact Tools for Your Situation",
  description: "Step-by-step tool plans for real situations: running a UK Ltd from abroad, selling to the US, hiring abroad, finding foreign buyers and more.",
  alternates: { canonical: "/playbooks", languages: { en: "/playbooks", de: "/de/plaene", "x-default": "/playbooks" } },
});

export default function PlaybooksPage() {
  return (
    <div className="container-page py-12">
      <JsonLd locale="en" data={breadcrumbLd([{ name: "Playbooks", path: "/playbooks" }])} />
      <h1 className="text-3xl font-extrabold">Playbooks: the exact tools for your situation</h1>
      <p className="mt-4 max-w-3xl text-lg text-slate-700">
        Start from what you&apos;re trying to do, not from a software category. Each playbook walks through the jobs in order and
        names the one tool we&apos;d pick for each, with prices and country rules checked on official websites.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {playbooks.map((p) => (
          <Link key={p.slug} href={`/playbooks/${p.slug}`} className="rounded-2xl border border-slate-200 p-5 hover:border-brand-500">
            <h2 className="font-bold">{p.h1}</h2>
            <p className="mt-2 text-sm text-slate-600">{p.who}</p>
            <p className="mt-3 text-sm font-semibold text-brand-700">{p.steps.length} steps →</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

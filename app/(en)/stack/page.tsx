import type { Metadata } from "next";
import { FaqSection, faqLd, JsonLd } from "@/components/seo/JsonLd";
import Link from "next/link";

const faqs = [
  { q: "How does the tool stack builder work?", a: "You answer 4 questions: where your company is based, where you want to grow, what type of business you run and what you need. Your answers go to the same matching engine as our tool finder, which scores every tool for your situation." },
  { q: "How are the tools ranked?", a: "Each tool gets a 100-point Tool Match Score for your need, budget, country, features and team size. Tools that don't accept companies from your country are flagged, and affiliate commission is never part of the score." },
  { q: "Is it free?", a: "Yes. The stack builder is free and needs no account." },
];
import { seo } from "@/lib/seo/meta";
import { Suspense } from "react";
import { StackWizard } from "./StackWizard";

export const metadata: Metadata = seo("en", { title: "Build Your Business Tool Stack in 4 Steps", description: "Answer 4 quick questions about your business and markets and get a scored, personalised stack of tools to launch and grow. Free.", alternates: { canonical: "/stack", languages: { en: "/stack", de: "/de/tool-stack", "x-default": "/stack" } } });

export default function StackPage() {
  return (
    <>
    <JsonLd locale="en" data={[faqLd(faqs)]} crumbs={[{ name: "Tool stack", path: "/stack" }]} />
    <div className="container-page py-12">
      <h1 className="mx-auto mb-8 max-w-2xl text-sm font-semibold uppercase tracking-widest text-slate-500">Build your business tool stack</h1>
      <Suspense><StackWizard /></Suspense>
      <section className="mx-auto mt-16 max-w-2xl">
        <h2 className="text-xl font-bold">Build a tool stack that fits where you sell</h2>
        <p className="mt-3 text-slate-700">Most growing businesses need a handful of tools that work together: a business account to get paid, accounting, a CRM, marketing and, when you sell abroad, tools that accept companies from your country. Answer four questions and we suggest one scored tool for each need, plus the ones that would turn you down.</p>
        <p className="mt-3 text-slate-700">Prefer to describe your situation in your own words? Use the <Link href="/find" className="font-semibold text-brand-700 underline">tool finder</Link>, or browse ranked picks in our <Link href="/best" className="font-semibold text-brand-700 underline">buyer&apos;s guides</Link>.</p>
      </section>
      <div className="mx-auto max-w-2xl"><FaqSection title="Frequently asked questions" faqs={faqs} /></div>
    </div>
    </>
  );
}

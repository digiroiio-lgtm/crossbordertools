import type { Metadata } from "next";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { questions } from "@/data/questions";
import { breadcrumbLd, JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = seo("en", {
  title: "Business Tool Questions, Answered",
  description: "Short, sourced answers to common questions about US LLCs, EOR, international business accounts, payouts, e-signatures and more.",
  alternates: { canonical: "/questions", languages: { en: "/questions", de: "/de/fragen", "x-default": "/questions" } },
});

export default function QuestionsIndex() {
  return (
    <div className="container-page py-12">
      <JsonLd locale="en" data={breadcrumbLd([{ name: "Questions", path: "/questions" }])} />
      <h1 className="text-3xl font-extrabold">Questions, answered</h1>
      <p className="mt-4 max-w-3xl text-lg text-slate-700">Short answers to the questions founders ask before they pick a tool, based on what each provider publishes on its official site.</p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {questions.map((q) => (
          <li key={q.slug}>
            <Link href={`/questions/${q.slug}`} className="block h-full rounded-2xl border border-slate-200 p-5 hover:border-brand-500">
              <h2 className="font-bold">{q.question}</h2>
              <p className="mt-2 line-clamp-2 text-sm text-slate-600">{q.answer}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

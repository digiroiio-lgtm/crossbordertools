import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { seo } from "@/lib/seo/meta";
import { Suspense } from "react";
import { StackWizard } from "./StackWizard";

export const metadata: Metadata = seo("en", { title: "Build Your Business Tool Stack in 4 Steps", description: "Answer 4 quick questions about your business and markets and get a scored, personalised stack of tools to launch and grow. Free.", alternates: { canonical: "/stack", languages: { en: "/stack", de: "/de/tool-stack", "x-default": "/stack" } } });

export default function StackPage() {
  return (
    <>
    <JsonLd locale="en" crumbs={[{ name: "Tool stack", path: "/stack" }]} />
    <div className="container-page py-12">
      <h1 className="mx-auto mb-8 max-w-2xl text-sm font-semibold uppercase tracking-widest text-slate-500">Build your business tool stack</h1>
      <Suspense><StackWizard /></Suspense>
    </div>
    </>
  );
}

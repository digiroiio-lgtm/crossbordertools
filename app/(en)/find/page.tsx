import type { Metadata } from "next";
import { seo } from "@/lib/seo/meta";
import { Suspense } from "react";
import { FindClient } from "./FindClient";

export const metadata: Metadata = seo("en", {
  title: "Find the right tools for your business",
  description: "Describe your challenge and get personalised, scored tool recommendations in seconds.",
  robots: { index: false, follow: true },
});

export default function FindPage() {
  return (
    <div className="container-page py-10">
      <Suspense><FindClient /></Suspense>
    </div>
  );
}

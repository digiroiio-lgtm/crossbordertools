import type { Metadata } from "next";
import { seo } from "@/lib/seo/meta";
import { Suspense } from "react";
import { FindClient } from "@/app/(en)/find/FindClient";

export const metadata: Metadata = seo("de", {
  title: "Passende Business-Software finden",
  description: "Beschreiben Sie Ihr Vorhaben und erhalten Sie in Sekunden bewertete, persönliche Tool-Empfehlungen.",
  robots: { index: false, follow: true },
});

export default function FinderPage() {
  return (
    <div className="container-page py-10">
      <Suspense><FindClient locale="de" /></Suspense>
    </div>
  );
}

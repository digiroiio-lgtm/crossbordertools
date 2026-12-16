import type { Metadata } from "next";
import { Suspense } from "react";
import { StackWizard } from "./StackWizard";

export const metadata: Metadata = { title: "Build My Growth Stack", description: "Answer 4 questions and get a personalised list of tools to launch and grow your business." };

export default function StackPage() {
  return (
    <div className="container-page py-12">
      <Suspense><StackWizard /></Suspense>
    </div>
  );
}

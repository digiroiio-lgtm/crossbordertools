import { HOW_PHOTOS } from "@/data/photos";
import { scenariosFor } from "@/lib/home-scenarios";
import type { ShowcaseItem } from "@/components/StepShowcase";

/** "How it works" steps for the homepage. The example search and score are real matcher output. */
export function howItWorks(locale: "en" | "de"): ShowcaseItem[] {
  const ex = scenariosFor(locale)[0];
  const de = locale === "de";
  const photo = (k: keyof typeof HOW_PHOTOS) => ({ src: HOW_PHOTOS[k].src, alt: HOW_PHOTOS[k].alt[locale] });
  const pick = ex && { slug: ex.preview.slug, name: ex.preview.name, score: ex.preview.total, label: ex.preview.label };
  return [
    {
      icon: "describe", photo: photo("describe"),
      title: de ? "Situation beschreiben" : "Describe your situation",
      summary: de ? "In Ihren eigenen Worten: wo Sie sitzen, was Sie verkaufen und was Sie brauchen. Kein Formular, keine Anmeldung." : "In your own words: where you are, what you sell and what you need. No forms, no sign-up.",
      status: de ? "In eigenen Worten" : "In your own words",
      ...(ex ? { quote: { label: de ? "Beispielsuche" : "Example search", text: ex.text } } : {}),
    },
    {
      icon: "answer", photo: photo("answer"),
      title: de ? "2–3 kurze Fragen beantworten" : "Answer 2–3 quick questions",
      summary: de ? "Fehlt etwas, das das Ergebnis ändert, etwa Ihr Zielmarkt oder Budget, fragen wir kurz nach. Sonst nichts." : "If something that changes the result is missing, like your target market or budget, we ask. Nothing else.",
      status: de ? "Details bestätigt" : "Details confirmed",
      quote: { label: de ? "Wir fragen zum Beispiel" : "We might ask", text: de ? "In welchen Markt verkaufen Sie?" : "Which market are you selling into?" },
    },
    {
      icon: "score", photo: photo("score"),
      title: de ? "Tool Match Score ansehen" : "See your Tool Match Score",
      summary: de ? "Jedes Tool bekommt bis zu 100 Punkte für Bedarf, Budget, Land, Teamgröße und Funktionen. Provisionen zählen nie mit." : "Every tool is scored out of 100 on your need, budget, country, team size and features. Commission never counts.",
      status: de ? "0 % Provisionseinfluss" : "0% commission influence",
      ...(pick ? { pick } : {}),
    },
    {
      icon: "start", photo: photo("start"),
      title: de ? "Vergleichen und starten" : "Compare and start",
      summary: de ? "Vergleichen Sie die besten Treffer nebeneinander und gehen Sie direkt zur offiziellen Website." : "Compare the top matches side by side, then go straight to the official site.",
      status: de ? "Bereit zum Start" : "Ready to start",
      ...(pick ? { pick } : {}),
    },
  ];
}

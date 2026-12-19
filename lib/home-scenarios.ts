import { applyPreset, parseIntent } from "@/lib/match/intent";
import { findMatches } from "@/lib/match/match";
import { previewOf, type Preview } from "@/lib/match/preview";

export interface Scenario { text: string; preview: Preview }

/** Example searches for the score card. Scores come from the real matcher at build time. */
const SCENARIOS: { en: string; de: string; preset: { needs: string[]; origin?: string; target?: string; businessType?: string } }[] = [
  { en: "Online seller in Türkiye opening a US LLC", de: "Onlinehändler aus der Türkei gründet eine US-LLC", preset: { needs: ["formation"], origin: "TR", target: "US", businessType: "ecommerce" } },
  { en: "UK agency paying contractors abroad", de: "Britische Agentur bezahlt Freelancer im Ausland", preset: { needs: ["payments"], origin: "UK", target: "GLOBAL", businessType: "agency" } },
  { en: "German startup hiring in Spain", de: "Deutsches Startup stellt in Spanien ein", preset: { needs: ["hiring"], origin: "DE", target: "EU", businessType: "saas" } },
  { en: "Email marketing for an online store", de: "E-Mail-Marketing für einen Onlineshop", preset: { needs: ["marketing"], target: "GLOBAL", businessType: "ecommerce" } },
  { en: "Bookkeeping for a UK Ltd", de: "Buchhaltung für eine britische Ltd", preset: { needs: ["accounting"], origin: "UK", target: "UK", businessType: "consulting" } },
];

export function scenariosFor(locale: "en" | "de"): Scenario[] {
  return SCENARIOS.flatMap((s) => {
    const top = findMatches(applyPreset(parseIntent(s.en), s.preset)).results[0];
    return top ? [{ text: s[locale], preview: previewOf(top, locale) }] : [];
  });
}


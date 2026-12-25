import type { NeedId } from "@/data/types";
import type { Answers, Intent } from "./intent";
import { BROAD_NEEDS, MARKET_DEPENDENT, NEED_LABELS, NEED_USECASES, USECASE_LABELS } from "./vocab";

export interface Question {
  id: keyof Answers;
  title: string;
  options: { label: string; value: string | number | null }[];
}

const CRM_JOBS = [
  { label: "Finding new customers", value: "find-buyers" },
  { label: "Managing existing customers", value: "sales-crm" },
  { label: "Automating sales follow-ups", value: "pipeline-automation" },
  { label: "Managing WhatsApp enquiries", value: "whatsapp" },
  { label: "Running a calling sales team", value: "calling" },
];

const NEED_CHOICES: NeedId[] = ["formation", "banking", "payments", "hiring", "logistics", "leads", "crm", "marketing", "accounting", "ai"];

/**
 * Ask only what changes the result, max 3 questions.
 * Returns [] when the query already says enough to recommend.
 */
export function questionsFor(intent: Intent): Question[] {
  const primary = intent.needs[0];
  const qs: Question[] = [];

  if (!primary) {
    qs.push({ id: "need", title: "What are you trying to achieve?", options: NEED_CHOICES.map((n) => ({ label: NEED_LABELS[n], value: n })) });
  } else if (BROAD_NEEDS.includes(primary) && !intent.specificNeeds.includes(primary)) {
    const opts = primary === "crm" ? CRM_JOBS : NEED_USECASES[primary].all.map((u) => ({ label: USECASE_LABELS[u], value: u }));
    qs.push({ id: "useCase", title: `What will you mainly use it for?`, options: opts });
  }

  // Forming a US LLC: who lives where, which state and what model decide cost and which bank will say yes.
  const usFormation = primary === "formation" && intent.useCases.includes("us-llc");
  if (usFormation && qs.length === 0) {
    if (!intent.residence && !intent.origin) qs.push({ id: "residence", title: "Where do you (the founder) live?", options: [
      { label: "🇹🇷 Türkiye", value: "TR" }, { label: "🇬🇧 UK", value: "UK" }, { label: "🇩🇪 Germany", value: "DE" }, { label: "🇦🇪 UAE", value: "AE" }, { label: "🇮🇳 India", value: "IN" }, { label: "🌍 Elsewhere", value: null },
    ] });
    if (!intent.usState) qs.push({ id: "usState", title: "Which state will the LLC be in?", options: [
      { label: "Delaware", value: "DE" }, { label: "Wyoming", value: "WY" }, { label: "New Mexico", value: "NM" }, { label: "Florida", value: "FL" }, { label: "Not sure yet", value: null },
    ] });
    if (!intent.businessType) qs.push({ id: "businessType", title: "What will the company do?", options: [
      { label: "SaaS / software", value: "saas" }, { label: "E-commerce", value: "ecommerce" }, { label: "Affiliate marketing", value: "affiliate" }, { label: "Agency / services", value: "agency" },
    ] });
    return qs.slice(0, 3);
  }

  // Accounts & payments for a US company: who owns it, where it operates and what it does decide eligibility.
  const usCompany = intent.origin === "US" || intent.useCases.includes("us-llc") || intent.targets.includes("US");
  if ((primary === "banking" || primary === "payments") && usCompany && qs.length === 0) {
    if (!intent.residence) qs.push({ id: "residence", title: "Where do the owners live?", options: [
      { label: "🇺🇸 USA", value: "US" }, { label: "🇹🇷 Türkiye", value: "TR" }, { label: "🇬🇧 UK", value: "UK" }, { label: "🇩🇪 Germany", value: "DE" }, { label: "🇦🇪 UAE", value: "AE" }, { label: "🌍 Elsewhere", value: null },
    ] });
    if (!intent.usAddress) qs.push({ id: "usAddress", title: "Which business address can you give?", options: [
      { label: "A real office in the US", value: "us-physical" }, { label: "My home or office outside the US", value: "abroad" }, { label: "Only a registered-agent address", value: "agent" },
    ] });
    if (!intent.businessType) qs.push({ id: "businessType", title: "What will the company do?", options: [
      { label: "SaaS / software", value: "saas" }, { label: "E-commerce", value: "ecommerce" }, { label: "Affiliate marketing", value: "affiliate" }, { label: "Agency / services", value: "agency" },
    ] });
    if (qs.length) return qs.slice(0, 3);
  }

  const marketMissing = !intent.targets.length && (!primary || intent.needs.some((n) => MARKET_DEPENDENT.includes(n)));
  if (qs.length === 0 && !marketMissing) return [];

  if (marketMissing) {
    qs.push({ id: "target", title: "Which market are you selling into?", options: [
      { label: "🇺🇸 USA", value: "US" }, { label: "🇬🇧 UK", value: "UK" }, { label: "🇪🇺 Europe", value: "EU" }, { label: "🇦🇪 UAE", value: "AE" }, { label: "🇹🇷 Türkiye", value: "TR" }, { label: "🌍 Global", value: "GLOBAL" },
    ] });
  }
  if (intent.teamSize === undefined && primary && ["crm", "hiring", "marketing", "support"].includes(primary)) {
    qs.push({ id: "teamSize", title: "How many people will use it?", options: [
      { label: "Just me", value: 1 }, { label: "2–5", value: 4 }, { label: "6–20", value: 15 }, { label: "21–100", value: 60 }, { label: "100+", value: 150 },
    ] });
  }
  if (intent.budgetUsd === undefined) {
    qs.push({ id: "budgetUsd", title: "What's your monthly budget?", options: [
      { label: "Free", value: 0 }, { label: "Under $50", value: 50 }, { label: "$50–150", value: 150 }, { label: "$150–500", value: 500 }, { label: "Flexible", value: null },
    ] });
  }
  return qs.slice(0, 3);
}

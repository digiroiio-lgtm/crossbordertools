import type { BusinessType, NeedId, Region, UseCase } from "@/data/types";
import { BUSINESS_TYPE_PATTERNS, COUNTRY_PATTERNS, FEATURE_USECASES, INTEGRATIONS, NEED_USECASES, USECASE_PATTERNS } from "./vocab";

export interface Intent {
  query: string;
  /** Ordered by first mention; needs[0] is the primary need. */
  needs: NeedId[];
  useCases: UseCase[];
  mustHaves: UseCase[];
  targets: Region[];
  origin?: Region;
  /** Where the founder lives, when that differs from where the company is (or will be) registered. */
  residence?: Region;
  /** US state the LLC will be formed in, when the user chose one. */
  usState?: "DE" | "WY" | "NM" | "FL";
  /** Business address the user can give: a US office, an address abroad, or only a registered-agent address. */
  usAddress?: "us-physical" | "abroad" | "agent";
  /** Company formed within the last year (or being formed now). */
  companyNew?: boolean;
  businessType?: BusinessType;
  /** undefined = not stated, null = flexible. */
  budgetUsd?: number | null;
  teamSize?: number;
  integrations: string[];
  /** Needs where the user named a concrete job (not just "a CRM"). */
  specificNeeds: NeedId[];
}

export interface Answers {
  need?: NeedId;
  useCase?: UseCase;
  target?: Region;
  teamSize?: number;
  budgetUsd?: number | null;
  residence?: Region;
  usState?: string;
  usAddress?: "us-physical" | "abroad" | "agent";
  businessType?: BusinessType;
}

const needOf = (uc: UseCase): NeedId[] =>
  (Object.keys(NEED_USECASES) as NeedId[]).filter((n) => NEED_USECASES[n].all.includes(uc));

/** Words that only name a category, so the need is known but the job is not. */
const GENERIC: [RegExp, NeedId][] = [
  [/\bcrm\b/, "crm"], [/\bmarketing\b|pazarlama/, "marketing"], [/\bai\b|yapay zeka|artificial intelligence|\bki\b|künstliche intelligenz/, "ai"], [/logistics|lojistik|logistik/, "logistics"],
  [/accounting|bookkeeping|muhasebe|buchhaltung/, "accounting"], [/\bhiring\b|işe al|personalsuche/, "hiring"],
];

const SHARED_HOME: Partial<Record<UseCase, NeedId>> = { whatsapp: "marketing", chatbot: "support", "multi-currency": "banking", "email-outreach": "leads" };

const OWN_COMPANY = /\b(uk|british|us|usa|american|german|turkish|uae|emirati|dubai|spanish|french|dutch|polish|brazilian|indian|singaporean|singapore|pakistani|nigerian|mexican)\s+(company|business|firm|ltd|llc|startup)\b(?!\s+formation)|\b(deutsche|britische|türkische|amerikanische)[nrs]?\s+(firma|gmbh|ug|unternehmen|gesellschaft|ltd|llc)\b(?!\s+gründen)/;
const FORM_VERB = /(gründen|gründung)|(set ?up|setting up|start|form|open|register|incorporat|launch|create|kur|açmak|aç)\w*\s+(a\s+|an\s+|my\s+|our\s+)?(new\s+)?(uk|us|usa|american|british|delaware|wyoming)?\s*(company|llc|ltd|corp|business|şirket)|company formation/;
const OWN_REGION: Record<string, Region> = { uk: "UK", british: "UK", us: "US", usa: "US", american: "US", german: "DE", turkish: "TR", uae: "AE", emirati: "AE", dubai: "AE", deutsche: "DE", britische: "UK", "türkische": "TR", amerikanische: "US", spanish: "ES", french: "FR", dutch: "NL", polish: "PL", brazilian: "BR", indian: "IN", singaporean: "SG", singapore: "SG", pakistani: "PK", nigerian: "NG", mexican: "MX" };

export function parseIntent(raw: string): Intent {
  const query = raw.trim().slice(0, 600);
  const t = query.toLowerCase();

  // Use-cases with the position and text of their first match.
  const hits: { uc: UseCase; at: number; text: string }[] = [];
  for (const [re, uc] of USECASE_PATTERNS) {
    const m = t.match(re);
    if (m?.index !== undefined && !hits.some((h) => h.uc === uc)) hits.push({ uc, at: m.index, text: m[0] });
  }
  // "ai-general" is only a fallback when no other AI job was named.
  if (hits.some((h) => ["ai-voice", "ai-dubbing", "ai-presentations", "ai-ads"].includes(h.uc))) {
    const i = hits.findIndex((h) => h.uc === "ai-general");
    if (i >= 0) hits.splice(i, 1);
  }
  // "AI website builder", "AI SEO tool": AI only qualifies the job that was named.
  if (hits.some((h) => ["website", "landing-pages", "localization", "seo", "social-media"].includes(h.uc))) {
    const i = hits.findIndex((h) => h.uc === "ai-general");
    if (i >= 0) hits.splice(i, 1);
  }
  // "UK company needs X" describes the user's own company, not a request to form one.
  const own = t.match(OWN_COMPANY);
  // "US LLC for a Turkish founder" / a bare "UK Ltd" asks for formation, not about an existing company:
  // strip formation hits only when the query also asks for something else.
  const onlyFormation = hits.every((h) => ["us-llc", "uk-ltd", "registered-agent"].includes(h.uc));
  const founderSignal = /\bfounders?\b|non[- ]?(us|uk|resident)|yabancı|kurucu/.test(t);
  if (own && !FORM_VERB.test(t) && !onlyFormation && !founderSignal) {
    for (const uc of ["us-llc", "uk-ltd"] as UseCase[]) {
      const i = hits.findIndex((h) => h.uc === uc && h.at <= (own.index ?? 0) + own[0].length);
      if (i >= 0) hits.splice(i, 1);
    }
  }
  hits.sort((a, b) => a.at - b.at);

  // Each hit counts for one need: a shared use-case (e.g. WhatsApp) joins a need the
  // user already mentioned, otherwise its preferred home.
  const direct = new Set(hits.flatMap((h) => (needOf(h.uc).length === 1 ? needOf(h.uc) : [])));
  const needFor = (uc: UseCase): NeedId => {
    const owners = needOf(uc);
    return owners.find((n) => direct.has(n)) ?? SHARED_HOME[uc] ?? owners[0];
  };
  const needAt = new Map<NeedId, number>();
  const specificNeeds = new Set<NeedId>();
  for (const h of hits) {
    const n = needFor(h.uc);
    if (!needAt.has(n)) needAt.set(n, h.at);
    // A bare category word ("I need a CRM") names the need but not the job.
    const generic = GENERIC.find(([, g]) => g === n)?.[0];
    if (!(generic && generic.test(h.text) && h.text.trim().split(/\s+/).length <= 2)) specificNeeds.add(n);
  }
  for (const [re, n] of GENERIC) {
    const m = t.match(re);
    if (m?.index !== undefined && !needAt.has(n)) {
      // "AI website builder": the AI is how, the website is what.
      if (n === "ai" && /\bai\b[\s-]+(website|site|landing|seo|social)/.test(t)) continue;
      needAt.set(n, m.index);
    }
  }
  const needs = [...needAt.entries()].sort((a, b) => a[1] - b[1]).map(([n]) => n);

  // Countries: "from X / based in X / company in X / Turkish" → origin; others → targets.
  let origin: Region | undefined;
  const targets: Region[] = [];
  for (const [re, region] of COUNTRY_PATTERNS) {
    const m = t.match(re);
    if (m?.index === undefined) continue;
    const before = t.slice(Math.max(0, m.index - 28), m.index);
    const isOrigin = /(from|based in|located in|company in|business in|i'?m in|we are in|here in|registered in)\s*(the\s*)?$/.test(before)
      || /(\baus|sitz in|ansässig in|firma in|unternehmen in|gmbh in|registriert in)\s*(der|den|dem)?\s*$/.test(before)
      || (region === "TR" && /turkish|türk(?!ei)/.test(m[0]));
    if (region === "GLOBAL") { if (!targets.includes("GLOBAL")) targets.push("GLOBAL"); continue; }
    if (isOrigin && !origin) origin = region; else targets.push(region);
  }
  // "UK company …", "Turkish business …" → where the user's company is registered.
  if (own && !FORM_VERB.test(t) && !onlyFormation && !founderSignal) {
    const r = OWN_REGION[own[1] ?? own[3]];
    if (r && !origin) { origin = r; const i = targets.indexOf(r); if (i >= 0) targets.splice(i, 1); }
  }
  // Türkiye alone, without "to/into", is almost always the home market.
  if (!origin && targets.includes("TR") && !/\b(to|into|in|nach)\s+(turkey|türkiye|turkiye|die türkei|der türkei)/.test(t)) {
    origin = "TR"; targets.splice(targets.indexOf("TR"), 1);
  }

  // "Turkish founder forming a US LLC": the country is where the founder lives, not where the company is.
  let residence: Region | undefined;
  if (founderSignal && origin && hits.some((h) => h.uc === "us-llc" || h.uc === "uk-ltd")) { residence = origin; origin = undefined; }

  // Formation: choose US vs UK by target market.
  const ucs = hits.map((h) => h.uc);
  if (ucs.includes("registered-agent") && !ucs.includes("us-llc") && !ucs.includes("uk-ltd")) {
    ucs.push(targets.includes("UK") ? "uk-ltd" : "us-llc");
  }

  const businessType = BUSINESS_TYPE_PATTERNS.find(([re]) => re.test(t))?.[1];

  let budgetUsd: number | null | undefined;
  const money = t.match(/(?:\$|£|€|usd|gbp|eur)\s?(\d[\d,.]*)\s?(k)?|(\d[\d,.]*)\s?(k)?\s?(?:\$|£|€|usd|gbp|eur|dollars?|pounds?|euros?|dolar|sterlin)/);
  if (money) {
    const n = parseFloat((money[1] ?? money[3]).replace(/,/g, ""));
    budgetUsd = (money[2] ?? money[4]) ? n * 1000 : n;
  } else if (/\b(free|no budget|ücretsiz|bedava|kostenlos|gratis|kein budget)\b/.test(t) || /kostenlos/.test(t)) budgetUsd = 0;

  let teamSize: number | undefined;
  const team = t.match(/(\d+)\s*(?:-\s*\d+\s*)?(people|employees|users|staff|person|kişi|çalışan|seats?|personen|mitarbeiter(?:innen)?|nutzer|leute)/);
  if (team) teamSize = parseInt(team[1], 10);
  else if (/just me|only me|by myself|solo|one[- ]person|tek başıma|nur ich|alleine?\b|einzelunternehm/.test(t)) teamSize = 1;

  return {
    query,
    needs,
    useCases: ucs,
    mustHaves: ucs.filter((u) => FEATURE_USECASES.includes(u)),
    targets: [...new Set(targets)],
    origin,
    residence,
    businessType,
    budgetUsd,
    teamSize,
    integrations: INTEGRATIONS.filter((i) => new RegExp(`\\b${i}\\b`).test(t)),
    specificNeeds: [...specificNeeds],
  };
}

/** Merge follow-up answers into an intent. */
export function applyAnswers(intent: Intent, a: Answers): Intent {
  const next: Intent = { ...intent, needs: [...intent.needs], useCases: [...intent.useCases], targets: [...intent.targets], specificNeeds: [...intent.specificNeeds] };
  if (a.need && !next.needs.includes(a.need)) next.needs.unshift(a.need);
  if (a.useCase) {
    if (!next.useCases.includes(a.useCase)) next.useCases.push(a.useCase);
    for (const n of needOf(a.useCase)) {
      if (!next.specificNeeds.includes(n)) next.specificNeeds.push(n);
      if (!next.needs.includes(n)) next.needs.push(n);
    }
    if (FEATURE_USECASES.includes(a.useCase) && !next.mustHaves.includes(a.useCase)) next.mustHaves = [...next.mustHaves, a.useCase];
  }
  if (a.target && !next.targets.includes(a.target)) next.targets = [a.target];
  if (a.teamSize !== undefined) next.teamSize = a.teamSize;
  if (a.budgetUsd !== undefined) next.budgetUsd = a.budgetUsd;
  if (a.residence) next.residence = a.residence;
  if (a.usState && ["DE", "WY", "NM", "FL"].includes(a.usState)) next.usState = a.usState as Intent["usState"];
  if (a.businessType) next.businessType = a.businessType;
  if (a.usAddress === "us-physical" || a.usAddress === "abroad" || a.usAddress === "agent") next.usAddress = a.usAddress;
  return next;
}

const REGIONS: Region[] = ["TR", "UK", "US", "DE", "EU", "AE", "GLOBAL", "ES", "FR", "NL", "PL", "BR", "IN", "SG", "PK", "NG", "MX"];
const BTS: BusinessType[] = ["ecommerce", "affiliate", "saas", "manufacturing", "import-export", "agency", "consulting", "freelancing", "wholesale", "dropshipping", "digital-products"];

/** Structured input from the step-by-step wizard (validated, unknown values dropped). */
export function applyPreset(intent: Intent, p: { needs?: unknown; origin?: unknown; target?: unknown; businessType?: unknown }): Intent {
  const needs = Array.isArray(p.needs) ? p.needs.filter((n): n is NeedId => typeof n === "string" && n in NEED_USECASES) : [];
  return {
    ...intent,
    needs: [...new Set([...needs, ...intent.needs])],
    specificNeeds: [...new Set([...needs, ...intent.specificNeeds])],
    origin: REGIONS.includes(p.origin as Region) ? (p.origin as Region) : intent.origin,
    targets: REGIONS.includes(p.target as Region) ? [p.target as Region] : intent.targets,
    businessType: BTS.includes(p.businessType as BusinessType) ? (p.businessType as BusinessType) : intent.businessType,
  };
}

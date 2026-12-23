import type { Region, Tool, UseCase } from "@/data/types";
import type { Faq } from "@/data/seo";
import type { Comparison } from "@/data/comparisons";
import { getTool } from "@/data/tools";
import { comparisonReasonsEs } from "@/data/es/comparisons";
import { toolTextEs } from "@/data/es/tool-text";
import { profileOf } from "@/lib/match/score";
import { prettyIntegration, verifiedPrice } from "@/lib/tool-seo";
import { bestForEs, mesLabel, priceEs, REGION_ES } from "@/lib/es";

/**
 * Spanish comparison pages. Same rules and the same verified fields as lib/compare.ts and
 * lib/compare-de.ts, only the sentences are Spanish. Commission is not read.
 */
export const USECASE_LABELS_ES: Partial<Record<UseCase, string>> = {
  "business-account": "Cuenta de empresa", "multi-currency": "Cuentas multidivisa", "corporate-cards": "Tarjetas corporativas",
  "receive-payments": "Recibir pagos internacionales", payouts: "Pagar a proveedores y contratistas en el extranjero", "marketplace-payouts": "Cobros de marketplaces",
  invoicing: "Facturación", eor: "Contratar empleados en el extranjero (EOR)", payroll: "Nóminas internacionales", contractors: "Pagar a contratistas",
  freelancers: "Encontrar freelancers", compliance: "Cumplimiento continuo", "vat-tax": "IVA e impuesto sobre ventas", receipts: "Capturar recibos y facturas de proveedores",
  "ecommerce-sync": "Pasar las ventas de la tienda a la contabilidad", bookkeeping: "Contabilidad", scheduling: "Reservas de citas online",
  "market-research": "Estudios de mercado", "competitor-intel": "Análisis de la competencia",
};
const PRICING_MODEL_ES = { "free-plan": "Plan gratuito + planes de pago", subscription: "Suscripción", quote: "Bajo presupuesto", usage: "Por transacción", "no-monthly-fee": "Sin cuota mensual" } as const;
const SIZE_ES = { solo: "Autónomos", small: "Equipos pequeños", mid: "Medianas", large: "Grandes" } as const;

export const y = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(", ")} y ${xs.at(-1)}` : xs[0] ?? "");
export const o = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(", ")} o ${xs.at(-1)}` : xs[0] ?? "");
const monthlyUsd = (note?: string) => (note && /\$\d+\/month/.test(note) && !/user|each|year|seat/i.test(note) ? Number(note.match(/\$(\d+)\/month/)![1]) : undefined);
const places = (rs: Region[]) => rs.filter((r) => !(r === "DE" && rs.includes("EU"))).map((r) => REGION_ES[r]);
const label = (u: UseCase) => USECASE_LABELS_ES[u];

export interface SideEs { tool: Tool; price?: string; blocked: Region[]; reasons: string[]; checked?: string; sources: string[] }

function side(tool: Tool, other: Tool): SideEs {
  const p = profileOf(tool), q = profileOf(other);
  const blocked = p.verification.countries === "verified" ? p.notForCompaniesIn ?? [] : [];
  const otherBlocked = q.verification.countries === "verified" ? q.notForCompaniesIn ?? [] : [];
  const reasons: string[] = [];
  const opens = otherBlocked.filter((r) => !blocked.includes(r) && !(r === "DE" && otherBlocked.includes("EU") && !blocked.includes("EU")));
  if (opens.length) reasons.push(`tu empresa está registrada en ${o(places(opens))} (${other.name} no acepta empresas de allí)`);
  const mine = monthlyUsd(verifiedPrice(tool)?.text), theirs = monthlyUsd(verifiedPrice(other)?.text);
  if (mine !== undefined && theirs !== undefined && mine < theirs) reasons.push(`quieres el precio de entrada más bajo (${mine} $ en lugar de ${theirs} $ al mes)`);
  for (const u of p.useCases.filter((u) => !q.useCases.includes(u) && label(u)).slice(0, 2)) reasons.push(`también necesitas «${label(u)}»`);
  if (p.pricing.model === "free-plan" && q.pricing.model !== "free-plan") reasons.push("quieres empezar con un plan gratuito");
  if (p.pricing.model === "no-monthly-fee" && !["free-plan", "no-monthly-fee"].includes(q.pricing.model)) reasons.push("no quieres pagar una cuota mensual");
  return { tool, price: priceEs(tool), blocked, reasons: reasons.slice(0, 4), checked: p.verification.checkedAt, sources: p.verification.sources ?? [] };
}

export interface CompareViewEs {
  a: SideEs; b: SideEs;
  title: string; h1: string; description: string; verdict: string;
  rows: { label: string; a: string; b: string }[];
  coverage: { label: string; a: boolean; b: boolean }[];
  faqs: Faq[];
}

export function buildComparisonEs(c: Comparison): CompareViewEs | null {
  const ta = getTool(c.a), tb = getTool(c.b);
  if (!ta || !tb) return null;
  const pa = profileOf(ta), pb = profileOf(tb);
  const a = side(ta, tb), b = side(tb, ta);
  const own = comparisonReasonsEs[c.slug];
  a.reasons = [...(own?.a ?? []), ...a.reasons].slice(0, 4);
  b.reasons = [...(own?.b ?? []), ...b.reasons].slice(0, 4);
  const shared = pa.useCases.filter((u) => pb.useCases.includes(u)).map(label).filter((x): x is string => !!x);
  const checked = [a.checked, b.checked].filter(Boolean).sort()[0];
  const bf = (t: Tool) => bestForEs(t.slug) ?? [];
  const firstReason = (s: SideEs) => s.reasons[0] ?? `buscas una herramienta para «${bf(s.tool)[0] ?? s.tool.name}»`;
  const verdict = (shared.length ? `${ta.name} y ${tb.name} coinciden en ${shared.length === 1 ? "una tarea" : `${shared.length} tareas`}${shared.length > 3 ? ", entre ellas" : ":"} ${y(shared.slice(0, 3))}. ` : `${ta.name} y ${tb.name} cubren partes distintas de la misma tarea. `) +
    `Elige ${ta.name} si ${firstReason(a)}; elige ${tb.name} si ${firstReason(b)}.` +
    (checked ? ` Comprobamos los precios y las reglas por país de abajo en las dos webs oficiales en ${mesLabel(checked)}.` : "");

  const none = "Sin restricciones para los países que seguimos";
  const notYet = "Aún sin verificar: consulta la web oficial";
  const allUse = [...new Set<UseCase>([...pa.useCases, ...pb.useCases])].filter((u) => label(u));
  const rows = [
    { label: "Qué es", a: toolTextEs[ta.slug]?.tagline ?? "—", b: toolTextEs[tb.slug]?.tagline ?? "—" },
    { label: "Ideal para", a: bf(ta).join(" · ") || "—", b: bf(tb).join(" · ") || "—" },
    { label: "Precio de entrada", a: a.price ?? notYet, b: b.price ?? notYet },
    { label: "Modelo de precios", a: PRICING_MODEL_ES[pa.pricing.model], b: PRICING_MODEL_ES[pb.pricing.model] },
    { label: "Empresas no aceptadas", a: a.blocked.length ? y(places(a.blocked)) : none, b: b.blocked.length ? y(places(b.blocked)) : none },
    { label: "Tamaño del equipo", a: pa.companySizes.map((s) => SIZE_ES[s]).join(", "), b: pb.companySizes.map((s) => SIZE_ES[s]).join(", ") },
    { label: "Integraciones", a: pa.integrations.slice(0, 6).map(prettyIntegration).join(", ") || "—", b: pb.integrations.slice(0, 6).map(prettyIntegration).join(", ") || "—" },
    { label: "Verificado en la web oficial", a: a.checked ? mesLabel(a.checked) : "Todavía no", b: b.checked ? mesLabel(b.checked) : "Todavía no" },
  ];
  const coverage = allUse.map((u) => ({ label: label(u)!, a: pa.useCases.includes(u), b: pb.useCases.includes(u) }));

  const faqs: Faq[] = [{ q: `¿Qué diferencia hay entre ${ta.name} y ${tb.name}?`, a: verdict }];
  if (a.price && b.price) faqs.push({ q: `¿Qué es más barato, ${ta.name} o ${tb.name}?`, a: `${ta.name}: ${a.price}. ${tb.name}: ${b.price}. Lo que salga más barato depende de tus usuarios, tu volumen y tus divisas: calcula tu uso real en las dos webs.` });
  const all = [...a.blocked, ...b.blocked];
  for (const r of [...new Set(all)].filter((r) => !(r === "DE" && all.includes("EU")))) {
    const who = [a, b].filter((s) => !s.blocked.includes(r)).map((s) => s.tool.name);
    const not = [a, b].filter((s) => s.blocked.includes(r)).map((s) => s.tool.name);
    faqs.push({ q: `¿Puede una empresa registrada en ${REGION_ES[r]} usar ${ta.name} o ${tb.name}?`, a: `${y(not)} no ${not.length > 1 ? "aceptan" : "acepta"} empresas de ${REGION_ES[r]}${who.length ? `; ${y(who)} sí ${who.length > 1 ? "las aceptan" : "las acepta"}` : ""} (comprobado en ${mesLabel(checked ?? "2026-12-16")}).` });
  }

  return {
    a, b, rows, coverage, faqs, verdict,
    title: [`${ta.name} vs ${tb.name}: precios, funciones y veredicto`, `${ta.name} vs ${tb.name}: precios y funciones`, `${ta.name} vs ${tb.name}: comparativa`].find((t) => t.length <= 52) ?? `${ta.name} vs ${tb.name}`,
    h1: `${ta.name} vs ${tb.name}: ¿cuál le conviene más a tu empresa?`,
    description: [
      `${ta.name} vs ${tb.name}: precios, funciones, países admitidos e integraciones, comprobados en las dos webs oficiales. Elige la herramienta adecuada.`,
      `${ta.name} vs ${tb.name}: precios, funciones, países admitidos e integraciones, comprobados en las dos webs oficiales.`,
    ].find((d) => d.length <= 160)!,
  };
}

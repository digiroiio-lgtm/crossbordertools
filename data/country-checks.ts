import type { Region } from "./types";

/**
 * Company-country eligibility for the countries added in December 2026, checked one by one on each
 * provider's official eligibility page. A tool and country not listed here is "not verified" — never
 * assumed to accept. EU members also inherit a tool's verified EU rule unless listed here.
 */
export const ADDED_COUNTRIES: Region[] = ["ES", "FR", "NL", "PL", "BR", "IN", "SG", "PK", "NG", "MX"];
export const EU_MEMBERS: Region[] = ["DE", "ES", "FR", "NL", "PL"];

export interface CountryCheck { accepts: Region[]; rejects: Region[]; checkedAt: string; sources: string[] }

const ALL_NON_EU: Region[] = ["BR", "IN", "SG", "PK", "NG", "MX"];

export const COUNTRY_CHECKS: Record<string, CountryCheck> = {
  // Checked 2026-12-24: self-serve sign-up and terms with no country restriction (eDesk, Alli AI, Orateur).
  edesk: { accepts: ["ES", "FR", "NL", "PL", "BR", "IN", "SG", "PK", "NG", "MX"], rejects: [], checkedAt: "2026-12-24",
    sources: ["https://www.edesk.com/terms-and-conditions/"] },
  "alli-ai": { accepts: ["ES", "FR", "NL", "PL", "BR", "IN", "SG", "PK", "NG", "MX"], rejects: [], checkedAt: "2026-12-24",
    sources: ["https://www.alliai.com/terms-of-service"] },
  orateur: { accepts: ["ES", "FR", "NL", "PL", "BR", "IN", "SG", "PK", "NG", "MX"], rejects: [], checkedAt: "2026-12-24",
    sources: ["https://orateur.ai/terms"] },
  airwallex: { accepts: ["ES", "FR", "NL", "PL", "BR", "IN", "SG", "MX"], rejects: ["PK", "NG"], checkedAt: "2026-12-19",
    sources: ["https://help.airwallex.com/hc/en-gb/articles/4408591334937-Eligible-Countries-and-Territories"] },
  // India: Wise lets Indian residents hold money only while travelling, so it stays "not verified" for Indian companies.
  "wise-business": { accepts: ["ES", "FR", "NL", "PL", "BR", "SG"], rejects: ["PK", "NG", "MX"], checkedAt: "2026-12-19",
    sources: ["https://wise.com/help/articles/2813542/where-do-i-need-to-live-to-hold-money-with-wise"] },
  "revolut-business": { accepts: ["ES", "FR", "NL", "PL", "SG"], rejects: ["BR", "IN", "PK", "NG", "MX"], checkedAt: "2026-12-19",
    sources: ["https://help.revolut.com/en-US/business/help/setting-up-an-account/is-my-business-eligible/where-is-revolut-business-available/"] },
  paysera: { accepts: ["ES", "FR", "NL", "PL", "BR", "IN", "SG", "MX"], rejects: ["PK", "NG"], checkedAt: "2026-12-19",
    sources: ["https://www.paysera.com/v2/en/faq/where-paysera-works"] },
  payoneer: { accepts: ["ES", "FR", "NL", "PL", "BR", "IN", "SG", "PK", "NG", "MX"], rejects: [], checkedAt: "2026-12-19",
    sources: ["https://www.payoneer.com/payoneer-account/", "https://www.payoneer.com/resources/country-guides/", "https://www.payoneer.com/resources/payoneer-announces-partnership-with-kuda-bank-enabling-nigerian-businesses-to-go-global/"] },
  paddle: { accepts: ["ES", "FR", "NL", "PL", "BR", "IN", "SG", "PK", "NG", "MX"], rejects: [], checkedAt: "2026-12-19",
    sources: ["https://www.paddle.com/help/start/intro-to-paddle/which-countries-are-supported-by-paddle"] },
  square: { accepts: ["ES", "FR"], rejects: ["NL", "PL", "BR", "IN", "SG", "PK", "NG", "MX"], checkedAt: "2026-12-19",
    sources: ["https://developer.squareup.com/docs/international-development"] },
  // US formation services: they turn away founders in US-sanctioned countries only; none of the added countries is on those lists.
  // Phone systems, checked 2026-12-20. Aircall sells worldwide (Aircall SAS outside North America and Australia).
  // Quo: sign-up from almost anywhere except US-embargoed countries; Nigeria stays unverified (Quo can't call or text it).
  // RingCentral: an account needs a supported home country with a billing address there.
  aircall: { accepts: ["ES", "FR", "NL", "PL", "BR", "IN", "SG", "PK", "NG", "MX"], rejects: [], checkedAt: "2026-12-20",
    sources: ["https://legal.aircall.io/", "https://support.aircall.io/en-gb/articles/18223681596957"] },
  quo: { accepts: ["ES", "FR", "NL", "PL", "BR", "IN", "SG", "PK", "MX"], rejects: [], checkedAt: "2026-12-20",
    sources: ["https://support.quo.com/core-concepts/phone-numbers/local-numbers", "https://www.quo.com/terms"] },
  ringcentral: { accepts: ["ES", "FR", "NL", "SG"], rejects: ["PK", "NG"], checkedAt: "2026-12-20",
    sources: ["https://assets.ringcentral.com/legal/rc-global-platform-terms.pdf", "https://support.ringcentral.com/article-v2/8825.html?brand=RC_US&language=en_US&product=RingEX"] },
  // Checked 2026-12-21 on each vendor's own terms, pricing and help pages: self-serve online sign-up with card
  // payment and no country restriction in the terms (at most a general sanctions/export clause).
  warmupinbox: { accepts: ["ES", "FR", "NL", "PL", "BR", "IN", "SG", "PK", "NG", "MX"], rejects: [], checkedAt: "2026-12-21", sources: ["https://www.warmupinbox.com/legal/terms/"] },
  ahaslides: { accepts: ["ES", "FR", "NL", "PL", "BR", "IN", "SG", "PK", "NG", "MX"], rejects: [], checkedAt: "2026-12-21", sources: ["https://ahaslides.com/terms/"] },
  audiorista: { accepts: ["ES", "FR", "NL", "PL", "BR", "IN", "SG", "PK", "NG", "MX"], rejects: [], checkedAt: "2026-12-21", sources: ["https://www.audiorista.com/terms"] },
  algomo: { accepts: ["ES", "FR", "NL", "PL", "BR", "IN", "SG", "PK", "NG", "MX"], rejects: [], checkedAt: "2026-12-21", sources: ["https://www.algomo.com/docs/facts"] },
  joiin: { accepts: ["ES", "FR", "NL", "PL", "BR", "IN", "SG", "PK", "NG", "MX"], rejects: [], checkedAt: "2026-12-21", sources: ["https://www.joiin.co/terms-of-use/"] },
  babylovegrowth: { accepts: ["ES", "FR", "NL", "PL", "BR", "IN", "SG", "PK", "NG", "MX"], rejects: [], checkedAt: "2026-12-21", sources: ["https://www.babylovegrowth.ai/en/terms-and-conditions"] },
  emaillistverify: { accepts: ["ES", "FR", "NL", "PL", "BR", "IN", "SG", "PK", "NG", "MX"], rejects: [], checkedAt: "2026-12-21", sources: ["https://www.emaillistverify.com/terms"] },
  signeasy: { accepts: ["ES", "FR", "NL", "PL", "BR", "IN", "SG", "PK", "NG", "MX"], rejects: [], checkedAt: "2026-12-21", sources: ["https://support.signeasy.com/hc/en-us/articles/54725183985427"] },
  guideflow: { accepts: ["ES", "FR", "NL", "PL", "BR", "IN", "SG", "PK", "NG", "MX"], rejects: [], checkedAt: "2026-12-21", sources: ["https://www.guideflow.com/legal/terms-conditions"] },
  uptimerobot: { accepts: ["ES", "FR", "NL", "PL", "BR", "IN", "SG", "PK", "NG", "MX"], rejects: [], checkedAt: "2026-12-21", sources: ["https://uptimerobot.com/terms/"] },
  "geo-targetly": { accepts: ["ES", "FR", "NL", "PL", "BR", "IN", "SG", "PK", "NG", "MX"], rejects: [], checkedAt: "2026-12-21", sources: ["https://geotargetly.com/saas-agreement"] },
  truereview: { accepts: ["ES", "FR", "NL", "PL", "BR", "IN", "SG", "PK", "NG", "MX"], rejects: [], checkedAt: "2026-12-21", sources: ["https://truereview.help/en/articles/8059503-which-countries-does-truereview-work-in"] },
  "mera-work": { accepts: ["ES", "FR", "NL", "PL", "BR", "IN", "SG", "PK", "NG", "MX"], rejects: [], checkedAt: "2026-12-21", sources: ["https://mera.work/contact/"] },
  reditus: { accepts: ["ES", "FR", "NL", "PL", "BR", "IN", "SG", "PK", "NG", "MX"], rejects: [], checkedAt: "2026-12-21", sources: ["https://getreditus.com/terms-of-service"] },
  // MCP-ready tools, checked 2026-12-22: terms exclude only sanctioned/embargoed countries; self-serve sign-up.
  // Checked 2026-12-22: Fyxer excludes only comprehensively sanctioned countries (§5.6); Lindy and Marblism terms name no country restriction; all self-serve.
  fyxer: { accepts: ["ES", "FR", "NL", "PL", "BR", "IN", "SG", "PK", "NG", "MX"], rejects: [], checkedAt: "2026-12-22", sources: ["https://app.fyxer.com/terms/organisation"] },
  lindy: { accepts: ["ES", "FR", "NL", "PL", "BR", "IN", "SG", "PK", "NG", "MX"], rejects: [], checkedAt: "2026-12-22", sources: ["https://www.lindy.ai/terms-of-service"] },
  marblism: { accepts: ["ES", "FR", "NL", "PL", "BR", "IN", "SG", "PK", "NG", "MX"], rejects: [], checkedAt: "2026-12-22", sources: ["https://www.marblism.com/terms-of-service"] },
  // Similarweb, checked 2026-12-22: terms grant a worldwide licence and name no excluded country; self-service packages sign up online.
  similarweb: { accepts: ["ES", "FR", "NL", "PL", "BR", "IN", "SG", "PK", "NG", "MX"], rejects: [], checkedAt: "2026-12-22", sources: ["https://www.similarweb.com/corp/legal/terms/"] },
  make: { accepts: ["ES", "FR", "NL", "PL", "BR", "IN", "SG", "PK", "NG", "MX"], rejects: [], checkedAt: "2026-12-22", sources: ["https://cdn.make.com/cms/documents/master-service-agreement.pdf"] },
  apify: { accepts: ["ES", "FR", "NL", "PL", "BR", "IN", "SG", "PK", "NG", "MX"], rejects: [], checkedAt: "2026-12-22", sources: ["https://docs.apify.com/legal/general-terms-and-conditions"] },
  "context-dev": { accepts: ["ES", "FR", "NL", "PL", "BR", "IN", "SG", "PK", "NG", "MX"], rejects: [], checkedAt: "2026-12-25", sources: ["https://www.context.dev/term"] },
  coupler: { accepts: ["ES", "FR", "NL", "PL", "BR", "IN", "SG", "PK", "NG", "MX"], rejects: [], checkedAt: "2026-12-22", sources: ["https://www.coupler.io/terms-of-use"] },
  doola: { accepts: ["ES", "FR", "NL", "PL", "BR", "IN", "SG", "PK", "NG", "MX"], rejects: [], checkedAt: "2026-12-19", sources: ["https://www.doola.com/"] },
  firstbase: { accepts: ["ES", "FR", "NL", "PL", "BR", "IN", "SG", "PK", "NG", "MX"], rejects: [], checkedAt: "2026-12-19",
    sources: ["https://help.firstbase.io/hc/en-us/articles/360056689112-Do-you-have-any-restricted-countries"] },
  "stripe-atlas": { accepts: ["ES", "FR", "NL", "PL", "BR", "IN", "SG", "PK", "NG", "MX"], rejects: [], checkedAt: "2026-12-19", sources: ["https://stripe.com/atlas"] },
  // US-only, UK-only or UK/EEA-only services (already verified as such): not available to companies outside those markets.
  mercury: { accepts: [], rejects: ALL_NON_EU, checkedAt: "2026-12-19", sources: [] },
  gusto: { accepts: [], rejects: ALL_NON_EU, checkedAt: "2026-12-19", sources: [] },
  bill: { accepts: [], rejects: ALL_NON_EU, checkedAt: "2026-12-19", sources: [] },
  kick: { accepts: [], rejects: ALL_NON_EU, checkedAt: "2026-12-19", sources: [] },
  sage: { accepts: [], rejects: ALL_NON_EU, checkedAt: "2026-12-19", sources: [] },
  soldo: { accepts: [], rejects: ALL_NON_EU, checkedAt: "2026-12-19", sources: [] },
};

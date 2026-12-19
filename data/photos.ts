import type { NeedId } from "@/data/types";

/** Royalty-free photos (Pexels License: free for commercial use, no attribution required). */
export interface Photo { src: string; alt: { en: string; de: string }; source: string }

const px = (id: number) => `https://www.pexels.com/photo/${id}/`;

export const STEP_PHOTOS = {
  formation: { src: "/images/steps/formation.webp", alt: { en: "Founders signing company registration papers at a desk", de: "Gründer unterschreiben Gründungsunterlagen am Schreibtisch" }, source: px(36729672) },
  banking: { src: "/images/steps/banking.webp", alt: { en: "Business owner with a payment card and phone, opening an online account", de: "Unternehmerin mit Karte und Smartphone eröffnet ein Online-Konto" }, source: px(22046261) },
  payments: { src: "/images/steps/payments.webp", alt: { en: "Smiling freelancer with coffee at her laptop", de: "Lächelnde Freelancerin mit Kaffee am Laptop" }, source: px(6392973) },
  accounting: { src: "/images/steps/accounting.webp", alt: { en: "Woman doing the books with a calculator and laptop", de: "Frau macht die Buchhaltung mit Rechner und Laptop" }, source: px(8297080) },
  hiring: { src: "/images/steps/hiring.webp", alt: { en: "Woman with a headset on a video call from home", de: "Frau mit Headset im Videocall von zu Hause" }, source: px(7690315) },
  logistics: { src: "/images/steps/logistics.webp", alt: { en: "Online seller packing orders next to his laptop", de: "Online-Händler verpackt Bestellungen neben dem Laptop" }, source: px(7289725) },
  crm: { src: "/images/steps/crm.webp", alt: { en: "Smiling sales rep with a headset at his laptop", de: "Lächelnder Vertriebsmitarbeiter mit Headset am Laptop" }, source: px(7504886) },
  marketing: { src: "/images/steps/marketing.webp", alt: { en: "Two people planning a social media campaign", de: "Zwei Personen planen eine Social-Media-Kampagne" }, source: px(6016365) },
  website: { src: "/images/steps/website.webp", alt: { en: "Founder building a website on his laptop", de: "Gründer baut eine Website am Laptop" }, source: px(35184837) },
  productivity: { src: "/images/steps/productivity.webp", alt: { en: "Two colleagues planning work with sticky notes", de: "Zwei Kollegen planen Aufgaben mit Haftnotizen" }, source: px(8279233) },
} satisfies Record<string, Photo>;

const ALIAS: Partial<Record<NeedId, keyof typeof STEP_PHOTOS>> = { leads: "crm", support: "crm", ai: "productivity", ecommerce: "logistics" };

export const photoFor = (need: NeedId): Photo => STEP_PHOTOS[(need in STEP_PHOTOS ? need : ALIAS[need] ?? "productivity") as keyof typeof STEP_PHOTOS];

export const HOW_PHOTOS = {
  describe: { src: "/images/steps/how-describe.webp", alt: { en: "Founder typing at his laptop", de: "Gründer tippt am Laptop" }, source: px(6326032) },
  answer: { src: "/images/steps/how-answer.webp", alt: { en: "Smiling woman answering questions on her laptop", de: "Lächelnde Frau beantwortet Fragen am Laptop" }, source: px(6953924) },
  score: { src: "/images/steps/how-score.webp", alt: { en: "Business owner comparing results on her laptop", de: "Unternehmerin vergleicht Ergebnisse am Laptop" }, source: px(8837201) },
  start: { src: "/images/steps/how-start.webp", alt: { en: "Handshake over a laptop after choosing a tool", de: "Handschlag über dem Laptop nach der Tool-Wahl" }, source: px(3760069) },
} satisfies Record<string, Photo>;

/** Short status shown on the photo once a step is done. */
export const STATUS: Record<NeedId, { en: string; de: string }> = {
  formation: { en: "Company formed", de: "Firma gegründet" },
  banking: { en: "Account opened", de: "Konto eröffnet" },
  payments: { en: "Payments live", de: "Zahlungen aktiv" },
  accounting: { en: "Books set up", de: "Buchhaltung steht" },
  hiring: { en: "Team hired", de: "Team eingestellt" },
  logistics: { en: "Orders shipping", de: "Versand läuft" },
  leads: { en: "Leads coming in", de: "Leads kommen rein" },
  crm: { en: "Pipeline organised", de: "Pipeline geordnet" },
  marketing: { en: "Campaign live", de: "Kampagne live" },
  ai: { en: "Work automated", de: "Arbeit automatisiert" },
  support: { en: "Support under control", de: "Support im Griff" },
  ecommerce: { en: "Store open", de: "Shop eröffnet" },
  website: { en: "Site live", de: "Website online" },
  productivity: { en: "Team in sync", de: "Team im Takt" },
};

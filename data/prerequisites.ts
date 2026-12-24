/**
 * Tools that need something in place before you can sign up, and the partner tool that
 * provides it. Rendered as a callout on the tool page (EN + DE) so readers who hit the
 * requirement get a next step. Prices must match the partner's verified profile.
 */
export interface Prerequisite {
  /** Partner tool that solves the requirement. */
  tool: string;
  en: { need: string; offer: string; cta: string; question: string; questionLabel: string };
  de: { need: string; offer: string; cta: string; question: string; questionLabel: string };
}

export const prerequisites: Record<string, Prerequisite> = {
  mercury: {
    tool: "firstbase",
    en: {
      need: "Mercury only opens accounts for companies formed in the US.",
      offer: "No US company yet? Firstbase forms a Delaware or Wyoming LLC or C-Corp online from $99 one-time, including the EIN, for founders in 190+ countries.",
      cta: "Form your US company with Firstbase →",
      question: "/questions/how-much-does-firstbase-cost",
      questionLabel: "What Firstbase costs per year",
    },
    de: {
      need: "Mercury eröffnet Konten nur für in den USA gegründete Gesellschaften.",
      offer: "Noch keine US-Gesellschaft? Firstbase gründet online eine LLC oder C-Corp in Delaware oder Wyoming ab 99 $ einmalig, inklusive EIN, für Gründer aus über 190 Ländern.",
      cta: "US-Gesellschaft mit Firstbase gründen →",
      question: "/de/fragen/was-kostet-firstbase",
      questionLabel: "Was Firstbase pro Jahr kostet",
    },
  },
};

export const prerequisiteFor = (slug: string) => prerequisites[slug];

import { guides, type Guide } from "@/data/guides";
import { awardsFor, listYear, rankGuide } from "@/lib/guides";
import { site } from "@/lib/site";

/**
 * Award badges that listed tools can show on their own site. Each badge is exactly one of the
 * awards on a buyer's guide (Tool Match Score, no commission input), so anyone can check it.
 */
export interface BadgeAward {
  id: string;
  label: string;
  /** What the guide ranks, e.g. "Cold email software for B2B outreach". */
  topic: string;
  year?: number;
  guide: Guide;
  toolSlug: string;
  toolName: string;
}

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const topicOf = (g: Guide) => { const t = g.h1.replace(/^Best\s+/i, ""); return t.charAt(0).toUpperCase() + t.slice(1); };

let cache: BadgeAward[] | undefined;
export function badgeAwards(): BadgeAward[] {
  cache ??= guides.flatMap((g) => awardsFor(rankGuide(g)).map((a) => ({
    id: `${g.slug}-${slugify(a.label)}`, label: a.label, topic: topicOf(g), year: listYear(g.reviewedAt), guide: g,
    toolSlug: a.match.tool.slug, toolName: a.match.tool.name,
  })));
  return cache;
}
export const getBadge = (id: string) => badgeAwards().find((b) => b.id === id);

export const badgeImageUrl = (id: string) => `${site.url}/badges/${id}.svg`;
export const badgeAlt = (b: BadgeAward) => `${b.label}: ${b.topic}${b.year ? ` ${b.year}` : ""}, YourGrowthTools`;
export function badgeEmbed(b: BadgeAward): string {
  return `<a href="${site.url}/best/${b.guide.slug}" target="_blank" rel="noopener"><img src="${badgeImageUrl(b.id)}" alt="${badgeAlt(b)}" width="260" height="84" /></a>`;
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
/** Splits text into at most two lines of about `max` characters. */
function wrap(text: string, max: number): string[] {
  const words = text.split(" ");
  const lines = [""];
  for (const w of words) {
    const cur = lines[lines.length - 1];
    if (!cur) lines[lines.length - 1] = w;
    else if ((cur + " " + w).length <= max) lines[lines.length - 1] = cur + " " + w;
    else if (lines.length < 2) lines.push(w);
    else { lines[1] = lines[1].length + w.length + 1 > max ? lines[1].replace(/\s*\S*$/, "") + "…" : lines[1] + " " + w; break; }
  }
  return lines;
}

const MARK = `<svg x="12" y="16" width="52" height="52" viewBox="45 52 470 470"><path d="M136 424 78 480" stroke="#9fff0e" stroke-width="27" stroke-linecap="round"/><circle cx="190" cy="370" r="84" fill="#9fff0e"/><rect x="218" y="188" width="167" height="264" rx="83" fill="#2eb426"/><path d="M330 452V163a83 83 0 0 1 166 0v229a60 60 0 0 1-60 60z" fill="#ffffff"/></svg>`;

/** 260×84 badge. Without an award (no longer held) it shows a neutral "Listed on" badge, so no embedded image ever breaks. */
export function badgeSvg(b: BadgeAward | undefined): string {
  const top = b ? `YourGrowthTools${b.year ? ` · ${b.year}` : ""}` : "LISTED ON";
  const head = b ? b.label.toUpperCase() : "YourGrowthTools";
  // Long labels are condensed to fit the 176px text column.
  const fit = head.length > 21 ? ` textLength="176" lengthAdjust="spacingAndGlyphs"` : "";
  const lines = b ? wrap(b.topic, 30) : ["Business tools compared"];
  const body = lines.map((l, i) => `<text x="74" y="${b ? 52 + i * 15 : 56}" font-size="12" fill="#c9d4e3">${esc(l)}</text>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="260" height="84" viewBox="0 0 260 84" role="img" aria-label="${esc(b ? badgeAlt(b) : "Listed on YourGrowthTools")}">` +
    `<rect width="260" height="84" rx="12" fill="#182033"/><rect x="0.5" y="0.5" width="259" height="83" rx="11.5" fill="none" stroke="#cff54a" stroke-opacity="0.55"/>` +
    MARK +
    `<g font-family="Inter, Segoe UI, Helvetica, Arial, sans-serif"><text x="74" y="21" font-size="10.5" font-weight="700" fill="#cff54a" letter-spacing="0.4">${esc(top)}</text>` +
    `<text x="74" y="37" font-size="13" font-weight="800" fill="#ffffff"${fit}>${esc(head)}</text>${body}</g></svg>`;
}

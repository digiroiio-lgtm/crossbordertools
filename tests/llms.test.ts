import { describe, expect, it } from "vitest";
import { GET as llms } from "@/app/llms.txt/route";
import { GET as llmsFull } from "@/app/llms-full.txt/route";
import { sitemapEntries } from "@/lib/sitemap-entries";
import { tools } from "@/data/tools";
import { site } from "@/lib/site";

describe("llms.txt and llms-full.txt", () => {
  it("llms.txt only links to indexable pages and points to llms-full.txt", async () => {
    const text = await llms().text();
    const indexed = new Set(sitemapEntries().map((e) => e.url));
    const links = [...text.matchAll(/\]\((https:[^)]+)\)/g)].map((m) => m[1]);
    expect(links.length).toBeGreaterThan(300);
    // The finder pages are tools, not content, so they are linked but kept out of the sitemap.
    const tools = new Set([`${site.url}/find`, `${site.url}/de/finder`]);
    expect(links.filter((l) => !indexed.has(l) && !tools.has(l))).toEqual([]);
    expect(text).toContain(`${site.url}/llms-full.txt`);
    expect(text).toContain("## Deutsch");
  });

  it("llms-full.txt covers every tool and never leaks commission data", async () => {
    const text = await llmsFull().text();
    for (const t of tools) expect(text).toContain(`${site.url}/tools/${t.slug}`);
    expect(text).not.toMatch(/commission: |CPA|RevShare|undefined|\[object/);
  });
});

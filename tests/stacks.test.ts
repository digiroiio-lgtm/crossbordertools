import { describe, expect, it } from "vitest";
import { FEATURED_STACKS } from "@/data/stacks";
import { getPlaybook } from "@/data/playbooks";
import { PLAYBOOKS_DE } from "@/data/de/playbooks";
import { stackCards } from "@/lib/stacks";
import { rankPlaybook } from "@/lib/playbooks";

describe("homepage stack cards", () => {
  it("point at real playbooks with a German version", () => {
    expect(new Set(FEATURED_STACKS.map((s) => s.id)).size).toBe(FEATURED_STACKS.length);
    for (const s of FEATURED_STACKS) {
      expect(getPlaybook(s.playbook), s.id).toBeTruthy();
      expect(PLAYBOOKS_DE[s.playbook], s.id).toBeTruthy();
    }
    expect(stackCards("en")).toHaveLength(FEATURED_STACKS.length);
    expect(stackCards("de")).toHaveLength(FEATURED_STACKS.length);
  });

  it("compute counts and logos from the playbook data, never from copy", () => {
    for (const c of stackCards("en")) {
      const pb = getPlaybook(FEATURED_STACKS.find((s) => s.id === c.id)!.playbook)!;
      expect(c.steps).toBe(pb.steps.length);
      expect(c.toolCount).toBe(new Set(pb.steps.flatMap((s) => s.tools)).size);
      const picks = rankPlaybook(pb).filter((r) => !r.step.optional).map((r) => r.ranked[0]?.tool.slug);
      for (const l of c.logos) expect(picks, c.id).toContain(l.slug);
      expect(`${c.title} ${c.text}`).not.toMatch(/\b\d+\b/);
    }
  });
});

import { describe, expect, it } from "vitest";
import { tools } from "@/data/tools";
import { hasDe, toolHrefDe } from "@/lib/tool-de";

describe("German tool links", () => {
  it("fall back to the English page when there is no German one", () => {
    expect(toolHrefDe("stripe")).toBe(hasDe("stripe") ? "/de/tools/stripe" : "/tools/stripe");
    for (const t of tools) if (!hasDe(t.slug)) expect(toolHrefDe(t.slug)).toBe(`/tools/${t.slug}`);
  });
});

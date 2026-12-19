import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { applyDubStates } from "../scripts/dub-sync";

const src = readFileSync("data/partner-tools.ts", "utf8");
const block = (s: string, slug: string) => {
  const i = s.indexOf(`"slug": "${slug}"`);
  return s.slice(i, s.indexOf("\n }", i));
};

describe("dub-sync", () => {
  it("approves an enrolled Dub tool and sets its link", () => {
    const { out, report } = applyDubStates(src, [{ name: "Framer", state: "enrolled", link: "https://framer.link/ygt" }]);
    expect(report).toHaveLength(1);
    expect(block(out, "framer")).toContain(`"status": "approved"`);
    expect(block(out, "framer")).toContain(`"affiliateUrl": "https://framer.link/ygt"`);
  });

  it("maps differing names (Cal.com -> cal-com) and marks pending", () => {
    const { out } = applyDubStates(src, [{ name: "Cal.com", state: "pending" }]);
    expect(block(out, "cal-com")).toContain(`"status": "pending"`);
  });

  it("skips an enrolled program without a link and never touches non-Dub tools", () => {
    const { out, errors, unmatched } = applyDubStates(src, [
      { name: "beehiiv", state: "enrolled" },
      { name: "Joiin", state: "enrolled", link: "https://example.com" },
    ]);
    expect(errors[0]).toMatch(/beehiiv/);
    expect(unmatched[0]).toMatch(/Joiin/);
    expect(out).toBe(src);
  });
});

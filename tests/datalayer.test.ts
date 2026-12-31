import { describe, expect, it } from "vitest";
import { pageType } from "@/lib/datalayer";

describe("GA4 page types", () => {
  it("maps paths in every language to the same page type", () => {
    expect(pageType("/tools/doola")).toBe("tool");
    expect(pageType("/de/tools/doola")).toBe("tool");
    expect(pageType("/es/herramientas/doola")).toBe("tool");
    expect(pageType("/best/sales-tax-software")).toBe("guide");
    expect(pageType("/de/beste/hr-software")).toBe("guide");
    expect(pageType("/compare/a-vs-b")).toBe("compare");
    expect(pageType("/de/vergleich/a-vs-b")).toBe("compare");
    expect(pageType("/alternatives/wix")).toBe("alternatives");
    expect(pageType("/")).toBe("home");
    expect(pageType("/de")).toBe("home");
  });
});

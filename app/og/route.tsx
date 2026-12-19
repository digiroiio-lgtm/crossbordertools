import { ImageResponse } from "next/og";

export const runtime = "edge";

const MARK = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="45 52 470 470"><path d="M136 424 78 480" stroke="#9fff0e" stroke-width="27" stroke-linecap="round"/><circle cx="190" cy="370" r="84" fill="#9fff0e"/><rect x="218" y="188" width="167" height="264" rx="83" fill="#2eb426"/><path d="M330 452V163a83 83 0 0 1 166 0v229a60 60 0 0 1-60 60z" fill="#ffffff"/></svg>`;
const MARK_SRC = `data:image/svg+xml;base64,${btoa(MARK)}`;

/** Share image for every page: /og?t=<title>&k=<page type>&l=<en|de>. Built from the page's own title. */
export function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  const title = (q.get("t") || "YourGrowthTools").slice(0, 110);
  const kicker = (q.get("k") || "").slice(0, 40);
  const de = q.get("l") === "de";
  const size = title.length > 70 ? 54 : title.length > 45 ? 64 : 76;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", background: "linear-gradient(135deg, #182033 0%, #232a3a 60%, #1b4f7a 100%)", color: "#fff" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <img src={MARK_SRC} width={64} height={64} alt="" />
          <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -0.5 }}>YourGrowthTools</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          {kicker && <div style={{ display: "flex", alignSelf: "flex-start", fontSize: 26, fontWeight: 700, color: "#182033", background: "#cff54a", borderRadius: 999, padding: "8px 22px" }}>{kicker}</div>}
          <div style={{ fontSize: size, fontWeight: 800, lineHeight: 1.1, letterSpacing: -1.5 }}>{title}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#9fb4cc" }}>
          <div>{de ? "Unabhängig verglichen · geprüfte Preise" : "Independent comparisons · verified pricing"}</div>
          <div>{de ? "yourgrowthtools.com/de" : "yourgrowthtools.com"}</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, headers: { "Cache-Control": "public, max-age=86400, s-maxage=31536000, immutable" } },
  );
}

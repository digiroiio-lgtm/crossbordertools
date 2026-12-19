import type { Metadata } from "next";
import Link from "next/link";
import { seo } from "@/lib/seo/meta";
import { JsonLd } from "@/components/seo/JsonLd";
import { CopyCode } from "@/components/CopyCode";
import { badgeAlt, badgeAwards, badgeEmbed } from "@/lib/badges";
import { guides } from "@/data/guides";

export const metadata: Metadata = seo("en", {
  title: "Award Badges for Tools Ranked in Our Guides",
  description: "Badges for software that won an award in a YourGrowthTools buyer's guide, with embed code. Awards follow the Tool Match Score; commission plays no part.",
  robots: { index: false, follow: true },
});

export default function BadgesPage() {
  const awards = badgeAwards();
  return (
    <div className="container-page py-12">
      <JsonLd locale="en" path="/badges" crumbs={[{ name: "For software partners", path: "/partners" }, { name: "Award badges", path: "/badges" }]} />
      <h1 className="text-3xl font-extrabold">Award badges</h1>
      <p className="mt-4 max-w-3xl text-slate-700">
        Each of our buyer&apos;s guides gives up to four awards: best overall, best for startups, best value and best for global businesses.
        They come from the same 100-point Tool Match Score as the guide itself, with prices and country rules checked on official sites.
        Affiliate commission is never an input, and no one can pay for an award.
      </p>
      <p className="mt-3 max-w-3xl text-slate-700">
        If your product won an award, you can show the badge on your website: copy the code under it. The badge links to the guide, so visitors can see the full ranking.
        Awards are reviewed when a guide is updated; if an award moves to another tool, the badge automatically changes to a neutral &ldquo;Listed on YourGrowthTools&rdquo; badge.
      </p>
      {guides.map((g) => {
        const list = awards.filter((a) => a.guide.slug === g.slug);
        if (!list.length) return null;
        return (
          <section key={g.slug} className="mt-12">
            <h2 className="text-xl font-bold"><Link className="hover:underline" href={`/best/${g.slug}`}>{g.h1}</Link></h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {list.map((a) => (
                <div key={a.id} id={a.id} className="card">
                  <p className="text-sm text-slate-600">{a.label}: <Link className="font-semibold text-slate-900 hover:underline" href={`/tools/${a.toolSlug}`}>{a.toolName}</Link></p>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="mt-3" src={`/badges/${a.id}.svg`} alt={badgeAlt(a)} width={260} height={84} />
                  <CopyCode code={badgeEmbed(a)} />
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

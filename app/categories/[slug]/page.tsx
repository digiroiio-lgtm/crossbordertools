import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, getCategory } from "@/data/categories";
import { toolsInCategory } from "@/data/tools";
import { AffiliateButton } from "@/components/AffiliateButton";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => categories.filter((c) => toolsInCategory(c.slug).length).map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCategory((await params).slug);
  if (!c) return {};
  return { title: `Best ${c.name} tools compared`, description: c.description };
}

export default async function CategoryPage({ params }: Props) {
  const category = getCategory((await params).slug);
  if (!category) notFound();
  const list = toolsInCategory(category.slug);
  return (
    <div className="container-page py-12">
      <nav className="text-sm text-slate-500"><Link href="/tools" className="hover:text-ink">Tools</Link> / {category.name}</nav>
      <h1 className="mt-4 text-3xl font-extrabold">Best {category.name} tools</h1>
      <p className="mt-3 max-w-2xl text-slate-600">{category.description}</p>
      <div className="mt-10 overflow-x-auto rounded-2xl border border-slate-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500">
            <tr><th className="p-4">Tool</th><th className="p-4">Best for</th><th className="p-4"></th></tr>
          </thead>
          <tbody>
            {list.map((t) => (
              <tr key={t.slug} className="border-t border-slate-100 align-top">
                <td className="p-4"><Link href={`/tools/${t.slug}`} className="font-semibold hover:text-brand-700">{t.name}</Link><p className="mt-1 text-slate-500">{t.tagline}</p></td>
                <td className="p-4 text-slate-600">{t.bestFor.join(" · ")}</td>
                <td className="p-4 text-right"><AffiliateButton tool={t} source={`cat-${category.slug}`} label="Visit" className="btn-secondary !py-2" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

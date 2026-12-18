import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `Business Tools Compared & Matched to You | ${site.name}`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { siteName: site.name, type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="sticky top-0 z-20 border-b border-slate-100 bg-white/90 backdrop-blur">
          <nav className="container-page flex h-16 items-center justify-between">
            <Link href="/" className="text-lg font-extrabold tracking-tight">
              YourGrowth<span className="text-brand-600">Tools</span>
            </Link>
            <div className="flex items-center gap-5 text-sm font-medium text-slate-600">
              <Link href="/tools" className="hidden hover:text-ink sm:inline">Tools</Link>
              <Link href="/best" className="hidden hover:text-ink sm:inline">Best tools</Link>
              <Link href="/resources" className="hidden hover:text-ink sm:inline">Resources</Link>
                            <Link href="/find" className="btn-primary !px-4 !py-2"><span className="sm:hidden">Find Tools</span><span className="hidden sm:inline">Find My Tools</span></Link>
            </div>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="mt-24 border-t border-slate-100 py-10 text-sm text-slate-500">
          <div className="container-page flex flex-col justify-between gap-4 sm:flex-row">
            <p>© {new Date().getFullYear()} {site.name}. {site.tagline}</p>
            <div className="flex gap-5">
              <Link href="/tools" className="hover:text-ink">All tools</Link>
              <Link href="/calculators" className="hover:text-ink">Calculators</Link>
              <Link href="/compare" className="hover:text-ink">Comparisons</Link>
              <Link href="/best" className="hover:text-ink">Best tools</Link>
              <Link href="/alternatives" className="hover:text-ink">Alternatives</Link>
              <Link href="/questions" className="hover:text-ink">Questions</Link>
              <Link href="/resources" className="hover:text-ink">Resources</Link>
              <Link href="/about" className="hover:text-ink">About</Link>
              <Link href="/contact" className="hover:text-ink">Contact</Link>
            </div>
          </div>
          <div className="container-page mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs">
            <Link href="/terms" className="hover:text-ink">Terms of use</Link>
            <Link href="/privacy" className="hover:text-ink">Privacy policy</Link>
            <Link href="/cookies" className="hover:text-ink">Cookie policy</Link>
            <Link href="/disclosure" className="hover:text-ink">Affiliate disclosure</Link>
            {site.legal.entity && <span>Operated by {site.legal.entity}</span>}
          </div>
        </footer>
      </body>
    </html>
  );
}

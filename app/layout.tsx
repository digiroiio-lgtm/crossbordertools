import type { Metadata } from "next";
import Link from "next/link";
import { Manrope } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

const manrope = Manrope({ subsets: ["latin", "latin-ext"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `Business Tools Compared & Matched to You | ${site.name}`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { siteName: site.name, type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={manrope.variable}>
      <body>
        <header className="sticky top-0 z-20 border-b border-white/10 bg-navy-800/95 text-white backdrop-blur">
          <nav className="container-page flex h-16 items-center justify-between">
            <Link href="/" className="text-lg font-extrabold tracking-tight text-white">
              YourGrowth<span className="text-brand-400">Tools</span>
            </Link>
            <div className="flex items-center gap-6 text-sm font-semibold text-slate-200">
              <Link href="/tools" className="hidden transition hover:text-white sm:inline">Tools</Link>
              <Link href="/best" className="hidden transition hover:text-white sm:inline">Best tools</Link>
              <Link href="/resources" className="hidden transition hover:text-white sm:inline">Resources</Link>
              <Link href="/find" className="btn-primary !px-4 !py-2"><span className="sm:hidden">Find Tools</span><span className="hidden sm:inline">Find My Tools</span></Link>
            </div>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="mt-24 bg-navy-900 text-sm text-slate-300">
          <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <Link href="/" className="text-lg font-extrabold tracking-tight text-white">YourGrowth<span className="text-brand-400">Tools</span></Link>
              <p className="mt-3 max-w-xs leading-relaxed text-slate-400">{site.tagline}</p>
              <Link href="/find" className="btn-primary mt-5 !py-2">Find My Tools</Link>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Explore</p>
              <ul className="mt-4 space-y-3">
                <li><Link href="/tools" className="transition hover:text-white">All tools</Link></li>
                <li><Link href="/best" className="transition hover:text-white">Best tools</Link></li>
                <li><Link href="/compare" className="transition hover:text-white">Comparisons</Link></li>
                <li><Link href="/alternatives" className="transition hover:text-white">Alternatives</Link></li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Resources</p>
              <ul className="mt-4 space-y-3">
                <li><Link href="/resources" className="transition hover:text-white">Resources</Link></li>
                <li><Link href="/questions" className="transition hover:text-white">Questions</Link></li>
                <li><Link href="/calculators" className="transition hover:text-white">Calculators</Link></li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Company</p>
              <ul className="mt-4 space-y-3">
                <li><Link href="/about" className="transition hover:text-white">About</Link></li>
                <li><Link href="/contact" className="transition hover:text-white">Contact</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10">
            <div className="container-page flex flex-col gap-3 py-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
              <p>© {new Date().getFullYear()} {site.name}{site.legal.entity ? ` · Operated by ${site.legal.entity}` : ""}</p>
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                <Link href="/terms" className="transition hover:text-white">Terms of use</Link>
                <Link href="/privacy" className="transition hover:text-white">Privacy policy</Link>
                <Link href="/cookies" className="transition hover:text-white">Cookie policy</Link>
                <Link href="/disclosure" className="transition hover:text-white">Affiliate disclosure</Link>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}

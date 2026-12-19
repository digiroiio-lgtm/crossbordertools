import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { Manrope } from "next/font/google";
import "../globals.css";
import { site } from "@/lib/site";
import { Consent } from "@/components/Consent";
import { GOOGLE_TAG_HEAD, GTM_ID } from "@/lib/google-tag";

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
      <head>
        <script dangerouslySetInnerHTML={{ __html: GOOGLE_TAG_HEAD }} />
        <script async src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} />
      </head>
      <body>
        <SiteHeader locale="en" />
        <main>{children}</main>
        <SiteFooter locale="en" />
        <Consent locale="en" />
      </body>
    </html>
  );
}

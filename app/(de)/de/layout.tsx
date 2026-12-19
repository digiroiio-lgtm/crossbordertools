import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "../../globals.css";
import { site } from "@/lib/site";
import { Consent } from "@/components/Consent";
import { GOOGLE_TAG_HEAD, GTM_ID } from "@/lib/google-tag";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

const manrope = Manrope({ subsets: ["latin", "latin-ext"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `Business-Software im Vergleich | ${site.name}`, template: `%s | ${site.name}` },
  description: "Business-Software unabhängig verglichen: Geschäftskonten, Zahlungen, Rechnungen, E-Mail-Marketing und mehr, mit geprüften Preisen und Länderregeln.",
  openGraph: { siteName: site.name, type: "website", locale: "de_DE" },
};

export default function GermanLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={manrope.variable}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: GOOGLE_TAG_HEAD }} />
        <script async src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} />
      </head>
      <body>
        <SiteHeader locale="de" />
        <main>{children}</main>
        <SiteFooter locale="de" />
        <Consent locale="de" />
      </body>
    </html>
  );
}

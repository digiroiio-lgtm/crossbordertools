import type { Metadata } from "next";
import { siteMeta } from "@/lib/seo/meta";
import { Manrope } from "next/font/google";
import "../../globals.css";
import { site } from "@/lib/site";
import { Consent } from "@/components/Consent";
import { TrackClicks } from "@/components/TrackClicks";
import { GOOGLE_TAG_HEAD, GTM_ID } from "@/lib/google-tag";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

const manrope = Manrope({ subsets: ["latin", "latin-ext"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = siteMeta("es");

export default function SpanishLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={manrope.variable}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: GOOGLE_TAG_HEAD }} />
        <script async src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} />
      </head>
      <body>
        <SiteHeader locale="es" />
        <main>{children}</main>
        <SiteFooter locale="es" />
        <Consent locale="es" />
        <TrackClicks />
      </body>
    </html>
  );
}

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

export const metadata: Metadata = siteMeta("de");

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
        <TrackClicks />
      </body>
    </html>
  );
}

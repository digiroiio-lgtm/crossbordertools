import Link from "next/link";
import { Logo } from "@/components/Logo";
import { site } from "@/lib/site";
import { ConsentSettingsButton } from "@/components/Consent";

export type Locale = "en" | "de" | "es";

const T = {
  en: {
    home: "/", find: "/find", findShort: "Find Tools", findLong: "Find My Tools",
    nav: [["/playbooks", "Playbooks"], ["/best", "Best tools"], ["/tools", "Tools"], ["/resources", "Resources"]],
    cols: [
      ["Explore", [["/playbooks", "Playbooks"], ["/tools", "All tools"], ["/best", "Best tools"], ["/compare", "Comparisons"], ["/alternatives", "Alternatives"]]],
      ["Resources", [["/resources", "Resources"], ["/questions", "Questions"], ["/business-accounts", "Accounts by country"], ["/calculators", "Calculators"], ["/mcp", "MCP servers for AI"]]],
      ["Company", [["/about", "About"], ["/partners", "For partners"], ["/contact", "Contact"]]],
    ],
    legal: [["/terms", "Terms of use"], ["/privacy", "Privacy policy"], ["/cookies", "Cookie policy"], ["/disclosure", "Affiliate disclosure"]],
    tagline: site.tagline, operated: "Operated by", langs: [["/de", "de", "Deutsch"], ["/es", "es", "Español"]],
  },
  de: {
    home: "/de", find: "/de/finder", findShort: "Tool-Finder", findLong: "Tool-Finder",
    nav: [["/de/plaene", "Pläne"], ["/de/beste", "Die besten Tools"], ["/de/tools", "Alle Tools"], ["/de/rechner/geschaeftskonto-pruefen", "Konto-Check"]],
    cols: [
      ["Ratgeber", [["/de/plaene", "Pläne für Ihre Situation"], ["/de/beste", "Alle Ratgeber"], ["/de/vergleich", "Vergleiche"], ["/de/alternativen", "Alternativen"], ["/de/fragen", "Fragen"]]],
      ["Tools", [["/de/tools", "Alle Tools"], ["/de/tool-stack", "Tool-Stack finden"], ["/de/rechner", "Rechner"], ["/de/rechner/geschaeftskonto-pruefen", "Geschäftskonto-Check"], ["/de/geschaeftskonten", "Konten nach Land"], ["/de/mcp", "MCP-Server für KI"], ["/de/ressourcen", "Ressourcen"]]],
      ["Unternehmen", [["/de/ueber-uns", "Über uns"], ["/de/kontakt", "Kontakt"], ["/de/methodik", "So bewerten wir"]]],
    ],
    legal: [["/de/nutzungsbedingungen", "Nutzungsbedingungen"], ["/de/datenschutz", "Datenschutz"], ["/de/cookies", "Cookies"], ["/de/affiliate-hinweis", "Affiliate-Hinweis"]],
    tagline: "Business-Software verglichen und passend für Sie ausgewählt.", operated: "Betrieben von", langs: [["/", "en", "English"], ["/es", "es", "Español"]],
  },
  es: {
    home: "/es", find: "/find", findShort: "Buscar", findLong: "Buscar herramientas",
    nav: [["/es/mejores", "Mejores herramientas"], ["/es/cuentas-empresa", "Cuentas por país"], ["/es/sobre-nosotros", "Sobre nosotros"]],
    cols: [
      ["Guías", [["/es/mejores", "Todas las guías"], ["/es/mejores/software-de-facturacion", "Software de facturación"], ["/es/mejores/recibir-pagos-internacionales", "Recibir pagos internacionales"], ["/es/mejores/pagar-contratistas-internacionales", "Pagar a contratistas"]]],
      ["Cuentas", [["/es/cuentas-empresa", "Cuentas por país"], ["/es/cuentas-empresa/espana", "Cuentas para empresas en España"], ["/es/cuentas-empresa/mexico", "Cuentas para empresas en México"], ["/es/comparar/airwallex-vs-wise", "Airwallex vs Wise"]]],
      ["Empresa", [["/es/sobre-nosotros", "Sobre nosotros"], ["/es/aviso-de-afiliados", "Aviso de afiliados"], ["/contact", "Contacto (en inglés)"]]],
    ],
    legal: [["/es/terminos", "Términos de uso"], ["/es/privacidad", "Privacidad"], ["/es/cookies", "Cookies"], ["/es/aviso-de-afiliados", "Aviso de afiliados"]],
    tagline: "Software para empresas comparado y elegido para ti.", operated: "Operado por", langs: [["/", "en", "English"], ["/de", "de", "Deutsch"]],
  },
} as const;

export function SiteHeader({ locale }: { locale: Locale }) {
  const t = T[locale];
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 text-ink backdrop-blur">
      <nav className="mx-auto flex h-16 w-full max-w-[1432px] items-center justify-between gap-3 px-3 sm:h-20 sm:px-4">
        <Link href={t.home} aria-label="YourGrowthTools home" className="shrink-0"><Logo large /></Link>
        <div className="flex items-center gap-7 text-[15px] font-semibold text-slate-600">
          {t.nav.map(([href, label]) => <Link key={href} href={href} className="hidden whitespace-nowrap transition hover:text-brand-700 lg:inline">{label}</Link>)}
          <Link href={t.find} className="btn-primary whitespace-nowrap !px-3.5 !py-2 sm:!px-5 sm:!py-2.5"><span className="sm:hidden">{t.findShort}</span><span className="hidden sm:inline">{t.findLong}</span></Link>
        </div>
      </nav>
    </header>
  );
}

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = T[locale];
  return (
    <footer className="mt-24 bg-navy-900 text-sm text-slate-300">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href={t.home} aria-label="YourGrowthTools home"><Logo dark /></Link>
          <p className="mt-3 max-w-xs leading-relaxed text-slate-400">{t.tagline}</p>
          <Link href={t.find} className="btn-primary mt-5 !py-2">{t.findLong}</Link>
        </div>
        {t.cols.map(([title, links]) => (
          <div key={title}>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500">{title}</p>
            <ul className="mt-4 space-y-3">
              {links.map(([href, label]) => <li key={href}><Link href={href} className="transition hover:text-white">{label}</Link></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}{site.legal.entity ? ` · ${t.operated} ${site.legal.entity}` : ""}</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {t.legal.map(([href, label]) => <Link key={href} href={href} className="transition hover:text-white">{label}</Link>)}
            <a href={site.social.linkedin} target="_blank" rel="noopener me" className="transition hover:text-white">LinkedIn</a>
            <ConsentSettingsButton locale={locale} className="transition hover:text-white" />
            {t.langs.map(([href, lang, label]) => <Link key={href} href={href} hrefLang={lang} className="font-semibold text-slate-200 transition hover:text-white">🌐 {label}</Link>)}
          </div>
        </div>
      </div>
    </footer>
  );
}

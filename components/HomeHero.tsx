import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, Calculator, CircleCheck, Globe2, Landmark, Megaphone, Rocket, ShieldCheck, Sparkles, UsersRound } from "lucide-react";
import { SearchBox } from "@/components/match/SearchBox";
import { tools } from "@/data/tools";
import { comparisons } from "@/data/comparisons";
import { WEIGHTS } from "@/lib/match/score";

type Locale = "en" | "de";

const FLAGS = ["🇹🇷", "🇬🇧", "🇺🇸", "🇩🇪", "🇪🇺", "🇦🇪"];

/** Hero copy. Every number shown on the cards comes from the site's own data. */
const T = {
  en: {
    eyebrow: "Business tools, matched to you",
    h1: "The right business tool for exactly what you're trying to do.",
    sub: "Tell us what you're trying to get done. We name the one tool that does it, what to add next and which ones would turn you down.",
    links: [{ href: "/stack", label: "Build My Growth Stack" }, { href: "/tools", label: "Explore All Tools" }],
    ask: "What do you need help with?",
    find: "/find",
    needs: [
      { icon: Rocket, label: "Form a company", needs: "formation" },
      { icon: Landmark, label: "Open a business account", needs: "banking" },
      { icon: Globe2, label: "Get paid internationally", needs: "payments" },
      { icon: UsersRound, label: "Hire abroad", needs: "hiring" },
      { icon: Calculator, label: "Do the accounting", needs: "accounting" },
      { icon: Megaphone, label: "Find customers", needs: "leads" },
    ],
    trust: [
      { icon: BadgeCheck, text: "Prices checked on official sites" },
      { icon: ShieldCheck, text: "Commission never affects rankings" },
      { icon: Sparkles, text: "Free, no sign-up" },
    ],
    scoreTitle: "Tool Match Score",
    rows: { core: "Your core need", budget: "Your budget", market: "Your country & market", features: "Features you need", size: "Your team size", rest: "Integrations, setup, scale, support" },
    commission: "Commission",
    toolsChip: (n: number) => `${n} tools checked`,
    countries: "Country rules checked",
    cmp: (n: number) => `${n} head-to-head comparisons`,
    photoAlt: "A founder working on a laptop",
  },
  de: {
    eyebrow: "Business-Software, passend für Sie",
    h1: "Die richtige Business-Software für Ihr Unternehmen.",
    sub: "Sagen Sie uns, was Sie vorhaben. Wir nennen das passende Tool, was als Nächstes dazukommt und welche Anbieter Sie ablehnen würden.",
    links: [{ href: "/de/rechner/geschaeftskonto-pruefen", label: "Geschäftskonto-Check" }, { href: "/de/beste", label: "Alle Ratgeber" }],
    ask: "Wobei brauchen Sie Hilfe?",
    find: "/de/finder",
    needs: [
      { icon: Rocket, label: "Firma gründen", needs: "formation" },
      { icon: Landmark, label: "Geschäftskonto eröffnen", needs: "banking" },
      { icon: Globe2, label: "Zahlungen aus dem Ausland", needs: "payments" },
      { icon: UsersRound, label: "Im Ausland einstellen", needs: "hiring" },
      { icon: Calculator, label: "Buchhaltung erledigen", needs: "accounting" },
      { icon: Megaphone, label: "Kunden gewinnen", needs: "leads" },
    ],
    trust: [
      { icon: BadgeCheck, text: "Preise auf offiziellen Websites geprüft" },
      { icon: ShieldCheck, text: "Provisionen beeinflussen das Ranking nie" },
      { icon: Sparkles, text: "Kostenlos, ohne Anmeldung" },
    ],
    scoreTitle: "Tool Match Score",
    rows: { core: "Ihr Kernbedarf", budget: "Ihr Budget", market: "Ihr Land & Markt", features: "Benötigte Funktionen", size: "Ihre Teamgröße", rest: "Integrationen, Support u. a." },
    commission: "Provision",
    toolsChip: (n: number) => `${n} Tools geprüft`,
    countries: "Länderregeln geprüft",
    cmp: (n: number) => `${n} direkte Vergleiche`,
    photoAlt: "Ein Gründer arbeitet am Laptop",
  },
} as const;

export function HomeHero({ locale = "en" }: { locale?: Locale }) {
  const t = T[locale];
  const rest = WEIGHTS.integrations + WEIGHTS.ease + WEIGHTS.scalability + WEIGHTS.reliability;
  const rows: [string, number][] = [
    [t.rows.core, WEIGHTS.core], [t.rows.budget, WEIGHTS.budget], [t.rows.market, WEIGHTS.market],
    [t.rows.features, WEIGHTS.features], [t.rows.size, WEIGHTS.size], [t.rows.rest, rest],
  ];
  const total = rows.reduce((a, [, w]) => a + w, 0);

  return (
    <section className="bg-slate-50 px-3 pb-6 pt-3 sm:px-4 sm:pt-4">
      <div className="mx-auto grid max-w-[1400px] gap-3 sm:gap-4 lg:grid-cols-[1.1fr_1fr]">
        {/* Left: promise, search and quick needs */}
        <div className="hero-dark relative overflow-hidden rounded-3xl px-5 py-10 text-white sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          <p className="text-xs font-bold uppercase tracking-widest text-lime-400 sm:text-sm">{t.eyebrow}</p>
          <h1 lang={locale} className="mt-4 max-w-2xl text-[2rem] font-extrabold leading-[1.05] tracking-tight sm:text-5xl xl:text-[3.4rem]">{t.h1}</h1>
          <p className="mt-5 max-w-xl text-base text-slate-200 sm:text-lg">{t.sub}</p>
          <div className="mt-8 max-w-2xl"><SearchBox onDark showPopular={false} locale={locale} /></div>

          <p className="mt-8 text-lg font-bold">{t.ask}</p>
          <ul className="mt-4 grid max-w-2xl grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
            {t.needs.map((n) => (
              <li key={n.needs}>
                <Link href={`${t.find}?needs=${n.needs}`} className="flex h-full flex-col items-start gap-2 rounded-2xl border border-white/15 bg-white/5 p-3.5 text-sm font-semibold leading-snug transition hover:border-lime-400 hover:bg-white/10 sm:p-4">
                  <n.icon aria-hidden className="h-5 w-5 text-lime-400" strokeWidth={1.75} />
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>

          <p className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {t.links.map((l) => <Link key={l.href} href={l.href} className="font-semibold text-white underline decoration-lime-400 underline-offset-4 hover:text-lime-300">{l.label} →</Link>)}
          </p>

          <ul className="mt-6 flex max-w-2xl flex-wrap gap-x-6 gap-y-2 text-sm text-slate-300">
            {t.trust.map((x) => <li key={x.text} className="flex items-center gap-2"><x.icon aria-hidden className="h-4 w-4 text-lime-400" strokeWidth={2} />{x.text}</li>)}
          </ul>
        </div>

        {/* Right: photo with the maths behind every recommendation.
            Photo: Unsplash, images.unsplash.com/photo-1603575448878-868a20723f5d (Unsplash License, free to use). */}
        <div className="relative overflow-hidden rounded-3xl bg-navy-900 pb-3 lg:min-h-[560px] lg:pb-0">
          <div className="relative h-72 sm:h-96 lg:absolute lg:inset-0 lg:h-auto">
            <Image src="/images/hero-founder.webp" alt={t.photoAlt} fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover object-[70%_30%] lg:object-[70%_center]" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent to-transparent lg:from-navy-950/60 lg:to-navy-950/10" />
          </div>

          <div className="relative z-10 mx-3 -mt-14 rounded-2xl bg-white/95 p-4 text-ink shadow-xl shadow-navy-950/20 backdrop-blur sm:mx-6 sm:p-5 lg:absolute lg:left-6 lg:top-6 lg:mx-0 lg:mt-0 lg:w-[19rem]">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-700">{t.scoreTitle}</p>
              <CircleCheck aria-hidden className="h-5 w-5 text-lime-500" strokeWidth={2.5} />
            </div>
            <ul className="mt-3 space-y-1.5 text-xs sm:text-[13px]">
              {rows.map(([label, w]) => (
                <li key={label} className="grid grid-cols-[1fr_auto] items-center gap-x-3">
                  <span className="truncate text-slate-600">{label}</span>
                  <span className="font-bold tabular-nums">{w}</span>
                  <span className="col-span-2 h-1 rounded-full bg-slate-100"><span className="block h-1 rounded-full bg-brand-500" style={{ width: `${(w / WEIGHTS.core) * 100}%` }} /></span>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-3">
              <span className="text-sm font-semibold text-slate-500">{t.commission} <span className="ml-1 rounded-full bg-lime-300 px-2 py-0.5 text-xs font-extrabold text-navy-950">0</span></span>
              <span className="text-2xl font-extrabold tabular-nums">{total}<span className="text-sm font-semibold text-slate-400">/100</span></span>
            </div>
          </div>

          <div className="relative z-10 mx-3 mt-3 flex flex-wrap gap-2 sm:mx-6 lg:absolute lg:bottom-6 lg:right-6 lg:mx-0 lg:mt-0 lg:max-w-[20rem] lg:flex-col lg:items-end">
            <span className="flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-sm font-semibold text-ink shadow-lg"><BadgeCheck aria-hidden className="h-4 w-4 text-brand-500" />{t.toolsChip(tools.length)}</span>
            <span className="flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-sm font-semibold text-ink shadow-lg"><span aria-hidden className="tracking-tighter">{FLAGS.join("")}</span>{t.countries}</span>
            <span className="hidden items-center gap-2 rounded-full bg-lime-400 px-3.5 py-2 text-sm font-bold text-navy-950 shadow-lg sm:flex">{t.cmp(comparisons.length)}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useForm, ValidationError } from "@formspree/react";
import { FORMSPREE_FORM_ID } from "@/lib/site";

const TOPICS = ["Correction to a page", "Software listing or partnership", "My personal data", "Something else"];

const TEXT = {
  en: {
    topics: TOPICS,
    thanks: "Thanks! Your message is on its way. We'll reply within two working days.",
    name: "Name", email: "Email", topic: "Topic", page: "Page link (optional)", message: "Message",
    privacyBefore: "We use your details only to reply. See our ", privacyLink: "privacy policy", privacyHref: "/privacy",
    sending: "Sending…", send: "Send message",
  },
  de: {
    topics: ["Korrektur einer Seite", "Software-Eintrag oder Partnerschaft", "Meine personenbezogenen Daten", "Sonstiges"],
    thanks: "Vielen Dank! Ihre Nachricht ist unterwegs. Wir antworten innerhalb von zwei Werktagen.",
    name: "Name", email: "E-Mail", topic: "Thema", page: "Link zur Seite (optional)", message: "Nachricht",
    privacyBefore: "Wir verwenden Ihre Angaben nur, um Ihnen zu antworten. Siehe unsere ", privacyLink: "Datenschutzerklärung", privacyHref: "/de/datenschutz",
    sending: "Wird gesendet…", send: "Nachricht senden",
  },
};

/** Contact form, sent through Formspree to the site owner's inbox. */
export function ContactForm({ locale = "en" }: { locale?: "en" | "de" }) {
  const [state, handleSubmit] = useForm(FORMSPREE_FORM_ID);
  const t = TEXT[locale];
  if (state.succeeded) {
    return <p className="rounded-2xl bg-brand-50 p-5 font-semibold text-brand-700">{t.thanks}</p>;
  }
  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-slate-200 p-5">
      <input type="hidden" name="_subject" value="New message from YourGrowthTools contact form" />
      {/* Honeypot: real visitors never see or fill this field. */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium">{t.name}
          <input name="name" autoComplete="name" maxLength={100} className="input mt-1" />
        </label>
        <label className="block text-sm font-medium">{t.email} <span className="text-red-600">*</span>
          <input type="email" name="email" required autoComplete="email" maxLength={254} className="input mt-1" />
          <ValidationError field="email" prefix={t.email} errors={state.errors} className="mt-1 block text-sm text-red-600" />
        </label>
      </div>
      <label className="block text-sm font-medium">{t.topic}
        <select name="topic" className="input mt-1" defaultValue={t.topics[0]}>
          {t.topics.map((x) => <option key={x}>{x}</option>)}
        </select>
      </label>
      <label className="block text-sm font-medium">{t.page}
        <input type="url" name="page" placeholder="https://www.yourgrowthtools.com/..." maxLength={300} className="input mt-1" />
      </label>
      <label className="block text-sm font-medium">{t.message} <span className="text-red-600">*</span>
        <textarea name="message" required rows={5} maxLength={5000} className="input mt-1" />
        <ValidationError field="message" prefix={t.message} errors={state.errors} className="mt-1 block text-sm text-red-600" />
      </label>
      <ValidationError errors={state.errors} className="block text-sm text-red-600" />
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-500">{t.privacyBefore}<a href={t.privacyHref} className="underline">{t.privacyLink}</a>.</p>
        <button type="submit" disabled={state.submitting} className="btn-primary">{state.submitting ? t.sending : t.send}</button>
      </div>
    </form>
  );
}

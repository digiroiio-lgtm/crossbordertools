"use client";

import { useForm, ValidationError } from "@formspree/react";
import { FORMSPREE_FORM_ID } from "@/lib/site";

const TOPICS = ["Correction to a page", "Software listing or partnership", "My personal data", "Something else"];

/** Contact form, sent through Formspree to the site owner's inbox. */
export function ContactForm() {
  const [state, handleSubmit] = useForm(FORMSPREE_FORM_ID);
  if (state.succeeded) {
    return <p className="rounded-2xl bg-brand-50 p-5 font-semibold text-brand-700">Thanks! Your message is on its way. We&apos;ll reply within two working days.</p>;
  }
  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-slate-200 p-5">
      <input type="hidden" name="_subject" value="New message from YourGrowthTools contact form" />
      {/* Honeypot: real visitors never see or fill this field. */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium">Name
          <input name="name" autoComplete="name" maxLength={100} className="input mt-1" />
        </label>
        <label className="block text-sm font-medium">Email <span className="text-red-600">*</span>
          <input type="email" name="email" required autoComplete="email" maxLength={254} className="input mt-1" />
          <ValidationError field="email" prefix="Email" errors={state.errors} className="mt-1 block text-sm text-red-600" />
        </label>
      </div>
      <label className="block text-sm font-medium">Topic
        <select name="topic" className="input mt-1" defaultValue={TOPICS[0]}>
          {TOPICS.map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>
      <label className="block text-sm font-medium">Page link (optional)
        <input type="url" name="page" placeholder="https://www.yourgrowthtools.com/..." maxLength={300} className="input mt-1" />
      </label>
      <label className="block text-sm font-medium">Message <span className="text-red-600">*</span>
        <textarea name="message" required rows={5} maxLength={5000} className="input mt-1" />
        <ValidationError field="message" prefix="Message" errors={state.errors} className="mt-1 block text-sm text-red-600" />
      </label>
      <ValidationError errors={state.errors} className="block text-sm text-red-600" />
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-500">We use your details only to reply. See our <a href="/privacy" className="underline">privacy policy</a>.</p>
        <button type="submit" disabled={state.submitting} className="btn-primary">{state.submitting ? "Sending…" : "Send message"}</button>
      </div>
    </form>
  );
}

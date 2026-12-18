import Link from "next/link";

export default function NichtGefunden() {
  return (
    <section className="container-page py-24 text-center">
      <p className="text-sm font-bold uppercase tracking-widest text-brand-700">404</p>
      <h1 className="mt-3 text-3xl font-extrabold">Diese Seite gibt es nicht</h1>
      <p className="mx-auto mt-3 max-w-md text-slate-600">Der Link ist vielleicht veraltet. Sehen Sie sich unsere Ratgeber an.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/de/beste" className="btn-primary">Zu den Ratgebern →</Link>
        <Link href="/de" className="btn-secondary">Startseite</Link>
      </div>
    </section>
  );
}

import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-page py-24 text-center">
      <p className="text-sm font-bold uppercase tracking-widest text-brand-700">404</p>
      <h1 className="mt-3 text-3xl font-extrabold">This page doesn&apos;t exist</h1>
      <p className="mx-auto mt-3 max-w-md text-slate-600">The link may be old. Try the tool finder or browse our guides.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/find" className="btn-primary">Find a tool →</Link>
        <Link href="/best" className="btn-secondary">Best tools guides</Link>
      </div>
    </section>
  );
}

import Link from "next/link";

export default function NoEncontrada() {
  return (
    <section className="container-page py-24 text-center">
      <p className="text-sm font-bold uppercase tracking-widest text-brand-700">404</p>
      <h1 className="mt-3 text-3xl font-extrabold">Esta página no existe</h1>
      <p className="mx-auto mt-3 max-w-md text-slate-600">Puede que el enlace esté desactualizado. Echa un vistazo a nuestras guías.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/es/mejores" className="btn-primary">Ver las guías →</Link>
        <Link href="/es" className="btn-secondary">Inicio</Link>
      </div>
    </section>
  );
}

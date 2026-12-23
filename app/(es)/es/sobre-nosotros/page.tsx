import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { site } from "@/lib/site";
import { tools } from "@/data/tools";
import { H2, LegalPage, Mail, Operator } from "@/components/legal/LegalPage";

export const metadata: Metadata = seo("es", {
  title: "Sobre nosotros y cómo trabajamos",
  description: "Quién está detrás de YourGrowthTools, cómo comprobamos cada precio y regla por país en páginas oficiales y cómo el Tool Match Score valora el software.",
  alternates: { canonical: "/es/sobre-nosotros" },
});

export default function SobreNosotros() {
  return (
    <>
      <JsonLd locale="es" crumbs={[{ name: "Sobre nosotros", path: "/es/sobre-nosotros" }]} pageType="AboutPage" />
      <LegalPage locale="es" title="Sobre YourGrowthTools" intro={<p>{site.name} ayuda a pequeñas empresas y empresas en crecimiento a encontrar el software adecuado para constituirse, vender, cobrar, contratar y enviar productos, en su país y a nivel internacional.</p>}>
        <H2>Quiénes somos</H2>
        <Operator locale="es" />
        <p>Creamos {site.name} para fundadores y equipos que venden a nivel internacional. Muchas herramientas excluyen en silencio a empresas de algunos países, así que comprobamos los requisitos antes de recomendar nada.</p>
        <H2>Cómo comprobamos la información</H2>
        <ul className="list-disc space-y-1 pl-6">
          <li>Cubrimos {tools.length} herramientas de constitución de empresas, banca, pagos, contratación, contabilidad, logística, ventas, marketing e IA.</li>
          <li>De cada herramienta comprobamos los precios, desde qué países pueden registrarse las empresas, las funciones y las integraciones en la web o el centro de ayuda del propio proveedor, nunca en blogs de reseñas o de afiliados.</li>
          <li>Cada página de herramienta muestra la fecha de comprobación. Lo que una página oficial no confirma aparece como no verificado.</li>
        </ul>
        <H2>Cómo funciona el Tool Match Score</H2>
        <p>La puntuación llega a 100 puntos: necesidad principal 30, presupuesto 15, país y mercado 15, funciones necesarias 10, tamaño de empresa 10 y 5 cada uno para integraciones, facilidad de uso, escalabilidad y soporte. Un precio no verificado nunca recibe la puntuación completa de presupuesto, y una herramienta que no acepta empresas de tu país queda limitada y marcada. Las comisiones no cuentan. Consulta nuestro <Link className="text-brand-500 underline" href="/es/aviso-de-afiliados">aviso de afiliados</Link>.</p>
        <H2>Contacto</H2>
        <p>Correcciones, propuestas de colaboración o preguntas: <Mail />. Síguenos en <a className="text-brand-500 underline" href={site.social.linkedin} target="_blank" rel="noopener me">LinkedIn</a>.</p>
      </LegalPage>
    </>
  );
}

import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { site } from "@/lib/site";
import { H2, LegalPage, Mail, Operator } from "@/components/legal/LegalPage";

export const metadata: Metadata = seo("es", {
  title: "Términos de uso",
  description: "Los términos que se aplican cuando usas YourGrowthTools: nuestras comparativas, el buscador, las calculadoras y los enlaces a software de terceros.",
  alternates: { canonical: "/es/terminos" },
});

const law = site.legal.law === "England and Wales" ? "Inglaterra y Gales" : site.legal.law;

export default function Terminos() {
  return (
    <>
      <JsonLd locale="es" crumbs={[{ name: "Términos de uso", path: "/es/terminos" }]} />
      <LegalPage locale="es" title="Términos de uso" intro={<>
        <p>Estos términos se aplican cuando usas {site.name}. Al usar la web los aceptas. Si no estás de acuerdo, no uses la web.</p>
        <p className="mt-3 text-base text-slate-500">Esta traducción es informativa; en caso de diferencia, prevalece la <Link className="text-brand-500 underline" href="/terms" hrefLang="en">versión en inglés</Link>.</p>
      </>}>
        <H2>1. Quiénes somos</H2>
        <Operator locale="es" />

        <H2>2. Qué hace la web</H2>
        <p>{site.name} es un directorio y servicio de comparación gratuito de software para empresas. Describimos herramientas, las comparamos, sugerimos opciones con nuestro Tool Match Score y ofrecemos calculadoras sencillas. No vendemos ninguna de las herramientas listadas. Cuando te registras en una herramienta, tu contrato es con ese proveedor, según sus propios términos y su política de privacidad.</p>

        <H2>3. Solo información, no asesoramiento</H2>
        <p>Todo lo que hay en la web es información general para ayudarte a investigar. No es asesoramiento legal, fiscal, financiero, contable ni laboral. Busca asesoramiento profesional para tu situación antes de constituir una empresa, abrir una cuenta, contratar personal o mover dinero entre países.</p>
        <p>Los resultados de las calculadoras son estimaciones basadas en los datos que introduces y en supuestos simplificados. No los uses como presupuestos ni como cifras fiscales.</p>

        <H2>4. Exactitud de la información sobre herramientas</H2>
        <p>Comprobamos precios, países admitidos, funciones e integraciones en la web oficial de cada proveedor y mostramos la fecha de comprobación. Los proveedores cambian sus ofertas a menudo, así que algunos datos pueden estar desactualizados cuando los leas. Confirma siempre las condiciones actuales en la web del proveedor antes de comprar. Si ves un error, escríbenos a <Mail /> y lo corregiremos.</p>

        <H2>5. Enlaces de afiliado</H2>
        <p>Algunos enlaces son de afiliado: podemos recibir una comisión si te registras a través de ellos, sin coste extra para ti. Las comisiones nunca influyen en qué herramientas listamos, en nuestro Tool Match Score ni en el orden de los resultados. Consulta nuestro <Link className="text-brand-500 underline" href="/es/aviso-de-afiliados">aviso de afiliados</Link>.</p>

        <H2>6. Uso aceptable</H2>
        <p>Te comprometes a no:</p>
        <ul className="list-disc space-y-1 pl-6">
          <li>usar la web para nada ilegal o fraudulento;</li>
          <li>extraer, copiar o republicar nuestro contenido o datos de forma masiva, ni usar herramientas automatizadas que supongan una carga excesiva para la web;</li>
          <li>intentar interferir en la seguridad o el funcionamiento de la web;</li>
          <li>generar clics, registros o leads falsos a través de nuestros enlaces.</li>
        </ul>

        <H2>7. Propiedad intelectual</H2>
        <p>Los textos, el diseño, los datos de comparación y el método de puntuación de la web nos pertenecen a nosotros o a nuestros licenciantes. Puedes leer, imprimir y compartir enlaces a páginas para tu propia investigación empresarial. Los nombres de productos, logotipos y marcas pertenecen a sus propietarios; solo los usamos para identificar los productos y no afirmamos ningún respaldo.</p>

        <H2>8. Webs de terceros</H2>
        <p>Los enlaces te llevan a webs que no controlamos. No somos responsables de su contenido, disponibilidad, productos, precios ni prácticas de privacidad.</p>

        <H2>9. Responsabilidad</H2>
        <p>La web se ofrece gratis y «tal cual». En la medida en que la ley lo permita, no somos responsables de ninguna pérdida derivada del uso de la web o de la confianza en su contenido, incluida la pérdida de beneficios, negocio o datos, ni de pérdidas causadas por un producto de terceros que hayas elegido. Nada de estos términos limita la responsabilidad por muerte o lesiones personales causadas por negligencia, por fraude o por cualquier otra cosa que la ley no permita limitar.</p>

        <H2>10. Cambios</H2>
        <p>Podemos actualizar la web y estos términos en cualquier momento. La fecha de arriba muestra la versión más reciente. Seguir usando la web tras un cambio significa que aceptas los términos actualizados.</p>

        <H2>11. Ley aplicable</H2>
        <p>Estos términos se rigen por la ley de {law}, y los tribunales de {law} tienen jurisdicción exclusiva, salvo que, si eres consumidor, también puedes iniciar acciones donde vives.</p>

        <H2>12. Contacto</H2>
        <p>Preguntas sobre estos términos: <Mail />.</p>
      </LegalPage>
    </>
  );
}

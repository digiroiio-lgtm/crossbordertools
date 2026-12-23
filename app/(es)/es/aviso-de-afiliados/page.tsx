import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { site } from "@/lib/site";
import { H2, LegalPage, Mail } from "@/components/legal/LegalPage";

export const metadata: Metadata = seo("es", {
  title: "Aviso de afiliados",
  description: "Cómo gana dinero YourGrowthTools con enlaces de afiliado y por qué las comisiones nunca influyen en el Tool Match Score ni en el orden de las recomendaciones.",
  alternates: { canonical: "/es/aviso-de-afiliados" },
});

export default function AvisoAfiliados() {
  return (
    <>
      <JsonLd locale="es" crumbs={[{ name: "Aviso de afiliados", path: "/es/aviso-de-afiliados" }]} />
      <LegalPage locale="es" title="Aviso de afiliados" intro={<>
        <p>{site.name} es gratuito. Ganamos dinero cuando algunos lectores se registran en una herramienta a través de nuestros enlaces. Aquí te explicamos exactamente cómo funciona.</p>
        <p className="mt-3 text-base text-slate-500">Esta traducción es informativa; en caso de diferencia, prevalece la <Link className="text-brand-500 underline" href="/disclosure" hrefLang="en">versión en inglés</Link>.</p>
      </>}>
        <H2>Cómo ganamos dinero</H2>
        <p>Algunos enlaces de esta web son enlaces de afiliado o de recomendación. Si haces clic en uno y después te registras o compras, el proveedor puede pagarnos una comisión o un importe fijo. Tú pagas el mismo precio que si fueras directamente al proveedor. Participamos en programas de afiliados gestionados por los propios proveedores y a través de redes de afiliados como Reditus, Dub, Impact y PartnerStack.</p>
        <p>Los enlaces a proveedores pasan por una página de nuestro propio dominio (direcciones que empiezan por /go/). Así podemos contar los clics por página; no cambia adónde llegas ni lo que pagas.</p>
        <H2>Las comisiones nunca cambian nuestros rankings</H2>
        <ul className="list-disc space-y-1 pl-6">
          <li>El Tool Match Score se calcula solo según el encaje: tu necesidad, presupuesto, mercado, tamaño de empresa, funciones, integraciones, facilidad de uso, escalabilidad y soporte. Las comisiones no cuentan, y una prueba automática comprueba que cambiar una comisión nunca cambia un ranking.</li>
          <li>También incluimos y recomendamos herramientas sin programa de afiliados cuando son las que mejor encajan.</li>
          <li>Ningún proveedor puede pagar por aparecer, subir en el ranking o cambiar lo que escribimos sobre él.</li>
        </ul>
        <H2>Cómo comprobamos la información</H2>
        <p>Precios, países admitidos, funciones e integraciones se comprueban en la web oficial de cada proveedor. Cada página de herramienta muestra la fecha de comprobación. Si una página oficial no aclara algo, lo indicamos como no verificado en lugar de suponerlo. Más información en <Link className="text-brand-500 underline" href="/es/sobre-nosotros">cómo trabajamos</Link>.</p>
        <H2>Preguntas</H2>
        <p>Si crees que algo de la web es incorrecto o poco claro, escríbenos a <Mail />. Este aviso sigue las guías de la FTC de EE. UU. y las directrices de la CMA y la ASA del Reino Unido sobre la identificación clara de relaciones de afiliado.</p>
      </LegalPage>
    </>
  );
}

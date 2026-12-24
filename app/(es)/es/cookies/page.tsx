import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { site } from "@/lib/site";
import { H2, LegalPage, Mail } from "@/components/legal/LegalPage";
import { ConsentSettingsButton } from "@/components/Consent";

export const metadata: Metadata = seo("es", {
  title: "Política de cookies",
  description: "YourGrowthTools solo instala cookies de analítica si las aceptas, y nunca cookies publicitarias. Qué guardamos en tu navegador y cómo cambiar tu elección.",
  alternates: { canonical: "/es/cookies" },
});

export default function CookiesEs() {
  return (
    <>
      <JsonLd locale="es" crumbs={[{ name: "Política de cookies", path: "/es/cookies" }]} />
      <LegalPage locale="es" title="Política de cookies" intro={<>
        <p>{site.name} no instala cookies publicitarias. Usamos Google Analytics a través de Google Tag Manager con el Modo de consentimiento de Google: las cookies de analítica solo se instalan si las aceptas en nuestro aviso de cookies. Sin consentimiento, Google solo recibe señales anónimas sin cookies (por ejemplo, que se vio una página), sin cookies y sin uso publicitario.</p>
        <p className="mt-3 text-base text-slate-500">Esta traducción es informativa; en caso de diferencia, prevalece la <Link className="text-brand-500 underline" href="/cookies" hrefLang="en">versión en inglés</Link>.</p>
      </>}>
        <H2>Qué guardamos en tu navegador</H2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead><tr className="border-b border-slate-200"><th className="py-2 pr-4">Nombre</th><th className="py-2 pr-4">Tipo</th><th className="py-2 pr-4">Finalidad</th><th className="py-2">Duración</th></tr></thead>
            <tbody className="align-top">
              <tr className="border-b border-slate-100"><td className="py-2 pr-4">Lista guardada</td><td className="py-2 pr-4">Almacenamiento local (no es una cookie)</td><td className="py-2 pr-4">Recuerda las herramientas que decidiste guardar. Se queda en tu dispositivo y nunca nos llega.</td><td className="py-2">Hasta que la borres</td></tr>
              <tr className="border-b border-slate-100"><td className="py-2 pr-4">Elección de cookies</td><td className="py-2 pr-4">Almacenamiento local (no es una cookie)</td><td className="py-2 pr-4">Recuerda si aceptaste o rechazaste las cookies de analítica, para no preguntarte en cada página.</td><td className="py-2">Hasta que la borres</td></tr>
              <tr className="border-b border-slate-100"><td className="py-2 pr-4">Analítica (Google Tag Manager)</td><td className="py-2 pr-4">Cookies de analítica (_ga, _ga_*), solo con tu consentimiento</td><td className="py-2 pr-4">La etiqueta de Google se carga en cada página en Modo de consentimiento. Las cookies solo se instalan después de que hagas clic en Aceptar; antes, solo se envían señales anónimas sin cookies. Nos ayuda a ver, de forma agregada, qué páginas son útiles. La proporciona Google; consulta la política de privacidad de Google.</td><td className="py-2">Según Google, hasta 2 años</td></tr>
              <tr><td className="py-2 pr-4">Control de seguridad</td><td className="py-2 pr-4">Cookie estrictamente necesaria de nuestro proveedor de alojamiento, Vercel</td><td className="py-2 pr-4">Solo se instala si nuestro proveedor necesita comprobar que un visitante no es un bot automatizado. Protege la web frente a abusos.</td><td className="py-2">De corta duración</td></tr>
            </tbody>
          </table>
        </div>
        <p>El almacenamiento estrictamente necesario no requiere consentimiento según las normas de cookies del Reino Unido y la UE (PECR y la Directiva ePrivacy).</p>
        <p>Las cookies de analítica necesitan tu consentimiento, así que permanecen desactivadas hasta que las aceptes. El almacenamiento publicitario y la personalización de anuncios están siempre desactivados. Puedes cambiar tu elección en cualquier momento: <ConsentSettingsButton locale="es" className="font-semibold text-brand-500 underline" />.</p>

        <H2>Cookies en webs de socios</H2>
        <p>Al hacer clic en un enlace a un proveedor de software sales de nuestra web. El proveedor, o la red de afiliados que use (como Reditus, Dub, Impact o PartnerStack), puede instalar sus propias cookies para registrar que vienes de nosotros y así pagarnos una comisión. Esas cookies se instalan en sus webs, según sus políticas de cookies y privacidad, y piden tu consentimiento cuando la ley lo exige.</p>

        <H2>Cómo controlar el almacenamiento</H2>
        <p>Puedes borrar o bloquear las cookies y el almacenamiento local en los ajustes de tu navegador. Bloquearlos no impide que la web funcione, salvo que no se recordará tu lista guardada.</p>

        <H2>Cambios y contacto</H2>
        <p>Si añadimos otras cookies de analítica o publicidad, actualizaremos primero esta página y pediremos tu consentimiento cuando sea necesario. Preguntas: <Mail />. Consulta también nuestra <Link className="text-brand-500 underline" href="/es/privacidad">política de privacidad</Link>.</p>
      </LegalPage>
    </>
  );
}

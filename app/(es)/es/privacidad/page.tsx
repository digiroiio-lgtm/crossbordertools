import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { site } from "@/lib/site";
import { H2, LegalPage, Mail, Operator } from "@/components/legal/LegalPage";

export const metadata: Metadata = seo("es", {
  title: "Política de privacidad",
  description: "Qué datos personales recoge YourGrowthTools, para qué, cuánto tiempo los guardamos y tus derechos según la normativa de protección de datos del Reino Unido y la UE.",
  alternates: { canonical: "/es/privacidad" },
});

export default function Privacidad() {
  return (
    <>
      <JsonLd locale="es" crumbs={[{ name: "Política de privacidad", path: "/es/privacidad" }]} />
      <LegalPage locale="es" title="Política de privacidad" intro={<>
        <p>Recogemos los menos datos personales posibles. Puedes usar todas las comparativas, el buscador de herramientas y las calculadoras sin cuenta y sin darnos tu nombre ni tu email.</p>
        <p className="mt-3 text-base text-slate-500">Esta traducción es informativa; en caso de diferencia, prevalece la <Link className="text-brand-500 underline" href="/privacy" hrefLang="en">versión en inglés</Link>.</p>
      </>}>
        <H2>1. Quién es responsable de tus datos</H2>
        <Operator locale="es" />
        <p>Somos el responsable del tratamiento de los datos personales descritos en esta política.</p>

        <H2>2. Qué recogemos y para qué</H2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead><tr className="border-b border-slate-200"><th className="py-2 pr-4">Datos</th><th className="py-2 pr-4">Para qué</th><th className="py-2">Base legal</th></tr></thead>
            <tbody className="align-top">
              <tr className="border-b border-slate-100"><td className="py-2 pr-4">Tu email y el plan de herramientas que creaste, si usas «Enviarme mi plan por email»</td><td className="py-2 pr-4">Para enviarte el plan que pediste. No enviamos emails de marketing salvo que lo aceptes por separado.</td><td className="py-2">Tu solicitud (pasos previos a un contrato) y, para cualquier marketing, tu consentimiento</td></tr>
              <tr className="border-b border-slate-100"><td className="py-2 pr-4">Lo que escribes en el buscador de herramientas</td><td className="py-2 pr-4">Para mostrarte herramientas adecuadas y saber qué herramientas busca la gente que aún no cubrimos. Los emails y números de teléfono se eliminan automáticamente antes de guardar nada.</td><td className="py-2">Interés legítimo (prestar y mejorar el servicio)</td></tr>
              <tr className="border-b border-slate-100"><td className="py-2 pr-4">Clics en enlaces a socios: qué herramienta, desde qué página nuestra, la página de origen, tu país (deducido de tu dirección IP por nuestro proveedor de alojamiento) y la hora</td><td className="py-2 pr-4">Para medir qué páginas son útiles y conciliar las comisiones de afiliado. No guardamos tu dirección IP en este registro.</td><td className="py-2">Interés legítimo</td></tr>
              <tr className="border-b border-slate-100"><td className="py-2 pr-4">Datos técnicos que registra nuestro proveedor de alojamiento: dirección IP, tipo de navegador, páginas solicitadas, hora</td><td className="py-2 pr-4">Para servir la web, mantenerla segura y bloquear abusos y bots.</td><td className="py-2">Interés legítimo (seguridad)</td></tr>
              <tr><td className="py-2 pr-4">Emails y mensajes del formulario de contacto que nos envías</td><td className="py-2 pr-4">Para responderte.</td><td className="py-2">Interés legítimo</td></tr>
            </tbody>
          </table>
        </div>
        <p>No usamos rastreadores publicitarios, no vendemos datos personales y no tomamos decisiones automatizadas con efectos jurídicos o de importancia similar sobre ti. El Tool Match Score clasifica software; no te evalúa a ti.</p>

        <H2>3. Tu lista de favoritos se queda en tu dispositivo</H2>
        <p>Si guardas herramientas en una lista, esta se guarda en el almacenamiento local de tu navegador. Nunca llega a nuestros servidores y puedes borrarla en cualquier momento desde los ajustes del navegador. Consulta nuestra <Link className="text-brand-500 underline" href="/es/cookies">política de cookies</Link>.</p>

        <H2>4. Con quién compartimos datos</H2>
        <ul className="list-disc space-y-1 pl-6">
          <li><strong>Vercel Inc.</strong> aloja la web y guarda nuestros registros del servidor. Actúa como nuestro encargado del tratamiento.</li>
          <li><strong>Upstash Inc.</strong> guarda recuentos diarios anónimos (clics por herramienta, página y país; búsquedas por necesidad; búsquedas sin resultado, sin emails ni teléfonos). Sin direcciones IP ni cookies. Actúa como nuestro encargado del tratamiento.</li>
          <li><strong>Proveedores de servicios de email</strong> que podamos usar para enviarte el plan que pides. Actúan como nuestros encargados del tratamiento.</li>
          <li><strong>Formspree Inc.</strong> (EE. UU.) recibe los mensajes que nos envías por el formulario de contacto y tus solicitudes de plan, y los reenvía a nuestro buzón. Actúa como nuestro encargado del tratamiento.</li>
          <li><strong>Google (Google Tag Manager y analítica).</strong> La etiqueta de Google funciona con el Modo de consentimiento de Google. Si aceptas las cookies de analítica, recoge datos de uso como las páginas vistas, el dispositivo y la ubicación aproximada, según la política de privacidad de Google. Si no las aceptas, solo envía señales anónimas sin cookies ni uso publicitario. Puedes retirar tu consentimiento en cualquier momento en nuestra página de <Link className="text-brand-500 underline" href="/es/cookies">política de cookies</Link>.</li>
          <li><strong>Proveedores de software y redes de afiliados.</strong> Al hacer clic en un enlace de socio sales de nuestra web. El proveedor, o la red de afiliados que use (por ejemplo Impact, Reditus o Dub), puede registrar que vienes de nosotros, normalmente con sus propias cookies. No les pasamos tu email ni lo que escribiste en el buscador. Se aplican sus propias políticas de privacidad.</li>
          <li><strong>Autoridades</strong>, si la ley lo exige.</li>
        </ul>

        <H2>5. Transferencias internacionales</H2>
        <p>Nuestro proveedor de alojamiento y Formspree pueden tratar datos en Estados Unidos y otros países. Cuando los datos salen del Reino Unido o del EEE, nos basamos en las garantías que reconoce la ley, como el Addendum de Transferencia Internacional de Datos del Reino Unido, las Cláusulas Contractuales Tipo de la UE o el Marco de Privacidad de Datos UE-EE. UU. y su extensión al Reino Unido.</p>

        <H2>6. Cuánto tiempo guardamos los datos</H2>
        <ul className="list-disc space-y-1 pl-6">
          <li>Registros del servidor, de búsquedas y de clics: no más de 12 meses, y normalmente mucho menos porque nuestro proveedor de alojamiento los borra automáticamente.</li>
          <li>Recuentos diarios anónimos: se borran automáticamente a los 90 días.</li>
          <li>Emails de «Enviarme mi plan por email»: hasta que nos pidas borrarlos, y no más de 24 meses después de tu último contacto.</li>
          <li>Emails que nos envías: el tiempo necesario para atender tu mensaje, y no más de 24 meses.</li>
        </ul>

        <H2>7. Tus derechos</H2>
        <p>Según la normativa de protección de datos del Reino Unido y la UE (UK GDPR y RGPD), puedes pedirnos una copia de tus datos, corregirlos, borrarlos, limitar u oponerte a su uso y recibirlos en un formato portable. Cuando nos basamos en tu consentimiento, puedes retirarlo en cualquier momento. Si estás en Turquía, la Ley de Protección de Datos Personales (KVKK) te da derechos similares.</p>
        <p>Escribe a <Mail /> para ejercer cualquiera de estos derechos. Respondemos en el plazo de un mes. También puedes reclamar ante la Information Commissioner&apos;s Office del Reino Unido (ico.org.uk) o ante tu autoridad local de protección de datos.</p>

        <H2>8. Menores</H2>
        <p>La web está pensada para empresas y no se dirige a menores de 18 años. No recogemos a sabiendas datos de menores.</p>

        <H2>9. Cambios en esta política</H2>
        <p>Actualizaremos esta página si cambia la forma en que usamos los datos, y cambiaremos la fecha de arriba. Si hay cambios importantes que afecten a quienes nos dieron su email, se lo diremos por email.</p>

        <H2>10. Contacto</H2>
        <p>Preguntas sobre privacidad: <Mail />. Web: {site.url}.</p>
      </LegalPage>
    </>
  );
}

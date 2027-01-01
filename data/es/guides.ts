import type { PriceTable } from "@/components/GuidePriceTable";
/**
 * Spanish versions of selected "Best X" guides. Each is a translation of the English guide
 * (data/guides.ts, linked by `en`) — same tools, same ranking (lib/guides.ts rankGuide), same
 * verified facts. Amounts use Spanish formatting ("29,95 $", "6.000 $", "0,23 %") and must all
 * exist in the English guide or its tools' data.
 */
import type { Faq } from "@/data/seo";

export interface GuideEs {
  /** Spanish URL slug. */
  slug: string;
  /** Slug of the English guide this translates. */
  en: string;
  /** <title> without year and site name; with the year and " | YourGrowthTools" it must stay ≤ 70 characters. */
  title: string;
  h1: string;
  /** Meta description, ≤ 155 characters. */
  description: string;
  intro: string;
  howToChoose: { title: string; text: string }[];
  faqs: Faq[];
  /** Pricing table under the intro; amounts from the tools' verified pricing only. */
  priceTable?: PriceTable;
  /** Link to the account eligibility check (banking/payment guides). */
  eligibilityCta?: boolean;
}

export const guidesEs: GuideEs[] = [
  {
    slug: "software-impuesto-sobre-ventas",
    en: "sales-tax-software",
    title: "Mejor software de impuesto sobre ventas e IVA",
    h1: "Mejor software y servicios para automatizar el impuesto sobre ventas y el IVA",
    description: "Automatiza el impuesto sobre ventas y el IVA: Quaderno, Avalara, TaxJar, Stripe Tax, Anrok, Fonoa y Paddle. Impuestos en el checkout, declaraciones o MoR.",
    intro: "El software de impuesto sobre ventas (sales tax) e IVA calcula el impuesto correcto en el checkout, controla dónde debes registrarte y presenta las declaraciones. Quaderno empieza en 24 $ al mes con facturación anual y es adecuado para vendedores online y creadores; Anrok empieza en 100 $ por mercado al mes para SaaS; los planes publicados de Avalara empiezan en 69 $ por estado al mes para el impuesto sobre ventas de EE. UU. Si prefieres no ocuparte de los impuestos, Paddle actúa como merchant of record por 5 % + 50 ¢ por transacción. TaxJar, de Stripe, cubre el impuesto sobre ventas de EE. UU. con AutoFile desde 39 $ al mes y una prueba gratuita de 30 días; Stripe Tax añade impuestos a los pagos de Stripe en más de 100 países por un 0,5 % por transacción donde estés registrado.",
    howToChoose: [
      { title: "¿Software o productos físicos?", text: "Paddle es merchant of record solo para software y productos digitales. Avalara, Quaderno y Anrok funcionan como software fiscal, así que tú sigues siendo el vendedor." },
      { title: "¿Impuesto sobre ventas de EE. UU. o IVA global?", text: "Los planes por estado publicados de Avalara cubren solo el impuesto sobre ventas de EE. UU.; el IVA y la factura electrónica requieren un presupuesto a medida. Anrok y Fonoa cubren el impuesto sobre ventas de EE. UU. y el IVA en una sola plataforma." },
      { title: "Fíjate en cómo crece el precio", text: "Anrok cobra por mercado y Avalara por estado, así que el coste sube con cada registro. Los planes de Quaderno tienen un límite por número de transacciones." },
      { title: "¿Ya usas Stripe?", text: "Stripe Tax recauda impuestos en Stripe Billing, Checkout, Invoicing y Payment Links sin software adicional, pero no cubre ventas fuera de Stripe. TaxJar conecta Shopify, Amazon, WooCommerce y otras tiendas, pero incluye solo 2 o 4 presentaciones AutoFile al año." },
    ],
    priceTable: {
      title: "Cuánto cuesta el software de impuesto sobre ventas",
      lead: "Cada herramienta cobra de forma distinta: un plan mensual fijo, una cuota por estado de EE. UU. o por mercado, o un porcentaje de cada venta. Lo más barato para empezar es el plan fijo de Quaderno, o Paddle sin cuota mensual.",
      cols: ["Herramienta", "Cómo pagas", "Precio inicial", "Prueba gratis"],
      rows: [
        { tool: "quaderno", model: "Plan mensual fijo", price: "24 $/mes con facturación anual (29 $ mensual)", trial: "7 días" },
        { tool: "avalara", model: "Por estado de EE. UU. y mes", price: "69 $ por estado/mes (Core Compliance + SST); 79 $ por estado/mes (Core Compliance, mínimo 3 estados)", trial: "No indicada" },
        { tool: "anrok", model: "Por mercado y mes", price: "100 $ por mercado/mes (Starter)", trial: "No indicada" },
        { tool: "taxjar", model: "Plan mensual según pedidos", price: "39 $/mes (Starter, 200 pedidos/mes)", trial: "30 días" },
        { tool: "stripe-tax", model: "Porcentaje de cada transacción de Stripe", price: "0,5 % por transacción donde estés registrado", trial: "Sin cuota mensual" },
        { tool: "fonoa", model: "Presupuesto", price: "Presupuesto según volumen y países", trial: "No indicada" },
        { tool: "paddle", model: "Porcentaje de cada venta (merchant of record)", price: "5 % + 50 ¢ por transacción, sin cuota mensual", trial: "Sin cuota mensual" },
      ],
      note: "Precios de la página oficial de cada proveedor, comprobados en diciembre de 2026. Impuestos y extras pueden cambiar el total; confírmalo antes de comprar.",
    },
    faqs: [
      { q: "¿Qué herramientas presentan los formularios 1099 y 1042-S?", a: "Avalara, a través de Avalara 1099 & W-9: presenta electrónicamente la serie 1099, el Form 1042 y el 1042-S ante el IRS y los estados, y recopila los formularios W-9 y W-8. Zoho Books presenta electrónicamente solo el 1099-NEC y el 1099-MISC. Quaderno, Anrok y Fonoa cubren el impuesto sobre ventas y el IVA, no la presentación de 1099 o 1042-S, y Paddle solo emite el Form 1099-K a sus propios vendedores (páginas oficiales, diciembre de 2026)." },
      { q: "¿Necesito software de impuesto sobre ventas?", a: "Si vendes a clientes en varios estados de EE. UU. o en países que aplican IVA a tus productos, el software te ahorra calcular tipos y plazos por tu cuenta. Quaderno también te avisa cuando te acercas a un umbral fiscal." },
      { q: "¿Cuál es el software de impuesto sobre ventas más barato?", a: "Quaderno empieza en 24 $ al mes con facturación anual (29 $ mensual), con una prueba gratuita de 7 días. Paddle no tiene cuota mensual y cobra en su lugar 5 % + 50 ¢ por transacción (comprobado en diciembre de 2026)." },
      { q: "¿Puede un merchant of record sustituir al software de impuesto sobre ventas?", a: "Para software y productos digitales, sí: Paddle recauda y paga por ti el impuesto sobre ventas y el IVA como vendedor. Para productos físicos necesitas software fiscal como Avalara o Quaderno." },
      { q: "¿Hay software que automatice el impuesto sobre ventas?", a: "Sí. Avalara calcula el impuesto en tiempo real en más de 12.000 jurisdicciones de EE. UU. y presenta las declaraciones automáticamente en sus planes Core, y Anrok cubre la supervisión, el registro, el cálculo, la presentación y el pago en una sola plataforma. Quaderno calcula el impuesto en cada venta y te avisa antes de que alcances un umbral." },
      { q: "¿TaxJar o Avalara?", a: "TaxJar publica planes fijos desde 39 $ al mes con una prueba gratuita de 30 días y encaja con pequeños vendedores online de EE. UU. Avalara cobra 69 $ por estado al mes en sus planes publicados y añade la presentación de 1099 y herramientas para empresas más grandes; el IVA requiere presupuesto." },
      { q: "¿Cuál es el mejor software de impuesto sobre ventas para grandes empresas?", a: "Avalara y Fonoa ponen precio a configuraciones grandes en varios países mediante presupuesto, y Stripe Tax Complete empieza en 90 $ al mes con contrato de 1 año para empresas que usan Stripe. Anrok está pensado para empresas SaaS que venden en muchos mercados." },
      { q: "¿Cuál es el mejor servicio de impuesto sobre ventas para un pequeño negocio online?", a: "Quaderno tiene el precio publicado más bajo, desde 24 $ al mes con facturación anual; su plan Hobby cubre 25 transacciones al mes. Si vendes software o productos digitales, Paddle se encarga del impuesto como merchant of record por 5 % + 50 ¢ por transacción, sin cuota mensual." },
    ],
  },
  {
    slug: "pagar-contratistas-internacionales",
    en: "pay-international-contractors",
    title: "Mejores plataformas para pagar contratistas",
    h1: "Mejores plataformas para pagar a contratistas internacionales",
    description: "Pagos a contratistas internacionales: Deel, Remote, Oyster, Papaya Global, Upwork, RemotePeople y Gusto comparados. Tarifas por contratista y países.",
    intro: "Una plataforma de contratistas gestiona contratos, facturas y pagos en la moneda del propio contratista. Remote y Oyster empiezan en 29 $ al mes por contratista y Deel en 49 $; la gestión de contratistas de Papaya Global no tiene cuota mensual por contratista. Si contratas a través de un marketplace, Upwork cobra una comisión del 5 % por pago en su plan Basic en lugar de una cuota mensual.",
    howToChoose: [
      { title: "¿Contratista o empleado?", text: "Alguien que trabaja solo para ti y según tu horario puede contar legalmente como empleado en su país. En ese caso, usa un Employer of Record (EOR); todas las plataformas de esta lista, excepto Upwork y Gusto, también ofrecen EOR." },
      { title: "Compara el coste por contratista activo", text: "Remote cobra solo por los contratistas activos ese mes, y Oyster es gratis los primeros 30 días. Upwork cobra un porcentaje de cada pago en lugar de una cuota mensual." },
      { title: "Comprueba dónde está registrada tu empresa", text: "Gusto es solo para empresas registradas en EE. UU. con una cuenta corriente estadounidense. Las demás plataformas aceptan empresas de la mayoría de los países." },
      { title: "Protección frente a la clasificación errónea", text: "Contractor Management Plus de Remote añade una indemnización por clasificación errónea de hasta 100.000 $ por contratista." },
    ],
    faqs: [
      { q: "¿Cuál es la forma más barata de pagar a contratistas internacionales?", a: "La gestión de contratistas de Papaya Global cuesta 0 $ por contratista sin cuota mensual, y Remote y Oyster empiezan en 29 $. Gusto no tiene cuota mensual por contratista para pagos internacionales, pero es solo para empresas de EE. UU. (comprobado en diciembre de 2026)." },
      { q: "¿Deel o Remote para contratistas?", a: "Remote empieza en 29 $ al mes por contratista y cobra solo por los contratistas activos; Deel empieza en 49 $ y es mes a mes. Ambos ofrecen también Employer of Record si un contratista pasa a ser empleado." },
      { q: "¿Puedo pagar a contratistas con una cuenta de empresa?", a: "Sí. Una cuenta multidivisa como Wise Business puede pagar directamente a contratistas con comisiones de cambio bajas, pero tú te encargas de los contratos, las facturas y el cumplimiento normativo." },
      { q: "¿Qué es una plataforma de pagos a contratistas internacionales?", a: "Un servicio que gestiona contratos, facturas y pagos a contratistas de muchos países, en su propia moneda, desde un único panel. Deel, Remote, Oyster y Papaya Global funcionan así y también ofrecen Employer of Record; Upwork paga a los freelancers que contratas en su marketplace." },
      { q: "¿Cómo pagan las empresas a contratistas internacionales?", a: "La mayoría usa una plataforma de contratistas que gestiona contratos, facturas y pagos en la moneda del contratista, un marketplace de freelancers como Upwork (una comisión del 5 % por pago en su plan Basic) o una cuenta de empresa multidivisa como Wise Business para transferencias directas." },
      { q: "¿Debo contratar a alguien en el extranjero como empleado (EOR) o como contratista?", a: "Si la persona trabaja solo para ti y según tu horario, su país puede considerarla empleada; en ese caso, usa un Employer of Record. Cuesta más: Deel, Remote y Oyster empiezan en 599 $ por empleado al mes y Papaya Global en 499 $, mientras que la gestión de contratistas cuesta desde 0 $ (Papaya Global) hasta 49 $ al mes por contratista." },
    ],
  },
  {
    slug: "software-de-citas",
    en: "appointment-scheduling-software",
    title: "Mejor software de reserva de citas",
    h1: "Mejor software de reserva de citas para pequeñas empresas",
    description: "Software de reserva de citas comparado: Calendly, Cal.com, SimplyBook.me, Square, Wix, Fillout y Durable. Reservas en tu web, pagos y precios verificados.",
    intro: "El software de reserva de citas da a tus clientes un enlace de reserva, revisa tu calendario y envía recordatorios. Cal.com es gratis para particulares con enlaces y calendarios ilimitados y detecta las zonas horarias automáticamente; Square y Wix añaden reservas a una tienda o una web; el plan gratuito de Fillout incluye reservas y pagos dentro de formularios.",
    howToChoose: [
      { title: "¿Solo un enlace de reserva o una web completa?", text: "Cal.com te da enlaces de reserva para compartir en cualquier sitio. Wix, Square y Durable integran las reservas en una web con pagos, algo adecuado para negocios de servicios." },
      { title: "Cobra en el momento de la reserva", text: "Cal.com acepta pagos con Stripe y PayPal; Fillout incluye pagos en su plan gratuito; Square acepta pagos con tarjeta en los países donde opera." },
      { title: "Clientes en otras zonas horarias", text: "Cal.com detecta automáticamente la zona horaria de cada visitante, una buena opción para clientes de otros países." },
      { title: "Reservas para un equipo", text: "El reparto rotatorio (round-robin) y los formularios de enrutamiento de Cal.com requieren el plan Teams, desde 12 $ por usuario al mes con facturación anual." },
    ],
    faqs: [
      { q: "¿Cuál es el mejor software de reservas gratuito?", a: "Cal.com es gratis para siempre para un usuario, con enlaces, calendarios y reuniones ilimitados. El plan gratuito de Fillout también incluye reservas, con 1.000 respuestas de formulario al mes (comprobado en diciembre de 2026)." },
      { q: "¿Pueden pagar los clientes al reservar?", a: "Sí. Cal.com acepta Stripe y PayPal, Fillout incluye pagos en todos los planes, y Square y Wix (desde el plan Core) aceptan pagos con las reservas." },
      { q: "¿Qué herramienta de reservas es mejor para la web de un negocio de servicios?", a: "Wix y Durable crean una web con las reservas incluidas; Durable añade un CRM y solicitudes de reseñas y está pensado para negocios de servicios locales." },
      { q: "¿Cuál es el mejor software de citas para una web?", a: "Si ya tienes web, Cal.com te da un enlace de reserva gratuito para un usuario, y SimplyBook.me añade pagos, depósitos y TPV, con un plan gratuito de 10 reservas al mes. Si también necesitas la web, Wix y Durable incluyen reservas en el creador de sitios." },
      { q: "¿Qué software de reservas permite añadir formularios personalizados?", a: "Fillout combina formularios con reservas y pagos en su plan gratuito (1.000 respuestas al mes), así que los clientes responden a tus preguntas antes de reservar. Los formularios de enrutamiento de Cal.com requieren el plan Teams, desde 12 $ por usuario al mes con facturación anual." },
    ],
  },
  {
    slug: "email-marketing-tienda-online",
    en: "ecommerce-email-marketing",
    title: "Mejor email marketing para tiendas online",
    h1: "Mejores herramientas de email marketing para tiendas online y e-commerce",
    description: "Email marketing para tiendas online: Omnisend, MailerLite, Privy, Brevo, ActiveCampaign y rapidmail. Planes gratis, integraciones y precios verificados.",
    intro: "Una tienda online necesita un email marketing conectado a la tienda, para que los emails de carrito abandonado, bienvenida y posventa se envíen solos. Omnisend se conecta con Shopify, WooCommerce, BigCommerce y Wix en un clic y tiene un plan gratuito para 250 contactos. El plan gratuito de MailerLite cubre 250 suscriptores; el de Brevo envía 300 emails al día.",
    howToChoose: [
      { title: "Comprueba primero la integración con la tienda", text: "Las automatizaciones de e-commerce predefinidas solo funcionan si la herramienta sincroniza pedidos y productos desde tu plataforma. Omnisend ofrece conexiones en un clic con Shopify, WooCommerce, BigCommerce y Wix; Privy se sincroniza de forma nativa con Shopify, BigCommerce y Wix." },
      { title: "¿También quieres SMS?", text: "Omnisend, Brevo y Privy envían SMS además de email. Los SMS de Privy funcionan por ahora solo en EE. UU. y Canadá, y el plan gratuito de Omnisend no incluye SMS." },
      { title: "Precio según el tamaño de la lista", text: "La mayoría de herramientas cobran por contactos o suscriptores, así que compara el plan que se ajusta a tu lista dentro de 12 meses, no a la de hoy." },
      { title: "Dónde se guardan tus datos", text: "Si vendes en Europa, Brevo (Francia) aloja los datos en la UE y rapidmail tiene sus servidores solo en Alemania." },
    ],
    faqs: [
      { q: "¿Qué herramientas de email marketing funcionan con WooCommerce?", a: "MailerLite y ActiveCampaign desarrollan sus propias integraciones con WooCommerce, así que pedidos y clientes se sincronizan con tus listas sin un conector de terceros. MailerLite es la opción más barata para empezar, desde 10,80 $ al mes con facturación anual (12 $ mensual), con un plan gratuito para 250 suscriptores (webs oficiales, enero de 2027)." },
      { q: "¿Cuál es el mejor software de email marketing para tiendas Shopify?", a: "Omnisend está hecho para tiendas online y se conecta con Shopify en un clic, con automatizaciones de e-commerce predefinidas incluso en el plan gratuito. MailerLite y Brevo son opciones generalistas más baratas; Privy combina pop-ups, email y SMS." },
      { q: "¿Hay software de email marketing gratuito para e-commerce?", a: "Sí. El plan gratuito de Omnisend cubre 250 contactos y 500 emails al mes, el de MailerLite cubre 250 suscriptores y 2.500 emails al mes, y el de Brevo envía hasta 300 emails al día (comprobado en diciembre de 2026)." },
      { q: "¿Qué herramientas envían email y SMS?", a: "Omnisend, Brevo y Privy. Omnisend cobra los SMS por mensaje según el país; Privy incluye 250 créditos de SMS al mes, pero por ahora solo envía SMS en EE. UU. y Canadá." },
      { q: "¿Qué herramienta de email marketing es la más barata para una tienda online pequeña?", a: "Los planes de pago de MailerLite empiezan en 10,80 $ al mes con facturación anual (12 $ mensual), y su plan gratuito cubre 250 suscriptores. El plan gratuito de Omnisend incluye automatizaciones de e-commerce para 250 contactos; sus planes de pago empiezan en 16 $ al mes." },
    ],
  },
  {
    slug: "cuenta-bancaria-empresa-no-residentes",
    en: "business-bank-account-non-residents",
    title: "Mejores cuentas de empresa para no residentes",
    h1: "Mejores cuentas bancarias de empresa para no residentes",
    description: "Abre una cuenta de empresa desde el extranjero: Wise, Airwallex, Revolut Business, Payoneer y Mercury por país de registro, comisiones y límites.",
    intro: "En una cuenta de empresa online, lo que más importa es dónde está registrada tu empresa, no dónde vives. Mercury se abre online sin ciudadanía ni residencia en EE. UU., pero la empresa debe estar registrada en EE. UU. Wise y Airwallex aceptan empresas de muchos países, pero no las registradas en Turquía o los EAU; Payoneer está abierto a empresas de Turquía, el Reino Unido, la UE, EE. UU. y los EAU.",
    howToChoose: [
      { title: "Empieza por el país de tu empresa", text: "Cada proveedor decide según el país en el que está registrada tu empresa. Revisa la línea \"No disponible para\" de cada herramienta antes de solicitar la cuenta." },
      { title: "¿Banco completo o cuenta de pagos?", text: "Wise y Payoneer guardan y mueven dinero, pero no son bancos completos y no ofrecen crédito. Mercury ofrece cuentas corrientes de empresa en EE. UU.; Revolut Business y Airwallex añaden tarjetas y cobros." },
      { title: "¿Qué monedas necesitas?", text: "Si facturas en varias monedas, importan los datos bancarios locales: Wise los ofrece en 22 monedas y Airwallex en más de 20. Las cuentas de Mercury son en USD." },
      { title: "Compara el coste del cambio de divisa, no solo la cuota mensual", text: "Wise convierte desde el 0,23 %; Revolut cobra un 0,6 % cuando superas el límite incluido en tu plan; Mercury cobra un 1 % en las transferencias que no son en USD. Con volúmenes grandes, el coste del cambio pesa más que la suscripción." },
    ],
    faqs: [
      { q: "¿Puede un no residente abrir una cuenta bancaria de empresa online?", a: "Sí, con proveedores online. Lo que comprueban es dónde está registrada tu empresa. Mercury acepta a no residentes en EE. UU. que tienen una empresa registrada en EE. UU.; Wise, Airwallex y Revolut Business aceptan empresas registradas en los países que admiten." },
      { q: "¿Qué cuenta de empresa sirve para una empresa registrada en Turquía o los EAU?", a: "De los proveedores de esta lista, Payoneer está abierto a empresas de Turquía y los EAU. Wise, Airwallex y Revolut Business no aceptan empresas registradas allí (comprobado en diciembre de 2026)." },
      { q: "¿Necesito una empresa en EE. UU. para abrir una cuenta en Mercury?", a: "Sí. Mercury exige una empresa constituida y registrada en EE. UU. con actividad actual o prevista en EE. UU. No necesitas ser ciudadano ni residente de EE. UU. Nuestra guía de constitución de LLC explica cómo la crean los no residentes." },
      { q: "¿Qué cuenta tiene las comisiones de cambio más bajas?", a: "Wise usa el tipo de cambio medio del mercado, con conversión desde el 0,23 %, y muestra la comisión por separado. Revolut Business incluye cada mes un límite al tipo interbancario y después cobra un 0,6 %." },
    ],
    eligibilityCta: true,
  },
  {
    slug: "recibir-pagos-internacionales",
    en: "receive-international-payments",
    title: "Mejores formas de recibir pagos internacionales",
    h1: "Cómo recibir pagos de clientes internacionales",
    description: "Cobra de clientes extranjeros y marketplaces: Revolut Business, Airwallex, Wise, Payoneer, Paddle y Paysera comparados. Comisiones y países admitidos.",
    intro: "Para cobrar de clientes en el extranjero sin perder dinero en transferencias bancarias y tipos de cambio, usa una cuenta que te dé datos bancarios locales en otras monedas. Wise Business no tiene cuota mensual y convierte desde el 0,23 %; Airwallex tiene un plan Explore gratuito; Revolut Business empieza en 10 £ al mes en el Reino Unido. Payoneer está pensado para pagos de marketplaces como Amazon, Walmart y Upwork. Si vendes software, Paddle cobra el pago como merchant of record por 5 % + 50 ¢ por transacción. Las empresas de Turquía pueden usar Payoneer y Paysera, ya que Wise, Airwallex y Revolut no las aceptan.",
    howToChoose: [
      { title: "¿Quién te paga?", text: "Para clientes que pagan facturas por transferencia bancaria, lo mejor son los datos bancarios locales de Wise, Airwallex o Revolut Business. Para pagos de marketplaces como Amazon, Walmart, eBay o Upwork, Payoneer. Para software vendido online, Paddle se encarga del checkout, los impuestos y los contracargos." },
      { title: "¿Dónde está registrada tu empresa?", text: "Wise, Airwallex y Revolut Business no aceptan empresas registradas en Turquía o los EAU. Payoneer está abierto a empresas de Turquía, el Reino Unido, la UE, EE. UU. y los EAU, y Paysera incluye Turquía para cuentas de empresa." },
      { title: "Cuenta todas las comisiones, no solo el precio mensual", text: "Compara las comisiones de conversión, las fijas y las de transacción. Revolut Business cobra un 0,6 % por el cambio de divisa que supera el límite de tu plan, Payoneer cobra 29,95 $ al año si recibes menos de 6.000 $ al año, y Paysera cobra a las empresas de fuera de la zona SEPA 10 € por la apertura más 5 € al mes." },
    ],
    faqs: [
      { q: "¿Cuál es la forma más barata de recibir pagos internacionales?", a: "Para transferencias bancarias, Wise Business no tiene cuota mensual y cobra una tarifa única de alta (31 $ en EE. UU., 50 £ en el Reino Unido) por los datos bancarios, con conversión desde el 0,23 %. El plan Explore de Airwallex es gratuito; las comisiones de cambio y de transferencia se cobran aparte (comprobado en diciembre de 2026)." },
      { q: "¿Cómo puede una empresa de Turquía recibir pagos del extranjero?", a: "Payoneer y Paysera aceptan empresas registradas en Turquía. Paysera cobra a las empresas de fuera de la zona SEPA 10 € por abrir la cuenta y 5 € al mes, y te da un IBAN en EUR para clientes europeos. Wise, Airwallex y Revolut Business no aceptan empresas turcas." },
      { q: "¿Necesito un merchant of record para vender software en el extranjero?", a: "No siempre, pero te ahorra registrarte a efectos de IVA e impuesto sobre ventas en cada país. Paddle recauda y paga el impuesto por ti como merchant of record por 5 % + 50 ¢ por transacción, sin cuota mensual. Solo cubre software y productos digitales." },
    ],
  },
  {
    slug: "software-contabilidad-ecommerce",
    en: "ecommerce-accounting-software",
    title: "Mejor software de contabilidad para ecommerce",
    h1: "Mejor software de contabilidad y teneduría de libros para vendedores online",
    description: "Contabilidad para ecommerce: Xero, QuickBooks, Zoho Books, Synder, Dext y Sage comparados. Sincronización con Shopify y Amazon, pruebas y precios.",
    intro: "La contabilidad de un e-commerce es difícil porque cada liquidación mezcla ventas, comisiones, reembolsos y monedas. La mayoría de vendedores usa una plataforma contable como Xero, QuickBooks o Zoho Books junto con una herramienta de sincronización: Synder registra en tu contabilidad las ventas, comisiones y liquidaciones de más de 30 plataformas, entre ellas Shopify, Amazon, Stripe y PayPal. Dext captura facturas de proveedores y recibos.",
    howToChoose: [
      { title: "Elige la plataforma contable que usa tu contable", text: "Xero es popular entre los contables del Reino Unido, QuickBooks es la opción por defecto para muchas empresas de EE. UU., y Zoho Books tiene ediciones locales para el Reino Unido, EE. UU., los EAU y Alemania, además de un plan gratuito." },
      { title: "Añade una herramienta de sincronización si vendes en varios canales", text: "Synder concilia las liquidaciones de Shopify, Amazon, Stripe, PayPal y más en QuickBooks, Xero, NetSuite o Sage Intacct. Necesita una plataforma contable a su lado." },
      { title: "Liquidaciones de marketplaces: ¿A2X o Link My Books?", text: "A2X conecta Amazon, Shopify, eBay, Etsy, Walmart, TikTok Shop y PayPal con QuickBooks Online, Xero, Sage o NetSuite. Link My Books solo funciona con Xero y QuickBooks Online y adjunta archivos de IVA de HMRC a cada asiento, lo que encaja con vendedores del Reino Unido." },
      { title: "Revisa el IVA y el impuesto sobre ventas", text: "Si estás dado de alta en el IVA en el Reino Unido, Xero, Sage y Zoho Books presentan declaraciones de IVA compatibles con MTD. Sage está hecho solo para la fiscalidad del Reino Unido." },
      { title: "Captura recibos y facturas de proveedores", text: "Dext extrae recibos, facturas y extractos y los publica en Xero, QuickBooks, Sage, FreeAgent o Zoho Books. Su plan base cubre 5 usuarios y 250 documentos al mes." },
    ],
    faqs: [
      { q: "¿Cuál es el mejor software de contabilidad para vendedores de Shopify?", a: "Xero, QuickBooks y Zoho Books se conectan con Shopify. Si vendes en varios canales, añade Synder para registrar correctamente las ventas, comisiones y reembolsos de cada liquidación." },
      { q: "¿Hay software de contabilidad gratuito para e-commerce?", a: "Zoho Books tiene un plan gratuito para 1 usuario más tu contable, que cubre facturas, gastos y conciliación bancaria. La sincronización de inventario con Amazon, Etsy, eBay y Shopify requiere su plan Elite." },
      { q: "¿Necesito Synder si uso Xero o QuickBooks?", a: "No si tienes pocos pedidos. Con muchos pedidos en Shopify, Amazon, Stripe o PayPal, Synder te ahorra la conciliación manual. Su plan Basic cubre 500 transacciones sincronizadas al mes." },
      { q: "¿Qué es el software de contabilidad para ecommerce?", a: "Software que registra en tu contabilidad cada venta, comisión, reembolso y liquidación de tu tienda. La mayoría de vendedores combina una plataforma contable (Xero, QuickBooks o Zoho Books) con una herramienta de sincronización como Synder, desde 52 $ al mes con facturación anual, que registra liquidaciones de más de 30 plataformas, y Dext, desde 25,21 $ al mes, para recibos y facturas de proveedores." },
      { q: "¿Qué es A2X?", a: "A2X convierte cada liquidación de Amazon, Shopify, eBay, Etsy, Walmart, TikTok Shop o PayPal en un resumen de ventas, comisiones e impuestos conciliado con el ingreso en QuickBooks Online, Xero, Sage o NetSuite. La mayoría de canales empiezan en 29 $ al mes para hasta 200 pedidos, con prueba gratuita sin tarjeta (a2xaccounting.com, diciembre de 2026)." },
      { q: "¿Qué software de contabilidad funciona con Amazon?", a: "QuickBooks se integra con Amazon, eBay y Etsy, y Zoho Books sincroniza el inventario con Amazon, Etsy, eBay y Shopify en su plan Elite. Synder registra las ventas, comisiones y liquidaciones de Amazon en QuickBooks, Xero, NetSuite o Sage Intacct. Sage se conecta con Amazon a través de Zapier o A2X en lugar de una sincronización nativa." },
      { q: "¿Qué software de contabilidad para ecommerce tiene prueba gratuita?", a: "QuickBooks tiene una prueba gratuita de 30 días, Synder de 15 días sin tarjeta de crédito, Dext y Zoho Books de 14 días, y Sage regala el primer mes. Zoho Books también tiene un plan gratuito para 1 usuario más tu contable (comprobado en diciembre de 2026)." },
    ],
  },
  {
    slug: "software-de-facturacion",
    en: "invoicing-software",
    title: "Mejor software de facturación para pymes",
    h1: "Mejor software de facturación para pequeñas empresas",
    description: "Envía facturas y cobra antes: Zoho Books, Xero, QuickBooks, Square, BILL y Sage comparados. Planes gratuitos, encaje por país y precios verificados.",
    intro: "El software de facturación crea y envía facturas, reclama los pagos atrasados y los registra en tu contabilidad. Zoho Books tiene un plan gratuito que cubre facturas, gastos y conciliación bancaria; Square te permite empezar gratis y pagar solo comisiones de procesamiento cuando te pagan los clientes; Xero y QuickBooks combinan la facturación con una contabilidad completa.",
    howToChoose: [
      { title: "¿Solo facturas o contabilidad completa?", text: "Si también necesitas declaraciones de impuestos e informes, elige una plataforma contable con facturación integrada, como Xero, QuickBooks, Zoho Books o Sage." },
      { title: "Comprueba tu país", text: "BILL es solo para organizaciones de EE. UU. y Sage está hecho para la fiscalidad del Reino Unido. El procesamiento de tarjetas de Square solo funciona en los países admitidos; las empresas de Turquía, Alemania o los EAU no pueden usarlo." },
      { title: "¿Cómo te pagan los clientes?", text: "Square acepta pagos con tarjeta en las facturas; BILL gestiona pagos a y desde proveedores por ACH, tarjeta o transferencia internacional." },
      { title: "Prepárate para los morosos", text: "BILL incluye facturas recurrentes y recordatorios de pago, y Sage Copilot redacta recordatorios de pago en todos los planes." },
    ],
    faqs: [
      { q: "¿Cuál es el mejor software de facturación gratuito?", a: "El plan gratuito de Zoho Books cubre facturas, gastos y conciliación bancaria para 1 usuario más tu contable. Square no tiene cuota mensual en su plan gratuito; pagas comisiones de procesamiento cuando los clientes pagan con tarjeta." },
      { q: "¿Qué software de facturación es mejor para empresas del Reino Unido?", a: "Xero y Sage están hechos para empresas del Reino Unido, con declaraciones de IVA preparadas para Making Tax Digital. Xero empieza en 18 £ al mes + IVA y Sage en 20 £ al mes sin IVA (comprobado en diciembre de 2026)." },
      { q: "¿Qué software de facturación es mejor para empresas de EE. UU.?", a: "QuickBooks es la opción por defecto para muchas empresas de EE. UU., con Simple Start desde 38 $ al mes. BILL es adecuado para empresas de EE. UU. con muchos pagos a proveedores, desde 49 $ por usuario al mes." },
    ],
  },
];

export const getGuideEs = (slug: string) => guidesEs.find((g) => g.slug === slug);
export const esGuideForEn = (enSlug: string) => guidesEs.find((g) => g.en === enSlug);

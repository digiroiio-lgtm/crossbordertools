/**
 * Spanish translations of the visible tool text (tagline, best for, benefits, limitations,
 * button label, verified price) for the first Spanish pages. Translations only: no fact may
 * differ from the English data. Every amount and percentage must match the English source.
 */
export interface ToolTextEs { tagline: string; bestFor: string[]; benefits: string[]; limitations: string[]; ctaLabel: string; price?: string }

export const toolTextEs: Record<string, ToolTextEs> = {
  "airwallex": {
    "tagline": "Cuenta empresarial global con monederos y tarjetas multidivisa.",
    "bestFor": [
      "Importadores y exportadores",
      "Vendedores de e-commerce en varios marketplaces",
      "Empresas que pagan a proveedores en el extranjero"
    ],
    "benefits": [
      "Cobra en más de 20 divisas con datos de cuenta locales",
      "Envía transferencias a más de 200 países",
      "Tarjetas corporativas multidivisa, incluso en el plan gratuito"
    ],
    "limitations": [
      "No disponible para empresas registradas en Turquía o en los EAU",
      "El plan Grow añade una tarifa de plataforma que no se publica",
      "La sincronización con NetSuite requiere el plan Grow"
    ],
    "ctaLabel": "Ver cuentas empresariales de Airwallex",
    "price": "Plan Explore gratuito; Grow desde 12 $ por usuario/mes más una tarifa de plataforma; comisiones de cambio de divisa y de transferencia aparte"
  },
  "wise-business": {
    "tagline": "Cuenta multidivisa con tipo de cambio medio del mercado.",
    "bestFor": [
      "Freelancers y agencias",
      "Pequeños exportadores",
      "Pagos a contratistas internacionales"
    ],
    "benefits": [
      "Mantén y convierte más de 40 divisas",
      "Tipo de cambio medio del mercado con la comisión indicada por separado",
      "Datos de cuenta locales en 22 divisas"
    ],
    "limitations": [
      "No disponible para empresas con sede en Turquía o en los EAU",
      "Tarifa única de configuración para obtener los datos de cuenta",
      "No es un banco completo: no ofrece productos de crédito"
    ],
    "ctaLabel": "Abrir cuenta de Wise Business",
    "price": "Sin cuota mensual; tarifa única de configuración (31 $ en EE. UU., 50 £ en el Reino Unido) para los datos de cuenta; conversión desde 0,23 %"
  },
  "payoneer": {
    "tagline": "Cobra de marketplaces y clientes de todo el mundo.",
    "bestFor": [
      "Vendedores en marketplaces",
      "Freelancers",
      "Empresas con contratistas en todo el mundo"
    ],
    "benefits": [
      "Recibe pagos de Amazon, Walmart, eBay, Upwork y más",
      "Disponible para empresas de Turquía, el Reino Unido, la UE, EE. UU. y los EAU",
      "Paga a proveedores y freelancers en el extranjero"
    ],
    "limitations": [
      "Cuota anual de 29,95 $ si recibes menos de 6.000 $ al año",
      "Las comisiones varían según el tipo de transacción y la divisa",
      "Pagos de Etsy solo en mercados seleccionados"
    ],
    "ctaLabel": "Cobra en todo el mundo con Payoneer",
    "price": "Sin suscripción mensual; comisiones por transacción, más una cuota anual de cuenta de 29,95 $ si recibes menos de 6.000 $ en 12 meses"
  },
  "revolut-business": {
    "tagline": "Cuenta empresarial multidivisa con tarjetas y pagos.",
    "bestFor": [
      "Empresas del Reino Unido y la UE que operan en varias divisas",
      "Tiendas online que aceptan pagos con tarjeta",
      "Equipos que necesitan tarjetas de gastos"
    ],
    "benefits": [
      "Mantén y cambia varias divisas, con un margen mensual al tipo de cambio interbancario en todos los planes.",
      "Miembros de equipo ilimitados y tarjetas corporativas que permiten gastar en más de 150 divisas.",
      "Acepta pagos online y presenciales con Revolut Pay, enlaces de pago, facturas y plugins de e-commerce.",
      "Se sincroniza con Xero, QuickBooks y Sage, y ofrece una Business API desde los planes Grow."
    ],
    "limitations": [
      "Solo para empresas registradas con presencia física en países admitidos (Reino Unido, EEE, Suiza, EE. UU., Australia, Singapur); las empresas de Turquía y los EAU no pueden abrir una cuenta.",
      "El cambio de divisa por encima del margen del plan cuesta un 0,6 %, y un 1 % fuera del horario de mercado.",
      "Los precios varían según el país; los precios de los planes del Reino Unido se muestran en GBP."
    ],
    "ctaLabel": "Abrir cuenta de Revolut Business",
    "price": "Reino Unido: desde 10 £/mes (Basic); Grow 30 £/mes, Scale 90 £/mes; Enterprise a medida; comisiones de procesamiento aparte"
  },
  "deel": {
    "tagline": "Contrata, paga y gestiona a cualquier persona, en cualquier lugar.",
    "bestFor": [
      "Equipos remotos",
      "Empresas que contratan a su primer empleado en el extranjero",
      "Pagos a contratistas"
    ],
    "benefits": [
      "Contrata personal en más de 130 países sin entidad local",
      "Paga a contratistas en más de 120 divisas",
      "Mes a mes, sin contrato a largo plazo"
    ],
    "limitations": [
      "El EOR empieza en 599 $ por empleado al mes",
      "Sin prueba gratuita: solo demo",
      "El precio final depende del país y de los beneficios"
    ],
    "ctaLabel": "Pide tu presupuesto de contratación",
    "price": "Contratistas desde 49 $/mes cada uno; empleados vía EOR desde 599 $/mes cada uno; mes a mes"
  },
  "remote": {
    "tagline": "EOR, nómina global y pagos a contratistas en una sola plataforma.",
    "bestFor": [
      "Contratar a un primer empleado en el extranjero sin entidad",
      "Pagar a contratistas en todo el mundo",
      "Equipos que trabajan en remoto desde el principio"
    ],
    "benefits": [
      "El EOR te permite contratar en más de 90 países sin abrir una empresa local.",
      "Contractor Management incorpora y paga a contratistas en más de 190 países, y solo pagas por los contratistas activos ese mes.",
      "Sin tarifas de configuración, incorporación ni plataforma en ningún plan, y el tipo de cambio queda fijado para cada ciclo de facturación mensual.",
      "Contractor Management Plus añade una indemnización por clasificación errónea de hasta 100.000 $ por contratista."
    ],
    "limitations": [
      "El EOR empieza en 599 $ por empleado/mes con contratos anuales, lo que resulta caro para equipos muy pequeños.",
      "Remote puede pedir un pago de reserva reembolsable para algunas obligaciones laborales.",
      "Las empresas de territorios con sanciones integrales (p. ej., Cuba, Irán, Corea del Norte, Rusia, Bielorrusia, Siria) no pueden usarlo."
    ],
    "ctaLabel": "Ver precios de Remote",
    "price": "Nómina global desde 19 $/empleado/mes; contratistas desde 29 $/mes cada uno; EOR desde 599 $ por empleado/mes (contrato anual); sin tarifa de plataforma ni de configuración"
  },
  "quaderno": {
    "tagline": "Impuesto sobre ventas, IVA y GST automáticos con facturas conformes a la normativa fiscal",
    "bestFor": [
      "Vendedores de productos digitales y SaaS",
      "Creadores de cursos y tiendas online",
      "Equipos pequeños que venden en todo el mundo"
    ],
    "benefits": [
      "Calcula el impuesto sobre ventas, IVA o GST correcto en cada venta, esté donde esté el cliente.",
      "Envía automáticamente facturas fiscalmente conformes, localizadas y con tu marca cada vez que cobras.",
      "Te avisa cuando te acercas a un umbral fiscal y puede registrarte y presentar las declaraciones por ti.",
      "Se conecta con Stripe, PayPal, Shopify, WooCommerce, Amazon FBA y plataformas de cursos como Kajabi y Teachable."
    ],
    "limitations": [
      "El plan Hobby cubre 1 usuario, 1 jurisdicción, 1 integración y 25 transacciones al mes.",
      "Los planes tienen un límite de transacciones; si lo superas repetidamente, pasas automáticamente al siguiente nivel.",
      "El registro fiscal y la presentación de declaraciones por ti son un servicio aparte que contratas con su equipo."
    ],
    "ctaLabel": "Empezar prueba gratuita",
    "price": "Desde 24 $/mes (Hobby, facturación anual; 29 $ al mes); prueba gratuita de 7 días"
  },
  "quickbooks": {
    "tagline": "Software de contabilidad para pequeñas empresas.",
    "bestFor": [
      "LLC de EE. UU.",
      "Empresas de servicios"
    ],
    "benefits": [
      "La herramienta de contabilidad por defecto de muchas empresas de EE. UU.",
      "Facturación, gastos e informes",
      "Prueba gratuita de 30 días"
    ],
    "limitations": [
      "Los precios para el Reino Unido no se muestran públicamente: consúltalos en su web",
      "Las funciones varían según la edición de cada país"
    ],
    "ctaLabel": "Ver planes de QuickBooks",
    "price": "EE. UU.: plan gratuito limitado; Simple Start desde 38 $/mes; prueba gratuita de 30 días"
  },
  "xero": {
    "tagline": "Contabilidad online para pequeñas empresas.",
    "bestFor": [
      "Sociedades limitadas del Reino Unido",
      "Pequeñas empresas con asesor contable"
    ],
    "benefits": [
      "Facturación, conciliación bancaria y declaraciones de IVA conformes con MTD",
      "Popular entre los contables del Reino Unido",
      "Más de 1.000 integraciones con apps"
    ],
    "limitations": [
      "Se vende para el Reino Unido, EE. UU. e Irlanda: consulta otros países",
      "La nómina y algunas funciones dependen del país y del plan"
    ],
    "ctaLabel": "Ver planes de contabilidad",
    "price": "Desde 27 $/mes en EE. UU. (Early) y 18 £/mes + IVA en el Reino Unido (Ignite)"
  },
  "zoho-books": {
    "tagline": "Contabilidad online con ediciones locales y la IA Zia.",
    "bestFor": [
      "Pequeñas empresas que quieren empezar gratis",
      "Empresas de los EAU, el Reino Unido, Alemania o EE. UU. que necesitan fiscalidad local",
      "Vendedores de e-commerce que sincronizan Amazon, Etsy y Shopify"
    ],
    "benefits": [
      "El plan gratuito incluye facturas, gastos, conciliación bancaria y más de 50 informes.",
      "Ask Zia responde preguntas en lenguaje sencillo, detecta anomalías y categoriza los extractos bancarios; MCP conecta agentes de IA.",
      "Las ediciones locales gestionan el MTD del Reino Unido, el impuesto de sociedades de la FTA de los EAU y la factura electrónica alemana; una edición global cubre otros países.",
      "El plan Elite sincroniza el inventario con Amazon, Etsy, eBay y Shopify."
    ],
    "limitations": [
      "El país, la divisa base y la zona horaria no se pueden cambiar una vez elegida la edición.",
      "La multidivisa y el inventario requieren el plan Professional o superior.",
      "Algunas funciones varían según la edición de cada país."
    ],
    "ctaLabel": "Probar Zoho Books gratis",
    "price": "Plan gratuito (1 usuario + contable); planes de pago desde 15 $/organización/mes (Standard, facturación anual) o 20 $ al mes; prueba gratuita de 14 días"
  },
  "calendly": {
    "tagline": "Enlaces de programación y páginas de reserva para reuniones",
    "bestFor": [
      "Llamadas comerciales y con clientes",
      "Equipos que distribuyen reuniones",
      "Fundadores en solitario que comparten un enlace de reserva"
    ],
    "benefits": [
      "El plan gratuito incluye un tipo de evento, una conexión de calendario y una página de reserva personalizable.",
      "El plan Standard añade integraciones con HubSpot, Mailchimp, Stripe y PayPal.",
      "El plan Teams añade integraciones con Salesforce, Marketo y Pardot.",
      "Funciona con Zoom, Google Meet y Microsoft Teams para videorreuniones."
    ],
    "limitations": [
      "El plan gratuito se limita a un tipo de evento y una conexión de calendario.",
      "Los planes de pago se cobran por puesto.",
      "Los precios de Enterprise empiezan en 15k $ al año."
    ],
    "ctaLabel": "Probar Calendly gratis"
  },
  "similarweb": {
    "tagline": "Tráfico web e inteligencia de mercado.",
    "bestFor": [
      "Investigación de mercado",
      "Análisis de la competencia en e-commerce"
    ],
    "benefits": [
      "Consulta el tráfico web, la interacción y los canales de marketing de tus competidores",
      "Compara tu cuota de tráfico con la de tus competidores y recibe alertas sobre ellos",
      "Los planes superiores añaden SEO, búsqueda con IA (AEO) e inteligencia publicitaria",
      "Datos por país en más de 100 países"
    ],
    "limitations": [
      "Los planes de autoservicio son para 1 usuario con 3–6 meses de historial",
      "El acceso a la API y las integraciones (HubSpot, Salesforce, Looker Studio, Sheets) requieren un paquete Business con API o a medida",
      "Solo ofrece una vista del tráfico online: no es una base de datos de contactos B2B en los planes de autoservicio"
    ],
    "ctaLabel": "Investiga tu mercado",
    "price": "Desde 125 $/mes (Competitive Intelligence, 1 usuario, facturación anual) o 199 $ con facturación mensual; Business/Enterprise bajo presupuesto; prueba gratuita en los planes de autoservicio"
  }
};

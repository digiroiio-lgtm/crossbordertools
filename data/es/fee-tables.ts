import type { FeeTable } from "@/data/fee-tables";

/** Spanish versions of the fee tables in data/fee-tables.ts: same rows, same facts, same amounts. */
export const feeTablesEs: Record<string, NonNullable<FeeTable["de"]>> = {
  airwallex: {
    rows: [
      { item: "Plan Explore", fee: "0 $ al mes, hasta 10 usuarios de Spend gratis" },
      { item: "Plan Grow", fee: "12 $ por usuario activo de Spend al mes, más una tarifa de plataforma según el tamaño del equipo" },
      { item: "Conversión de divisas (FX)", fee: "0,5 % sobre el tipo interbancario para las divisas principales, 1 % para las demás" },
      { item: "Transferencias nacionales en USD y CAD", fee: "Gratis" },
      { item: "Transferencias SWIFT a más de 200 países", fee: "15–25 $ por transferencia (SHA y OUR)" },
      { item: "Tarjetas corporativas", fee: "Tarjetas multidivisa ilimitadas sin comisiones internacionales" },
      { item: "Aceptación de tarjetas nacionales", fee: "2,8 % + 0,30 $" },
      { item: "Aceptación de tarjetas internacionales", fee: "4,3 % + 0,30 $" },
      { item: "Métodos de pago locales (WeChat Pay, GrabPay y más de 160 otros)", fee: "0,30 $ más la comisión del método de pago" },
      { item: "Facturación", fee: "Gratis" },
      { item: "Suscripciones y facturación por uso", fee: "0,5 % por transacción completada" },
      { item: "Cálculo automático de impuestos", fee: "0,4 % por transacción" },
    ],
    faqs: [
      { q: "¿Qué comisiones tiene Airwallex?", a: "El plan Explore no tiene cuota mensual. Pagas por transacción: la conversión de divisas cuesta un 0,5 % sobre el tipo interbancario para las divisas principales (1 % para las demás), las transferencias SWIFT cuestan 15–25 $ cada una y las transferencias nacionales en USD y CAD son gratis (precios de EE. UU. en airwallex.com, diciembre de 2026)." },
      { q: "¿Cobra Airwallex comisiones por tarjeta?", a: "Las tarjetas corporativas de Airwallex no tienen comisiones internacionales. Si aceptas pagos con tarjeta, Airwallex cobra 2,8 % + 0,30 $ por las tarjetas nacionales y 4,3 % + 0,30 $ por las internacionales (precios de EE. UU., diciembre de 2026)." },
      { q: "¿Qué comisiones de pasarela de pago tiene Airwallex?", a: "En EE. UU., 2,8 % + 0,30 $ por tarjetas nacionales (Visa, Mastercard, American Express, Apple Pay, Google Pay), 4,3 % + 0,30 $ por tarjetas internacionales y 0,30 $ más la comisión propia del método para métodos de pago locales como WeChat Pay (diciembre de 2026)." },
    ],
  },
  "revolut-business": {
    rows: [
      { item: "Basic", fee: "Desde 10 £ al mes: 10 transferencias locales sin comisión, 1.000 £ cambiadas al tipo interbancario (en horario de mercado), miembros de equipo ilimitados" },
      { item: "Grow", fee: "Desde 30 £ al mes: 5 transferencias internacionales y 100 locales sin comisión, 15.000 £ al tipo interbancario, transferencias masivas, facturas de proveedores y aprobaciones personalizadas" },
      { item: "Scale", fee: "Desde 90 £ al mes: 25 transferencias internacionales y 1.000 locales sin comisión, 60.000 £ al tipo interbancario" },
      { item: "Enterprise", fee: "A medida" },
      { item: "Pagos con tarjeta (Revolut Pay, terminal, checkout)", fee: "Presenciales desde 0,8 % + 0,02 £; online desde 1 % + 0,20 £; no incluidos en el precio del plan" },
      { item: "Facturación", fee: "Suscripción mensual; cambia de plan cuando quieras" },
    ],
    faqs: [
      { q: "¿Cuánto cuesta Revolut Business?", a: "En el Reino Unido, Basic cuesta desde 10 £ al mes, Grow desde 30 £ y Scale desde 90 £; Enterprise es a medida. Los planes se diferencian en las transferencias gratuitas y en cuánto puedes cambiar al tipo interbancario. Las comisiones por pagos con tarjeta son aparte (revolut.com, diciembre de 2026)." },
      { q: "¿Qué comisiones tiene Revolut Business por pagos con tarjeta?", a: "Aceptar pagos con tarjeta cuesta desde 0,8 % + 0,02 £ en persona y desde 1 % + 0,20 £ online en los planes Basic, Grow y Scale. Estas comisiones no están incluidas en el precio mensual del plan." },
    ],
  },
  quickbooks: {
    rows: [
      { item: "Free", fee: "0 $: 1 usuario, 2 facturas al mes, 1 conexión bancaria, sin acceso para contables" },
      { item: "Simple Start", fee: "38 $ al mes: 1 usuario, acceso para 2 contables" },
      { item: "Essentials", fee: "85 $ al mes: 3 usuarios" },
      { item: "Plus", fee: "140 $ al mes: 5 usuarios, presupuestos, rentabilidad por proyecto, inventario" },
      { item: "Advanced", fee: "340 $ al mes: 25 usuarios, acceso para 3 contables" },
      { item: "Pago de facturas por encima del cupo mensual", fee: "0,50 $ por transacción ACH estándar" },
    ],
    faqs: [
      { q: "¿Cuánto cuesta QuickBooks?", a: "QuickBooks Online en EE. UU. tiene un plan gratuito para 1 usuario y, después, Simple Start por 38 $ al mes, Essentials por 85 $, Plus por 140 $ y Advanced por 340 $. Intuit suele ofrecer descuentos de bienvenida durante los primeros meses (quickbooks.intuit.com, diciembre de 2026)." },
      { q: "¿QuickBooks es gratis?", a: "Hay un plan gratuito limitado en EE. UU.: 1 usuario, 2 facturas al mes y 1 cuenta bancaria conectada, sin acceso para contables, app móvil ni integraciones de terceros." },
    ],
  },
  xero: {
    rows: [
      { item: "Early", fee: "27 $ al mes: presupuestos, 20 facturas y 5 facturas de proveedores al mes, conciliación bancaria, impuesto sobre ventas" },
      { item: "Growing", fee: "59 $ al mes: sin límites de facturas emitidas ni recibidas, conciliación bancaria automática, previsión de flujo de caja a 60 días" },
      { item: "Established", fee: "97 $ al mes: añade varias divisas, proyectos, gastos de empleados y una previsión a 180 días" },
      { item: "Complemento AI Automate (solo Early)", fee: "5 $ al mes" },
      { item: "Xero Payroll, con tecnología de Gusto", fee: "36 $ al mes + 6 $ por empleado o contratista" },
      { item: "Usuarios", fee: "Sin licencias por usuario" },
    ],
    faqs: [
      { q: "¿Cuánto cuesta el software de contabilidad Xero en EE. UU.?", a: "Xero tiene tres planes en EE. UU.: Early por 27 $ al mes, Growing por 59 $ y Established por 97 $, sin licencias por usuario. La nómina a través de Gusto cuesta 36 $ al mes más 6 $ por persona (xero.com, diciembre de 2026). Los precios no incluyen impuestos." },
      { q: "¿Qué plan de Xero admite varias divisas?", a: "Solo Established (97 $ al mes en EE. UU.) incluye varias divisas, junto con seguimiento de proyectos y gastos de empleados (xero.com, diciembre de 2026)." },
    ],
  },
  "zoho-books": {
    rows: [
      { item: "Free", fee: "0 $: facturas, gastos, conciliación bancaria, formularios 1099 y más de 50 informes; 1 usuario + 1 contable" },
      { item: "Standard", fee: "15 $ por organización al mes, facturación anual (20 $ al mes): conexiones bancarias, impuesto sobre ventas, informes personalizados, API; 3 usuarios" },
      { item: "Professional", fee: "40 $ al mes, facturación anual: multidivisa, inventario, proyectos, órdenes de compra; 5 usuarios" },
      { item: "Premium", fee: "60 $ al mes, facturación anual: presupuestos, previsión de flujo de caja, activos fijos, portal de proveedores; 10 usuarios" },
      { item: "Usuarios adicionales", fee: "2,50 $ por usuario al mes con facturación anual (3 $ al mes); complementos no disponibles en Free" },
      { item: "Prueba gratuita", fee: "14 días en los planes de pago" },
    ],
    faqs: [
      { q: "¿Cuánto cuesta Zoho Books?", a: "Zoho Books tiene un plan gratuito; los planes de pago en EE. UU. cuestan 15 $ (Standard, 3 usuarios), 40 $ (Professional, 5 usuarios) y 60 $ (Premium, 10 usuarios) por organización al mes con facturación anual, o 20 $ al mes para Standard con facturación mensual. Los usuarios adicionales cuestan 2,50 $ al mes con facturación anual, y los planes de pago tienen una prueba gratuita de 14 días (zoho.com, diciembre de 2026)." },
      { q: "¿Zoho Books es gratis?", a: "Sí. Zoho Books tiene un plan gratuito para 1 usuario más 1 contable, con facturas, presupuestos, gastos, conciliación bancaria, seguimiento de formularios 1099 y más de 50 informes. Los planes de pago empiezan en 15 $ por organización al mes con facturación anual, con una prueba gratuita de 14 días (zoho.com, diciembre de 2026)." },
      { q: "¿Qué plan de Zoho Books incluye multidivisa?", a: "Las transacciones multidivisa y el seguimiento de inventario empiezan en Professional, por 40 $ por organización al mes con facturación anual en EE. UU., que incluye 5 usuarios (zoho.com, diciembre de 2026). Los precios no incluyen los impuestos locales." },
    ],
  },
  similarweb: {
    rows: [
      { item: "Datos gratuitos en similarweb.com", fee: "0 $: una visión general del tráfico de cualquier web, sin análisis más detallados" },
      { item: "Competitive Intelligence (autoservicio)", fee: "125 $ al mes con facturación anual, o 199 $ con facturación mensual: 1 usuario" },
      { item: "Planes de autoservicio superiores", fee: "Añaden SEO, búsqueda con IA (AEO) e inteligencia publicitaria; precios indicados al pagar" },
      { item: "Empresas y grandes empresas", fee: "Paquete a medida bajo presupuesto, con opciones como hasta 37 meses de datos, API y SSO" },
      { item: "Prueba gratuita", fee: "Disponible en los planes de autoservicio" },
    ],
    faqs: [
      { q: "¿Cuánto cuesta Similarweb?", a: "El plan de autoservicio Competitive Intelligence de Similarweb cuesta 125 $ al mes con facturación anual, o 199 $ con facturación mensual, para 1 usuario. Los paquetes para empresas y grandes empresas tienen precio bajo presupuesto (similarweb.com, diciembre de 2026)." },
      { q: "¿Similarweb es gratis?", a: "En parte. Similarweb.com muestra gratis una visión general del tráfico de cualquier web, y los planes de autoservicio incluyen una prueba gratuita. La plataforma completa, con datos más detallados por país, dispositivo y periodo, requiere un plan de pago." },
    ],
  },
};

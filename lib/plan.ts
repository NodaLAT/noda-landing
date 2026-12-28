// =====================================================================
// ARMA TU PLAN — cálculo del plan que arma el cliente (sin interfaz)
// ---------------------------------------------------------------------
// El plan es una lista de servicios, cada uno con su nivel. Todos los precios
// salen de lib/precios.ts. Sin datos personales.
// Combo: si el plan tiene la web y Atención 24/7 del mismo nivel, los dos se
// cobran al precio del combo (COMBO_WEB_ATENCION) en vez de sumarse.
// =====================================================================
import { COMBO_WEB_ATENCION, SLUG_ATENCION, SLUG_WEBS, dolares, esNivel, infoNivel, precioDe, type Monto, type Nivel } from "./precios";
import { CODIGO, HAY_OFERTA, PORCENTAJE, descuentoDe } from "./oferta";
import { SERVICIOS } from "./servicios";

export const CLAVE_PLAN = "noda-plan";                 // localStorage
export const RUTA_PLAN = "/plan";
export const NIVEL_INICIAL: Nivel = "basico";          // el mismo del precio "Desde"

export type ItemPlan = { slug: string; nivel: Nivel };

export type Linea = { slug: string; nombre: string; nivel: Nivel; monto: Monto | null };   // monto null = a cotizar

export type ResultadoPlan = {
  lineas: Linea[];
  impl: number;                                    // ya con el descuento del código, si se aplicó (la mensualidad no baja)
  mensual: number;
  combo: { nivel: Nivel; ahorro: Monto } | null;   // lo que baja frente a contratar los dos por separado
  descuento: number;                               // lo que baja el código (0 = sin código)
  hayACotizar: boolean;
  soloACotizar: boolean;                           // el plan solo tiene servicios sin precio
};

const corto = (slug: string) => SERVICIOS.find((s) => s.slug === slug)?.corto ?? slug;

// Limpia lo guardado en el navegador (planes de versiones anteriores no tenían nivel).
export function normalizar(datos: unknown): ItemPlan[] {
  if (!Array.isArray(datos)) return [];
  const vistos = new Set<string>();
  return datos.flatMap((x) => {
    const slug = x?.slug;
    if (typeof slug !== "string" || vistos.has(slug) || !SERVICIOS.some((s) => s.slug === slug)) return [];
    vistos.add(slug);
    return [{ slug, nivel: esNivel(x.nivel) ? x.nivel : NIVEL_INICIAL }];
  });
}

export function calcularPlan(items: ItemPlan[], conCodigo = false): ResultadoPlan {
  const lineas: Linea[] = items.map((i) => ({ slug: i.slug, nombre: corto(i.slug), nivel: i.nivel, monto: precioDe(i.slug)?.[i.nivel] ?? null }));
  let impl = lineas.reduce((t, l) => t + (l.monto?.impl ?? 0), 0);
  let mensual = lineas.reduce((t, l) => t + (l.monto?.mensual ?? 0), 0);

  let combo: ResultadoPlan["combo"] = null;
  const bot = lineas.find((l) => l.slug === SLUG_ATENCION);
  const web = lineas.find((l) => l.slug === SLUG_WEBS);
  if (bot?.monto && web?.monto && bot.nivel === web.nivel) {
    const c = COMBO_WEB_ATENCION[bot.nivel];
    const ahorro = { impl: bot.monto.impl + web.monto.impl - c.impl, mensual: bot.monto.mensual + web.monto.mensual - c.mensual };
    impl -= ahorro.impl;
    mensual -= ahorro.mensual;
    combo = { nivel: bot.nivel, ahorro };
  }
  const descuento = conCodigo && HAY_OFERTA ? descuentoDe(impl) : 0;   // después del combo
  impl -= descuento;
  const hayACotizar = lineas.some((l) => !l.monto);
  return { lineas, impl, mensual, combo, descuento, hayACotizar, soloACotizar: hayACotizar && lineas.every((l) => !l.monto) };
}

// Código de pedido: "NODA-" + 4 dígitos aleatorios (se genera al enviar).
export const nuevoCodigo = () => "NODA-" + String(Math.floor(1000 + Math.random() * 9000));

// Mensaje de WhatsApp: servicios, nivel y total elegidos (sin datos personales). Respeta los saltos de línea.
// "datos" son respuestas del cotizador (tipo de negocio, sistema que usa).
export function mensajePlan(items: ItemPlan[], codigo: string, conCodigo: boolean, datos: string[] = []): string {
  const r = calcularPlan(items, conCodigo);
  const total = r.soloACotizar ? ["Precio: a cotizar"] : [
    ...(r.descuento ? [`Código ${CODIGO}: ${PORCENTAJE} % menos en la implementación (-${dolares(r.descuento)}) y primer mes de mensualidad gratis`] : []),
    `Implementación: ${dolares(r.impl)} (pago único)`,
    `Mensualidad: ${dolares(r.mensual)}/mes${r.descuento ? " desde el segundo mes" : ""}`,
    "Precios sin IVA.",
  ];
  return [
    `Hola NODA, armé mi plan en noda.lat (${codigo}):`,
    ...r.lineas.map((l) => (l.monto ? `- ${l.nombre}, nivel ${infoNivel(l.nivel).nombre}` : `- ${l.nombre}: a cotizar`)),
    ...(r.combo ? ["Con precio de combo web + Atención 24/7."] : []),
    ...datos,
    ...total,
  ].join("\n");
}

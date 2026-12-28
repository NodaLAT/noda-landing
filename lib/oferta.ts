// =====================================================================
// OFERTA DE LANZAMIENTO: código de descuento para los primeros negocios
// ---------------------------------------------------------------------
// CUPOS_LIBRES se baja a mano cada vez que un negocio contrata con el código (el sitio no los cuenta solo).
// Con 0, la oferta desaparece de toda la web: barra, menú, precios, plan, cotizador, WhatsApp y "¿Cuánto cuesta?".
// El código da PORCENTAJE % menos en la implementación (pago único) y el primer mes de mensualidad gratis. Desde el
// segundo mes se paga la mensualidad normal, sin descuento. No aplica a Apps a medida (se cotiza aparte).
// =====================================================================
export const CUPOS = 5;
export const CUPOS_LIBRES: number = 5;
export const CODIGO = "NODA10";
export const PORCENTAJE = 10;

export const HAY_OFERTA = CUPOS_LIBRES > 0;
export const esCodigo = (texto: string) => HAY_OFERTA && texto.trim().toUpperCase() === CODIGO;
export const descuentoDe = (impl: number) => Math.round((impl * PORCENTAJE) / 100);

const quienes = CUPOS_LIBRES === CUPOS ? `Primeros ${CUPOS} negocios` : CUPOS_LIBRES === 1 ? "Queda 1 cupo" : `Quedan ${CUPOS_LIBRES} cupos`;
export const BENEFICIO = `${PORCENTAJE} % menos en la implementación + 1 mes gratis`;
export const OFERTA = `${quienes}: ${BENEFICIO}`;
export const OFERTA_CONDICION = "Desde el segundo mes pagas la mensualidad normal. Vale para todos los planes con precio. Confirmamos tu cupo por WhatsApp.";

// localStorage: la persona aplicó el código / cerró la barra.
export const CLAVE_CODIGO = "noda-codigo";
export const CLAVE_BARRA = "noda-barra-codigo";

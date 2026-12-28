// =====================================================================
// PRECIOS DE NODA — todos los precios en un solo lugar (USD, sin IVA)
// ---------------------------------------------------------------------
// Cada servicio tiene 3 niveles. Cada nivel: implementación (pago único) + mensualidad.
// Servicios sin entrada aquí (Apps a medida) muestran "Cotiza a medida".
// El precio "Desde" de portada y tarjetas es siempre el del nivel Básico.
// =====================================================================

export const SLUG_ATENCION = "atencion-y-ventas-whatsapp";
export const SLUG_WEBS = "webs-con-ia";

export type Nivel = "basico" | "estandar" | "avanzado";
export type Monto = { impl: number; mensual: number };
export type PrecioServicio = Record<Nivel, Monto>;

export type InfoNivel = {
  id: Nivel;
  nombre: string;
  resumen: string;
  conversaciones: string;      // solo para los servicios que atienden por WhatsApp
  recomendado?: boolean;
};

export const NIVELES: InfoNivel[] = [
  { id: "basico", nombre: "Básico", resumen: "Un flujo simple, sin conexión a otros sistemas.", conversaciones: "Hasta 1.000 conversaciones al mes" },
  { id: "estandar", nombre: "Estándar", resumen: "Varios flujos y asesores, conectado a tu agenda u hojas de cálculo.", conversaciones: "Hasta 3.000 conversaciones al mes", recomendado: true },
  { id: "avanzado", nombre: "Avanzado", resumen: "Conectado al sistema que ya usas, para alto volumen o varias sedes.", conversaciones: "Más de 3.000 conversaciones al mes" },
];
export const infoNivel = (id: Nivel) => NIVELES.find((n) => n.id === id)!;
export const esNivel = (x: unknown): x is Nivel => NIVELES.some((n) => n.id === x);

// [implementación, mensualidad] de Básico, Estándar y Avanzado.
const niveles = (b: [number, number], e: [number, number], a: [number, number]): PrecioServicio => ({
  basico: { impl: b[0], mensual: b[1] },
  estandar: { impl: e[0], mensual: e[1] },
  avanzado: { impl: a[0], mensual: a[1] },
});

// Las claves son los slugs de lib/servicios.ts.
export const PRECIOS: Record<string, PrecioServicio> = {
  [SLUG_ATENCION]: niveles([390, 59], [690, 119], [1290, 219]),
  "agendamiento-y-recordatorios": niveles([350, 49], [590, 89], [990, 169]),
  "cotizaciones-al-instante": niveles([390, 59], [690, 109], [1290, 209]),
  "interpretacion-de-documentos": niveles([450, 79], [850, 149], [1490, 249]),
  "crm-y-seguimiento-de-leads": niveles([350, 49], [590, 79], [990, 149]),
  "reportes-y-dashboards": niveles([290, 29], [490, 49], [890, 109]),
  [SLUG_WEBS]: niveles([450, 29], [890, 49], [1590, 109]),
};

// Combo: web + Atención 24/7 del MISMO nivel. Reemplaza la suma de los dos.
export const COMBO_WEB_ATENCION: PrecioServicio = niveles([790, 79], [1390, 149], [2690, 279]);

export const precioDe = (slug: string): PrecioServicio | undefined => PRECIOS[slug];

// Los precios más bajos del catálogo (para "desde").
const basicos = Object.values(PRECIOS).map((p) => p.basico);
export const DESDE: Monto = {
  impl: Math.min(...basicos.map((m) => m.impl)),
  mensual: Math.min(...basicos.map((m) => m.mensual)),
};

// Nota obligatoria junto a los precios.
export const NOTA_PRECIOS = "Precios referenciales en USD, sin IVA. El precio final te lo confirmamos por escrito. El consumo de WhatsApp se paga aparte, directamente a Meta.";

// Formato de montos de todo el sitio: punto para miles y coma para decimales; sin decimales si es entero.
// $1.000 · $250 · $89,90
export const dolares = (n: number) => {
  const [entero, dec] = (Number.isInteger(n) ? String(n) : n.toFixed(2)).split(".");
  return "$" + entero.replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (dec ? "," + dec : "");
};
// "$390 + $59/mes"
export const montoCorto = (m: Monto) => `${dolares(m.impl)} + ${dolares(m.mensual)}/mes`;

// Cotizador de Atención 24/7.
export const RUTA_COTIZADOR = "/servicios/atencion-24-7/cotizar";

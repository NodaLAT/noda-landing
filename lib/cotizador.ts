// Preguntas del cotizador de Atención 24/7 y de "¿Cuál me conviene?" (sin interfaz).
// Los precios están en lib/precios.ts y el cálculo del total, en lib/plan.ts.
import { SLUG_ATENCION, SLUG_WEBS, type Nivel } from "./precios";
import { SERVICIOS } from "./servicios";
import type { ItemPlan } from "./plan";

export const NEGOCIOS = ["Tienda", "Ferretería", "Restaurante", "Clínica o consultorio", "Laboratorio", "Taller", "Inmobiliaria", "Otro"];

export const VOLUMENES: { id: string; nombre: string; nivel: Nivel }[] = [
  { id: "1000", nombre: "Menos de 1.000", nivel: "basico" },
  { id: "3000", nombre: "Entre 1.000 y 3.000", nivel: "estandar" },
  { id: "mas", nombre: "Más de 3.000", nivel: "avanzado" },
];

export const SISTEMAS: { id: string; nombre: string; nivel: Nivel }[] = [
  { id: "no", nombre: "No, todo a mano", nivel: "basico" },
  { id: "hojas", nombre: "Agenda u hojas de cálculo", nivel: "estandar" },
  { id: "si", nombre: "Sí, un sistema propio", nivel: "avanzado" },
];

const ORDEN: Nivel[] = ["basico", "estandar", "avanzado"];
export const nivelMayor = (a: Nivel, b: Nivel): Nivel => (ORDEN.indexOf(a) >= ORDEN.indexOf(b) ? a : b);

// Servicio con el que conviene empezar según el negocio (los demás empiezan por Atención 24/7).
const PRIMERO: Record<string, string> = {
  "Clínica o consultorio": "agendamiento-y-recordatorios",
  "Laboratorio": "interpretacion-de-documentos",
  "Taller": "cotizaciones-al-instante",
  "Inmobiliaria": "crm-y-seguimiento-de-leads",
};

export type Recomendacion = ItemPlan & { nombre: string; porque: string };

// "¿Cuál me conviene?": el nivel es el mayor que piden el volumen y el sistema.
export function recomendar(negocio: string, volumen: string, sistema: string): Recomendacion {
  const v = VOLUMENES.find((x) => x.id === volumen)!;
  const s = SISTEMAS.find((x) => x.id === sistema)!;
  const slug = PRIMERO[negocio] ?? SLUG_ATENCION;
  const razones = [
    ...(v.nivel === "basico" ? [] : [v.nivel === "avanzado" ? "recibes un volumen alto de mensajes" : "ya recibes bastantes mensajes al mes"]),
    ...(s.nivel === "basico" ? [] : [s.nivel === "avanzado" ? "conviene conectarlo al sistema que ya usas" : "lo conectamos a tu agenda u hojas de cálculo"]),
  ];
  return {
    slug,
    nivel: nivelMayor(v.nivel, s.nivel),
    nombre: SERVICIOS.find((x) => x.slug === slug)!.corto,
    porque: razones.length ? razones.join(" y ") : "para tu volumen alcanza con un flujo simple, sin conectar nada más",
  };
}

// Plan que arma el cotizador de Atención 24/7.
export const itemsCotizador = (nivel: Nivel, conWeb: boolean): ItemPlan[] =>
  [{ slug: SLUG_ATENCION, nivel }, ...(conWeb ? [{ slug: SLUG_WEBS, nivel }] : [])];

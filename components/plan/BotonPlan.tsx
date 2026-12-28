"use client";

import type { Nivel } from "@/lib/precios";
import { usePlan } from "./PlanProvider";

// Botón "Agregar a mi plan": en las páginas de servicio ("pagina"), en las tarjetas de /servicios
// ("tarjeta") y en cada nivel del bloque de precio (con "nivel" fijo).
export default function BotonPlan({ slug, variante = "pagina", nivel }: { slug: string; variante?: "pagina" | "tarjeta"; nivel?: Nivel }) {
  const { items, nivel: actual, agregar, quitar } = usePlan();
  const item = items.find((i) => i.slug === slug);
  const puesto = !!item && (!nivel || item.nivel === nivel);
  const poner = () => agregar({ slug, nivel: nivel ?? actual });

  if (variante === "tarjeta") {
    return (
      <button type="button" className={`p3-tarjeta-plan${puesto ? " is-puesto" : ""}`} onClick={() => (puesto ? quitar(slug) : poner())}>
        {puesto ? "En tu plan ✓" : "Agregar a mi plan"}
      </button>
    );
  }
  if (puesto) {
    return (
      <span className="p3-bt-plan-estado">
        <span className="p3-bt-plan-ok">En tu plan ✓</span>
        <button type="button" className="p3-bt-plan-quitar" onClick={() => quitar(slug)}>Quitar</button>
      </span>
    );
  }
  return (
    <button type="button" className="p3-btn p3-btn-outline p3-bt-plan" onClick={poner}>
      {nivel && item ? "Cambiar a este nivel" : "Agregar a mi plan"}
    </button>
  );
}

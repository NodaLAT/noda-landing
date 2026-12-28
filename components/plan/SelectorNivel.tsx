"use client";

import { useId } from "react";
import { NIVELES, type Nivel } from "@/lib/precios";

// Control Básico / Estándar / Avanzado (radios nativos: se maneja con las flechas del teclado).
// valor null = el plan mezcla niveles y ninguno queda marcado. "chico": versión para cada servicio de /plan.
export default function SelectorNivel({ valor, onCambio, etiqueta, chico = false }: {
  valor: Nivel | null; onCambio: (n: Nivel) => void; etiqueta: string; chico?: boolean;
}) {
  const nombre = useId();
  const i = NIVELES.findIndex((n) => n.id === valor);
  return (
    <fieldset className={`p3-niv${chico ? " p3-niv--chico" : ""}`}>
      <legend className="p3-sr">{etiqueta}</legend>
      {i >= 0 && <span className="p3-niv-marca" style={{ "--n": i } as React.CSSProperties} aria-hidden="true" />}
      {NIVELES.map((n) => (
        <label key={n.id} className="p3-niv-op">
          <input type="radio" name={nombre} checked={valor === n.id} onChange={() => onCambio(n.id)} />
          <span>{n.nombre}{n.recomendado && <span className="p3-sr"> (recomendado)</span>}</span>
        </label>
      ))}
    </fieldset>
  );
}

"use client";

import { useId, useState } from "react";
import { CODIGO, HAY_OFERTA, OFERTA, OFERTA_CONDICION, BENEFICIO } from "@/lib/oferta";
import { dolares } from "@/lib/precios";
import { usePlan } from "./PlanProvider";

// Campo del código de descuento (plan en vivo, /plan, panel lateral y cotizador). "descuento": lo que ya bajó el total.
export default function CodigoDescuento({ descuento }: { descuento: number }) {
  const { conCodigo, aplicarCodigo, quitarCodigo } = usePlan();
  const [texto, setTexto] = useState("");
  const [error, setError] = useState(false);
  const id = useId();
  if (!HAY_OFERTA) return null;

  return (
    <div className="p3-codigo">
      {conCodigo ? (
        <p className="p3-codigo-ok" role="status">
          <b>Código {CODIGO} aplicado:</b> {descuento > 0 ? `${dolares(descuento)} menos en la implementación y primer mes gratis.` : `${BENEFICIO}.`}{" "}
          <button type="button" className="p3-enlace-boton" onClick={quitarCodigo}>Quitar</button>
        </p>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); setError(!aplicarCodigo(texto)); }}>
          <label htmlFor={id}>{OFERTA}. Código: <b>{CODIGO}</b></label>
          <div className="p3-codigo-fila">
            <input id={id} type="text" value={texto} placeholder="Escribe tu código" autoComplete="off" autoCapitalize="characters" spellCheck={false}
              aria-invalid={error} aria-describedby={error ? `${id}-e` : undefined} onChange={(e) => { setTexto(e.target.value); setError(false); }} />
            <button type="submit" className="p3-btn p3-btn-outline p3-btn-sm">Aplicar</button>
          </div>
          {error && <p id={`${id}-e`} className="p3-codigo-error" role="alert">Ese código no es válido. Revisa que diga {CODIGO}.</p>}
        </form>
      )}
      <small>{OFERTA_CONDICION}</small>
    </div>
  );
}

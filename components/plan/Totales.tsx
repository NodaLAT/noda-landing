"use client";

import { NOTA_PRECIOS, dolares, infoNivel, montoCorto } from "@/lib/precios";
import type { ResultadoPlan } from "@/lib/plan";
import CodigoDescuento from "./CodigoDescuento";
import Numero from "@/components/precios/Numero";

// Resumen de precios del plan. Lo comparten la portada (PlanVivo), /plan, el panel lateral y el
// cotizador, para que muestren exactamente los mismos totales y notas.

// Desglose por servicio (nivel y precio de cada uno) y lo que baja el combo.
export function DetalleLineas({ r }: { r: ResultadoPlan }) {
  return (
    <ul className="p3-plan-detalle-lista">
      {r.lineas.map((l) => (
        <li key={l.slug} className="p3-plan-detalle-fila">
          <span>{l.nombre}{l.monto && <small className="p3-plan-detalle-sub"> {infoNivel(l.nivel).nombre}</small>}</span>
          <b>{l.monto ? montoCorto(l.monto) : "A cotizar"}</b>
        </li>
      ))}
    </ul>
  );
}

export default function Totales({ r }: { r: ResultadoPlan }) {
  return (
    <>
      <dl className="p3-cot-totales">
        <div>
          <dt>Implementación <small>(pago único)</small></dt>
          <dd><span className="p3-monto p3-cot-grande">{r.soloACotizar ? "A cotizar" : <Numero valor={r.impl} />}</span></dd>
        </div>
        <div>
          <dt>Mensualidad{r.descuento > 0 && <small> (primer mes gratis)</small>}</dt>
          <dd><span className="p3-monto p3-cot-grande">{r.soloACotizar ? "A cotizar" : <><Numero valor={r.mensual} />/mes</>}</span></dd>
        </div>
      </dl>
      {!r.soloACotizar && <CodigoDescuento descuento={r.descuento} />}
      {r.combo && (
        <p className="p3-cot-ahorro">
          Combo web + Atención 24/7: ahorras {dolares(r.combo.ahorro.impl)} en la implementación y {dolares(r.combo.ahorro.mensual)} cada mes.
        </p>
      )}
      {r.hayACotizar && !r.soloACotizar && <p className="p3-cot-integra">Apps a medida se cotiza aparte.</p>}
      <p className="p3-precio-notas">{NOTA_PRECIOS}</p>
    </>
  );
}

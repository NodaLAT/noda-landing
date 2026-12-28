"use client";

import { PRECIOS, SLUG_ATENCION, dolares } from "@/lib/precios";
import { calcularPlan } from "@/lib/plan";
import { WHATSAPP_URL } from "@/lib/site";
import { usePlan } from "./PlanProvider";

// Barra fija de celular: el precio y WhatsApp siempre a mano. Sin plan muestra el "desde" del bot;
// con plan, el total (tocarlo abre el detalle). No va en /plan ni en el cotizador: tienen la suya.
const BOT = PRECIOS[SLUG_ATENCION].basico;

export default function BarraMovil() {
  const { items, enviar, abrirPanel, conCodigo } = usePlan();
  const r = calcularPlan(items, conCodigo);
  return (
    <div className="p3-fija" role="region" aria-label="Precio y WhatsApp">
      {items.length === 0 ? (
        <>
          <a href="/#planes" className="p3-fija-txt"><small>Bot de WhatsApp desde</small><b>{dolares(BOT.impl)} + {dolares(BOT.mensual)}/mes</b></a>
          <a href={WHATSAPP_URL} className="p3-btn p3-btn-acento p3-btn-sm">WhatsApp</a>
        </>
      ) : (
        <>
          <button type="button" className="p3-fija-txt" onClick={abrirPanel}>
            <small>Tu plan · {items.length} {items.length === 1 ? "servicio" : "servicios"}</small>
            <b>{r.soloACotizar ? "A cotizar" : `${dolares(r.impl)} + ${dolares(r.mensual)}/mes`}</b>
          </button>
          <button type="button" className="p3-btn p3-btn-acento p3-btn-sm" onClick={enviar}>WhatsApp</button>
        </>
      )}
    </div>
  );
}

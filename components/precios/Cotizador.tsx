"use client";

import { useState } from "react";
import { COMBO_WEB_ATENCION, NIVELES, PRECIOS, SLUG_ATENCION, dolares, infoNivel, montoCorto, type Nivel } from "@/lib/precios";
import { NEGOCIOS, SISTEMAS, itemsCotizador, nivelMayor } from "@/lib/cotizador";
import { calcularPlan, mensajePlan, nuevoCodigo } from "@/lib/plan";
import { whatsappLink } from "@/lib/site";
import { usePlan } from "@/components/plan/PlanProvider";
import Totales, { DetalleLineas } from "@/components/plan/Totales";

// Cotizador de Atención 24/7: 4 pasos con controles nativos (radios y casillas, accesibles con teclado)
// y un resumen fijo (al costado en computadora; en celular, una barra compacta abajo que al tocarla
// despliega el detalle). Sin formulario de datos: el botón abre WhatsApp con lo elegido.
export default function Cotizador() {
  const [detalle, setDetalle] = useState(false);     // celular: detalle del resumen desplegado
  const [negocio, setNegocio] = useState<string | null>(null);
  const [nivel, setNivel] = useState<Nivel>("basico");
  const [sistema, setSistema] = useState<string | null>(null);
  const [conWeb, setConWeb] = useState(false);
  const { agregar, conCodigo, nombre } = usePlan();

  const items = itemsCotizador(nivel, conWeb);
  const r = calcularPlan(items, conCodigo);
  const s = SISTEMAS.find((x) => x.id === sistema);
  const sugerido = s && nivelMayor(s.nivel, nivel) !== nivel ? s.nivel : null;   // el nivel elegido no alcanza para conectar
  const pedir = () => {
    const datos = [nombre && `Mi negocio: ${nombre}`, negocio && `Tipo de negocio: ${negocio}`, s && `Sistema que uso: ${s.nombre}`].filter((x): x is string => !!x);
    window.open(whatsappLink(mensajePlan(items, nuevoCodigo(), conCodigo, datos)), "_blank", "noopener");
  };

  return (
    <div className="p3-cot">
      <form className="p3-cot-pasos" onSubmit={(ev) => ev.preventDefault()} aria-label="Arma tu cotización">
        <fieldset className="p3-cot-paso">
          <legend><span className="p3-cot-num">01</span> Tu negocio</legend>
          <div className="p3-cot-chips">
            {NEGOCIOS.map((n) => (
              <label key={n} className="p3-cot-chip">
                <input type="radio" name="negocio" value={n} checked={negocio === n} onChange={() => setNegocio(n)} />
                <span>{n}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="p3-cot-paso">
          <legend><span className="p3-cot-num">02</span> Elige tu nivel</legend>
          {NIVELES.map((n) => (
            <label key={n.id} className="p3-cot-opcion">
              <input type="radio" name="nivel" value={n.id} checked={nivel === n.id} onChange={() => setNivel(n.id)} />
              <span className="p3-cot-check p3-cot-check--radio" aria-hidden="true" />
              <span className="p3-cot-op-txt">
                <strong>{n.nombre}{n.recomendado && <span className="p3-recomendado">Recomendado</span>}</strong>
                <span>{n.resumen} {n.conversaciones}.</span>
              </span>
              <span className="p3-cot-op-precio">{montoCorto(PRECIOS[SLUG_ATENCION][n.id])}</span>
            </label>
          ))}
        </fieldset>

        <fieldset className="p3-cot-paso">
          <legend><span className="p3-cot-num">03</span> ¿Usas algún sistema en tu negocio?</legend>
          <div className="p3-cot-chips">
            {SISTEMAS.map((x) => (
              <label key={x.id} className="p3-cot-chip">
                <input type="radio" name="sistema" value={x.id} checked={sistema === x.id} onChange={() => setSistema(x.id)} />
                <span>{x.nombre}</span>
              </label>
            ))}
          </div>
          <div aria-live="polite">
            {sugerido && (
              <p className="p3-cot-nota p3-cot-nota--destacada">
                Para conectarlo te conviene el nivel {infoNivel(sugerido).nombre}.{" "}
                <button type="button" className="p3-enlace-boton" onClick={() => setNivel(sugerido)}>Cambiar a {infoNivel(sugerido).nombre}</button>
              </p>
            )}
          </div>
        </fieldset>

        <fieldset className="p3-cot-paso">
          <legend><span className="p3-cot-num">04</span> ¿También necesitas una página web?</legend>
          <label className="p3-cot-opcion">
            <input type="checkbox" checked={conWeb} onChange={(ev) => setConWeb(ev.target.checked)} />
            <span className="p3-cot-check" aria-hidden="true" />
            <span className="p3-cot-op-txt"><strong>Sumar una web del mismo nivel</strong><span>Con precio de combo por los dos servicios.</span></span>
            <span className="p3-cot-op-precio">Los dos: {montoCorto(COMBO_WEB_ATENCION[nivel])}</span>
          </label>
        </fieldset>
      </form>

      <aside className={`p3-cot-resumen${detalle ? " is-abierto" : ""}`} aria-labelledby="p3-cot-resumen-t">
        {/* celular: barra compacta (máx. 76 px); tocarla despliega el detalle */}
        <div className="p3-cot-barra">
          <button type="button" className="p3-cot-barra-btn" aria-expanded={detalle} aria-controls="p3-cot-detalle" onClick={() => setDetalle((d) => !d)}>
            <span className="p3-cot-barra-txt">
              Total <b>{dolares(r.impl)}</b> + <b>{dolares(r.mensual)}/mes</b>
              <span className="p3-sr"> Ver el detalle</span>
            </span>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="m6 15 6-6 6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button type="button" className="p3-btn p3-btn-acento p3-btn-sm p3-cot-barra-cta" onClick={pedir}>WhatsApp</button>
        </div>
        <div id="p3-cot-detalle" className="p3-cot-detalle">
          <h2 id="p3-cot-resumen-t" className="p3-caja-t">Tu cotización</h2>
          <DetalleLineas r={r} />
          <Totales r={r} />
          <button type="button" className="p3-btn p3-btn-acento p3-shine p3-cot-boton" onClick={pedir}>Pedir mi propuesta por WhatsApp</button>
          <button type="button" className="p3-btn p3-btn-outline p3-cot-plan" onClick={() => items.forEach((i) => agregar(i))}>Agregar a mi plan</button>
        </div>
      </aside>
    </div>
  );
}

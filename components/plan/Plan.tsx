"use client";

import { useState } from "react";
import { SERVICIOS } from "@/lib/servicios";
import { dolares, infoNivel, montoCorto, precioDe } from "@/lib/precios";
import { calcularPlan } from "@/lib/plan";
import { IconoServicio } from "@/components/portada/Iconos";
import SelectorNivel from "./SelectorNivel";
import Totales, { DetalleLineas } from "./Totales";
import { usePlan } from "./PlanProvider";

// "Arma tu plan": a la izquierda los 8 servicios para agregar o quitar, cada uno con su nivel (aquí se
// pueden mezclar); a la derecha el resumen fijo. En celular, el resumen es una barra compacta abajo que
// se despliega (mismas clases que el cotizador: .p3-cot-resumen / .p3-cot-barra).
export default function Plan() {
  const { items, nivel, agregar, quitar, vaciar, enviar, conCodigo } = usePlan();
  const [detalle, setDetalle] = useState(false);     // celular: resumen desplegado
  const r = calcularPlan(items, conCodigo);
  const vacio = items.length === 0;

  return (
    <div className="p3-cot p3-plan">
      <div className="p3-plan-lista">
        {SERVICIOS.map((s) => {
          const item = items.find((i) => i.slug === s.slug);
          const precio = precioDe(s.slug);
          const n = item?.nivel ?? nivel;
          return (
            <article key={s.slug} className={`p3-plan-serv${item ? " is-puesto" : ""}`}>
              <div className="p3-plan-serv-cab">
                <span className="p3-plan-serv-ico p3-ico-linea"><IconoServicio icono={s.icono} size={24} /></span>
                <div className="p3-plan-serv-txt">
                  <h2 className="p3-plan-serv-t">{s.corto}</h2>
                  <p className="p3-plan-serv-linea">{s.linea}</p>
                  <p className="p3-plan-serv-precio">
                    {precio ? <><span className="p3-monto">{montoCorto(precio[n])}</span> <small>{infoNivel(n).nombre}</small></> : <span className="p3-precio-medida">A cotizar</span>}
                  </p>
                </div>
                {item ? (
                  <span className="p3-plan-serv-acc">
                    <span className="p3-plan-puesto" aria-hidden="true">En tu plan ✓</span>
                    <button type="button" className="p3-plan-quitar" onClick={() => quitar(s.slug)}>
                      Quitar<span className="p3-sr"> {s.corto} del plan</span>
                    </button>
                  </span>
                ) : (
                  <button type="button" className="p3-btn p3-btn-outline p3-btn-sm p3-plan-agregar" onClick={() => agregar({ slug: s.slug, nivel }, false)}>
                    Agregar<span className="p3-sr"> {s.corto}</span> a mi plan
                  </button>
                )}
              </div>
              {item && precio && (
                <div className="p3-plan-opciones">
                  <SelectorNivel chico valor={item.nivel} etiqueta={`Nivel de ${s.corto}`} onCambio={(x) => agregar({ slug: s.slug, nivel: x }, false)} />
                  <p className="p3-plan-serv-linea">{infoNivel(item.nivel).resumen}</p>
                </div>
              )}
            </article>
          );
        })}
      </div>

      <aside className={`p3-cot-resumen p3-plan-resumen${detalle ? " is-abierto" : ""}`} aria-labelledby="p3-plan-resumen-t">
        {/* celular: barra compacta; tocarla despliega el detalle */}
        <div className="p3-cot-barra">
          <button type="button" className="p3-cot-barra-btn" aria-expanded={detalle} aria-controls="p3-plan-detalle" onClick={() => setDetalle((d) => !d)}>
            <span className="p3-cot-barra-txt">
              {vacio ? "Tu plan está vacío" : r.soloACotizar ? "Tu plan: a cotizar" : <>Total <b>{dolares(r.impl)}</b> + <b>{dolares(r.mensual)}/mes</b></>}
              <span className="p3-sr"> Ver el detalle del plan</span>
            </span>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="m6 15 6-6 6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button type="button" className="p3-btn p3-btn-acento p3-btn-sm p3-cot-barra-cta" onClick={enviar} disabled={vacio}>WhatsApp</button>
        </div>

        <div id="p3-plan-detalle" className="p3-cot-detalle">
          <h2 id="p3-plan-resumen-t" className="p3-caja-t">Tu plan</h2>
          {vacio ? (
            <p className="p3-plan-vacio">Todavía no agregaste servicios. Elige uno para empezar.</p>
          ) : (
            <>
              <DetalleLineas r={r} />
              <Totales r={r} />
              <button type="button" className="p3-btn p3-btn-acento p3-shine p3-cot-boton p3-plan-enviar" onClick={enviar}>Enviar mi plan por WhatsApp</button>
              <button type="button" className="p3-btn p3-btn-outline p3-btn-sm p3-plan-vaciar" onClick={vaciar}>Vaciar plan</button>
            </>
          )}
        </div>
      </aside>
    </div>
  );
}

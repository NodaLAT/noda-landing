"use client";

import { useState } from "react";
import { infoNivel, montoCorto, precioDe } from "@/lib/precios";
import { NEGOCIOS, SISTEMAS, VOLUMENES, recomendar, type Recomendacion } from "@/lib/cotizador";

// "¿No sabes cuál elegir?": 3 preguntas y recomienda un servicio, su nivel y su precio.
const PREGUNTAS = [
  { id: "negocio", texto: "¿Qué tipo de negocio tienes?", opciones: NEGOCIOS.map((n) => ({ id: n, nombre: n })) },
  { id: "volumen", texto: "¿Cuántas conversaciones recibes al mes?", opciones: VOLUMENES },
  { id: "sistema", texto: "¿Usas algún sistema en tu negocio?", opciones: SISTEMAS },
];

export default function AyudaPlan({ onUsar }: { onUsar: (r: Recomendacion) => void }) {
  const [resp, setResp] = useState<Record<string, string>>({});
  const faltan = PREGUNTAS.filter((p) => !resp[p.id]).length;
  const r = faltan === 0 ? recomendar(resp.negocio, resp.volumen, resp.sistema) : null;

  return (
    <details className="pv-ayuda">
      <summary>¿No sabes cuál elegir? Responde 3 preguntas</summary>
      <div className="pv-ayuda-cuerpo">
        {PREGUNTAS.map((p) => (
          <fieldset key={p.id} className="pv-ayuda-preg">
            <legend>{p.texto}</legend>
            <div className="p3-cot-chips">
              {p.opciones.map((o) => (
                <label key={o.id} className="p3-cot-chip">
                  <input type="radio" name={`ayuda-${p.id}`} checked={resp[p.id] === o.id} onChange={() => setResp((x) => ({ ...x, [p.id]: o.id }))} />
                  <span>{o.nombre}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
        <div className="pv-ayuda-res" aria-live="polite">
          {r ? (
            <>
              <p>Te conviene empezar con <b>{r.nombre}, nivel {infoNivel(r.nivel).nombre}</b>: {r.porque}.</p>
              <p className="p3-monto pv-ayuda-precio">{montoCorto(precioDe(r.slug)![r.nivel])}</p>
              <button type="button" className="p3-btn p3-btn-outline p3-btn-sm" onClick={() => onUsar(r)}>Ponerlo en mi plan</button>
            </>
          ) : <p>{faltan === 1 ? "Falta 1 respuesta" : `Faltan ${faltan} respuestas`} para tu recomendación.</p>}
        </div>
      </div>
    </details>
  );
}

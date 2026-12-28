"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { SERVICIOS, EXTRA_A_MEDIDA, type Servicio } from "@/lib/servicios";
import { DESDE, NOTA_PRECIOS, SLUG_ATENCION, SLUG_WEBS, dolares, infoNivel, montoCorto, precioDe, type Nivel } from "@/lib/precios";
import { RUTA_PLAN, calcularPlan } from "@/lib/plan";
import { WHATSAPP_URL, whatsappLink } from "@/lib/site";
import { IconoServicio } from "@/components/portada/Iconos";
import VistaActiva from "@/components/servicios/VistaActiva";
import Numero from "@/components/precios/Numero";
import SelectorNivel from "./SelectorNivel";
import CodigoDescuento from "./CodigoDescuento";
import AyudaPlan from "./AyudaPlan";
import { usePlan } from "./PlanProvider";

// PLANES (portada): "plan en vivo". Al tocar un servicio se agrega al plan y la pantalla muestra cómo
// trabajaría (chat, calendario, proforma, tablero, panel, web...). El total se actualiza solo.
// En celular la pantalla va primero y queda pegada arriba mientras se elige (styles/planes.css).
const servicio = (slug: string) => SERVICIOS.find((s) => s.slug === slug)!;
const PRINCIPALES = [SLUG_ATENCION, SLUG_WEBS].map(servicio);
const EXTRAS = SERVICIOS.filter((s) => !PRINCIPALES.includes(s));

// Qué pasa cuando dos servicios trabajan juntos.
const CRM = "crm-y-seguimiento-de-leads", AGENDA = "agendamiento-y-recordatorios", COTIZA = "cotizaciones-al-instante";
const JUNTOS: [string, string, string][] = [
  [SLUG_ATENCION, SLUG_WEBS, "tu web trae la visita y el asistente la atiende por WhatsApp."],
  [SLUG_ATENCION, CRM, "cada persona que escribe por WhatsApp entra sola a tu CRM."],
  [SLUG_ATENCION, AGENDA, "tu cliente pregunta y reserva en el mismo chat."],
  [SLUG_ATENCION, COTIZA, "tu cliente pregunta y recibe su cotización en el mismo chat."],
  [COTIZA, CRM, "cada cotización queda junto al contacto en tu CRM."],
];

export default function PlanVivo() {
  const { items, nivel, tiene, agregar, quitar, elegirNivel, enviar, conCodigo, nombre, ponerNombre } = usePlan();
  const [vista, setVista] = useState(SLUG_ATENCION);      // servicio que muestra la pantalla
  const pantallaRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const r = calcularPlan(items, conCodigo);

  // La pestaña activa siempre a la vista (la tira se desliza en horizontal).
  useEffect(() => {
    const tira = tabsRef.current, tab = tira?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (tira && tab) tira.scrollLeft = tab.offsetLeft - (tira.clientWidth - tab.offsetWidth) / 2;
  }, [vista, items.length]);

  const vacio = items.length === 0;
  const mezcla = items.some((i) => i.nivel !== items[0].nivel);
  const comun: Nivel | null = vacio ? nivel : mezcla ? null : items[0].nivel;
  const actual = servicio(vista);
  const junto = JUNTOS.find(([a, b]) => (a === vista || b === vista) && tiene(a) && tiene(b));

  const tocar = (s: Servicio) => {
    if (!tiene(s.slug)) { agregar({ slug: s.slug, nivel: comun ?? nivel }, false); setVista(s.slug); return; }
    quitar(s.slug);
    const resto = items.filter((i) => i.slug !== s.slug);
    if (vista === s.slug && resto.length) setVista(resto[resto.length - 1].slug);
  };

  const tarjeta = (s: Servicio, grande: boolean) => {
    const puesto = tiene(s.slug);
    const precio = precioDe(s.slug);
    const n = items.find((i) => i.slug === s.slug)?.nivel ?? comun ?? nivel;
    return (
      <button key={s.slug} type="button" className={`pv-serv${grande ? " pv-serv--grande" : ""}`} aria-pressed={puesto} onClick={() => tocar(s)}>
        <span className="pv-serv-ico p3-ico-linea" aria-hidden="true"><IconoServicio icono={s.icono} size={grande ? 24 : 20} /></span>
        <span className="pv-serv-txt">
          <b>{grande && s.slug === SLUG_ATENCION ? "Bot de WhatsApp 24/7" : s.corto}</b>
          <span className="pv-serv-precio">{precio ? montoCorto(precio[n]) : "A cotizar"}</span>
        </span>
        <span className="pv-serv-mas" aria-hidden="true">{puesto ? "✓" : "+"}</span>
      </button>
    );
  };

  return (
    <section className="p3-sec pv-sec" id="planes">
      <div className="p3-wrap">
        <span className="p3-eyebrow">Planes</span>
        <h2 className="p3-h2">Arma tu plan y míralo funcionar.</h2>
        <p className="p3-p">Desde {dolares(DESDE.impl)} de implementación y {dolares(DESDE.mensual)} al mes. Toca lo que necesitas: la pantalla te muestra cómo trabajaría y el precio se suma solo.</p>

        <div className="pv-nombre">
          <label htmlFor="pv-nombre">¿Cómo se llama tu negocio? <small>(opcional, para verlo en la pantalla)</small></label>
          <input id="pv-nombre" type="text" maxLength={40} autoComplete="organization" placeholder="Ej.: Panadería Sol" defaultValue={nombre}
            onChange={(e) => { ponerNombre(e.target.value); if (vista !== SLUG_ATENCION && vista !== SLUG_WEBS) setVista(SLUG_ATENCION); }} />
        </div>

        <div className="pv">
          <div className="pv-pantalla" ref={pantallaRef}>
            {items.length > 1 && (
              <div className="pv-tabs" ref={tabsRef} role="group" aria-label="Ver en la pantalla">
                {items.map((i) => (
                  <button key={i.slug} type="button" className="pv-tab" aria-pressed={vista === i.slug} onClick={() => setVista(i.slug)}>{servicio(i.slug).corto}</button>
                ))}
              </div>
            )}
            <VistaActiva key={vista} icono={actual.icono} clase="pv-vista" />
            <p className="pv-pie" aria-live="polite">
              {junto ? <><b>Juntos:</b> {junto[2]}</> : <><b>{actual.corto}:</b> {actual.linea}</>}
            </p>
          </div>

          <div className="pv-elige">
            <div>
              <SelectorNivel valor={comun} onCambio={elegirNivel} etiqueta="Nivel del plan" />
              <p className="pv-nivel-txt" aria-live="polite">
                {comun
                  ? <>{infoNivel(comun).recomendado && <span className="p3-recomendado">Recomendado</span>}{infoNivel(comun).resumen} {infoNivel(comun).conversaciones}.</>
                  : <>Tu plan mezcla niveles. Toca uno para igualarlos o <Link href={RUTA_PLAN}>edítalos uno por uno</Link>.</>}
              </p>
            </div>
            <div className="pv-grupo pv-grupo--grande">{PRINCIPALES.map((s) => tarjeta(s, true))}</div>
            <div>
              <h3 className="pv-grupo-t">Súmale a tu plan</h3>
              <div className="pv-grupo">{EXTRAS.map((s) => tarjeta(s, false))}</div>
            </div>
          </div>
        </div>

        {/* fuera de .pv: en celular, la pantalla pegada se suelta al llegar a las preguntas */}
        <AyudaPlan onUsar={(x) => {
          elegirNivel(x.nivel);
          agregar({ slug: x.slug, nivel: x.nivel }, false);
          setVista(x.slug);
          const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          pantallaRef.current?.scrollIntoView({ block: "center", behavior: quieto ? "auto" : "smooth" });
        }} />

        <CodigoDescuento descuento={r.descuento} />

        {/* total: en computadora acompaña abajo toda la sección; en celular lo hace la barra fija (BarraMovil) */}
        <div className="pv-total">
          <div className="pv-total-t">
            <h3 className="p3-caja-t">{vacio ? "Tu plan" : `Tu plan · ${items.length} ${items.length === 1 ? "servicio" : "servicios"}`}</h3>
            <p>
              {vacio ? "Toca un servicio para ver tu total."
                : r.combo ? `Combo web + Atención 24/7: ahorras ${dolares(r.combo.ahorro.impl)} y ${dolares(r.combo.ahorro.mensual)} cada mes.`
                : r.soloACotizar ? "Te lo cotizamos después del diagnóstico gratuito."
                : r.hayACotizar ? "Apps a medida se cotiza aparte." : "El total se actualiza con cada cambio."}
            </p>
          </div>
          {!vacio && !r.soloACotizar && (
            <dl className="pv-montos">
              <div><dt>Implementación{r.descuento > 0 ? " con tu código" : ", pago único"}</dt><dd><Numero valor={r.impl} /></dd></div>
              <div><dt>Mensualidad{r.descuento > 0 && ", primer mes gratis"}</dt><dd><Numero valor={r.mensual} />/mes</dd></div>
            </dl>
          )}
          {vacio
            ? <a href={WHATSAPP_URL} className="p3-btn p3-btn-acento p3-shine pv-boton">Cotiza por WhatsApp</a>
            : <button type="button" className="p3-btn p3-btn-acento p3-shine pv-boton" onClick={enviar}>Quiero este plan por WhatsApp</button>}
        </div>
        <p className="p3-precio-notas">{NOTA_PRECIOS}</p>

        <div className="p3-tarjeta-extra p3-red-extra">
          <p className="p3-tarjeta-extra-t">{EXTRA_A_MEDIDA.titulo}</p>
          <a href={whatsappLink(EXTRA_A_MEDIDA.mensaje)} className="p3-btn p3-btn-outline">{EXTRA_A_MEDIDA.boton}</a>
        </div>
      </div>
    </section>
  );
}

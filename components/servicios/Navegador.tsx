"use client";

import { usePlan } from "@/components/plan/PlanProvider";
import { IconoWhatsApp } from "./Vistas";

// Webs: navegador claro con una web ficticia ("Café La Ronda") o con el nombre que escribió la persona en Planes,
// botón flotante de WhatsApp y su resultado de búsqueda.
export default function Navegador() {
  const { nombre } = usePlan();
  const w = nombre
    ? { nombre, url: "tunegocio.com", ruta: "inicio", titulo: `Bienvenido a ${nombre}`, botones: ["Ver más", "Contacto"], serp: `${nombre} | Sitio oficial`, desc: "Conoce lo que hacemos y escríbenos. Te respondemos al instante por WhatsApp." }
    : { nombre: "Café La Ronda", url: "cafelaronda.com", ruta: "menu", titulo: "Café de altura y desayunos todo el día", botones: ["Ver el menú", "Reservar"], serp: "Café La Ronda | Desayunos y café de altura", desc: "Pide tu desayuno o reserva tu mesa. Te respondemos al instante por WhatsApp." };
  return (
    <div className="bv-webs">
      <div className="bv-nav">
        <span className="bv-nav-barra"><i /><i /><i /><b>{w.url}</b><span className="bv-demo">Demo</span></span>
        <span className="bv-sitio">
          <span className="bv-sitio-top"><b>{w.nombre}</b><span><i /><i /><i /></span></span>
          <span className="bv-sitio-t">{w.titulo}</span>
          <span className="bv-sitio-btns"><em>{w.botones[0]}</em><em className="is-borde">{w.botones[1]}</em></span>
        </span>
        <span className="bv-wa-flota"><IconoWhatsApp size={15} /></span>
      </div>
      <div className="bv-serp">
        <span className="bv-serp-url">{w.url} › {w.ruta}</span>
        <span className="bv-serp-t">{w.serp}</span>
        <span className="bv-serp-d">{w.desc}</span>
      </div>
    </div>
  );
}

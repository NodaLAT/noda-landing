"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CLAVE_PLAN, NIVEL_INICIAL, mensajePlan, normalizar, nuevoCodigo, type ItemPlan } from "@/lib/plan";
import type { Nivel } from "@/lib/precios";
import { CLAVE_CODIGO, CODIGO, esCodigo } from "@/lib/oferta";
import { whatsappLink } from "@/lib/site";
import PanelPlan from "./PanelPlan";

// Estado global del plan. Vive en localStorage (con try/catch; si falla, funciona solo en memoria),
// para que el plan no se pierda al cambiar de página. No guarda ningún dato personal.

type PlanCtx = {
  items: ItemPlan[];
  nivel: Nivel;                                             // nivel con el que se agregan los servicios nuevos
  tiene: (slug: string) => boolean;
  agregar: (item: ItemPlan, avisar?: boolean) => void;      // si ya estaba, cambia su nivel
  quitar: (slug: string) => void;
  elegirNivel: (nivel: Nivel) => void;                      // cambia el nivel de todo el plan
  vaciar: () => void;
  nombre: string;                                           // nombre del negocio para las demos (no se guarda)
  ponerNombre: (nombre: string) => void;
  conCodigo: boolean;                                       // código de descuento aplicado
  aplicarCodigo: (texto: string) => boolean;                // false = código no válido
  quitarCodigo: () => void;
  enviar: () => void;                                       // abre WhatsApp con el plan
  panelAbierto: boolean;                                    // panel lateral del plan (el "carrito")
  abrirPanel: () => void;
  cerrarPanel: () => void;
};

const Ctx = createContext<PlanCtx | null>(null);

export function usePlan() {
  const c = useContext(Ctx);
  if (!c) throw new Error("usePlan debe usarse dentro de <PlanProvider>");
  return c;
}

function leer(): ItemPlan[] {
  try { return normalizar(JSON.parse(localStorage.getItem(CLAVE_PLAN) ?? "[]")); } catch { return []; }
}

export default function PlanProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ItemPlan[]>([]);
  const [nivel, setNivel] = useState<Nivel>(NIVEL_INICIAL);
  const [listo, setListo] = useState(false);          // ya se leyó localStorage
  const [nombre, setNombre] = useState("");
  const [conCodigo, setConCodigo] = useState(false);
  const [aviso, setAviso] = useState(false);          // "Agregado a tu plan"
  const [panelAbierto, setPanelAbierto] = useState(false);
  const tiempo = useRef<number | undefined>(undefined);

  // Al montar: leer el plan guardado.
  useEffect(() => {
    const guardado = leer();
    setItems(guardado);
    if (guardado.length) setNivel(guardado[0].nivel);
    try { setConCodigo(esCodigo(localStorage.getItem(CLAVE_CODIGO) ?? "")); } catch { /* sin almacenamiento */ }
    setListo(true);
  }, []);

  // Guardar en cada cambio (solo después de leer, para no pisar lo guardado con la lista vacía inicial).
  useEffect(() => {
    if (!listo) return;
    try { localStorage.setItem(CLAVE_PLAN, JSON.stringify(items)); } catch { /* sin almacenamiento: solo en memoria */ }
  }, [items, listo]);

  const tiene = useCallback((slug: string) => items.some((i) => i.slug === slug), [items]);

  const agregar = useCallback((item: ItemPlan, avisar = true) => {
    setItems((xs) => (xs.some((i) => i.slug === item.slug) ? xs.map((i) => (i.slug === item.slug ? item : i)) : [...xs, item]));
    if (!avisar) return;
    setAviso(true);
    window.clearTimeout(tiempo.current);
    tiempo.current = window.setTimeout(() => setAviso(false), 4000);
  }, []);

  const elegirNivel = useCallback((n: Nivel) => {
    setNivel(n);
    setItems((xs) => xs.map((i) => ({ ...i, nivel: n })));
  }, []);

  const quitar = useCallback((slug: string) => setItems((xs) => xs.filter((i) => i.slug !== slug)), []);
  const vaciar = useCallback(() => setItems([]), []);
  const ponerNombre = useCallback((x: string) => setNombre(x.replace(/\s+/g, " ").trim().slice(0, 40)), []);
  const aplicarCodigo = useCallback((texto: string) => {
    if (!esCodigo(texto)) return false;
    setConCodigo(true);
    try { localStorage.setItem(CLAVE_CODIGO, CODIGO); } catch { /* solo en memoria */ }
    return true;
  }, []);
  const quitarCodigo = useCallback(() => {
    setConCodigo(false);
    try { localStorage.removeItem(CLAVE_CODIGO); } catch { /* solo en memoria */ }
  }, []);
  const enviar = useCallback(() => {
    if (items.length) window.open(whatsappLink(mensajePlan(items, nuevoCodigo(), conCodigo, nombre ? [`Mi negocio: ${nombre}`] : [])), "_blank", "noopener");
  }, [items, conCodigo, nombre]);

  const abrirPanel = useCallback(() => setPanelAbierto(true), []);
  const cerrarPanel = useCallback(() => setPanelAbierto(false), []);

  useEffect(() => () => window.clearTimeout(tiempo.current), []);

  return (
    <Ctx.Provider value={{ items, nivel, tiene, agregar, quitar, elegirNivel, vaciar, nombre, ponerNombre, conCodigo, aplicarCodigo, quitarCodigo, enviar, panelAbierto, abrirPanel, cerrarPanel }}>
      {children}
      <PanelPlan />
      {listo && createPortal(
        <div className={`p3-aviso-plan${aviso ? " is-visible" : ""}`} role="status" aria-live="polite" hidden={!aviso}>
          <span className="p3-aviso-plan-ico" aria-hidden="true">✓</span>
          <span>Agregado a tu plan</span>
          <button type="button" className="p3-aviso-plan-link" onClick={() => { setAviso(false); abrirPanel(); }}>Ver mi plan</button>
        </div>,
        document.body
      )}
    </Ctx.Provider>
  );
}

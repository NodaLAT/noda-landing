"use client";

import { useEffect, useRef } from "react";
import type { Icono } from "@/lib/servicios";
import Vista from "./Vistas";

// Vista previa de un servicio (Vistas.tsx) que se anima solo mientras está en pantalla: la animación corre con
// la clase .is-activa en el .p3-bv. Con "reducir movimiento" queda en su estado final. Decorativa (aria-hidden).
export default function VistaActiva({ icono, clase }: { icono: Icono; clase: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const bv = ref.current?.querySelector(".p3-bv");
    if (!bv) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { bv.classList.add("is-activa"); return; }
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => bv.classList.toggle("is-activa", e.isIntersecting)),
      { rootMargin: "60px" }
    );
    io.observe(bv);
    return () => io.disconnect();
  }, [icono]);
  return <div className={clase} ref={ref}><Vista icono={icono} /></div>;
}

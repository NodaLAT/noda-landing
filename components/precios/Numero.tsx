"use client";

import { useEffect, useRef, useState } from "react";
import { dolares } from "@/lib/precios";

// Monto que pasa suavemente de un valor a otro (sin animación con "reducir movimiento").
// El lector de pantalla lee solo el valor final.
export default function Numero({ valor }: { valor: number }) {
  const [mostrado, setMostrado] = useState(valor);
  const desde = useRef(valor);
  useEffect(() => {
    const inicio = desde.current;
    if (inicio === valor) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { desde.current = valor; setMostrado(valor); return; }
    const t0 = performance.now(), dur = 450;
    let raf = 0;
    const paso = (t: number) => {
      const u = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - u, 3);
      const v = Math.round(inicio + (valor - inicio) * e);
      desde.current = v; setMostrado(v);
      if (u < 1) raf = requestAnimationFrame(paso);
    };
    raf = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(raf);
  }, [valor]);
  return <><span aria-hidden="true">{dolares(mostrado)}</span><span className="p3-sr">{dolares(valor)}</span></>;
}

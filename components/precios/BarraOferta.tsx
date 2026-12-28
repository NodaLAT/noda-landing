"use client";

import { CLAVE_BARRA, CODIGO, HAY_OFERTA, OFERTA } from "@/lib/oferta";
import { usePlan } from "@/components/plan/PlanProvider";

// Barra delgada sobre el menú con el código de descuento: al tocarla se aplica y lleva a Planes. Se puede cerrar
// (se recuerda en localStorage; el script de app/layout.tsx la oculta antes de pintar).
export default function BarraOferta() {
  const { aplicarCodigo } = usePlan();
  if (!HAY_OFERTA) return null;
  const cerrar = () => {
    try { localStorage.setItem(CLAVE_BARRA, "cerrada"); } catch { /* sin almacenamiento: se cierra solo por ahora */ }
    document.documentElement.setAttribute("data-barra", "cerrada");
  };
  return (
    <div className="p3-barra" role="region" aria-label="Oferta">
      <div className="p3-barra-in">
        <a href="/#planes" className="p3-barra-txt" onClick={() => aplicarCodigo(CODIGO)}>
          {OFERTA}. <span className="p3-barra-cod">Usar {CODIGO}</span>
        </a>
        <button type="button" className="p3-barra-x" aria-label="Cerrar el aviso de la oferta" onClick={cerrar}>
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        </button>
      </div>
    </div>
  );
}

import Link from "next/link";
import {
  COMBO_WEB_ATENCION, NIVELES, NOTA_PRECIOS, RUTA_COTIZADOR, SLUG_ATENCION, SLUG_WEBS, dolares, montoCorto, precioDe,
} from "@/lib/precios";
import { BENEFICIO, CODIGO, HAY_OFERTA, OFERTA, OFERTA_CONDICION } from "@/lib/oferta";
import BotonPlan from "@/components/plan/BotonPlan";

// Servicios que atienden por WhatsApp: su nivel también define cuántas conversaciones incluye.
const CON_CONVERSACIONES = [SLUG_ATENCION, "agendamiento-y-recordatorios", "cotizaciones-al-instante", "interpretacion-de-documentos"];

// Precio "Desde" (nivel Básico): tarjetas de /servicios, red de servicios y encabezado de cada servicio.
//   Implementación desde  $390
//   Mensualidad desde     $59/mes
export function LineaPrecio({ slug }: { slug: string }) {
  const p = precioDe(slug)?.basico;
  if (!p) return <span className="p3-precio-medida">Cotiza a medida</span>;
  return (
    <span className="p3-precio">
      <span className="p3-pf">
        <span className="p3-pf-etq">Implementación desde</span>
        <span className="p3-pf-val"><span className="p3-monto">{dolares(p.impl)}</span></span>
        <span className="p3-pf-etq">Mensualidad desde</span>
        <span className="p3-pf-val"><span className="p3-monto">{dolares(p.mensual)}/mes</span></span>
        <span className="p3-pf-iva">Sin IVA</span>
        {HAY_OFERTA && <span className="p3-pf-oferta">{BENEFICIO} con {CODIGO}</span>}
      </span>
    </span>
  );
}

// Bloque de precio de la página de servicio: los 3 niveles, el combo (si aplica) y la nota.
export function BloquePrecio({ slug, whatsapp }: { slug: string; whatsapp: string }) {
  const p = precioDe(slug)!;
  const enCombo = slug === SLUG_ATENCION || slug === SLUG_WEBS;
  return (
    <section className="p3-sec p3-sec-c" id="precio">
      <div className="p3-wrap">
        <h2 className="p3-eyebrow">Precio</h2>
        {HAY_OFERTA && <p className="p3-oferta"><b>{OFERTA} con el código {CODIGO}.</b> {OFERTA_CONDICION}</p>}
        <ul className="p3-precio-niveles">
          {NIVELES.map((n) => (
            <li key={n.id} className={`p3-precio-nivel${n.recomendado ? " is-recomendado" : ""}`}>
              <h3 className="p3-precio-nivel-t">{n.nombre}{n.recomendado && <span className="p3-recomendado">Recomendado</span>}</h3>
              <p className="p3-precio-nivel-m"><b>{dolares(p[n.id].impl)}</b> <span>implementación, pago único</span></p>
              <p className="p3-precio-nivel-m"><b>{dolares(p[n.id].mensual)}</b> <span>al mes</span></p>
              <p className="p3-precio-incluye">{n.resumen}{CON_CONVERSACIONES.includes(slug) && ` ${n.conversaciones}.`}</p>
              <BotonPlan slug={slug} nivel={n.id} />
            </li>
          ))}
        </ul>
        {enCombo && (
          <p className="p3-precio-incluye">
            <b>Combo web + Atención 24/7 del mismo nivel:</b> {NIVELES.map((n) => `${n.nombre} ${montoCorto(COMBO_WEB_ATENCION[n.id])}`).join(" · ")}.
          </p>
        )}
        <p className="p3-precio-notas">{NOTA_PRECIOS}</p>
        <div className="p3-pag-acc">
          <a href={whatsapp} className="p3-btn p3-btn-acento p3-shine">Cotiza por WhatsApp</a>
          {slug === SLUG_ATENCION && <Link href={RUTA_COTIZADOR} className="p3-btn p3-btn-outline">Cotiza el tuyo</Link>}
        </div>
      </div>
    </section>
  );
}

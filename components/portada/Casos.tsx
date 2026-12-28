import { ESTADO_JARVAL, JARVAL, type EstadoJarval } from "@/lib/jarval";
import { whatsappLink } from "@/lib/site";
import { CasoVyR } from "./Caso";

// Casos de la portada: VyR (funcionando), JARVAL (según el interruptor de lib/jarval.ts)
// y un espacio para el próximo cliente.
const trazo = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const PASOS = [
  { titulo: "Consulta", texto: "Un cliente escribe por WhatsApp.",
    icono: <path {...trazo} d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" /> },
  { titulo: "Asistente con IA", texto: "Entiende qué necesita y reúne los datos.",
    icono: <path {...trazo} d="M12 3v3M12 18v3M3 12h3M18 12h3M12 8l1.5 2.5L16 12l-2.5 1.5L12 16l-1.5-2.5L8 12l2.5-1.5Z" /> },
  { titulo: "Asesor", texto: "Recibe la solicitud de su línea.",
    icono: <g {...trazo}><circle cx="12" cy="8" r="3.5" /><path d="M5 20a7 7 0 0 1 14 0" /></g> },
];

function JarvalCaso({ estado }: { estado: Exclude<EstadoJarval, "oculto"> }) {
  const j = JARVAL[estado];
  return (
    <article className="p3-caso-card p3-jarval">
      <div className="p3-jarval-cab">
        <img src={JARVAL.logo.src} alt="Logo de JARVAL" width={JARVAL.logo.ancho} height={JARVAL.logo.alto} loading="lazy" />
        <span className={`p3-caso-estado${estado === "en-linea" ? " is-activo" : ""}`}>{j.estado}</span>
      </div>
      <span className="p3-caso-sector">{JARVAL.servicios}</span>
      <h3 className="p3-caso-nombre">{JARVAL.titulo}</h3>
      <p className="p3-jarval-txt">{j.texto}</p>
      <h4 className="p3-jarval-dib">{j.dibujo}</h4>
      <ol className="p3-jarval-pasos">
        {PASOS.map((p) => (
          <li key={p.titulo}>
            <span className="p3-caso-ico"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">{p.icono}</svg></span>
            <span><b>{p.titulo}</b>{p.texto}</span>
          </li>
        ))}
      </ol>
      {j.enlace && <a href={j.enlace} className="p3-btn p3-btn-outline p3-btn-sm" target="_blank" rel="noopener">Ver su página</a>}
    </article>
  );
}

export default function Casos() {
  const estado: EstadoJarval = ESTADO_JARVAL;
  return (
    <section className="p3-sec" id="casos">
      <div className="p3-wrap">
        <span className="p3-eyebrow">Casos</span>
        <h2 className="p3-h2">Proyectos reales, contados por dentro.</h2>
        <p className="p3-p">Cada implementación se diseña sobre el flujo real del cliente. No usamos plantillas.</p>
        <CasoVyR />
        <div className={`p3-casos-mas${estado === "oculto" ? " is-solo" : ""}`}>
          {estado !== "oculto" && <JarvalCaso estado={estado} />}
          <div className="p3-caso-proximo">
            <h3 className="p3-caso-nombre">El próximo puede ser tu negocio</h3>
            <p>Cuéntanos qué te quita tiempo y vemos juntos por dónde empezar.</p>
            <a href={whatsappLink("Hola Noda, quiero que mi negocio sea el próximo proyecto")} className="p3-btn p3-btn-acento">Escríbenos por WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  );
}

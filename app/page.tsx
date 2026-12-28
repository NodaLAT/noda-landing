import type { Metadata } from "next";
import { metadataPagina } from "@/lib/seo";
import Marco from "@/components/portada/Marco";
import Hero from "@/components/portada/Hero";
import Problema from "@/components/portada/Problema";
import PlanVivo from "@/components/plan/PlanVivo";
import Caso from "@/components/portada/Caso";
import Proceso from "@/components/portada/Proceso";
import Faq from "@/components/portada/Faq";
import Cierre from "@/components/portada/Cierre";

export const metadata: Metadata = metadataPagina({
  titulo: "Noda — Automatización con IA para tu negocio",
  descripcion:
    "Automatizamos tu negocio para que vendas más. Respondemos, agendamos y cotizamos por ti en WhatsApp, las 24 horas, con IA.",
  ruta: "/",
  tituloCompleto: true,
});

// Portada v3 (oscura, cinematográfica). Cabecera y pie vienen del Marco común.
// Orden: hero (con precio) · el problema · planes · caso en marcha · cómo trabajamos y por qué Noda · preguntas · cierre.
export default function Home() {
  return (
    <Marco>
      <Hero />
      <Problema />
      <PlanVivo />
      <Caso />
      <Proceso />
      <Faq />
      <Cierre />
    </Marco>
  );
}

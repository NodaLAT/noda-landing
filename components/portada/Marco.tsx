import HeaderPortada from "./HeaderPortada";
import FooterPortada from "./FooterPortada";
import BarraMovil from "@/components/plan/BarraMovil";

// Marco común de todas las páginas: cabecera y pie oscuros alrededor del contenido.
// "barra": precio y WhatsApp fijos abajo en celular (false en /plan y el cotizador, que tienen su propia barra).
// La clase .p3 activa el sistema visual de la portada (y el fondo de luz del tema mixto).
export default function Marco({ children, barra = true }: { children: React.ReactNode; barra?: boolean }) {
  return (
    <div className="p3">
      <HeaderPortada />
      {children}
      <FooterPortada />
      {barra && <BarraMovil />}
    </div>
  );
}

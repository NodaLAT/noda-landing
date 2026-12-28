// =====================================================================
// CASO JARVAL — un solo interruptor
// ---------------------------------------------------------------------
//   "oculto"      quita a JARVAL de la web (JARVAL puede revocar el permiso cuando quiera)
//   "desarrollo"  antes del lanzamiento
//   "en-linea"    después del lanzamiento (solo cuando la web y el asistente ya funcionen)
// Si se quita del todo: borrar este archivo, JarvalCaso en components/portada/Casos.tsx
// y public/assets/v3/clientes/jarval-logo-blanco.svg.
//
// No se publica: precios ni contrato, personas o teléfonos de JARVAL, datos técnicos, sus proyectos,
// clientes o marcas, ni métricas. Las capturas se agregan recién el día del lanzamiento.
// =====================================================================
export type EstadoJarval = "oculto" | "desarrollo" | "en-linea";
export const ESTADO_JARVAL: EstadoJarval = "desarrollo";

const PRESENTACION = "JARVAL distribuye equipos eléctricos e industriales en Ecuador desde hace más de 35 años.";

export const JARVAL = {
  logo: { src: "/assets/v3/clientes/jarval-logo-blanco.svg", ancho: 588, alto: 179 },   // original, sin cambios
  servicios: "Web + Asistente de WhatsApp",
  titulo: "JARVAL: cada consulta, con el asesor correcto",
  desarrollo: {
    estado: "Lanzamiento: enero 2027",
    texto: `${PRESENTACION} Estamos desarrollando su nueva página web y un asistente de WhatsApp con IA que entiende qué necesita cada cliente, reúne los datos y envía la solicitud al asesor de esa línea.`,
    dibujo: "Cómo funcionará",
    enlace: null as string | null,
  },
  "en-linea": {
    estado: "En línea",
    texto: `${PRESENTACION} Desarrollamos su página web y un asistente de WhatsApp con IA que entiende qué necesita cada cliente, reúne los datos y envía la solicitud al asesor de esa línea.`,
    dibujo: "Cómo funciona",
    enlace: "https://jarvalcia.com" as string | null,
  },
};

"use client";

import { useEffect, useState } from "react";

// "Son las 22:47 en Quito. ¿Quién responde tu WhatsApp?" — hora real de Ecuador, se actualiza cada minuto.
// El servidor no sabe la hora de la visita: dibuja solo la pregunta y el navegador completa la hora.
const formato = new Intl.DateTimeFormat("es-EC", { timeZone: "America/Guayaquil", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });

export default function HoraQuito() {
  const [hora, setHora] = useState<string | null>(null);
  useEffect(() => {
    let t: number;
    const tic = () => {
      setHora(formato.format(new Date()));
      t = window.setTimeout(tic, 60000 - (Date.now() % 60000) + 50);
    };
    tic();
    return () => window.clearTimeout(t);
  }, []);
  return (
    <p className="p3-hora">
      <span className="p3-hora-h">{hora ? <>{hora.startsWith("01") ? "Es la" : "Son las"} <b>{hora}</b> en Quito.</> : "\u00a0"}</span>{" "}
      <span>¿Quién responde tu WhatsApp?</span>
    </p>
  );
}

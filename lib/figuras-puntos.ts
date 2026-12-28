// Figuras que forman los puntos del isotipo de la portada: un chat, un calendario y un precio.
// Cada figura se dibuja una sola vez en un lienzo oculto y se reparten los puntos dentro de su silueta.
// Devuelve posiciones normalizadas (x de -1 a 1, misma escala que lib/isotipo-puntos.ts).
const AN = 220, AL = 156;

type Dibujo = (c: CanvasRenderingContext2D) => void;
const caja = (c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const borrar = (c: CanvasRenderingContext2D, f: () => void) => { c.globalCompositeOperation = "destination-out"; f(); c.globalCompositeOperation = "source-over"; };

const FIGURAS: Dibujo[] = [
  // chat: globo con cola y tres puntos
  (c) => {
    caja(c, 40, 14, 140, 98, 30);
    c.beginPath(); c.moveTo(62, 98); c.lineTo(56, 144); c.lineTo(104, 108); c.fill();
    borrar(c, () => { for (const x of [78, 110, 142]) { c.beginPath(); c.arc(x, 63, 10, 0, 7); c.fill(); } });
  },
  // calendario: argollas, cabecera y días
  (c) => {
    caja(c, 48, 22, 124, 122, 14); caja(c, 76, 8, 11, 24, 5); caja(c, 133, 8, 11, 24, 5);
    borrar(c, () => { c.fillRect(48, 50, 124, 6); for (let f = 0; f < 3; f++) for (let k = 0; k < 4; k++) if (f !== 1 || k !== 2) c.fillRect(61 + k * 26, 67 + f * 25, 17, 14); });
  },
  // precio: moneda con el signo $
  (c) => {
    c.beginPath(); c.arc(110, 78, 70, 0, 7); c.fill();
    borrar(c, () => { c.beginPath(); c.arc(110, 78, 58, 0, 7); c.fill(); });
    c.font = "700 104px sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("$", 110, 82);
  },
];

export function figurasPuntos(n: number): Float32Array[] {
  const lienzo = document.createElement("canvas");
  lienzo.width = AN; lienzo.height = AL;
  const c = lienzo.getContext("2d", { willReadFrequently: true });
  if (!c || !c.roundRect) return [];
  return FIGURAS.map((dibujar) => {
    c.clearRect(0, 0, AN, AL);
    dibujar(c);
    const d = c.getImageData(0, 0, AN, AL).data;
    const dentro: number[] = [];                                  // por columnas: los puntos viajan poco de lado a lado
    for (let x = 0; x < AN; x++) for (let y = 0; y < AL; y++) if (d[(y * AN + x) * 4 + 3] > 128) dentro.push(x, y);
    const sal = new Float32Array(n * 2), total = dentro.length / 2;
    for (let i = 0; i < n; i++) {
      const k = Math.min(total - 1, Math.floor(((i + Math.random()) * total) / n)) * 2;
      sal[i * 2] = (dentro[k] + Math.random() - AN / 2) / (AN / 2);
      sal[i * 2 + 1] = (dentro[k + 1] + Math.random() - AL / 2) / (AN / 2);
    }
    return sal;
  });
}

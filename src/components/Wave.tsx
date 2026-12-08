import { WaveMotion } from "./WaveMotion";

/** Ola de una sola línea continua. `from` = sección que termina, `to` = sección que empieza. */
type Tone = "lemon" | "violet";

const CRESTS = 2;
const SHAPES = 6;
const STEP = 100 / (CRESTS * 2);

/** Misma estructura de comandos en todas las formas; las crestas van desfasadas entre sí. */
function shape(s: number) {
  const nodes: number[] = [];
  for (let i = 0; i <= CRESTS * 2; i++) {
    const phase = (2 * Math.PI * s) / SHAPES + (2 * Math.PI * (i >> 1)) / CRESTS;
    const y = i % 2 === 1 ? 36 - 20 * Math.sin(phase) : 78 + 6 * Math.sin(phase);
    nodes.push(Math.round(y * 10) / 10);
  }
  // Dos periodos idénticos (200 de ancho): el desplazamiento de -50 % enlaza sin salto.
  const all = [...nodes, ...nodes.slice(1)];
  let d = `M0,${all[0]}`;
  for (let i = 1; i < all.length; i++) {
    const x0 = (i - 1) * STEP;
    const x1 = i * STEP;
    const xm = (x0 + x1) / 2;
    d += ` C${xm},${all[i - 1]} ${xm},${all[i]} ${x1},${all[i]}`;
  }
  return `${d} L200,100 L0,100 Z`;
}

const FORMS = Array.from({ length: SHAPES }, (_, s) => shape(s));
const VALUES = [...FORMS, FORMS[0]].join(";");
const KEY_SPLINES = Array(SHAPES).fill("0.3 0.1 0.7 0.9").join(";");

export function Wave({ from, to, flip = false, overlap = false }: { from: Tone; to: Tone; flip?: boolean; overlap?: boolean }) {
  // En la variante "flip" el contorno se ve desde el otro lado: se invierten los colores y se rota 180°.
  const bg = flip ? to : from;
  const front = flip ? from : to;
  return (
    <div
      className={`wave${flip ? " wave--flip" : ""}${overlap ? " wave--overlap" : ""}`}
      aria-hidden="true"
      style={{ ["--wave-from" as string]: `var(--${bg})`, ["--wave-next" as string]: `var(--${front})` }}
    >
      <div className="wave__scale">
        <div className="wave__track">
          <svg className="wave__svg" viewBox="0 0 200 100" preserveAspectRatio="none" focusable="false">
            <path d={FORMS[0]}>
              <WaveMotion values={VALUES} keySplines={KEY_SPLINES} />
            </path>
          </svg>
        </div>
      </div>
    </div>
  );
}

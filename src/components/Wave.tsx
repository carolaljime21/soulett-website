import { WaveMotion } from "./WaveMotion";

/** Ola de una sola lÃ­nea continua. `from` = secciÃ³n que termina, `to` = secciÃ³n que empieza. */
type Tone = "lemon" | "violet";

const PERIODS = 6; // periodo = WIDTH / PERIODS (~41,7 unidades; el viewport muestra 100 â†’ ~2,4 crestas)
const WIDTH = 250; // ancho del path en unidades del viewBox; el drift CSS lo desplaza 2 periodos (-33,333 %) sin salto
const NODES = 8; // nodos por periodo
const SHAPES = 32; // fotogramas por ciclo: la interpolaciÃ³n lineal sigue el perfil casi triangular sin marcar pausas en los giros
const STEP = WIDTH / (NODES * PERIODS);
const MID = 62;
const AMP = 22;
const DELTA = 11; // recorrido de cada cresta (Â±50 % de AMP); la cresta mÃ¡s alta (y = 29) no recorta con el scroll-scale 1,15
const CREST_SHAPE = 0.8; // <1 ensancha y redondea el Ã¡pice de la cresta (1 = seno puro); los valles no cambian
const ROUND = 0.99; // 0 = seno; â†’ 1 = triangular pura (giro corto y redondeado, sin permanencia arriba/abajo)
const tri = (turns: number) => Math.asin(ROUND * Math.sin(2 * Math.PI * turns)) / Math.asin(ROUND);
const r = (n: number) => Math.round(n * 100) / 100;

/**
 * Misma onda en todas las formas (mismos segmentos BÃ©zier tipo Catmull-Rom). La altura de cada cresta oscila
 * AMP Â± DELTA con un perfil temporal casi triangular y las crestas vecinas van en contrafase (una sube mientras la de al lado
 * baja). Los valles no cambian. La forma SHAPES coincide con la 0 (ciclo cerrado) y, como PERIODS es par y el
 * drift CSS mueve 2 periodos, la paridad de las crestas se conserva sin salto.
 */
function shape(f: number) {
  const y = (k: number) => {
    const period = Math.floor(k / NODES);
    const base = Math.sin((2 * Math.PI * (k - period * NODES)) / NODES);
    if (base <= 0) return MID - base * AMP;
    return MID - base ** CREST_SHAPE * (AMP + DELTA * tri(f / SHAPES + period / 2));
  };
  const total = NODES * PERIODS;
  const slope = (k: number) => (y(k + 1) - y(k - 1)) / 2;
  let d = `M0,${r(y(0))}`;
  for (let k = 0; k < total; k++) {
    const x0 = k * STEP;
    const x1 = x0 + STEP;
    d += ` C${r(x0 + STEP / 3)},${r(y(k) + slope(k) / 3)} ${r(x1 - STEP / 3)},${r(y(k + 1) - slope(k + 1) / 3)} ${r(x1)},${r(y(k + 1))}`;
  }
  return `${d} L${WIDTH},100 L0,100 Z`;
}

const FORMS = Array.from({ length: SHAPES }, (_, s) => shape(s));
const VALUES = [...FORMS, FORMS[0]].join(";");

export function Wave({ from, to, flip = false, overlap = false }: { from: Tone; to: Tone; flip?: boolean; overlap?: boolean }) {
  // En la variante "flip" el contorno se ve desde el otro lado: se invierten los colores y se rota 180Â°.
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
          <svg className="wave__svg" viewBox={`0 0 ${WIDTH} 100`} preserveAspectRatio="none" focusable="false">
            <path d={FORMS[0]}>
              <WaveMotion values={VALUES} />
            </path>
          </svg>
        </div>
      </div>
    </div>
  );
}

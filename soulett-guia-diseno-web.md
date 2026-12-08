# Soulett Studio · Guía de diseño web

**Versión 1.1 · Noviembre 2026** Colores, contrastes, formas y enfoque técnico del sitio corporativo.

> «Tomamos lo que te gusta y lo transformamos hasta darle alma»

---

## 1\. Enfoque de diseño

**Cartoon chibi, narrativo y fluido como el agua.** El sitio cuenta la historia de una idea a medida que haces scroll:

| Momento | Avatar | Significado |
| :---- | :---- | :---- |
| La chispa | **Kirari** | La idea nace |
| La forma | **Rinkaku** | La idea toma forma |
| El alma | **Ikiru Kage (Ika)** | La idea cobra vida |

El sitio tiene 5 páginas separadas: **Inicio, Servicios, Trabajos, Equipo y Contacto**.

Principios:

1. **Juguetón pero serio.** El tono es divertido, pero la información es clara y legible.  
2. **Nada corporativo genérico.** Contornos gruesos, sombras duras y rotaciones leves.  
3. **Fluido como el agua.** Curvas orgánicas, blobs y olas en movimiento, casi sin bordes rectos.  
4. **Transiciones suaves.** Las secciones alternan Lemon y Ultra Violet, unidas por olas de 3 capas con una cinta crema de transición.  
5. **Rendimiento primero.** Cada animación usa la herramienta más ligera que pueda resolverla.  
6. **Accesible por defecto.** Contraste AA mínimo y respeto a `prefers-reduced-motion`.

---

## 2\. Paleta oficial

Se usan solo estos 5 colores. No se agregan tonos nuevos.

| Token | Nombre | HEX | RGB | Nivel | Rol |
| :---- | :---- | :---- | :---- | :---- | :---- |
| `--lemon` | Lemon Chiffon | `#FEFACD` | 254, 250, 205 | Primario | Fondo claro principal, texto sobre oscuro |
| `--violet` | Ultra Violet | `#5F4A8B` | 95, 74, 139 | Primario | Fondo oscuro, texto principal, contornos |
| `--cream` | Crema marrón | `#FFCD93` | 255, 205, 147 | Acento | Botones, íconos, chips, stickers, cinta de transición en las olas |
| `--lilac` | Morado claro | `#7057A3` | 112, 87, 163 | Soporte | Hovers, ola trasera, anillo de foco |
| `--brown` | Marrón | `#736B71` | 115, 107, 113 | Soporte | Texto secundario sobre Lemon, sombras de stickers |

### Jerarquía de uso

- **Primarios (≈85%): Lemon Chiffon y Ultra Violet.** Son los únicos colores permitidos como fondo de sección y se alternan entre sí.  
- **Acento (≈10%): Crema.** Solo en elementos pequeños: botones, íconos, chips, etiquetas, badges, stickers, subrayados ondulados y la cinta central de las olas. **Nunca como fondo de una sección completa.**  
- **Soporte (≈5%): Morado claro y Marrón.** Estados interactivos, capas traseras de las olas y texto secundario.

---

## 3\. Contrastes (WCAG 2.1)

Mínimos: **4.5:1** para texto normal (AA), **3:1** para texto grande ≥24px o ≥18.66px en negrita y para componentes de interfaz, y **7:1** para AAA.

| Texto / Fondo | Ratio | Texto normal | Texto grande | Uso |
| :---- | :---- | :---- | :---- | :---- |
| Ultra Violet sobre Lemon | **6.96:1** | ✓ AA | ✓ AAA | Párrafos y títulos en secciones claras |
| Lemon sobre Ultra Violet | **6.96:1** | ✓ AA | ✓ AAA | Párrafos y títulos en secciones oscuras |
| Morado claro sobre Lemon | **5.52:1** | ✓ AA | ✓ AAA | Enlaces, acentos de texto |
| Lemon sobre Morado claro | **5.52:1** | ✓ AA | ✓ AAA | Botón secundario en hover |
| Ultra Violet sobre Crema | **5.07:1** | ✓ AA | ✓ AAA | Texto de botones, chips y badges |
| Crema sobre Ultra Violet | **5.07:1** | ✓ AA | ✓ AAA | Palabras destacadas e íconos en secciones oscuras |
| Marrón sobre Lemon | **4.86:1** | ✓ AA | ✓ AAA | Texto secundario, fechas, etiquetas |
| Morado claro sobre Crema | **4.02:1** | ✗ | ✓ AA | Solo textos grandes |
| Marrón sobre Crema | **3.54:1** | ✗ | ✓ AA | Solo íconos o textos grandes |

### Pares prohibidos para texto

Estos pares tienen menos de 3:1. **Nunca se usan para texto.**

| Par | Ratio | Uso correcto |
| :---- | :---- | :---- |
| Lemon ↔ Crema | 1.37:1 | Un botón crema sobre Lemon **siempre lleva contorno Ultra Violet** para distinguirse |
| Ultra Violet ↔ Marrón | 1.43:1 | Sombras de stickers |
| Ultra Violet ↔ Morado claro | 1.26:1 | Ola trasera sobre secciones oscuras |
| Marrón ↔ Morado claro | 1.14:1 | Solo decoración |

### Reglas rápidas

- **Texto de párrafo:** Ultra Violet sobre Lemon, o Lemon sobre Ultra Violet.  
- **Texto secundario:** Marrón solo sobre Lemon.  
- **Botón primario:** fondo Crema, texto y contorno Ultra Violet, sombra dura Ultra Violet. Funciona en ambos fondos. Sobre Ultra Violet, el contorno pasa a Lemon.  
- **Botón secundario:** fondo Ultra Violet y texto Lemon. En hover, fondo Morado claro.  
- **Chips y etiquetas:** fondo Crema con texto Ultra Violet. El chip inactivo es transparente con contorno.  
- **Foco visible:** anillo de 3px en Morado claro con 3px de separación. Sobre Ultra Violet, el anillo es Lemon.

---

## 4\. Tipografía

| Familia | Uso | Pesos |
| :---- | :---- | :---- |
| **Bagel Fat One** | Títulos, números grandes, bandas marquee | 400 (único) |
| **Chiron GoRound TC** | Párrafos, botones, navegación, formularios, etiquetas | 400 texto · 700 botones y énfasis |

Carga desde Google Fonts, con `display=swap` y solo los pesos usados:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bagel+Fat+One&family=Chiron+GoRound+TC:wght@400;700&display=swap" rel="stylesheet">
```

En Next.js conviene usar `next/font/google` para autoalojarlas y evitar saltos de layout.

### Escala tipográfica

| Token | Desktop | Móvil | Familia | Uso |
| :---- | :---- | :---- | :---- | :---- |
| `--fs-display` | 72px | 44px | Bagel Fat One | Título del hero |
| `--fs-h1` | 48px | 34px | Bagel Fat One | Título de sección |
| `--fs-h2` | 32px | 26px | Bagel Fat One | Títulos de cards |
| `--fs-h3` | 24px | 20px | Chiron 700 | Subtítulos |
| `--fs-body` | 18px | 17px | Chiron 400 | Párrafos |
| `--fs-small` | 14px | 14px | Chiron 400 | Etiquetas, metadatos |

- Interlineado: títulos 1.05–1.1 · párrafos 1.6.  
- Bagel Fat One con `letter-spacing: -0.01em`.  
- Los títulos llevan un subrayado ondulado dibujado a mano en Crema o Morado claro.  
- Ancho máximo de párrafo: 65 caracteres (`max-width: 65ch`).

---

## 5\. Formas: cartoon y curvas

| Elemento | Valor |
| :---- | :---- |
| Contorno | 3px sólido Ultra Violet (Lemon en secciones oscuras) |
| Radio de cards | 32px, o silueta blob orgánica |
| Radio de botones y chips | Píldora (`999px`) |
| Sombra dura | `6px 6px 0` Ultra Violet, sin desenfoque |
| Sombra de sticker | `4px 4px 0` Marrón |
| Rotación decorativa | Entre \-2° y 2° |
| Espaciado base | Múltiplos de 8px |

Lenguaje curvo:

- **Blobs** detrás de ilustraciones e imágenes, en lugar de rectángulos.  
- **Bordes de sección curvos** (cóncavos o convexos), nunca líneas rectas.  
- **Contenido flotante:** las cards de una misma fila se desplazan un poco arriba y abajo, como si flotaran en el agua, y siguen trayectorias curvas.  
- **Marquee en cinta ondulada:** la banda sigue una onda senoidal. Puede ser Ultra Violet con texto Crema, o Crema con texto Ultra Violet.  
- **Decoración:** chispas de 4 puntas, burbujas, garabatos ondulados y estrellas en Crema y Morado claro.

Comportamiento:

- **Hover en card:** sube 8px, rota \-1° y la sombra crece a 10px.  
- **Botón presionado:** baja 6px y la sombra pasa a 0\. Al soltar, rebota (*squash & stretch*).  
- **Flotación en reposo:** las cards y los avatares suben y bajan 4–6px en bucles lentos de 4–6s, desfasados entre sí.

---

## 6\. Olas entre secciones

### Ritmo de color

Las secciones de cada página **alternan Lemon y Ultra Violet**. Entre ellas siempre hay una ola de 3 capas:

| Capa | Color | Detalle | Velocidad |
| :---- | :---- | :---- | :---- |
| Trasera | Morado claro, 60% de opacidad | Curva más alta | Ciclo de 26s |
| Cinta de transición | Crema `#FFCD93` | 12–20px de grosor visible | Ciclo de 20s, sentido contrario |
| Delantera | Color de la sección siguiente | Funde con la sección siguiente | Ciclo de 16s |

Secuencia tipo de una página:

| \# | Sección | Fondo | Ola hacia |
| :---- | :---- | :---- | :---- |
| 1 | Hero | Lemon | Ultra Violet |
| 2 | Contenido principal | Ultra Violet | Lemon |
| 3 | Contenido secundario | Lemon | Ultra Violet |
| 4 | CTA | Ultra Violet o Lemon | Footer Ultra Violet |

Cuando la página tiene un número par de secciones, el CTA final queda en Lemon para que el footer Ultra Violet mantenga la alternancia.

### Técnica

1. **Tres SVG apilados** con curvas desfasadas. Cada uno se desplaza horizontalmente a una velocidad distinta, lo que produce el movimiento de oleaje.  
2. **Superposición.** La ola se monta 1px dentro de la sección siguiente para que nunca quede una línea visible.  
3. **Fondo interpolado con el scroll.** El color de fondo del `body` se mezcla de forma gradual entre Lemon y Ultra Violet, para que el scroll rápido tampoco produzca cortes.

### Ejemplo base

```html
<div class="wave" aria-hidden="true">
  <svg class="wave__back" viewBox="0 0 2880 140" preserveAspectRatio="none">
    <path d="M0,60 C360,130 720,0 1080,50 C1260,75 1360,60 1440,60
             C1800,130 2160,0 2520,50 C2700,75 2800,60 2880,60 L2880,140 L0,140 Z"/>
  </svg>
  <svg class="wave__ribbon" viewBox="0 0 2880 140" preserveAspectRatio="none">
    <path d="M0,80 C320,30 640,120 960,80 C1200,50 1340,70 1440,80
             C1760,30 2080,120 2400,80 C2640,50 2780,70 2880,80 L2880,140 L0,140 Z"/>
  </svg>
  <svg class="wave__front" viewBox="0 0 2880 140" preserveAspectRatio="none">
    <path d="M0,98 C300,60 600,130 900,96 C1150,70 1320,92 1440,98
             C1740,60 2040,130 2340,96 C2590,70 2760,92 2880,98 L2880,140 L0,140 Z"/>
  </svg>
</div>
```

&nbsp;

```css
.wave {
  position: relative;
  height: clamp(80px, 10vw, 140px);
  margin-bottom: -1px;
  overflow: hidden;
  background: var(--wave-from);
}
.wave svg {
  position: absolute;
  inset: 0;
  width: 200%;
  height: 100%;
}
.wave__back   { fill: var(--wave-back);   opacity: .6; animation: wave-move 26s linear infinite; }
.wave__ribbon { fill: var(--wave-ribbon); animation: wave-move 20s linear infinite reverse; }
.wave__front  { fill: var(--wave-next);   animation: wave-move 16s linear infinite; }

@keyframes wave-move {
  to { transform: translateX(-50%); }
}

@media (prefers-reduced-motion: reduce) {
  .wave svg { animation: none; }
}
```

Cada `path` repite la misma curva dos veces (de 0 a 1440 y de 1440 a 2880), así el desplazamiento de \-50% hace un bucle continuo. Cada ola define `--wave-from` (sección actual) y `--wave-next` (sección siguiente).

---

## 7\. Variables CSS globales

Se usa **CSS con variables globales**, no Tailwind.

```css
:root {
  /* Paleta */
  --lemon: #FEFACD;
  --violet: #5F4A8B;
  --cream: #FFCD93;
  --lilac: #7057A3;
  --brown: #736B71;

  /* Roles */
  --bg: var(--lemon);
  --text: var(--violet);
  --text-soft: var(--brown);
  --outline: var(--violet);
  --accent: var(--cream);
  --focus: var(--lilac);

  /* Botones */
  --btn-primary-bg: var(--cream);
  --btn-primary-text: var(--violet);
  --btn-secondary-bg: var(--violet);
  --btn-secondary-text: var(--lemon);

  /* Olas */
  --wave-back: var(--lilac);
  --wave-ribbon: var(--cream);

  /* Tipografía */
  --font-display: "Bagel Fat One", system-ui, sans-serif;
  --font-body: "Chiron GoRound TC", system-ui, sans-serif;
  --fs-display: clamp(2.75rem, 1.5rem + 5vw, 4.5rem);
  --fs-h1: clamp(2.125rem, 1.5rem + 2.5vw, 3rem);
  --fs-h2: clamp(1.625rem, 1.3rem + 1.2vw, 2rem);
  --fs-h3: clamp(1.25rem, 1.1rem + .5vw, 1.5rem);
  --fs-body: clamp(1.0625rem, 1rem + .2vw, 1.125rem);
  --fs-small: .875rem;

  /* Formas */
  --stroke: 3px solid var(--outline);
  --radius: 32px;
  --radius-pill: 999px;
  --shadow: 6px 6px 0 var(--outline);
  --shadow-hover: 10px 10px 0 var(--outline);
  --shadow-sticker: 4px 4px 0 var(--brown);

  /* Espaciado */
  --space-1: 8px;
  --space-2: 16px;
  --space-3: 24px;
  --space-4: 32px;
  --space-6: 48px;
  --space-8: 64px;
  --space-12: 96px;

  /* Movimiento */
  --ease-bounce: cubic-bezier(.34, 1.56, .64, 1);
  --ease-soft: cubic-bezier(.22, 1, .36, 1);
  --dur-fast: 150ms;
  --dur-base: 300ms;
}

/* Tema de sección oscura */
.section--dark {
  --bg: var(--violet);
  --text: var(--lemon);
  --outline: var(--lemon);
  --focus: var(--lemon);
}
```

---

## 8\. Enfoque técnico híbrido

Cada efecto usa la herramienta más ligera que pueda resolverlo.

| Efecto | Herramienta | Por qué |
| :---- | :---- | :---- |
| Hovers simples, cambios de color | **CSS puro** | Sin costo de JavaScript |
| Chispas, burbujas, flotación de cards y avatares | **CSS `@keyframes`** | Decenas de elementos sin afectar el hilo principal |
| Marquee en cinta ondulada | **SVG `textPath` \+ CSS** | El texto sigue la curva y se desplaza sin JavaScript |
| Olas de 3 capas | **CSS `@keyframes` \+ SVG** | Movimiento continuo y ligero |
| Flip de cards, tilt con cursor | **Motion** (`LazyMotion` \+ `m`) | Física de resorte y gestos |
| Botones con rebote | **Motion** | *Squash & stretch* natural |
| Entradas al hacer scroll | **Motion** (`whileInView`) | Evita IntersectionObservers manuales |
| Interpolación del fondo con scroll | **GSAP ScrollTrigger** o CSS `animation-timeline: scroll()` | Control fino sobre la línea de tiempo |
| Avatar en el hero | **React Three Fiber** (GLB) o **Lottie** (2D) | El 3D solo si el modelo está optimizado |

### CSS puro

```css
.btn {
  font: 700 var(--fs-body)/1 var(--font-body);
  background: var(--btn-primary-bg);
  color: var(--btn-primary-text);
  border: 3px solid var(--violet);
  border-radius: var(--radius-pill);
  box-shadow: 6px 6px 0 var(--violet);
  padding: 14px 28px;
  transition: transform var(--dur-fast) var(--ease-bounce),
              box-shadow var(--dur-fast) var(--ease-bounce);
}
.btn:hover  { transform: translate(-2px, -2px); box-shadow: 8px 8px 0 var(--violet); }
.btn:active { transform: translate(6px, 6px); box-shadow: 0 0 0 var(--violet); }
.btn:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }

.section--dark .btn { border-color: var(--lemon); box-shadow: 6px 6px 0 var(--lemon); }

.float { animation: float 5s ease-in-out infinite; }
.float:nth-child(2n) { animation-delay: -2.5s; }
@keyframes float {
  50% { transform: translateY(-6px); }
}
```

### Motion con carga diferida

```jsx
"use client";
import { useState } from "react";
import { LazyMotion, m } from "motion/react";

const loadFeatures = () => import("motion/react").then(mod => mod.domAnimation);

export function FlipCard({ front, back }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <LazyMotion features={loadFeatures} strict>
      <m.button
        className="card"
        aria-pressed={flipped}
        onClick={() => setFlipped(f => !f)}
        animate={{ rotateY: flipped ? 180 : 0 }}
        whileHover={{ y: -8, rotate: -1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
      >
        <span className="card__front">{front}</span>
        <span className="card__back">{back}</span>
      </m.button>
    </LazyMotion>
  );
}
```

&nbsp;

Reglas para Motion:

- Usar `m` con `LazyMotion`, nunca `motion.div` completo. El peso inicial queda en unos 5 KB y el resto se carga después.  
- Solo los componentes interactivos llevan `"use client"`. El texto de cada sección se mantiene en componentes de servidor, lo que también ayuda al SEO.  
- Animar solo `transform` y `opacity`. Para la sombra que crece, animar un pseudo-elemento con `transform`.  
- La flotación en reposo se hace con CSS; Motion solo toma el control durante hover, tap o flip.

### GSAP para el fondo

```js
gsap.utils.toArray("[data-bg]").forEach(section => {
  ScrollTrigger.create({
    trigger: section,
    start: "top 60%",
    end: "bottom 40%",
    onEnter: () => gsap.to("body", { backgroundColor: section.dataset.bg, duration: .6 }),
    onEnterBack: () => gsap.to("body", { backgroundColor: section.dataset.bg, duration: .6 }),
  });
});
```

### 3D y avatares

- El GLB de Ika debe comprimirse con Draco o Meshopt y pesar menos de 1 MB.  
- Se carga con `dynamic(() => import(...), { ssr: false })` y una imagen estática como placeholder.  
- En móvil de gama baja o con `prefers-reduced-motion`, se muestra la versión 2D.

---

## 9\. Rendimiento y accesibilidad

**Metas:** Lighthouse ≥ 90 en móvil · LCP \< 2.5s · CLS \< 0.1 · INP \< 200ms.

- [ ] Fuentes autoalojadas con `next/font` y solo los pesos usados.  
- [ ] Imágenes en AVIF o WebP con `width` y `height` declarados.  
- [ ] Motion con `LazyMotion` y `m`.  
- [ ] Olas, flotación y decoraciones con CSS y `aria-hidden="true"`.  
- [ ] `prefers-reduced-motion`: olas y flotación estáticas, flips convertidos en fade.  
- [ ] Cards volteables con teclado (Enter y Espacio) y `aria-pressed`.  
- [ ] Foco visible en todos los elementos interactivos.  
- [ ] Botones crema sobre Lemon siempre con contorno Ultra Violet.  
- [ ] Crema nunca como fondo de sección completa.  
- [ ] Todo el texto informativo en HTML real, nunca dentro de imágenes.  
- [ ] Ningún texto en pares de contraste prohibidos.

---

*Soulett Studio · Guía interna de diseño web*
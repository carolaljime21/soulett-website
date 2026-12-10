# Soulett Studio · Reglas estrictas del proyecto

Sitio corporativo de Soulett Studio (soulett.com). Next.js (App Router) + TypeScript + **CSS con variables globales (NO Tailwind)**.

> «Tomamos lo que te gusta y lo transformamos hasta darle alma»

## Fuentes de verdad (en este orden)

1. **`home.png`** → estructura, composición, márgenes, ondas, formas y orden de secciones del Home. Se replica tal cual.
2. **`COPY_SOULETT_STUDIO.docx.md`** → TODO el contenido del sitio: textos, H1/H2/H3, enlaces, ALT de imágenes, SEO (Meta Title/Description). Si algo no se distingue en la imagen, manda el copy. **Nunca inventar ni reescribir textos**; si falta, se pregunta.
3. **`soulett-guia-diseno-web.md`** → paleta, tipografía, contrastes, formas, olas, enfoque técnico y accesibilidad. Se usa **ni más ni menos** de lo que dice.

Si dos fuentes se contradicen: la imagen manda en estructura, la guía manda en color/tipografía/accesibilidad, el copy manda en texto. Toda contradicción se reporta al usuario, no se resuelve en silencio.

## Reglas inamovibles

### Color
- Solo 5 colores (tokens en `src/app/globals.css`): `--lemon #FEFACD`, `--violet #5F4A8B`, `--cream #FFCD93`, `--lilac #7057A3`, `--brown #736B71`. **No agregar tonos nuevos**, ni opacidades que generen otros colores salvo la ola trasera (60 %).
- Fondos de sección: **solo Lemon y Ultra Violet**, alternados. Crema **nunca** como fondo de sección completa (solo botones, chips, íconos, stickers, cinta de la ola, bloques pequeños).
- Siempre usar variables (`var(--violet)`), nunca HEX sueltos en componentes.
- Pares de texto prohibidos (<3:1): Lemon↔Crema, Violet↔Brown, Violet↔Lilac, Brown↔Lilac. Marrón como texto solo sobre Lemon. Morado claro sobre Crema solo texto grande.
- Botón crema sobre Lemon siempre con contorno Ultra Violet. Foco visible: anillo 3px (Lilac; Lemon sobre Violet) con 3px de separación.

### Tipografía
- **Bagel Fat One** (400): títulos, números grandes. **Chiron GoRound TC** (400 / 700): párrafos, botones, nav, formularios, etiquetas.
- Cargar con `next/font/google` (autoalojadas), solo los pesos usados. Escala con los tokens `--fs-*`; no usar tamaños sueltos.
- Interlineado títulos 1.05–1.1, párrafos 1.6; Bagel con `letter-spacing: -0.01em`; párrafos `max-width: 65ch`.

### Formas y movimiento
- Contorno 3px, radio de cards 32px o blob, botones/chips píldora, sombra dura `6px 6px 0`, sombra de sticker `4px 4px 0` marrón, rotaciones decorativas ±2°, espaciado en múltiplos de 8px.
- Casi sin bordes rectos: blobs, bordes curvos, UNA ola vectorial animada entre secciones (un solo `<path>` del color de la sección siguiente, con morph SMIL del trazo entre 3-4 formas y desplazamiento continuo y lento (30 s) de derecha a izquierda (CSS `transform`, 2 periodos, ~2 crestas anchas visibles); la ola tras el hero se sobrepone 64px al hero, que queda `sticky` de fondo (parallax CSS); decisión del usuario, sustituye las 3 capas). Se pausa con `prefers-reduced-motion` (componente cliente mínimo `WaveMotion`).
- Herramienta más ligera por efecto: CSS puro > CSS keyframes > Motion (`LazyMotion` + `m`, nunca `motion.div`) > GSAP > R3F/Lottie. Animar solo `transform` y `opacity` (excepción: el morph SMIL del trazo `d` de la ola).
- Respetar siempre `prefers-reduced-motion`.
- Margen lateral único: `--page-gutter` (clamp(24px, 4.5vw, 72px)) vía `.container`; todas las secciones, footer y bloques lo usan; no definir márgenes laterales sueltos.

### Botones
- **Todo CTA o enlace-botón del sitio** usa el componente `Button` (`.btn` + variante, `src/components/Button.tsx`), igual que el Home: píldora, contorno 3px, sombra dura 6px, hover, active y foco. Admite enlace interno, externo, destino pendiente (`disabled`, atenuado y no enfocable) y `<button type="submit">`.
- **Prohibido** como CTA: enlaces de texto con subrayado y flecha (`.link`, eliminado) y píldoras planas con otro efecto (`.pill`, eliminada).
- Variante según el fondo, sin repetir el color de fondo de la sección (colores y pares prohibidos: ver «Color»): sobre **Lemon**, `primary` (crema con contorno Ultra Violet) o `secondary` (violeta); sobre **Violet** (`.section--dark` y paneles `.cta`), `primary` (lemon con contorno y sombra crema, automático) o `ghost` (contorno crema). `secondary` nunca sobre Violet. Dentro de una card Lemon, `secondary`.
- Excluidos salvo decisión del usuario: nav de `Header` y `Footer`, pestañas de `ServicesTabs` y `FlipCard`.

### Accesibilidad y rendimiento
- Contraste AA mínimo. Decoración con `aria-hidden="true"`. Todo texto informativo en HTML real (nunca dentro de imágenes).
- Un solo `<h1>` por página. Foco visible en todo lo interactivo. Cards volteables con teclado y `aria-pressed`.
- Metas: Lighthouse ≥ 90 móvil · LCP < 2.5s · CLS < 0.1 · INP < 200ms. Imágenes AVIF/WebP con `width`/`height`.
- Solo los componentes interactivos llevan `"use client"`; el texto de cada sección vive en componentes de servidor (SEO).

## Estructura del sitio
5 páginas: **Inicio `/`, Servicios `/servicios`, Trabajos `/trabajos`, Equipo `/equipo`, Contacto `/contacto`** (+ `/privacidad`). Secuencia de secciones alternando Lemon/Violet con ola entre ellas; footer siempre Ultra Violet. Con número par de secciones, el CTA final queda en Lemon.

## Espacios reservados (assets pendientes)
Todo asset pendiente se deja como `<Slot>` (`src/components/Slot.tsx`) con un `name` único; **no inventar ilustraciones ni logos**. Para completar: pasar `src` + `alt` (el ALT sale del copy). Lista y rutas en `public/README.md`.
Datos pendientes del copy (`[NÚMERO]`, `[USUARIO]`, proyectos) viven en `src/content/site.ts`.

## Subagentes (uso obligatorio)
Siempre usar los dos subagentes globales configurados:
- **`code-analyzer`** (solo lectura): para analizar/entender el código ANTES de modificar nada.
- **`coder`**: para escribir y modificar el código una vez claro qué cambiar.
Flujo: analizar con `code-analyzer` → implementar con `coder`.

## Flujo de trabajo
- Fase 1 (actual): Home. Siguientes páginas, una por una, siempre desde el copy.
- Verificar visualmente contra `home.png` (desktop 1728 y móvil) antes de dar algo por terminado.
- Comandos: `npm run dev` · `npm run build`.

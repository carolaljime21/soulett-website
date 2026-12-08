# Assets pendientes (Fase 1 → Fase 2)

Cada espacio es un `<Slot name="...">` en el código. Para completarlo, guarda el archivo aquí y pasa `src`/`alt` al Slot.

| Slot (`name`)        | Dónde aparece                         | Archivo sugerido                  |
| -------------------- | ------------------------------------- | --------------------------------- |
| logo-mark            | Header (centro) · la "S"              | public/brand/logo-mark.svg        |
| logo-wordmark        | Footer (centro) · "Soulett Studio"    | public/brand/logo-wordmark.svg    |
| avatar-hero          | Hero, columna derecha (Ika)           | public/avatars/ika-hero.(glb/webp)|
| paso-1-luz           | Proceso · paso 1                      | public/avatars/paso-1.webp        |
| paso-2-silueta       | Proceso · paso 2                      | public/avatars/paso-2.webp        |
| paso-3-cobra-vida    | Proceso · paso 3                      | public/avatars/paso-3.webp        |
| equipo-avatares      | "Conoce a quienes están detrás…"      | public/avatars/equipo.webp        |
| cta-avatar-superior  | Círculo superior derecho del CTA      | public/avatars/cta-1.webp         |
| cta-avatar-inferior  | Círculo inferior izquierdo del CTA    | public/avatars/cta-2.webp         |
| footer-avatar-izq    | Footer, avatar izquierdo              | public/avatars/footer-izq.webp    |
| footer-avatar-der    | Footer, avatar derecho                | public/avatars/footer-der.webp    |

## /servicios

`Slot` solo muestra la imagen si recibe `src` + `width` + `height` (el `alt` ya está puesto en `src/app/servicios/page.tsx`, array `blocks`). Proporción del contenedor: 4:3, usar **1200 × 900 px** (WebP/AVIF). El bloque SEO no lleva Slot (el copy no trae ALT).

| Slot (`name`)                  | Dónde aparece              | ALT (copy)                                                                       | Archivo sugerido                  | Dimensiones |
| ------------------------------ | -------------------------- | -------------------------------------------------------------------------------- | --------------------------------- | ----------- |
| svc-diseno-web-wireframes      | Servicios · Diseño web     | Wireframes y diseño de interfaz UX/UI de Soulett Studio                          | public/avatars/svc-diseno-web.webp| 1200 × 900  |
| svc-desarrollo-web-responsivo  | Servicios · Desarrollo web | Página web responsiva desarrollada por Soulett Studio vista en celular y computadora | public/avatars/svc-desarrollo-web.webp | 1200 × 900 |
| svc-motion-fotograma           | Servicios · Motion graphics| Fotograma de una animación en motion graphics de Soulett Studio                  | public/avatars/svc-motion.webp    | 1200 × 900  |
| svc-3d-modelo                  | Servicios · Diseño 3D      | Modelo 3D de personaje creado por Soulett Studio                                 | public/avatars/svc-3d.webp        | 1200 × 900  |

## /contacto y /privacidad

- `/contacto` no usa Slots. El formulario envía a `src/app/api/contacto/route.ts`. **PENDIENTE: servicio de correo.** Hoy responde éxito sin enviar ni guardar nada; si se define `CONTACT_WEBHOOK_URL` (ver `.env.example`) reenvía el JSON saneado a ese webhook.
- `/privacidad`: **PENDIENTE el copy de la política de privacidad** (no existe en el copy). Hoy solo muestra el H1 y tiene `noindex`. Al tenerlo, rellenar `privacy.body` en `src/content/site.ts` y quitar `robots: { index: false }` si se desea indexar.

## /equipo

`Slot` solo muestra la imagen si recibe `src` + `width` + `height` (el `alt` ya está puesto en `src/app/equipo/page.tsx`). Los avatares van en el frente de la FlipCard (cuadrado 1:1, 280 px de ancho visible: usar 800 × 800 px, WebP/AVIF con fondo transparente).

| Slot (`name`)         | Dónde aparece        | ALT (copy)                                                                  | Archivo sugerido                   | Dimensiones |
| --------------------- | -------------------- | --------------------------------------------------------------------------- | ---------------------------------- | ----------- |
| equipo-hero-avatares  | Equipo · hero        | Ilustración chibi de los avatares Kirari, Rinkaku e Ika de Soulett Studio   | public/avatars/equipo-hero.webp    | 1280 × 720  |
| equipo-kirari         | Equipo · card Kirari | Kirari, avatar chibi de Carolina, desarrolladora web de Soulett Studio      | public/avatars/kirari.webp         | 800 × 800   |
| equipo-rinkaku        | Equipo · card Rinkaku| Rinkaku, avatar chibi de Santiago, diseñador 3D de Soulett Studio           | public/avatars/rinkaku.webp        | 800 × 800   |
| equipo-ika            | Equipo · card Ika    | Ika (Ikiru Kage), avatar que representa a Kirari y Rinkaku juntos           | public/avatars/ika.webp            | 800 × 800   |

## /trabajos

Proporción del contenedor 4:3: usar **1200 × 900 px** (WebP/AVIF). Los ALT del copy llevan placeholders entre corchetes: reemplazarlos al completar `projects` en `src/content/site.ts`.

| Slot (`name`)     | Dónde aparece        | ALT (copy)                                                                         | Archivo sugerido                   | Dimensiones |
| ----------------- | -------------------- | ---------------------------------------------------------------------------------- | ---------------------------------- | ----------- |
| trabajos-web-1    | Trabajos · Web       | Ejemplo de diseño web: página de [nombre del proyecto] creada por Soulett Studio   | public/avatars/trabajos-web-1.webp | 1200 × 900  |
| trabajos-motion-1 | Trabajos · Motion    | Fotograma de la animación [nombre del proyecto] por Soulett Studio                 | public/avatars/trabajos-motion-1.webp | 1200 × 900 |
| trabajos-3d-1     | Trabajos · Diseño 3D | Modelo 3D de [nombre del proyecto] creado por Soulett Studio                       | public/avatars/trabajos-3d-1.webp  | 1200 × 900  |
| trabajos-lab-1    | Trabajos · Laboratorio | (el copy no trae ALT: pendiente; si es decorativo, alt vacío)                    | public/avatars/trabajos-lab-1.webp | 1200 × 900  |

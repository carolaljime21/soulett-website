/**
 * Datos pendientes del copy ([NÚMERO], [USUARIO]) y navegación.
 * Completar aquí; los componentes ya los leen de este archivo.
 */
export const site = {
  name: "Soulett Studio",
  tagline: "Tomamos lo que te gusta y lo transformamos hasta darle alma",
  // PENDIENTE: número de WhatsApp en formato internacional sin "+" (ej. 593999999999)
  whatsapp: "",
  // PENDIENTE: confirmar usuarios reales (la imagen del home muestra @SOULETTSTUDIO)
  instagram: "soulettstudio",
  tiktok: "soulettstudio",
  email: "hola@soulett.com", // sugerencia del copy
};

export const whatsappHref = site.whatsapp
  ? `https://wa.me/${site.whatsapp}`
  : "/contacto";

export const nav = [
  { label: "Inicio", href: "/" },
  { label: "Servicios", href: "/servicios" },
  { label: "Trabajos", href: "/trabajos" },
  { label: "Equipo", href: "/equipo" },
  { label: "Contacto", href: "/contacto" },
];

export const seo = {
  title: "Diseño Web, 3D, Motion y SEO | Soulett Studio",
  description:
    "Estudio creativo de diseño y desarrollo web, motion graphics, 3D y SEO. Tomamos lo que te gusta y lo transformamos hasta darle alma.",
};

/** Fichas SEO del copy (Meta Title / Meta Description) para las páginas internas. */
export const pages = {
  servicios: {
    title: "Diseño y Desarrollo Web, Motion, 3D y SEO | Soulett",
    description:
      "Diseño web UX/UI, desarrollo web, motion graphics, 3D y posicionamiento SEO en un solo estudio, para que tu marca se vea increíble y te encuentren.",
    path: "/servicios",
  },
  trabajos: {
    title: "Ejemplos de Diseño Web y Motion Graphics | Soulett",
    description:
      "Mira ejemplos de diseño web, motion graphics y diseño 3D de Soulett Studio: proyectos para marcas y emprendedores que quieren destacar.",
    path: "/trabajos",
  },
  equipo: {
    title: "Equipo de Desarrollo y Diseño Web y 3D | Soulett Studio",
    description:
      "Conoce a Kirari, Rinkaku e Ika: el equipo de desarrollo y diseño web, 3D y animación de Soulett Studio. Un estudio pequeño y con mucha alma.",
    path: "/equipo",
  },
  contacto: {
    title: "Cotiza tu Página Web, Motion o 3D | Soulett Studio",
    description:
      "Cotiza tu página web, animación o proyecto 3D con Soulett Studio. Trabajamos en remoto con marcas de cualquier lugar. Te respondemos rápido.",
    path: "/contacto",
  },
  privacidad: {
    title: "Política de privacidad | Soulett Studio",
    path: "/privacidad",
  },
} as const;

/**
 * PENDIENTE: el copy no incluye política de privacidad. No inventar texto legal.
 * Cuando exista, pegarlo aquí como lista de bloques (h2/p) y /privacidad lo renderizará.
 */
export const privacy: { body: { heading?: string; text: string }[] | null } = {
  body: null,
};

export type ServiceKey = "ux" | "dev" | "motion" | "3d" | "seo";

export const services: {
  key: ServiceKey;
  title: string;
  text: string;
  href: string;
}[] = [
  {
    key: "ux",
    title: "Diseño web (UX/UI)",
    text: "Diseñamos cómo se ve y cómo se usa tu sitio: estructura, colores y recorrido pensados para que tus visitas se conviertan en clientes. Nada de plantillas genéricas.",
    href: "/servicios#diseno-web",
  },
  {
    key: "dev",
    title: "Desarrollo web",
    text: "Convertimos ese diseño en un sitio rápido, seguro y fácil de actualizar, que funciona igual de bien en el celular que en la computadora.",
    href: "/servicios#desarrollo-web",
  },
  {
    key: "motion",
    title: "Motion graphics",
    text: "Animaciones que explican, sorprenden y se quedan en la cabeza. Ideales para redes sociales, presentaciones de producto o para que tu sitio web cobre vida.",
    href: "/servicios#motion",
  },
  {
    key: "3d",
    title: "Diseño 3D",
    text: "Modelamos personajes, productos y escenas en 3D para que tu marca se vea distinta a todo lo demás, en la web, en video o en redes.",
    href: "/servicios#3d",
  },
  {
    key: "seo",
    title: "Posicionamiento SEO",
    text: "De nada sirve un sitio bonito si nadie lo encuentra. Optimizamos la velocidad, la estructura y el contenido de tu web para que aparezcas en Google justo cuando te buscan.",
    href: "/servicios#seo",
  },
];

export const benefits = [
  {
    title: "Todo bajo el mismo techo",
    text: "Desarrollo, 3D y animación conversan desde el primer día, así tu proyecto se siente coherente de principio a fin.",
  },
  {
    title: "Hecho a tu medida",
    text: "Escuchamos qué te gusta, qué te hace único y a quién le hablas. Luego lo convertimos en algo que solo podría ser tuyo.",
  },
  {
    title: "Pensado para que te encuentren",
    text: "Construimos cada sitio con SEO local desde la base, para que tus clientes te encuentren antes que a la competencia.",
  },
];

export const steps = [
  {
    n: 1,
    slot: "paso-1-luz",
    title: "La luz",
    text: "Nos cuentas tu idea, aunque todavía esté a medio cocinar. Hacemos preguntas, aterrizamos objetivos y definimos juntos el camino.",
  },
  {
    n: 2,
    slot: "paso-2-silueta",
    title: "La silueta",
    text: "Diseñamos, bocetamos y modelamos. Aquí tu idea empieza a tener silueta, colores y personalidad.",
  },
  {
    n: 3,
    slot: "paso-3-cobra-vida",
    title: "Cobra vida",
    text: "Desarrollamos, animamos y lanzamos. Tu proyecto sale al mundo listo para funcionar, verse bien y posicionarse.",
  },
];

/** Enlaces a redes (copy: instagram.com/[USUARIO] y tiktok.com/@[USUARIO]; usuarios en `site`). */
export const instagramHref = `https://instagram.com/${site.instagram}`;
export const tiktokHref = `https://tiktok.com/@${site.tiktok}`;

/**
 * /trabajos · proyectos de ejemplo. PENDIENTE: reemplazar los placeholders del copy por datos reales.
 * `slug` y `siteUrl` vacíos => el enlace correspondiente se muestra deshabilitado.
 * Las páginas /trabajos/[slug] no existen todavía.
 */
export type Project = {
  slot: string;
  title: string;
  text: string;
  alt?: string;
  slug: string;
  siteUrl?: string;
};

export const projects: Record<"web" | "motion" | "3d" | "lab", Project> = {
  web: {
    slot: "trabajos-web-1",
    title: "[Nombre del proyecto] · [Tipo de negocio]",
    text: "El reto: [qué necesitaba el cliente en una línea]. Lo que hicimos: [diseño, desarrollo, SEO, animaciones]. El resultado: [mejora concreta, por ejemplo más consultas o mejor posición en Google].",
    alt: "Ejemplo de diseño web: página de [nombre del proyecto] creada por Soulett Studio",
    slug: "",
    siteUrl: "",
  },
  motion: {
    slot: "trabajos-motion-1",
    title: "[Nombre del proyecto] · [Formato: reel, intro, explainer]",
    text: "La idea: [qué se quería comunicar]. Lo que hicimos: [guion, animación, edición]. Dónde vive: [Instagram, TikTok, sitio web].",
    alt: "Fotograma de la animación [nombre del proyecto] por Soulett Studio",
    slug: "",
  },
  "3d": {
    slot: "trabajos-3d-1",
    title: "[Nombre del proyecto] · [Personaje, producto o escena]",
    text: "El reto: [qué había que representar]. Lo que hicimos: [modelado, texturizado, render, animación]. Uso final: [web, video, redes, impresión].",
    alt: "Modelo 3D de [nombre del proyecto] creado por Soulett Studio",
    slug: "",
  },
  lab: {
    slot: "trabajos-lab-1",
    title: "[Nombre del experimento]",
    text: "[Una o dos líneas sobre qué probamos y qué aprendimos.]",
    slug: "",
  },
};

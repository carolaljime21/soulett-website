import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import { Button } from "@/components/Button";
import { PlaneIcon, ServiceIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { Slot } from "@/components/Slot";
import { Wave } from "@/components/Wave";
import { pages, whatsappHref, type ServiceKey } from "@/content/site";
import shared from "../shared.module.css";
import styles from "./servicios.module.css";

export const metadata: Metadata = {
  title: pages.servicios.title,
  description: pages.servicios.description,
  alternates: { canonical: pages.servicios.path },
};

const index = [
  { label: "Diseño web", href: "/servicios#diseno-web" },
  { label: "Desarrollo web", href: "/servicios#desarrollo-web" },
  { label: "Motion graphics", href: "/servicios#motion" },
  { label: "Diseño 3D", href: "/servicios#3d" },
  { label: "Posicionamiento SEO", href: "/servicios#seo" },
];

type Block = {
  id: string;
  icon: ServiceKey;
  title: string;
  intro: string;
  includes: string;
  ideal: string;
  together?: { title: string; text: string };
  link: { label: string; href: string };
  slot: { name: string; alt: string };
};

const blocks: Block[] = [
  {
    id: "diseno-web",
    icon: "ux",
    title: "Diseño web (UX/UI)",
    intro:
      "El diseño web es todo lo que ves y sientes al usar un sitio: cómo se organiza la información, los colores, la tipografía y el camino que recorre tu cliente hasta escribirte. Diseñamos la experiencia (UX) y la interfaz (UI) a la medida de tu marca, antes de escribir una sola línea de código.",
    includes:
      "Arquitectura de la información, wireframes, diseño de interfaz para celular y computadora, prototipo navegable para que pruebes tu web antes de construirla y guía visual para que todo se vea coherente.",
    ideal:
      "Marcas que quieren renovar una web que ya no las representa, emprendedores que quieren validar su idea antes de programar y equipos que ya tienen desarrollador pero les falta quien diseñe.",
    link: { label: "Ver ejemplos de diseño web", href: "/trabajos#web" },
    slot: { name: "svc-diseno-web-wireframes", alt: "Wireframes y diseño de interfaz UX/UI de Soulett Studio" },
  },
  {
    id: "desarrollo-web",
    icon: "dev",
    title: "Desarrollo web",
    intro:
      "El desarrollo web es lo que hace que ese diseño funcione de verdad. Lo convertimos en código limpio, rápido y seguro, con tecnologías modernas: lo que aprobaste en el diseño es exactamente lo que vas a ver en pantalla.",
    includes:
      "Programación del sitio a partir del diseño, versión responsiva para todos los dispositivos, formularios e integraciones (WhatsApp, redes, analítica), sitios administrables para que actualices tu contenido, experiencias interactivas y SEO técnico de base.",
    ideal:
      "Negocios que ya tienen un diseño y necesitan llevarlo a la web, marcas que quieren una web rápida y fácil de actualizar, y proyectos con funciones a medida.",
    together: {
      title: "¿Y si los pido juntos?",
      text: "Puedes contratarlos por separado, pero juntos se lucen: quien diseña y quien programa trabajan en el mismo equipo, así que nada se pierde en el camino entre el diseño y la web final.",
    },
    link: { label: "Ver ejemplos de desarrollo web", href: "/trabajos#web" },
    slot: {
      name: "svc-desarrollo-web-responsivo",
      alt: "Página web responsiva desarrollada por Soulett Studio vista en celular y computadora",
    },
  },
  {
    id: "motion",
    icon: "motion",
    title: "Motion graphics",
    intro:
      "Animaciones que explican, sorprenden y se quedan en la cabeza. Convertimos tu mensaje en movimiento para que se entienda en segundos y no pase desapercibido en el scroll.",
    includes:
      "Animaciones para redes sociales, intros y animaciones de logo, videos explicativos, animación de personajes y microanimaciones para tu sitio web.",
    ideal:
      "Marcas que quieren destacar en Instagram y TikTok, lanzamientos de producto y servicios que son difíciles de explicar solo con texto.",
    link: { label: "Ver ejemplos de motion graphics", href: "/trabajos#motion" },
    slot: { name: "svc-motion-fotograma", alt: "Fotograma de una animación en motion graphics de Soulett Studio" },
  },
  {
    id: "3d",
    icon: "3d",
    title: "Diseño 3D",
    intro:
      "Modelamos personajes, productos y escenas en 3D que le dan a tu marca una presencia imposible de ignorar, en la web, en video o en redes.",
    includes:
      "Modelado y texturizado, renders de producto, personajes y mascotas de marca, animación 3D y escenas 3D interactivas para sitios web.",
    ideal:
      "Marcas que quieren mostrar productos de forma distinta, crear una mascota propia o sumar una experiencia interactiva que nadie más tiene.",
    link: { label: "Ver ejemplos de diseño 3D", href: "/trabajos#3d" },
    slot: { name: "svc-3d-modelo", alt: "Modelo 3D de personaje creado por Soulett Studio" },
  },
];

const seoCards = [
  {
    title: "SEO técnico",
    text: "Optimizamos la velocidad, la estructura, la indexación y la versión móvil de tu sitio para que Google lo entienda y lo valore. Es la base de todo y la incluimos en cada web que hacemos.",
  },
  {
    title: "SEO on-page y contenido",
    text: "Investigamos las palabras clave que usan tus clientes y las aplicamos en títulos, descripciones, encabezados y textos, sin sonar a robot.",
  },
  {
    title: "SEO local",
    text: "Configuramos y optimizamos tu perfil de Google Business para que aparezcas en el mapa cuando te buscan cerca.",
  },
];

/**
 * Secuencia (7 secciones, alterna Lemon/Violet; la última queda en Lemon y el footer en Violet):
 * Hero L · Diseño V · Desarrollo L · Motion V · 3D L · SEO V · Combinado + CTA L
 */
export default function Servicios() {
  return (
    <>
      {/* 1 · HERO (Lemon) */}
      <section className={`section ${shared.pageHero}`} aria-labelledby="servicios-title">
        <div className="container">
          <h1 id="servicios-title" className="display">
            Servicios para que tu marca cobre vida (y la encuentren)
          </h1>
          <p className="lead">
            Diseño web, desarrollo web, motion graphics, diseño 3D y posicionamiento SEO. Puedes pedirnos uno o combinarlos todos: como trabajamos en el mismo equipo, cada pieza encaja con la otra desde el primer día.
          </p>
          <ul className={shared.pills}>
            {index.map((i) => (
              <li key={i.href}>
                <Link href={i.href} className={shared.pill}>{i.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Wave from="lemon" to="violet" />

      {/* 2-5 · BLOQUES DE SERVICIO (Violet, Lemon, Violet, Lemon) */}
      {blocks.map((b, i) => {
        const dark = i % 2 === 0;
        return (
          <Fragment key={b.id}>
            <section id={b.id} className={`section ${dark ? "section--dark " : ""}${styles.block}`} aria-labelledby={`${b.id}-title`}>
              <div className={`container ${styles.blockGrid} ${i % 2 === 1 ? styles.reverse : ""}`}>
                <Reveal className={styles.blockText}>
                  <h2 id={`${b.id}-title`} className={`title ${styles.blockTitle}`}>
                    <span className={styles.iconChip} aria-hidden="true"><ServiceIcon name={b.icon} /></span>
                    {b.title}
                  </h2>
                  <p>{b.intro}</p>
                  <h3 className="card-title">Qué incluye</h3>
                  <p>{b.includes}</p>
                  <h3 className="card-title">Ideal para</h3>
                  <p>{b.ideal}</p>
                  {b.together ? (
                    <>
                      <h3 className="card-title">{b.together.title}</h3>
                      <p>{b.together.text}</p>
                    </>
                  ) : null}
                  <Link href={b.link.href} className={`link ${styles.blockLink}`}>{b.link.label} →</Link>
                </Reveal>
                <Reveal className={styles.blockMedia}>
                  <Slot name={b.slot.name} variant="block" alt={b.slot.alt} className={styles.slot} />
                </Reveal>
              </div>
            </section>
            <Wave from={dark ? "violet" : "lemon"} to={dark ? "lemon" : "violet"} flip={i === 2} />
          </Fragment>
        );
      })}

      {/* 6 · SEO (Violet) */}
      <section id="seo" className={`section section--dark ${styles.block}`} aria-labelledby="seo-title">
        <div className="container">
          <Reveal className={styles.seoIntro}>
            <h2 id="seo-title" className={`title ${styles.blockTitle} ${styles.seoTitle}`}>
              <span className={styles.iconChip} aria-hidden="true"><ServiceIcon name="seo" /></span>
              Posicionamiento SEO
            </h2>
            <p className="lead">
              Un sitio bonito que nadie encuentra es como una tienda increíble en una calle sin salida. Trabajamos el posicionamiento web de tu marca para que aparezcas en Google cuando tus clientes te buscan.
            </p>
          </Reveal>
          <div className={styles.seoGrid}>
            {seoCards.map((c) => (
              <Reveal key={c.title}>
                <article className={shared.card}>
                  <h3 className="card-title">{c.title}</h3>
                  <p>{c.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <div className={styles.center}>
            <Link href="/contacto" className="link">Quiero mejorar mi posicionamiento →</Link>
          </div>
        </div>
      </section>
      <Wave from="violet" to="lemon" flip />

      {/* 7 · COMBINADO + CTA (Lemon) */}
      <section className={`section ${styles.closing}`}>
        <div className="container">
          <Reveal className={styles.combined}>
            <h2 className="title">Lo mejor viene combinado</h2>
            <p className="lead">
              Una web con animaciones propias, un personaje 3D que guía a tus visitantes y SEO desde la base: eso es lo que pasa cuando todos los servicios trabajan juntos. Cuéntanos qué necesitas y armamos una propuesta a tu medida.
            </p>
            <h3 className="card-title">Así trabajamos</h3>
            <p className="lead">
              La chispa (escuchamos tu idea), la forma (diseñamos y modelamos) y cobra vida (desarrollamos, animamos, lanzamos y posicionamos).
            </p>
            <Link href="/equipo" className="link">Conoce al equipo detrás de cada servicio →</Link>
          </Reveal>

          <Reveal>
            <aside className={shared.cta} aria-labelledby="cta-title">
              <h2 id="cta-title" className="title">¿Cuál necesitas tú?</h2>
              <p className="lead">
                Si todavía no lo tienes claro, no pasa nada. Escríbenos, te hacemos un par de preguntas y te recomendamos lo que de verdad le sirve a tu marca.
              </p>
              <div className={shared.ctaLinks}>
                <Button href="/contacto" icon={<PlaneIcon />}>Pedir mi propuesta</Button>
                <a href={whatsappHref} className="link" {...(whatsappHref.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  Escríbenos por WhatsApp →
                </a>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>
      <Wave from="lemon" to="violet" flip />
    </>
  );
}

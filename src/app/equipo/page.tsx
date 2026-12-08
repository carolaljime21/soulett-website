import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import { Button } from "@/components/Button";
import { FlipCard } from "@/components/FlipCard";
import { PlaneIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { Slot } from "@/components/Slot";
import { Wave } from "@/components/Wave";
import { instagramHref, pages, tiktokHref } from "@/content/site";
import shared from "../shared.module.css";
import styles from "./equipo.module.css";

export const metadata: Metadata = {
  title: pages.equipo.title,
  description: pages.equipo.description,
  alternates: { canonical: pages.equipo.path },
};

const members = [
  {
    id: "kirari",
    slot: "equipo-kirari",
    title: "Kirari · Carolina, Dev",
    tag: "Quien le da vida a la forma",
    subtitle: "Diseño UX/UI y desarrollo web",
    paragraphs: [
      "Carolina es ingeniera en computación y desarrolladora frontend con ojo para el diseño UX/UI. Convierte ideas en sitios web rápidos, intuitivos y bien construidos, y se asegura de que todo funcione igual de bien en el celular que en la computadora.",
      "Como Kirari, es quien le da vida a cada proyecto: toma la forma y la convierte en una web que se mueve, responde y funciona.",
    ],
    alt: "Kirari, avatar chibi de Carolina, desarrolladora web de Soulett Studio",
  },
  {
    id: "rinkaku",
    slot: "equipo-rinkaku",
    title: "Rinkaku · Santiago, 3D",
    tag: "La forma que adquiere la idea",
    subtitle: "Diseño 3D y producción audiovisual",
    paragraphs: [
      "Santiago es el responsable del modelado 3D, la animación, la edición de video y la gamificación. Toma una idea suelta y le da volumen, movimiento y una forma que se puede ver, tocar (casi) y recordar.",
      "Como Rinkaku, es la forma de cada proyecto: donde una idea suelta empieza a tener silueta, volumen y personalidad.",
    ],
    alt: "Rinkaku, avatar chibi de Santiago, diseñador 3D de Soulett Studio",
  },
  {
    id: "ika",
    slot: "equipo-ika",
    title: "Ikiru Kage (Ika) · Los dos juntos",
    tag: "Kirari y Rinkaku en uno",
    subtitle: null,
    paragraphs: [
      "Ika es la representación de Kirari y Rinkaku juntos: la forma y la vida trabajando como uno solo.",
      "Así que cuando ves a Ika, nos estás viendo a los dos.",
    ],
    alt: "Ika (Ikiru Kage), avatar que representa a Kirari y Rinkaku juntos",
  },
];

/**
 * Secuencia (5 secciones, alterna Lemon/Violet; la última queda en Lemon y el footer en Violet):
 * Hero L · Kirari V · Rinkaku L · Ika V · Cómo trabajamos + CTA L
 */
export default function Equipo() {
  return (
    <>
      {/* 1 · HERO (Lemon) */}
      <section className={`section ${shared.pageHero}`} aria-labelledby="equipo-title">
        <div className="container">
          <h1 id="equipo-title" className="display">
            Dos personas, tres avatares y mucha alma
          </h1>
          <p className="lead">
            Soulett Studio nace de juntar dos mundos: el desarrollo y diseño web, y el arte 3D. Somos un equipo pequeño a propósito: hablas directamente con quienes diseñan, programan y animan tu proyecto. Y como nos gusta hacer las cosas con personalidad, cada uno tiene su avatar.
          </p>
          <div className={styles.heroMedia}>
            <Slot
              name="equipo-hero-avatares"
              variant="block"
              alt="Ilustración chibi de los avatares Kirari, Rinkaku e Ika de Soulett Studio"
              className={styles.heroSlot}
            />
          </div>
        </div>
      </section>
      <Wave from="lemon" to="violet" />

      {/* 2-4 · AVATARES (Violet, Lemon, Violet) */}
      {members.map((m, i) => {
        const dark = i % 2 === 0;
        return (
          <Fragment key={m.id}>
            <section className={`section ${dark ? "section--dark " : ""}${styles.cardSection}`} aria-labelledby={`${m.id}-title`}>
              <div className="container">
                <Reveal>
                  <FlipCard
                    id={`${m.id}-title`}
                    tag={m.tag}
                    title={m.title}
                    media={<Slot name={m.slot} variant="block" alt={m.alt} />}
                  >
                    {m.subtitle ? <h3 className="card-title">{m.subtitle}</h3> : null}
                    {m.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </FlipCard>
                </Reveal>
              </div>
            </section>
            <Wave from={dark ? "violet" : "lemon"} to={dark ? "lemon" : "violet"} flip={i === 1} />
          </Fragment>
        );
      })}

      {/* 5 · CÓMO TRABAJAMOS + CTA (Lemon) */}
      <section className={`section ${styles.closing}`}>
        <div className="container">
          <Reveal className={styles.together}>
            <h2 className="title">Cómo trabajamos juntos</h2>
            <p className="lead">
              Kirari y Rinkaku trabajan en paralelo desde el inicio: mientras uno estructura y programa, el otro diseña, modela y anima. Ika es justo eso: los dos juntos. El resultado es un proyecto coherente, sin teléfono descompuesto entre proveedores.
            </p>
            <Link href="/trabajos" className="link">Mira lo que hemos creado juntos →</Link>
          </Reveal>

          <Reveal>
            <aside className={shared.cta} aria-labelledby="cta-title">
              <h2 id="cta-title" className="title">¿Quieres que tu idea pase por las tres etapas?</h2>
              <p className="lead">
                Chispa, forma y vida. Cuéntanos qué tienes en mente y te decimos cómo podemos ayudarte.
              </p>
              <Button href="/contacto" icon={<PlaneIcon />}>Hablar con el equipo</Button>
              <div className={styles.social}>
                <a href={instagramHref} className="link" target="_blank" rel="noopener noreferrer">Síguenos en Instagram →</a>
                <a href={tiktokHref} className="link" target="_blank" rel="noopener noreferrer">Síguenos en TikTok →</a>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>
      <Wave from="lemon" to="violet" flip />
    </>
  );
}

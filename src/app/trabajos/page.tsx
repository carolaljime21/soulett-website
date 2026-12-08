import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import { Button } from "@/components/Button";
import { PlaneIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { Slot } from "@/components/Slot";
import { Wave } from "@/components/Wave";
import { pages, projects, tiktokHref } from "@/content/site";
import shared from "../shared.module.css";
import styles from "./trabajos.module.css";

export const metadata: Metadata = {
  title: pages.trabajos.title,
  description: pages.trabajos.description,
  alternates: { canonical: pages.trabajos.path },
};

const index = [
  { label: "Web", href: "/trabajos#web" },
  { label: "Motion graphics", href: "/trabajos#motion" },
  { label: "Diseño 3D", href: "/trabajos#3d" },
  { label: "Laboratorio creativo", href: "/trabajos#lab" },
];

type Block = {
  id: "web" | "motion" | "3d" | "lab";
  title: string;
  intro: string;
};

const blocks: Block[] = [
  {
    id: "web",
    title: "Diseño y desarrollo web",
    intro: "Sitios web modernos y responsivos: se ven bien en cualquier pantalla, cargan rápido y están pensados para convertir visitas en clientes.",
  },
  {
    id: "motion",
    title: "Motion graphics y animación",
    intro: "Animaciones para redes, presentaciones y sitios web que hacen que tu mensaje se entienda en segundos.",
  },
  {
    id: "3d",
    title: "Diseño 3D",
    intro: "Personajes, productos y escenas en 3D que le dan a tu marca una presencia imposible de ignorar.",
  },
  {
    id: "lab",
    title: "Laboratorio creativo",
    intro: "Aquí viven nuestros experimentos: animaciones de Kirari, Rinkaku e Ika, pruebas de 3D interactivo y todo lo que hacemos solo porque nos encanta crear. Spoiler: muchas ideas para clientes nacen aquí.",
  },
];

/** Enlace a una página de detalle o sitio externo. Sin destino real (placeholder) se muestra deshabilitado. */
function ProjectLink({ href, children }: { href: string; children: string }) {
  if (!href) {
    return (
      <a className={`link ${styles.disabled}`} role="link" aria-disabled="true">
        {children} →
      </a>
    );
  }
  return href.startsWith("http") ? (
    <a href={href} className="link" target="_blank" rel="noopener noreferrer">{children} →</a>
  ) : (
    <Link href={href} className="link">{children} →</Link>
  );
}

const caseHref = (slug: string) => (slug ? `/trabajos/${slug}` : "");

/**
 * Secuencia (5 secciones, alterna Lemon/Violet; la última queda en Lemon y el footer en Violet):
 * Hero L · Web V · Motion L · 3D V · Laboratorio + CTA L
 */
export default function Trabajos() {
  return (
    <>
      {/* 1 · HERO (Lemon) */}
      <section className={`section ${shared.pageHero}`} aria-labelledby="trabajos-title">
        <div className="container">
          <h1 id="trabajos-title" className="display">
            Ejemplos de diseño web, motion y 3D que ya tienen alma
          </h1>
          <p className="lead">
            Cada proyecto de esta página empezó como una chispa. Aquí te mostramos cómo la convertimos en sitios web, animaciones y piezas 3D que hoy trabajan para sus marcas.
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

      {/* 2-5 · CATEGORÍAS (Violet, Lemon, Violet, Lemon + CTA) */}
      {blocks.map((b, i) => {
        const dark = i % 2 === 0;
        const last = i === blocks.length - 1;
        const p = projects[b.id];
        return (
          <Fragment key={b.id}>
            <section
              id={b.id}
              className={`section ${dark ? "section--dark " : ""}${styles.block}${last ? ` ${styles.closing}` : ""}`}
              aria-labelledby={`${b.id}-title`}
            >
              <div className="container">
                <Reveal className={styles.intro}>
                  <h2 id={`${b.id}-title`} className="title">{b.title}</h2>
                  <p className="lead">{b.intro}</p>
                </Reveal>

                <div className={`${styles.project} ${i % 2 === 1 ? styles.reverse : ""}`}>
                  <Reveal className={styles.text}>
                    <h3 className="card-title">{p.title}</h3>
                    <p>{p.text}</p>
                    <div className={styles.links}>
                      {b.id === "web" ? (
                        <>
                          <ProjectLink href={caseHref(p.slug)}>Ver caso completo</ProjectLink>
                          <ProjectLink href={p.siteUrl ?? ""}>Visitar sitio</ProjectLink>
                        </>
                      ) : null}
                      {b.id === "motion" ? <ProjectLink href={caseHref(p.slug)}>Ver animación</ProjectLink> : null}
                      {b.id === "3d" ? <ProjectLink href={caseHref(p.slug)}>Ver proyecto 3D</ProjectLink> : null}
                      {b.id === "lab" ? <ProjectLink href={tiktokHref}>Ver más en TikTok</ProjectLink> : null}
                    </div>
                  </Reveal>
                  <Reveal className={styles.media}>
                    <Slot name={p.slot} variant="block" alt={p.alt} className={styles.slot} />
                  </Reveal>
                </div>

                {last ? (
                  <Reveal>
                    <aside className={shared.cta} aria-labelledby="cta-title">
                      <h2 id="cta-title" className="title">¿Tu proyecto será el siguiente?</h2>
                      <p className="lead">
                        Nos encantaría sumar tu marca a esta página. Cuéntanos tu idea y la llevamos de chispa a realidad.
                      </p>
                      <div className={shared.ctaLinks}>
                        <Button href="/contacto" icon={<PlaneIcon />}>Quiero mi proyecto</Button>
                        <Link href="/equipo" className="link">Conoce al equipo →</Link>
                      </div>
                    </aside>
                  </Reveal>
                ) : null}
              </div>
            </section>
            <Wave from={dark ? "violet" : "lemon"} to={dark ? "lemon" : "violet"} flip={i === 1 || last} />
          </Fragment>
        );
      })}
    </>
  );
}

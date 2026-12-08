import { Button } from "@/components/Button";
import { BriefcaseIcon, PlaneIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { ServicesTabs } from "@/components/ServicesTabs";
import { Slot } from "@/components/Slot";
import { Wave } from "@/components/Wave";
import { benefits, seo, steps, whatsappHref } from "@/content/site";
import Link from "next/link";
import type { Metadata } from "next";
import styles from "./home.module.css";
import shared from "./shared.module.css";

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      {/* 1 · HERO (Lemon) */}
      <section className={`section ${styles.hero}`} aria-labelledby="hero-title">
        <div className={`container ${styles.heroGrid}`}>
          <h1 id="hero-title" className={`display ${styles.heroTitle}`}>
            Diseño web con alma (y un poquito de magia)
          </h1>
          {/* SLOT: avatar-hero → Ika (R3F/GLB <1MB o Lottie). ALT: «Kirari, Rinkaku e Ika, los avatares de Soulett Studio, dando vida a una página web» */}
          <Slot name="avatar-hero" variant="ghost" label="Avatar hero · Ika" className={styles.heroAvatar} />
        </div>
      </section>
      <Wave from="lemon" to="violet" overlap />

      {/* 2 · INTRO + SERVICIOS (Ultra Violet) */}
      <section className={`section section--dark ${styles.intro}`}>
        <div className="container">
          <Reveal>
            <p className={`lead ${styles.introText}`}>
              Somos Soulett Studio, un estudio creativo donde la tecnología, el diseño y el arte trabajan en equipo. Tomamos lo que te gusta y lo transformamos hasta darle alma: páginas web, animaciones y experiencias digitales hechas a la medida de tu marca, estés donde estés.
            </p>
            <div className={styles.ctas}>
              <Button href="/contacto" icon={<PlaneIcon />}>Cuéntanos tu idea</Button>
              <Button href="/trabajos" variant="ghost" icon={<BriefcaseIcon />}>Ver nuestros trabajos</Button>
            </div>
          </Reveal>
        </div>

        <div className={`container ${styles.services}`} id="servicios">
          <Reveal>
            <h2 className="title">Lo que hacemos por tu marca</h2>
            <p className={`lead ${styles.sub}`}>
              Cinco servicios, un mismo objetivo: que tu presencia digital se vea increíble, funcione bien y la gente correcta te encuentre.
            </p>
          </Reveal>
          <ServicesTabs />
          <div className={styles.center}>
            <Button href="/servicios" icon={<PlaneIcon />}>Ver todos los servicios</Button>
          </div>
        </div>
      </section>
      <Wave from="violet" to="lemon" />

      {/* 3 · BENEFICIOS (Lemon) */}
      <section className={`section ${styles.benefits}`}>
        <div className="container">
          <Reveal>
            <h2 className="title">Web, 3D y motion en un solo equipo</h2>
            <p className={`lead soft ${styles.sub}`}>
              En vez de coordinar a un programador, un animador y un diseñador por separado, aquí lo tienes todo junto. Eso significa menos vueltas, una sola visión y experiencias digitales mucho más interactivas.
            </p>
          </Reveal>
          <div className={styles.blobs}>
            {benefits.map((b, i) => (
              <Reveal key={b.title} className={`${styles.blobWrap} ${styles[`blobWrap${i}`]}`}>
                <article className={`float ${shared.blob} ${shared[`blob${i}`]}`}>
                  <h3 className={`card-title ${shared.blobTitle}`}>{b.title}</h3>
                  <p className="soft">{b.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <Wave from="lemon" to="violet" />

      {/* 4 · PROCESO (Ultra Violet) */}
      <section className={`section section--dark ${styles.process}`}>
        <div className="container">
          <Reveal>
            <h2 className="title">De la idea a la vida: así trabajamos</h2>
          </Reveal>
          <ol className={styles.steps}>
            {steps.map((s) => (
              <li key={s.n} className={styles.step}>
                <span className={styles.badge} aria-hidden="true">{s.n}</span>
                <Reveal className={styles.stepRow}>
                  <Slot name={s.slot} variant="block" className={styles.stepSlot} />
                  <div>
                    <h3 className={`title ${styles.stepTitle}`}>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
          <div className={styles.center}>
            <Button href="/contacto" icon={<PlaneIcon />}>Empecemos por tu idea</Button>
          </div>
        </div>
      </section>
      <Wave from="violet" to="lemon" flip />

      {/* 5 · EQUIPO + CTA (Lemon) */}
      <section className={`section ${styles.team}`}>
        <div className="container">
          <Reveal>
            <h2 className="title">Conoce a quienes están detrás de los avatares</h2>
          </Reveal>
          <Reveal className={styles.teamRow}>
            {/* SLOT: equipo-avatares. ALT: «Ilustración chibi de los avatares Kirari, Rinkaku e Ika de Soulett Studio» */}
            <Slot name="equipo-avatares" variant="block" className={styles.teamSlot} />
            <div className={styles.teamText}>
              <p className="soft">
                Somos dos personas con tres avatares y muchas ganas de crear. Rinkaku le da forma a cada idea, Kirari le da vida, e Ika es lo que pasa cuando los dos trabajan juntos.
              </p>
              <Link href="/equipo" className="link">Conoce a Kirari, Rinkaku e Ika →</Link>
            </div>
          </Reveal>

          <Reveal>
            <aside className={shared.cta} aria-labelledby="cta-title">
              <Slot name="cta-avatar-superior" variant="circle" className={shared.ctaCircleTop} />
              <Slot name="cta-avatar-inferior" variant="circle" className={shared.ctaCircleBottom} />
              <h2 id="cta-title" className="title">¿Tienes una idea dando vueltas en la cabeza?</h2>
              <p className="lead">
                Escríbenos sin compromiso. Te respondemos rápido, sin tecnicismos raros y con muchas ganas de darle alma a tu proyecto.
              </p>
              <div className={shared.ctaLinks}>
                <Link href="/contacto" className="link">Hablemos →</Link>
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

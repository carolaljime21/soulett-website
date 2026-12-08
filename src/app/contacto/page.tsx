import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { ContactForm } from "@/components/ContactForm";
import { InstagramIcon, MailIcon, PlaneIcon, TikTokIcon, WhatsAppIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { Wave } from "@/components/Wave";
import { pages, site, whatsappHref } from "@/content/site";
import shared from "../shared.module.css";
import styles from "./contacto.module.css";

export const metadata: Metadata = {
  title: pages.contacto.title,
  description: pages.contacto.description,
  alternates: { canonical: pages.contacto.path },
};

const faqs = [
  {
    q: "¿Cuánto cuesta una página web?",
    a: "Depende de lo que necesites: no es lo mismo una landing page que una tienda en línea con animaciones 3D. Cuéntanos tu idea y te enviamos una cotización a medida, sin compromiso.",
  },
  {
    q: "¿Cuánto tiempo toma hacer mi proyecto?",
    a: "Cada proyecto es distinto. Al cotizar te compartimos un cronograma claro con cada etapa, para que sepas exactamente qué esperar y cuándo.",
  },
  {
    q: "¿Trabajan con clientes fuera de Ecuador?",
    a: "¡Claro! Todo nuestro proceso funciona en línea: reuniones por videollamada, avances compartidos y entregas digitales. Da igual si estás en Quito, Bogotá, Lima o Madrid.",
  },
  {
    q: "¿Y si todavía no tengo clara mi idea?",
    a: "Perfecto, para eso estamos. Nuestro proceso empieza justo ahí: en la chispa. Te ayudamos a darle forma antes de empezar a construir.",
  },
  {
    q: "¿Mi página web aparecerá en Google?",
    a: "Todos nuestros sitios se construyen con SEO técnico desde la base. Si además quieres trabajar el posicionamiento a fondo, también te ayudamos con eso.",
  },
];

const external = (href: string) => (/^https?:/.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {});

/**
 * Secuencia (3 secciones, alterna Lemon/Violet/Lemon; el footer queda en Violet):
 * Hero + formulario L · Otras formas V · Preguntas frecuentes + CTA L
 */
export default function Contacto() {
  return (
    <>
      {/* 1 · HERO + FORMULARIO (Lemon) */}
      <section className={`section ${shared.pageHero} ${styles.hero}`} aria-labelledby="contacto-title">
        <div className="container">
          <h1 id="contacto-title" className="display">Cuéntanos tu idea, nosotros le damos alma</h1>
          <p className="lead">
            No importa si tienes todo clarísimo o solo una corazonada. ¿Buscabas una agencia de diseño web? Somos algo mejor: un estudio creativo pequeño y cercano, donde hablas directo con quien diseña, programa y anima tu proyecto. Escríbenos y armamos juntos el camino para tu página web, animación o proyecto 3D.
          </p>
          <div id="formulario" className={styles.formSection}>
            <h2 className={`title ${styles.formTitle}`}>Escríbenos</h2>
            <ContactForm whatsappHref={whatsappHref} />
          </div>
        </div>
      </section>
      <Wave from="lemon" to="violet" />

      {/* 2 · OTRAS FORMAS DE ENCONTRARNOS (Violet) */}
      <section className={`section section--dark ${styles.block}`} aria-labelledby="otras-title">
        <div className="container">
          <h2 id="otras-title" className={`title ${styles.blockTitle}`}>Otras formas de encontrarnos</h2>
          <div className={styles.waysGrid}>
            <Reveal>
              <article className={`${shared.card} ${styles.way}`}>
                <span className={styles.iconChip} aria-hidden="true"><WhatsAppIcon /></span>
                <h3 className="card-title">WhatsApp</h3>
                <p>La forma más rápida de hablar con nosotros.</p>
                <a href={whatsappHref} className="link" {...external(whatsappHref)}>Escríbenos por WhatsApp →</a>
              </article>
            </Reveal>
            <Reveal>
              <article className={`${shared.card} ${styles.way}`}>
                <span className={styles.iconChip} aria-hidden="true"><MailIcon /></span>
                <h3 className="card-title">Correo</h3>
                <p>Para propuestas, briefs o cuando quieras contarnos todo con calma.</p>
                <a href={`mailto:${site.email}`} className="link">{site.email}</a>
              </article>
            </Reveal>
            <Reveal>
              <article className={`${shared.card} ${styles.way}`}>
                <h3 className="card-title">Redes sociales</h3>
                <p>Mira a Kirari, Rinkaku e Ika en acción y entérate de lo que estamos creando.</p>
                <ul>
                  <li>
                    <a href={`https://instagram.com/${site.instagram}`} className="link" target="_blank" rel="noopener noreferrer">
                      <InstagramIcon /> Instagram
                    </a>
                  </li>
                  <li>
                    <a href={`https://tiktok.com/@${site.tiktok}`} className="link" target="_blank" rel="noopener noreferrer">
                      <TikTokIcon /> TikTok
                    </a>
                  </li>
                </ul>
              </article>
            </Reveal>
            <Reveal>
              <article className={`${shared.card} ${styles.way}`}>
                <h3 className="card-title">Desde Ecuador, para el mundo</h3>
                <p>Nuestro estudio está en Loja, Ecuador, y trabajamos de forma remota con marcas y emprendedores de cualquier lugar.</p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>
      <Wave from="violet" to="lemon" flip />

      {/* 3 · PREGUNTAS FRECUENTES + CTA (Lemon) */}
      <section className={`section ${styles.closing}`} aria-labelledby="faq-title">
        <div className="container">
          <Reveal>
            <h2 id="faq-title" className={`title ${styles.blockTitle}`}>Preguntas frecuentes</h2>
            <div className={styles.faq}>
              {faqs.map((f) => (
                <div key={f.q}>
                  <h3 className="card-title">{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal>
            <aside className={shared.cta} aria-label="Enviar mi idea">
              <Button href="#formulario" icon={<PlaneIcon />}>Enviar mi idea</Button>
            </aside>
          </Reveal>
        </div>
      </section>
      <Wave from="lemon" to="violet" flip />
    </>
  );
}

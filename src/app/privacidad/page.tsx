import type { Metadata } from "next";
import { Wave } from "@/components/Wave";
import { pages, privacy } from "@/content/site";
import shared from "../shared.module.css";
import styles from "./privacidad.module.css";

export const metadata: Metadata = {
  title: pages.privacidad.title,
  alternates: { canonical: pages.privacidad.path },
  robots: { index: false },
};

/**
 * PENDIENTE: no hay copy de privacidad. Esta página solo publica el H1 (texto del enlace del footer).
 * El contenido se carga desde `privacy.body` en src/content/site.ts cuando exista; no se inventa texto legal.
 */
export default function Privacidad() {
  return (
    <>
      <section className={`section ${shared.pageHero} ${styles.hero}`} aria-labelledby="privacidad-title">
        <div className="container">
          <h1 id="privacidad-title" className="display">Política de privacidad</h1>
          {privacy.body ? (
            <div className={styles.body}>
              {privacy.body.map((b, i) => (
                <section key={i}>
                  {b.heading ? <h2 className="card-title">{b.heading}</h2> : null}
                  <p>{b.text}</p>
                </section>
              ))}
            </div>
          ) : null}
        </div>
      </section>
      <Wave from="lemon" to="violet" flip />
    </>
  );
}

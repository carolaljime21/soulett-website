"use client";

import { useId, useState, type ReactNode } from "react";
import styles from "./FlipCard.module.css";

type Props = {
  /** id del H2 (para aria-labelledby de la sección) */
  id: string;
  /** Etiqueta del frente */
  tag: string;
  /** Texto del H2 */
  title: string;
  /** Slot del avatar (frente) */
  media: ReactNode;
  /** Reverso: H3 + párrafos (render de servidor) */
  children: ReactNode;
};

/**
 * Card volteable. Ambas caras viven siempre en el DOM (SEO y lectores de pantalla);
 * el giro es CSS puro con rotateY y, con prefers-reduced-motion, un fade.
 * El único control es el botón dentro del H2: Enter/Espacio alternan `aria-pressed`.
 */
export function FlipCard({ id, tag, title, media, children }: Props) {
  const [flipped, setFlipped] = useState(false);
  const backId = useId();
  return (
    // El clic sobre toda la card es solo comodidad para el puntero; el teclado usa el botón.
    <div className={`${styles.card} ${flipped ? styles.flipped : ""}`} onClick={() => setFlipped((f) => !f)}>
      <div className={styles.inner}>
        <div className={`${styles.face} ${styles.front}`}>
          <p className={styles.tag}>{tag}</p>
          <h2 id={id} className={`title ${styles.title}`}>
            <button type="button" className={styles.toggle} aria-pressed={flipped} aria-controls={backId}>
              {title}
            </button>
          </h2>
          <div className={styles.media}>{media}</div>
        </div>
        <div id={backId} className={`${styles.face} ${styles.back}`}>
          {children}
        </div>
      </div>
    </div>
  );
}

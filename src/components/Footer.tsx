import Link from "next/link";
import { nav, site } from "@/content/site";
import { InstagramIcon, TikTokIcon } from "./Icons";
import { Slot } from "./Slot";
import styles from "./Footer.module.css";

/** Línea ondulada dibujada a mano (decoración). Determinista para evitar diferencias SSR/cliente. */
function squiggle() {
  const n = 75;
  const pts = Array.from({ length: n + 1 }, (_, i) => [
    (i / n) * 1500,
    15 + Math.sin(i * 1.7) * 4 + Math.cos(i * 0.6) * 3 + (i % 4 === 0 ? -3 : 2),
  ]);
  let d = `M${pts[0][0]},${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2;
    const my = (pts[i][1] + pts[i + 1][1]) / 2;
    d += ` Q${pts[i][0].toFixed(1)},${pts[i][1].toFixed(1)} ${mx.toFixed(1)},${my.toFixed(1)}`;
  }
  return d;
}

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`${styles.inner} section--dark`}>
        <nav aria-label="Pie de página" className={styles.nav}>
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
          <Link href="/privacidad" className={styles.privacy}>Política de privacidad</Link>
        </nav>

        <svg className={styles.squiggle} viewBox="0 0 1500 30" preserveAspectRatio="none" aria-hidden="true">
          <path d={squiggle()} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>

        <ul className={styles.social}>
          <li>
            <a href={`https://instagram.com/${site.instagram}`} target="_blank" rel="noopener noreferrer">
              <InstagramIcon /> <span>@{site.instagram}</span>
            </a>
          </li>
          <li>
            <a href={`https://tiktok.com/@${site.tiktok}`} target="_blank" rel="noopener noreferrer">
              <TikTokIcon /> <span>@{site.tiktok}</span>
            </a>
          </li>
        </ul>

        <div className={styles.brand}>
          <Slot name="footer-avatar-izq" variant="ghost" label="Avatar" className={styles.avatar} />
          {/* SLOT: logo-wordmark → public/brand/logo-wordmark.svg (ver public/README.md) */}
          <p className={styles.wordmark} data-slot="logo-wordmark" aria-label="Soulett Studio">
            <span aria-hidden="true">Soulett<br />Studio</span>
          </p>
          <Slot name="footer-avatar-der" variant="ghost" label="Avatar" className={styles.avatar} />
        </div>
      </div>

      <p className={styles.legal}>©{new Date().getFullYear()} Soulett Studio · Todos los Derechos Reservados · Estudio Digital</p>
    </footer>
  );
}

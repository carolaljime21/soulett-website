"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/content/site";
import styles from "./Header.module.css";

export function Header() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <header className={styles.header} ref={ref}>
      <nav className={styles.pill} aria-label="Principal">
        <button
          type="button"
          className={styles.menuBtn}
          aria-expanded={open}
          aria-controls="menu-secciones"
          onClick={() => setOpen((o) => !o)}
        >
          Menu
        </button>

        <Link href="/" className={styles.logo} aria-label="Soulett Studio, ir al inicio">
          {/* SLOT: logo-mark → public/brand/logo-mark.svg (ver public/README.md) */}
          <span className={styles.logoMark} data-slot="logo-mark" aria-hidden="true">S</span>
        </Link>

        <Link href="/contacto" className={styles.contact}>
          Contacto
        </Link>
      </nav>

      <ul id="menu-secciones" className={styles.panel} hidden={!open}>
        {nav.map((item) => (
          <li key={item.href}>
            <Link href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </header>
  );
}

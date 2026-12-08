"use client";
import { useRef, useState, type KeyboardEvent } from "react";
import { services } from "@/content/site";
import { Button } from "./Button";
import { ArrowIcon, ServiceIcon } from "./Icons";
import styles from "./ServicesTabs.module.css";

/** Texto corto del tab según home.png. El título completo del copy va en el panel (H3). */
const tabLabel = ["Diseño UX/UI", "Desarrollo Web", "Motion Graphics", "Diseño 3D", "Posicionamiento SEO"];

export function ServicesTabs() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent) => {
    const down = e.key === "ArrowDown" || e.key === "ArrowRight";
    const up = e.key === "ArrowUp" || e.key === "ArrowLeft";
    if (!down && !up) return;
    e.preventDefault();
    const next = (active + (down ? 1 : -1) + services.length) % services.length;
    setActive(next);
    refs.current[next]?.focus();
  };

  const s = services[active];

  return (
    <div className={styles.wrap}>
      <div role="tablist" aria-label="Servicios" aria-orientation="vertical" className={styles.tabs} onKeyDown={onKeyDown}>
        {services.map((svc, i) => (
          <button
            key={svc.key}
            ref={(el) => { refs.current[i] = el; }}
            role="tab"
            id={`tab-${svc.key}`}
            aria-selected={i === active}
            aria-controls="panel-servicio"
            tabIndex={i === active ? 0 : -1}
            className={styles.tab}
            onClick={() => setActive(i)}
          >
            <span className={styles.num}>{i + 1}</span>
            <span className={styles.label}>{tabLabel[i]}</span>
          </button>
        ))}
      </div>

      <div role="tabpanel" id="panel-servicio" aria-labelledby={`tab-${s.key}`} className={styles.card}>
        <ServiceIcon name={s.key} className={styles.icon} />
        <h3 className="sr-only">{s.title}</h3>
        <p>{s.text}</p>
        <Button href={s.href} variant="secondary" icon={<ArrowIcon />}>Ver detalles</Button>
      </div>
    </div>
  );
}

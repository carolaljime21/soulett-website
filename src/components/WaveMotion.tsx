"use client";

import { useEffect, useState } from "react";

/** Morph SMIL del trazo; se omite si el usuario prefiere reducir el movimiento (el path queda con la primera forma). */
export function WaveMotion({ values }: { values: string }) {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setAnimate(!mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  if (!animate) return null;
  return (
    <animate
      attributeName="d"
      dur="3.8s"
      repeatCount="indefinite"
      calcMode="linear"
      values={values}
    />
  );
}

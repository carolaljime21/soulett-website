"use client";

import { useEffect, useState } from "react";

/** Morph SMIL del trazo; se omite si el usuario prefiere reducir el movimiento (el path queda con la primera forma). */
export function WaveMotion({ values, keySplines }: { values: string; keySplines: string }) {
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
      dur="5.4s"
      repeatCount="indefinite"
      calcMode="spline"
      values={values}
      keySplines={keySplines}
    />
  );
}

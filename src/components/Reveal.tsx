import type { ReactNode } from "react";

/** Entrada al hacer scroll con CSS puro (`animation-timeline: view()`), guía §8.
 *  El contenido siempre está en el HTML y visible; donde no hay soporte, simplemente no anima. */
export function Reveal({ children, className = "" }: { children: ReactNode; className?: string; delay?: number }) {
  return <div className={`reveal ${className}`.trim()}>{children}</div>;
}

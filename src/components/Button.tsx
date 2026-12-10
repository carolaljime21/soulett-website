import Link from "next/link";
import type { ReactNode } from "react";

type Common = {
  variant?: "primary" | "secondary" | "ghost";
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
};

type Props = Common &
  (
    | { href: string; disabled?: boolean; type?: never }
    | { href?: undefined; disabled?: boolean; type?: "button" | "submit" }
  );

/** Único componente de CTA del sitio: enlace interno (Link), externo (<a>), destino pendiente (disabled) o <button>. */
export function Button({ href, variant = "primary", icon, children, className = "", disabled, type = "button" }: Props) {
  const cls = `btn btn--${variant} ${className}`.trim();
  const inner = (
    <>
      <span>{children}</span>
      {icon}
    </>
  );

  if (href === undefined) {
    return (
      <button type={type} className={cls} disabled={disabled} aria-disabled={disabled}>
        {inner}
      </button>
    );
  }
  if (disabled || !href) {
    // Destino pendiente: sin href no recibe foco ni navega
    return (
      <a className={cls} role="link" aria-disabled="true">
        {inner}
      </a>
    );
  }
  return /^https?:/.test(href) ? (
    <a className={cls} href={href} target="_blank" rel="noopener noreferrer">{inner}</a>
  ) : (
    <Link className={cls} href={href}>{inner}</Link>
  );
}

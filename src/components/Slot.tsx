import Image from "next/image";

type Props = {
  /** Identificador único; ver public/README.md */
  name: string;
  /** Apariencia del espacio mientras no hay asset */
  variant?: "block" | "ghost" | "circle";
  /** Cuando llegue el asset: ruta en /public + dimensiones + ALT (sale del copy) */
  src?: string;
  alt?: string;
  width?: number;
  height?: number;
  className?: string;
  label?: string;
};

/** Espacio reservado para avatares, logos e ilustraciones. Sin `src` muestra el placeholder. */
export function Slot({ name, variant = "block", src, alt = "", width, height, className = "", label }: Props) {
  const cls = `slot slot--${variant} ${className}`.trim();
  if (src && width && height) {
    return (
      <div className={cls} data-slot={name}>
        <Image src={src} alt={alt} width={width} height={height} />
      </div>
    );
  }
  return (
    <div className={cls} data-slot={name} aria-hidden="true">
      {variant === "ghost" && label ? <span>{label}</span> : null}
    </div>
  );
}

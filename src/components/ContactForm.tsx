"use client";

import { useState, type FormEvent } from "react";
import { PlaneIcon } from "@/components/Icons";
import styles from "./ContactForm.module.css";

const SERVICES = [
  "Diseño web",
  "Desarrollo web",
  "Motion graphics",
  "Diseño 3D",
  "Posicionamiento SEO",
  "Aún no lo sé",
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9][0-9\s().-]{5,23}$/;

type Errors = Partial<Record<"name" | "email" | "whatsapp", string>>;
type Status = "idle" | "sending" | "success" | "error";

const MSG_SUCCESS = "¡Listo! Tu chispa ya llegó. Te respondemos muy pronto.";
const MSG_ERROR = "Ups, algo falló en el camino. Inténtalo otra vez o escríbenos por WhatsApp.";

function validate(v: { name: string; email: string; whatsapp: string }): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = "Escribe tu nombre.";
  if (!v.email.trim()) e.email = "Escribe tu correo.";
  else if (!EMAIL_RE.test(v.email.trim())) e.email = "Revisa tu correo: parece que le falta algo.";
  if (v.whatsapp.trim() && !PHONE_RE.test(v.whatsapp.trim())) e.whatsapp = "Revisa tu número: usa solo dígitos, espacios y el signo +.";
  return e;
}

export function ContactForm({ whatsappHref }: { whatsappHref: string }) {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (status === "sending") return;
    const form = ev.currentTarget;
    const fd = new FormData(form);
    const values = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      whatsapp: String(fd.get("whatsapp") ?? ""),
      service: String(fd.get("service") ?? ""),
      idea: String(fd.get("idea") ?? ""),
      website: String(fd.get("website") ?? ""),
    };

    const found = validate(values);
    setErrors(found);
    setStatus("idle");
    const first = (["name", "email", "whatsapp"] as const).find((k) => found[k]);
    if (first) {
      const el = form.elements.namedItem(first);
      if (el instanceof HTMLElement) el.focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  const sending = status === "sending";

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate aria-describedby="form-hint">
      <p id="form-hint" className={styles.hint}>Los campos con asterisco (*) son obligatorios.</p>

      <div className={styles.field}>
        <label htmlFor="cf-name">Nombre <span aria-hidden="true">*</span></label>
        <input
          id="cf-name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="¿Cómo te llamas?"
          required
          maxLength={100}
          aria-required="true"
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "cf-name-err" : undefined}
        />
        {errors.name ? <p id="cf-name-err" className={styles.error}>{errors.name}</p> : null}
      </div>

      <div className={styles.field}>
        <label htmlFor="cf-email">Correo <span aria-hidden="true">*</span></label>
        <input
          id="cf-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="tucorreo@ejemplo.com"
          required
          maxLength={200}
          aria-required="true"
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "cf-email-err" : undefined}
        />
        {errors.email ? <p id="cf-email-err" className={styles.error}>{errors.email}</p> : null}
      </div>

      <div className={styles.field}>
        <label htmlFor="cf-whatsapp">WhatsApp (opcional)</label>
        <input
          id="cf-whatsapp"
          name="whatsapp"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          placeholder="Para responderte más rápido"
          maxLength={24}
          aria-invalid={errors.whatsapp ? true : undefined}
          aria-describedby={errors.whatsapp ? "cf-whatsapp-err" : undefined}
        />
        {errors.whatsapp ? <p id="cf-whatsapp-err" className={styles.error}>{errors.whatsapp}</p> : null}
      </div>

      <fieldset className={styles.fieldset}>
        <legend>¿Qué necesitas?</legend>
        <div className={styles.chips}>
          {SERVICES.map((s, i) => (
            <div key={s} className={styles.chip}>
              <input id={`cf-service-${i}`} type="radio" name="service" value={s} />
              <label htmlFor={`cf-service-${i}`}>{s}</label>
            </div>
          ))}
        </div>
      </fieldset>

      <div className={styles.field}>
        <label htmlFor="cf-idea">Tu idea</label>
        <textarea
          id="cf-idea"
          name="idea"
          rows={5}
          maxLength={2000}
          placeholder="Cuéntanos qué tienes en mente, para quién es y qué te gustaría lograr"
        />
      </div>

      <div className={styles.trap} aria-hidden="true">
        <label htmlFor="cf-website">No rellenar</label>
        <input id="cf-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className={styles.actions}>
        <button type="submit" className="btn btn--primary" disabled={sending} aria-disabled={sending}>
          <span>Enviar mi chispa</span>
          <PlaneIcon />
        </button>
      </div>

      <div role="status" className={status === "success" ? styles.success : styles.live}>
        {status === "success" ? MSG_SUCCESS : null}
      </div>
      <div role="alert" className={status === "error" ? styles.failure : styles.live}>
        {status === "error" ? (
          <>
            {MSG_ERROR}{" "}
            <a href={whatsappHref} className="link">Escríbenos por WhatsApp →</a>
          </>
        ) : null}
      </div>
    </form>
  );
}

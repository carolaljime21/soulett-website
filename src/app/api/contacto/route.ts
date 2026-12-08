/**
 * POST /api/contacto
 * Valida y sanea el formulario de contacto en servidor.
 *
 * TODO(servicio de correo): todavía no hay servicio de correo definido. Mientras tanto:
 *  - si existe la variable de entorno CONTACT_WEBHOOK_URL (opcional), se reenvía el JSON saneado a ese webhook;
 *  - si no existe, se devuelve éxito SIN enviar nada a ningún lado (el mensaje no se guarda).
 * Ver `.env.example` y `public/README.md`.
 */
export const runtime = "nodejs";

const SERVICES = [
  "Diseño web",
  "Desarrollo web",
  "Motion graphics",
  "Diseño 3D",
  "Posicionamiento SEO",
  "Aún no lo sé",
] as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9][0-9\s().-]{5,23}$/;

function clean(value: unknown, max: number, multiline = false): string {
  if (typeof value !== "string") return "";
  // eslint-disable-next-line no-control-regex
  const stripped = value.replace(multiline ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g, "");
  return stripped.replace(/[<>]/g, "").trim().slice(0, max);
}

function json(body: Record<string, unknown>, status: number) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("invalid");
    data = parsed as Record<string, unknown>;
  } catch {
    return json({ ok: false, errors: { form: "invalid" } }, 400);
  }

  // Honeypot: un bot rellena este campo oculto. Se responde "éxito" sin hacer nada.
  if (clean(data.website, 200) !== "") return json({ ok: true }, 200);

  const name = clean(data.name, 100);
  const email = clean(data.email, 200);
  const whatsapp = clean(data.whatsapp, 24);
  const service = clean(data.service, 40);
  const idea = clean(data.idea, 2000, true);

  const errors: Record<string, string> = {};
  if (!name) errors.name = "required";
  if (!email) errors.email = "required";
  else if (!EMAIL_RE.test(email)) errors.email = "invalid";
  if (whatsapp && !PHONE_RE.test(whatsapp)) errors.whatsapp = "invalid";
  if (service && !(SERVICES as readonly string[]).includes(service)) errors.service = "invalid";

  if (Object.keys(errors).length > 0) return json({ ok: false, errors }, 422);

  const payload = { name, email, whatsapp, service, idea, receivedAt: new Date().toISOString() };

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) return json({ ok: false, errors: { form: "delivery" } }, 502);
    } catch {
      return json({ ok: false, errors: { form: "delivery" } }, 502);
    }
  }

  return json({ ok: true }, 200);
}

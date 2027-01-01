/** POST handler for the inquiry form (EN: "contact", ES: "contact-es"). */
import gate from "../server/inquiry/inquiryGate.cjs";
import { composeGroupSize } from "../src/lib/inquiryForm";
import type { Env } from "./index";
import { deliver, FIELDS, initialDeliveries, newId, save, sendNotification, type FormName, type Inquiry } from "./inquiries";

/** The form's fetch() posts to "/"; a browser without JavaScript posts to the page itself. */
export const FORM_PATHS = new Set(["/", "/contact", "/es/contact"]);

const MAX_BODY = 64 * 1024;
const MAX_SHORT = 300;
const MAX_MESSAGE = 10_000;

const isFormName = (v: unknown): v is FormName => v === "contact" || v === "contact-es";

const reply = (status: number, text: string) =>
  new Response(text, { status, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });

const failed = (status: number) =>
  reply(
    status,
    "Your message could not be sent. Please email info@tanuki-tabi-travel.com.\n" +
      "No se pudo enviar el mensaje. Escriban a info@tanuki-tabi-travel.com.\n",
  );

function readFields(data: FormData): { fields: Record<string, string>; tooLong: boolean } {
  const fields: Record<string, string> = {};
  let tooLong = false;
  for (const key of Object.keys(FIELDS)) {
    const raw = data.get(key);
    if (typeof raw !== "string") continue;
    const long = key === "message";
    const max = long ? MAX_MESSAGE : MAX_SHORT;
    // Single-line values must stay single-line: they reach mail headers.
    // eslint-disable-next-line no-control-regex
    const value = (long ? raw : raw.replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, " ")).trim();
    if (value.length > max) tooLong = true;
    fields[key] = value.slice(0, max);
  }
  // Without JavaScript the hidden groupSize field still says "0 adults".
  if (fields.adults) fields.groupSize = composeGroupSize(fields.adults, fields.children ?? "");
  return { fields, tooLong };
}

/** True unless Google says the token is bad. An outage must not cost an inquiry. */
async function passesCaptcha(env: Env, data: FormData): Promise<boolean> {
  // Enforced only when the site was built with the widget AND the secret is set.
  if (!env.SITE_RECAPTCHA_SECRET || !env.SITE_RECAPTCHA_KEY) return true;
  const token = data.get("g-recaptcha-response");
  if (typeof token !== "string" || !token) return false;
  try {
    const res = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret: env.SITE_RECAPTCHA_SECRET, response: token }),
      signal: AbortSignal.timeout(5_000),
    });
    const result = await res.json<{ success?: boolean; "error-codes"?: string[] }>();
    if (result.success) return true;
    const codes = result["error-codes"] ?? [];
    if (codes.some((c) => c.endsWith("-input-secret"))) {
      console.error("recaptcha secret rejected", { codes });
      return true;
    }
    return false;
  } catch {
    return true;
  }
}

export async function handleForm(request: Request, env: Env, ctx: ExecutionContext, url: URL): Promise<Response> {
  // Browsers send Origin on POST; anything posted from another site is refused.
  const origin = request.headers.get("Origin");
  if (origin && origin !== url.origin) return failed(403);

  try {
    const { success } = await env.FORM_LIMITER.limit({ key: request.headers.get("CF-Connecting-IP") ?? "unknown" });
    if (!success) return failed(429);
  } catch {
    // A limiter outage must not cost us an inquiry.
  }

  let data: FormData;
  try {
    const body = await request.arrayBuffer();
    if (body.byteLength > MAX_BODY) return failed(413);
    data = await new Response(body, { headers: { "Content-Type": request.headers.get("Content-Type") ?? "" } }).formData();
  } catch {
    return failed(400);
  }

  const formName = data.get("form-name");
  if (!isFormName(formName)) return failed(400);

  const { fields, tooLong } = readFields(data);
  const honeypot = Boolean(String(data.get("bot-field") ?? "").trim());
  const verdict = gate.assessSubmission(fields);
  const reason = honeypot
    ? "honeypot"
    : !verdict.ok
      ? verdict.reason
      : tooLong
        ? "too_long"
        : (await passesCaptcha(env, data))
          ? null
          : "captcha";

  const inquiry: Inquiry = { id: newId(), created_at: new Date().toISOString(), form_name: formName, fields };
  const deliveries = initialDeliveries(env, reason !== null);
  try {
    // Store first: whatever happens to the mails, the inquiry is not lost.
    await save(env, inquiry, deliveries, reason);
    if (!reason) ctx.waitUntil(deliver(env, inquiry, deliveries));
  } catch {
    console.error("inquiry storage failed", { id: inquiry.id });
    if (!reason) {
      // Last resort: if the database is down, the email alone must carry it.
      try {
        await sendNotification(env, inquiry);
      } catch {
        return failed(503);
      }
    }
  }
  // A bot learns nothing from the honeypot; a person must learn that it failed.
  if (reason && !honeypot) return failed(422);
  if (url.pathname === "/") return reply(200, "OK");
  return new Response(null, { status: 303, headers: { Location: formName === "contact-es" ? "/es/thank-you" : "/thank-you" } });
}

/** Inquiry storage (D1) and deliveries. Never logs what a visitor typed. */
import autoReply from "../server/inquiry/autoReply.cjs";
import subject from "../server/inquiry/inquirySubject.cjs";
import type { Env } from "./index";

export type FormName = "contact" | "contact-es";
type Status = "pending" | "sent" | "failed" | "off";

export interface Inquiry {
  id: string;
  created_at: string;
  form_name: FormName;
  fields: Record<string, string>;
}

interface Deliveries {
  notify_status: Status;
  reply_status: Status;
  slack_status: Status;
}

/** Fields the form sends, in the order the notification lists them. */
export const FIELDS: Record<string, string> = {
  name: "Name",
  email: "Email",
  country: "Country",
  tourType: "Tour Type",
  date: "Date",
  groupSize: "Group Size",
  adults: "Adults",
  children: "Children",
  city: "City",
  language: "Language",
  message: "Message",
};

const RETRY_WINDOW = 24 * 3600_000; // also the lifetime of Resend idempotency keys
const TIMEOUT = 10_000;

const errorCode = (e: unknown) =>
  String((e as { code?: unknown })?.code ?? (e as Error)?.name ?? "unknown").slice(0, 80);

/** Same shape as the ids Netlify issued, which the mail subjects are built on. */
export const newId = () =>
  [...crypto.getRandomValues(new Uint8Array(12))].map((b) => b.toString(16).padStart(2, "0")).join("");

export function initialDeliveries(env: Env, rejected: boolean): Deliveries {
  return {
    notify_status: rejected ? "off" : "pending",
    reply_status: rejected || !env.RESEND_API_KEY ? "off" : "pending",
    slack_status: rejected || !env.SLACK_WEBHOOK_URL ? "off" : "pending",
  };
}

export async function save(env: Env, q: Inquiry, d: Deliveries, rejectReason: string | null): Promise<void> {
  await env.DB.prepare(
    "INSERT INTO inquiries (id, created_at, form_name, name, email, fields, reject_reason, notify_status, reply_status, slack_status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
  )
    .bind(q.id, q.created_at, q.form_name, q.fields.name ?? "", q.fields.email ?? "", JSON.stringify(q.fields), rejectReason, d.notify_status, d.reply_status, d.slack_status)
    .run();
}

export async function sendNotification(env: Env, q: Inquiry): Promise<void> {
  await env.EMAIL.send({
    to: env.NOTIFY_TO,
    from: { email: env.NOTIFY_FROM, name: "tanuki-tabi-travel.com" },
    replyTo: q.fields.email,
    subject: subject.buildNotificationSubject(q.id, q.form_name),
    // Plain text only, so nothing a visitor types can become markup.
    text: Object.entries(FIELDS).map(([key, label]) => `${label}: ${q.fields[key] ?? ""}`).join("\n"),
  });
}

async function post(url: string, body: unknown, headers: Record<string, string> = {}): Promise<void> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(TIMEOUT),
  });
  if (!res.ok) throw Object.assign(new Error("http"), { code: `HTTP_${res.status}` });
}

function sendAutoReply(env: Env, q: Inquiry): Promise<void> {
  return post("https://api.resend.com/emails", autoReply.buildAutoReply(q.fields, q.form_name === "contact-es"), {
    Authorization: `Bearer ${env.RESEND_API_KEY}`,
    // A retry after an unclear failure must not send the customer a second copy.
    "Idempotency-Key": `auto-reply/${q.id}`,
  });
}

function sendSlack(env: Env, q: Inquiry): Promise<void> {
  const esc = (s = "-") => (s || "-").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const lang = q.form_name === "contact-es" ? "ES" : "EN";
  const lines = Object.entries(FIELDS).map(([key, label]) => `*${label}:* ${esc(q.fields[key])}`);
  return post(env.SLACK_WEBHOOK_URL!, { text: `:jp: New Booking Inquiry (${lang})\n${lines.join("\n")}` });
}

/** Runs every delivery that has not succeeded yet and records each outcome. */
export async function deliver(env: Env, q: Inquiry, d: Deliveries): Promise<void> {
  const errors: string[] = [];
  const run = async (name: string, status: Status, send: () => Promise<void>): Promise<Status> => {
    if (status === "sent" || status === "off") return status;
    try {
      await send();
      return "sent";
    } catch (e) {
      errors.push(`${name}:${errorCode(e)}`);
      return "failed";
    }
  };
  const [notify, reply, slack] = await Promise.all([
    run("notify", d.notify_status, () => sendNotification(env, q)),
    run("reply", d.reply_status, () => sendAutoReply(env, q)),
    run("slack", d.slack_status, () => sendSlack(env, q)),
  ]);
  if (errors.length) console.error("inquiry delivery failed", { id: q.id, errors });
  try {
    await env.DB.prepare(
      "UPDATE inquiries SET notify_status = ?, reply_status = ?, slack_status = ?, last_error = ?, updated_at = ?, attempts = attempts + 1 WHERE id = ?",
    )
      .bind(notify, reply, slack, errors.join(" ") || null, new Date().toISOString(), q.id)
      .run();
  } catch (e) {
    console.error("inquiry status update failed", { id: q.id, error: errorCode(e) });
  }
}

/** Cron: retry what failed in the last day. Skips rows younger than 5 minutes (still in flight). */
export async function retryFailed(env: Env, now = Date.now()): Promise<void> {
  const { results } = await env.DB.prepare(
    "SELECT * FROM inquiries WHERE (notify_status IN ('pending','failed') OR reply_status IN ('pending','failed') OR slack_status IN ('pending','failed')) AND created_at > ? AND created_at < ? ORDER BY created_at LIMIT 20",
  )
    .bind(new Date(now - RETRY_WINDOW).toISOString(), new Date(now - 5 * 60_000).toISOString())
    .all<Omit<Inquiry, "fields"> & Deliveries & { fields: string }>();
  for (const row of results) await deliver(env, { ...row, fields: JSON.parse(row.fields) }, row);
}

// @vitest-environment node
import { existsSync, readFileSync } from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";
import worker from "./index";
import { retryFailed } from "./inquiries";
import redirects from "./redirects.json";

const SITE = "https://tanuki-tabi-travel.com";

type Row = Record<string, string | number | null>;

/** In-memory stand-ins for the Cloudflare bindings and the outside services. */
function setup(over: { dbFails?: boolean; mailFails?: boolean; resendStatus?: number; limited?: boolean; captcha?: unknown; env?: Record<string, string> } = {}) {
  const rows: Row[] = [];
  const mails: Record<string, unknown>[] = [];
  const calls: { url: string; init: RequestInit }[] = [];
  const state = { ...over };
  vi.stubGlobal("fetch", async (url: string, init: RequestInit) => {
    calls.push({ url: String(url), init });
    if (String(url).includes("siteverify")) {
      if (state.captcha === "down") throw new Error("network");
      return Response.json(state.captcha);
    }
    return new Response("{}", { status: state.resendStatus ?? 200 });
  });
  const open = (r: Row) => ["notify_status", "reply_status", "slack_status"].some((k) => ["pending", "failed"].includes(String(r[k])));
  const env = {
    NOTIFY_TO: "owner@example.com",
    NOTIFY_FROM: "noreply@example.com",
    RESEND_API_KEY: "test-key",
    FORM_LIMITER: { limit: async () => ({ success: !state.limited }) },
    EMAIL: {
      send: async (m: Record<string, unknown>) => {
        if (state.mailFails) throw Object.assign(new Error("x"), { code: "E_DELIVERY_FAILED" });
        mails.push(m);
      },
    },
    DB: {
      prepare: (sql: string) => ({
        bind: (...v: (string | null)[]) => ({
          run: async () => {
            if (state.dbFails) throw new Error("down");
            if (sql.startsWith("INSERT")) {
              const cols = sql.match(/\(([^)]+)\) VALUES/)![1].split(", ");
              rows.push({ attempts: 0, ...Object.fromEntries(cols.map((c, i) => [c, v[i]])) });
            } else {
              const row = rows.find((r) => r.id === v[5])!;
              Object.assign(row, { notify_status: v[0], reply_status: v[1], slack_status: v[2], last_error: v[3], attempts: Number(row.attempts) + 1 });
            }
          },
          all: async () => ({ results: rows.filter((r) => open(r) && String(r.created_at) > v[0]! && String(r.created_at) < v[1]!) }),
        }),
      }),
    },
    ASSETS: {
      fetch: async (r: Request) => {
        const { pathname } = new URL(r.url);
        if (pathname === "/index.html") return new Response(null, { status: 307, headers: { Location: "/" } });
        return new Response("<html>", { status: pathname === "/nope" ? 404 : 200, headers: { "Content-Type": "text/html" } });
      },
    },
    ...over.env,
  };
  const pending: Promise<unknown>[] = [];
  const ctx = { waitUntil: (p: Promise<unknown>) => pending.push(p) };
  const call = async (path: string, init?: RequestInit): Promise<Response> => {
    const res = await (worker.fetch as unknown as (...a: unknown[]) => Promise<Response>)(new Request(new URL(path, SITE), init), env, ctx);
    await Promise.all(pending);
    return res;
  };
  const post = (fields: Record<string, string>, path = "/", origin = SITE) =>
    call(path, { method: "POST", body: new URLSearchParams(fields), headers: { Origin: origin } });
  const resend = () => calls.filter((c) => c.url.includes("resend")).map((c) => ({ headers: c.init.headers as Record<string, string>, body: JSON.parse(String(c.init.body)) }));
  return { env, state, rows, mails, calls, call, post, resend };
}

const inquiry = {
  "form-name": "contact",
  name: "Jane Smith",
  email: "jane@example.com",
  country: "Australia",
  tourType: "asakusa",
  date: "late October",
  adults: "2",
  children: "1",
  groupSize: "2 adults, 1 children",
  city: "Sydney",
  language: "en",
  message: "line 1\nline 2",
};

afterEach(() => vi.unstubAllGlobals());

describe("inquiry form", () => {
  it("stores the inquiry, notifies the owner and confirms to the customer (EN)", async () => {
    const s = setup();
    const res = await s.post({ ...inquiry, unexpected: "dropped" });
    expect(res.status).toBe(200);

    const [row] = s.rows;
    expect(row).toMatchObject({ form_name: "contact", reject_reason: null, notify_status: "sent", reply_status: "sent", slack_status: "off" });
    expect(JSON.parse(String(row.fields))).not.toHaveProperty("unexpected");

    expect(s.mails[0]).toMatchObject({ to: "owner@example.com", replyTo: "jane@example.com", subject: `[Tanuki Inquiry] ${row.id} | contact` });
    for (const [key, value] of Object.entries(inquiry)) if (key !== "form-name") expect(s.mails[0].text).toContain(value);

    const [reply] = s.resend();
    expect(reply.body.to).toBe("jane@example.com");
    expect(reply.body.html).toContain("Asakusa Walking Tour");
    expect(reply.headers["Idempotency-Key"]).toBe(`auto-reply/${row.id}`);
  });

  it("confirms in Spanish for the Spanish form", async () => {
    const s = setup();
    expect((await s.post({ ...inquiry, "form-name": "contact-es", name: "José", language: "es" })).status).toBe(200);
    expect(s.mails[0].subject).toMatch(/\| contact-es$/);
    expect(s.resend()[0].body.html).toContain("Gracias por escribirme");
  });

  it("escapes what the visitor typed in the HTML mail and keeps headers single-line", async () => {
    const s = setup();
    await s.post({ ...inquiry, name: "<img/src=x>", date: "<b>May</b>", email: "jane@example.com", city: "a\r\nBcc: x@example.com" });
    const { html } = s.resend()[0].body;
    expect(html).not.toContain("<img/src=x>");
    expect(html).not.toContain("<b>May</b>");
    expect(s.mails[0].text).toContain("City: a Bcc: x@example.com");
  });

  it("works without JavaScript from the contact page", async () => {
    const s = setup();
    const res = await s.post({ ...inquiry, "form-name": "contact-es", groupSize: "0 adults, 0 children" }, "/es/contact");
    expect(s.mails[0].text).toContain("Group Size: 2 adults, 1 children");
    expect(res.status).toBe(303);
    expect(res.headers.get("Location")).toBe("/es/thank-you");
  });

  it("tells a person when a required field is missing, and sends nothing", async () => {
    const s = setup();
    const res = await s.post({ ...inquiry, email: "" });
    expect(res.status).toBe(422);
    expect(await res.text()).toContain("info@tanuki-tabi-travel.com");
    expect(s.rows[0].reject_reason).toBe("missing_email");
    expect(s.mails).toHaveLength(0);
    expect(s.resend()).toHaveLength(0);
  });

  it("keeps spam but sends nothing", async () => {
    const s = setup();
    expect((await s.post({ ...inquiry, "bot-field": "x" })).status).toBe(200);
    expect((await s.post({ ...inquiry, name: "' ORDER BY 1000-- -" })).status).toBe(422);
    expect(s.rows.map((r) => r.reject_reason)).toEqual(["honeypot", "sql_probe_in_name"]);
    expect(s.mails).toHaveLength(0);
    expect(s.calls).toHaveLength(0);
  });

  it("refuses other sites, floods, oversized and unknown forms", async () => {
    expect((await setup().post(inquiry, "/", "https://evil.example")).status).toBe(403);
    expect((await setup({ limited: true }).post(inquiry)).status).toBe(429);
    expect((await setup().post({ ...inquiry, message: "x".repeat(70_000) })).status).toBe(413);
    expect((await setup().post({ ...inquiry, message: "x".repeat(10_001) })).status).toBe(422);
    expect((await setup().post({ ...inquiry, "form-name": "other" })).status).toBe(400);
    expect((await setup().post(inquiry, "/tours")).status).toBe(405);
  });
});

describe("failures never lose an inquiry", () => {
  it("retries only the mail that failed", async () => {
    const s = setup({ mailFails: true });
    expect((await s.post(inquiry)).status).toBe(200);
    expect(s.rows[0]).toMatchObject({ notify_status: "failed", reply_status: "sent", last_error: "notify:E_DELIVERY_FAILED" });

    s.state.mailFails = false;
    await retryFailed(s.env as never, Date.now() + 10 * 60_000);
    expect(s.rows[0]).toMatchObject({ notify_status: "sent", reply_status: "sent", last_error: null, attempts: 2 });
    expect(s.mails).toHaveLength(1);
    expect(s.resend()).toHaveLength(1);
  });

  it("records a failed auto-reply and retries it with the same key", async () => {
    const s = setup({ resendStatus: 500 });
    await s.post(inquiry);
    expect(s.rows[0]).toMatchObject({ notify_status: "sent", reply_status: "failed", last_error: "reply:HTTP_500" });
    s.state.resendStatus = 200;
    await retryFailed(s.env as never, Date.now() + 10 * 60_000);
    expect(s.rows[0].reply_status).toBe("sent");
    const keys = s.resend().map((r) => r.headers["Idempotency-Key"]);
    expect(keys).toHaveLength(2);
    expect(new Set(keys).size).toBe(1);
  });

  it("does not retry a fresh row or one older than a day", async () => {
    const s = setup({ mailFails: true });
    await s.post(inquiry);
    s.state.mailFails = false;
    await retryFailed(s.env as never);
    await retryFailed(s.env as never, Date.now() + 25 * 3600_000);
    expect(s.mails).toHaveLength(0);
  });

  it("still notifies when the database is down, and says so when both are", async () => {
    const s = setup({ dbFails: true });
    expect((await s.post(inquiry)).status).toBe(200);
    expect(s.mails).toHaveLength(1);
    expect((await setup({ dbFails: true, mailFails: true }).post(inquiry)).status).toBe(503);
  });

  it("runs without the optional keys", async () => {
    const s = setup({ env: { RESEND_API_KEY: "" } });
    expect((await s.post(inquiry)).status).toBe(200);
    expect(s.rows[0]).toMatchObject({ notify_status: "sent", reply_status: "off" });
    expect(s.resend()).toHaveLength(0);
  });

  it("posts to Slack when a webhook is set", async () => {
    const s = setup({ env: { SLACK_WEBHOOK_URL: "https://hooks.slack.com/x" } });
    await s.post({ ...inquiry, message: "<!channel>" });
    const slack = s.calls.find((c) => c.url.includes("slack"))!;
    expect(String(slack.init.body)).toContain("&lt;!channel&gt;");
    expect(s.rows[0].slack_status).toBe("sent");
  });
});

describe("reCAPTCHA", () => {
  const keys = { SITE_RECAPTCHA_KEY: "site", SITE_RECAPTCHA_SECRET: "secret" };

  it("accepts a good token and rejects a missing or bad one", async () => {
    expect((await setup({ env: keys, captcha: { success: true } }).post({ ...inquiry, "g-recaptcha-response": "t" })).status).toBe(200);
    expect((await setup({ env: keys }).post(inquiry)).status).toBe(422);
    const bad = setup({ env: keys, captcha: { success: false, "error-codes": ["invalid-input-response"] } });
    expect((await bad.post({ ...inquiry, "g-recaptcha-response": "t" })).status).toBe(422);
    expect(bad.rows[0].reject_reason).toBe("captcha");
  });

  it("does not cost an inquiry when Google is down or a key is wrong or missing", async () => {
    const token = { ...inquiry, "g-recaptcha-response": "t" };
    expect((await setup({ env: keys, captcha: "down" }).post(token)).status).toBe(200);
    expect((await setup({ env: keys, captcha: { success: false, "error-codes": ["invalid-input-secret"] } }).post(token)).status).toBe(200);
    expect((await setup({ env: { SITE_RECAPTCHA_SECRET: "secret" } }).post(inquiry)).status).toBe(200);
  });
});

describe("URLs", () => {
  const location = async (path: string) => {
    const res = await setup().call(path);
    return [res.status, res.headers.get("Location")];
  };

  it("strips trailing slashes, www and http in a single 301 and keeps the query", async () => {
    expect(await location("/about/?a=1")).toEqual([301, `${SITE}/about?a=1`]);
    expect(await location("http://www.tanuki-tabi-travel.com/es/blog/?a=1")).toEqual([301, `${SITE}/es/blog?a=1`]);
    expect(await location("http://tanuki-tabi-travel.com/")).toEqual([301, `${SITE}/`]);
    expect(await location("/index.html?a=1")).toEqual([301, `${SITE}/?a=1`]);
  });

  it("sends every retired URL straight to its target, with or without the slash", async () => {
    for (const [from, to] of Object.entries(redirects)) {
      const path = from.replace("/*", "/anything/else");
      expect(await location(path)).toEqual([301, SITE + to]);
      expect(await location(`http://www.tanuki-tabi-travel.com${path}/?a=1`)).toEqual([301, `${SITE}${to}?a=1`]);
      expect(Object.keys(redirects)).not.toContain(to);
    }
  });

  it("serves pages and real 404s", async () => {
    expect((await setup().call("/")).status).toBe(200);
    expect((await setup().call("/about")).status).toBe(200);
    expect((await setup().call("/nope")).status).toBe(404);
  });

  it("keeps only the production domain in search", async () => {
    expect((await setup().call("/about")).headers.get("X-Robots-Tag")).toBeNull();
    expect((await setup().call("https://x.workers.dev/about")).headers.get("X-Robots-Tag")).toBe("noindex");
  });

  // Delete together with netlify.toml once the move has settled.
  it.runIf(existsSync("netlify.toml"))("has the same redirects as the old netlify.toml", () => {
    const toml = readFileSync("netlify.toml", "utf8");
    const old = [...toml.matchAll(/from = "([^"]+)"\s+to = "([^"]+)"\s+status = 301/g)].map((m) => [m[1], m[2]]);
    expect(redirects).toEqual(Object.fromEntries(old));
  });
});

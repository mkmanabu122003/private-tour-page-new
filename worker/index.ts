/**
 * tanuki-tabi-travel.com on Cloudflare Workers.
 * Serves the prerendered site and replaces what Netlify used to do: canonical
 * and legacy redirects, and the inquiry form.
 */
import { FORM_PATHS, handleForm } from "./form";
import { retryFailed } from "./inquiries";
import { redirectFor } from "./redirects";

export interface Env {
  ASSETS: Fetcher;
  DB: D1Database;
  EMAIL: SendEmail;
  FORM_LIMITER: RateLimit;
  NOTIFY_FROM: string;
  NOTIFY_TO: string;
  RESEND_API_KEY?: string;
  SLACK_WEBHOOK_URL?: string;
  SITE_RECAPTCHA_KEY?: string;
  SITE_RECAPTCHA_SECRET?: string;
}

const APEX = "tanuki-tabi-travel.com";

/** The one URL a request should have used, or null if it already did. One hop, never a chain. */
function canonicalUrl(url: URL): string | null {
  const target = new URL(url);
  if (url.hostname === APEX || url.hostname === `www.${APEX}`) {
    target.hostname = APEX;
    target.protocol = "https:";
    target.port = "";
  }
  const path = url.pathname.replace(/(.)\/+$/, "$1");
  target.pathname = redirectFor(path) ?? path;
  return target.href === url.href ? null : target.href;
}

async function serveAsset(request: Request, env: Env, url: URL): Promise<Response> {
  const asset = await env.ASSETS.fetch(request);
  if (asset.status !== 307) return new Response(asset.body, asset);
  // Asset redirects (/index.html → /) are permanent and keep the query string.
  const to = new URL(asset.headers.get("Location") ?? "/", url);
  to.search ||= url.search;
  return new Response(null, { status: 301, headers: { Location: to.href } });
}

async function route(request: Request, env: Env, ctx: ExecutionContext, url: URL): Promise<Response> {
  if (request.method === "POST" && FORM_PATHS.has(url.pathname)) return handleForm(request, env, ctx, url);
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response("Method Not Allowed", { status: 405, headers: { Allow: "GET, HEAD" } });
  }
  const canonical = canonicalUrl(url);
  if (canonical) return new Response(null, { status: 301, headers: { Location: canonical } });
  return serveAsset(request, env, url);
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const res = await route(request, env, ctx, url);
    res.headers.set("X-Content-Type-Options", "nosniff");
    if (url.hostname === APEX) res.headers.set("Strict-Transport-Security", "max-age=31536000");
    // Anything but the production domain (workers.dev, previews) stays out of search.
    else res.headers.set("X-Robots-Tag", "noindex");
    return res;
  },
  async scheduled(_controller, env, ctx) {
    ctx.waitUntil(retryFailed(env));
  },
} satisfies ExportedHandler<Env>;

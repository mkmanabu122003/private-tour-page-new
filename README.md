# Tanuki Tabi Travel

Website of Tanuki Tabi Travel (https://tanuki-tabi-travel.com), English and Spanish.
Vite + React + TypeScript + Tailwind CSS. Every route is prerendered to HTML.

## Develop

```sh
npm ci
npm run dev        # site only, http://localhost:8080
npm test           # unit tests, including the Worker
npm run build      # client build + prerender into dist/
npm run check:worker
```

To run the site the way production does, including redirects and the inquiry form:

```sh
npm run build && npm run cf:dev
```

Mails are not really sent locally. Put test values for the secrets in `.dev.vars` if needed.

Browser tests: `PLAYWRIGHT_BASE_URL=<url> npm run test:e2e`.

## Hosting

Cloudflare Workers, since 2027-01-01 (before that, Netlify).

- `wrangler.jsonc`: configuration. `worker/`: redirects and the inquiry form.
- `server/inquiry/`: spam gate, mail subject, customer auto-reply and its prices.
- Pushing to `main` builds and deploys. Build command `npm run build`, deploy command
  `npm run cf:deploy`.
- Retired URLs: add them to `worker/redirects.json`. The target must be the final URL.

### Settings in the Cloudflare dashboard

This repository is public, so none of these values belong in it.

| Name | Kind | Needed for |
| --- | --- | --- |
| `NOTIFY_TO` | Worker secret | Owner notification. Must be a verified destination address |
| `RESEND_API_KEY` | Worker secret | Auto-reply to the customer. Off while unset |
| `SITE_RECAPTCHA_SECRET` | Worker secret | reCAPTCHA check. Off unless both are set |
| `SITE_RECAPTCHA_KEY` | Build variable | reCAPTCHA widget |
| `SLACK_WEBHOOK_URL` | Worker secret | Slack message, optional |
| `PUBLIC_WHATSAPP_NUMBER`, `VITE_PUBLIC_WHATSAPP_NUMBER` | Build variable | WhatsApp button, optional |

### Inquiries

A submission is stored in the D1 database `tanuki-inquiries` first, then the owner is notified and
the customer gets the auto-reply. Failed deliveries are retried every 30 minutes for a day.
Rejected submissions stay in the table with a `reject_reason`. To look at recent ones, use the
database's Console in the dashboard:

```sql
SELECT created_at, form_name, name, email, reject_reason, notify_status, reply_status, last_error
FROM inquiries ORDER BY created_at DESC LIMIT 20;
```

DNS records and how to go back: `docs/dns-records.md`.

`netlify.toml` and `netlify/` are kept only until the move has settled.

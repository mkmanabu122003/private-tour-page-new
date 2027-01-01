# DNS: tanuki-tabi-travel.com

- Registrar: お名前.com (renewal 2027-07-16, auto-renew on, DNSSEC off)
- DNS: Cloudflare, free plan, since 2027-01-01
- Incoming mail: Google Workspace (confirmed from the headers of received mail)

Nameservers: `natasha.ns.cloudflare.com`, `tony.ns.cloudflare.com`

| Type | Name | Value | Purpose |
| --- | --- | --- | --- |
| MX | `@` | `smtp.google.com` (priority 1) | Google Workspace mail |
| TXT | `@` | `v=spf1 include:_spf.google.com include:_spf.onamae.ne.jp ~all` | SPF: Google and お名前メール |
| TXT | `_dmarc` | `v=DMARC1; p=none` | DMARC, monitoring only |
| TXT | `default._domainkey` | copy from the お名前メール control panel → DNS | DKIM for mail sent through お名前メール |
| TXT | `google._domainkey` | copy from Google Admin → Gmail → Authenticate email (set 2027-01-01) | DKIM for mail sent through Google |
| TXT | `resend._domainkey` | copy from Resend → Domains → Records | DKIM for the customer auto-reply |
| MX | `send` | `feedback-smtp.ap-northeast-1.amazonses.com` (priority 10) | Resend bounces |
| TXT | `send` | `v=spf1 include:amazonses.com ~all` | Resend SPF |
| (Worker) | `@`, `www` | custom domains of the Worker `tanuki-tabi-travel` | Website |
| MX, TXT | `cf-bounce`, `cf-bounce._domainkey` | managed by Cloudflare Email Sending | Owner notification |

**Do not use the MX record shown in the お名前メール control panel** (`mail1023.onamae.ne.jp`).
It is a leftover default; mail sent there would not reach Gmail.

Do not enable Cloudflare **Email Routing** here: it would replace the Google MX record.

Update this table whenever a record changes. The previous records were lost when the Netlify
account was suspended, because they existed only there.

## Going back

1. Website only: in Cloudflare → Workers → `tanuki-tabi-travel` → Deployments, roll back to an
   earlier version, or revert the pull request.
2. DNS: set the nameservers at お名前.com to another provider **after** recreating every record
   above there. The former Netlify nameservers were `dns1`–`dns4.p04.nsone.net`; they returned no
   records when the domain was moved.

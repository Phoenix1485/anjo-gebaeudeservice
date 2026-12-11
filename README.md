# ANJO Gebäudeservice

## Local development

Use Node.js 24 LTS. If you use nvm, run `nvm install` and `nvm use` from this directory. The dev and build scripts use Next.js’s bundled Webpack compiler to avoid a Turbopack worker port failure observed during local setup.

```sh
npm ci
cp -n .env.example .env.local
npm run dev -- --hostname 127.0.0.1
```

Open [localhost:3000](http://localhost:3000). With SMTP unset, the contact page offers the direct email link and disables form submission. The legal pages show preview notices where business and provider details are missing.

### Test form delivery locally

Install [Mailpit](https://mailpit.axllent.org/docs/install/). Generate a certificate for the local SMTP listener once.

```sh
mkdir -p .local
(umask 077; openssl req -x509 -nodes -newkey rsa:2048 -sha256 -days 365 \
  -keyout .local/smtp-key.pem -out .local/smtp-cert.pem \
  -subj '/CN=localhost' -addext 'subjectAltName=DNS:localhost,IP:127.0.0.1')
```

Start Mailpit in one terminal.

```sh
mailpit --listen 127.0.0.1:8025 --smtp 127.0.0.1:1025 \
  --smtp-tls-cert .local/smtp-cert.pem --smtp-tls-key .local/smtp-key.pem \
  --smtp-require-starttls
```

Start the app in another terminal. These settings route submissions to the local inbox at [127.0.0.1:8025](http://127.0.0.1:8025).

```sh
NODE_EXTRA_CA_CERTS="$PWD/.local/smtp-cert.pem" \
  SMTP_HOST=127.0.0.1 SMTP_PORT=1025 SMTP_FROM=preview@example.test \
  SMTP_USER= SMTP_PASSWORD= npm run dev -- --hostname 127.0.0.1
```

## Production

Use a Node.js host that supports Next.js server rendering and outbound SMTP. The contact form uses a server action.

- Set `SITE_URL` to the public HTTPS origin before building and on the runtime. The canonical URLs, sitemap, and link-preview metadata use this origin. Builds without it use `noindex` for local previews.
- Supply `BUSINESS_STREET_ADDRESS`, `PRIVACY_HOSTING`, `PRIVACY_SERVER_LOGS`, `PRIVACY_MAIL`, and `PRIVACY_TRANSFERS` on the runtime. Set `BUSINESS_STREET_ADDRESS` at build time as well to include it in the structured business data. Use the confirmed business and provider details. Fill in the identifiers and register information in [.env.example](.env.example) where applicable.
- Set `SMTP_HOST`, `SMTP_PORT`, and `SMTP_FROM` on the runtime, with `SMTP_USER` and `SMTP_PASSWORD` if the provider requires authentication. Port 465 uses direct TLS and other ports require STARTTLS. Use the host’s secret settings for credentials. Confirm the recipient in [src/content/site.ts](src/content/site.ts).

```sh
npm ci
npm run build
npm run typecheck
npm start
```

Before making the site public, review the rendered legal pages and submit a test inquiry from the deployed site. Confirm it arrives in the intended mailbox and replying addresses the sender.

After launch, verify the site in [Google Search Console](https://search.google.com/search-console/) and submit `/sitemap.xml`. For HTML-tag verification, set `GOOGLE_SITE_VERIFICATION` to the token Google provides and rebuild.

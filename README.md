# htv-website

Website of HardTech Visionaries, https://hardtechvisionaries.com

Astro static site, served by Cloudflare Workers (static assets) from the **HTV Cloudflare account**. Deployed by GitHub Actions, not by Cloudflare's GitHub app: the `etnw` GitHub account is already linked to the personal Cloudflare account that serves TEF, and Cloudflare advises one Cloudflare account per GitHub account.

## Where things are

| What | Where |
| --- | --- |
| Home page copy | `src/pages/index.astro` |
| Company facts (name, email, booking link, legal data) | `src/data/site.ts` |
| Datenschutz text | `src/data/datenschutz.ts` |
| Images | `public/img/` |
| Pages | `src/pages/` (home, Impressum, Datenschutz, 404) |
| Styles and palette | `public/styles.css` (colors in `:root`), design from Navneeta's draft |
| Deploy pipeline | `.github/workflows/deploy.yml` |
| Worker config, custom domain | `wrangler.jsonc` |

`npm run check:todo` lists every placeholder still to fill in.

## Branches and deploys

- `main` is production. Every push to `main` deploys to hardtechvisionaries.com.
- Any other branch gets a preview URL: `<branch>-htv-website.<your-subdomain>.workers.dev`. The exact URL is printed in the Actions log.
- Typical change: `git switch -c new-copy`, edit, push, check the preview, then merge into `main`.

## Local work (Mac, zsh)

Needs Node 22.23 or later (`brew install node@22` if missing).

```zsh
git clone https://github.com/etnw/htv-website.git
cd htv-website
npm install
npm run dev          # http://localhost:4321, reloads on save
npm run build        # production build into ./dist
```

## One-time setup

1. **Cloudflare API token** (HTV Cloudflare account): My Profile > API Tokens > Create Token > template "Edit Cloudflare Workers". Account resources: the HTV account only. Zone resources: hardtechvisionaries.com.
2. **Account ID**: HTV account > Workers & Pages overview, right-hand column.
3. **GitHub secrets**: repo Settings > Secrets and variables > Actions > New repository secret: `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.
4. **Custom domain**: when the content is ready, uncomment `routes` in `wrangler.jsonc` and push to `main`. Cloudflare creates the DNS records and the certificate. The Microsoft 365 records (MX, TXT, CNAME for autodiscover and DKIM) are not affected.
5. **www to apex redirect** (optional): Cloudflare dashboard > hardtechvisionaries.com > Rules > Redirect Rules > template "Redirect from WWW to root".

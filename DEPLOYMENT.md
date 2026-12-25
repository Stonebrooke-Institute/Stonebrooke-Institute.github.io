# Deploying the Stonebrooke website

The build output in `dist/` is a complete, pre-rendered static site. It does not need Node,
a database, server-side rewrites or a SPA fallback rule. Unknown paths already have a real
`404.html`; clean URLs are real directories (`programmes/index.html`, `data/ewing-es002/index.html`, …).

Use a static host with CDN and HTTPS. The recommended path is **Cloudflare Pages** (private
GitHub repos work on the free tier, `_headers` is honoured, and custom domains get automatic
TLS). Netlify is an equivalent alternative. The old public site was published from GitHub
Pages at `stonebrookeinstitute.org`; see the cutover notes below.

## Build settings used by every host

| Setting | Value |
| --- | --- |
| Install command | `pnpm install --frozen-lockfile` |
| Build command | `pnpm build` |
| Output directory | `dist` |
| Node version | `22.21.0` (also recorded in `.nvmrc`) |
| pnpm version | `11.25.0` (Corepack reads `packageManager` in `package.json`) |
| Environment variable | `SITE_URL=https://stonebrookeinstitute.org` (or your final origin, without a trailing slash) |

`SITE_URL` is baked into canonical links, Open Graph URLs, `sitemap.xml` and `robots.txt`.
Preview deployments can keep the production value; if you want previews to be
self-canonical, set `SITE_URL` to the preview origin for that environment.

`pnpm build` runs `tsc --noEmit`, the client build, a small SSR build and the pre-render
script. `pnpm check:dist` is a fast post-build assertion that every sitemap route has HTML,
metadata and no broken local references. Both should pass in CI.

## Cloudflare Pages (recommended)

1. Push this repository to GitHub (it can stay private).
2. In the Cloudflare dashboard open **Workers & Pages → Create → Pages → Connect to Git** and
   select the repository and the `main` branch.
3. Use the build settings from the table above. If the build image picks a different pnpm,
   add `PNPM_VERSION=11.25.0` as a build environment variable.
4. Deploy. `public/_headers` is copied to `dist/_headers` and applied automatically:
   security headers and CSP on HTML/API responses, one-year immutable caching for hashed
   `assets/*`, a day of caching for `media/*`, and `no-cache` for HTML.
5. Add the custom domain. Create the DNS record Cloudflare asks for, wait for the certificate
   to issue, then verify `https://stonebrookeinstitute.org/` before changing anything on the
   old host.
6. Do **not** add an `_redirects` rule such as `/* /index.html 200`. It is unnecessary for the
   pre-rendered routes and would turn genuine 404s into 200 responses.

## Netlify

Import the repository, leave the base directory empty, and set build command `pnpm build`
and publish directory `dist`. Add `SITE_URL` and optionally `NODE_VERSION=22.21.0` and
`PNPM_VERSION=11.25.0`. Netlify reads the same `_headers` file. No `_redirects` file is
needed. Use deploy previews for review, then promote to production.

## Vercel

Import as a static/Vite project, override the build command to `pnpm build`, and set the
output directory to `dist`. Add `SITE_URL` in project settings. Vercel ignores `_headers`,
so configure the security headers and cache rules from `public/_headers` in `vercel.json`
or the project's headers settings if you host there. Check a deep link such as
`/data/ewing-es002` and a missing path on the first deploy to confirm clean URLs and the
404 status behave as expected.

## GitHub Pages (optional; matches the old host)

This repository is served by GitHub Pages at `stonebrookeinstitute.org`. The deployment
workflow is already included at `.github/workflows/deploy-pages.yml`: on every push to
`main` it installs, builds, verifies and uploads `dist/`. Before merging the new site,
switch **Settings → Pages → Build and deployment** from the legacy branch source to
**GitHub Actions**, and keep the custom domain set to `stonebrookeinstitute.org`. The
domain is also copied into the build from `public/CNAME`. Pages serves directory indexes
(with a redirect to add a trailing slash) and uses `404.html` for unknown paths. It does
not apply `_headers`, so security headers and cache policy are weaker there than on
Cloudflare/Netlify/nginx.

## Docker / any container platform

The `Dockerfile` is a multi-stage build: Node compiles and pre-renders, then nginx serves
only the static files. No Node runtime or database is shipped in the final image.

```sh
docker build --build-arg SITE_URL=https://stonebrookeinstitute.org -t stonebrooke-website .
docker run --rm -p 8080:80 stonebrooke-website
# open http://localhost:8080/ ; health probe: /api/health
```

`deploy/nginx.conf` serves clean routes without redirects, returns `404.html` with status
404 for unknown paths, adds the same security headers and CSP, gzip-compresses text assets,
and sets cache policy. Put the container behind a TLS-terminating reverse proxy (Caddy,
Traefik, an ingress controller, or the platform's load balancer) when hosting it yourself.

## Plain Node runtime (VPS or PaaS)

```sh
corepack enable
pnpm install --frozen-lockfile
SITE_URL=https://stonebrookeinstitute.org pnpm build
PORT=3000 pnpm start
```

`pnpm start` runs `scripts/start.mjs` (sets `NODE_ENV=production` and starts
`server/index.mjs`). Production mode serves the pre-rendered `dist/` with the same clean URL
and 404 behaviour, sets security headers and CSP, adds long-lived caching for hashed assets,
and exposes `GET /api/health → {"ok":true,"service":"stonebrooke-website"}`. It requires no
database and no secrets. Terminate TLS at your reverse proxy or platform.

## Direct upload / offline artifact

`pnpm build` is self-contained. Upload the contents of `dist/` to Cloudflare Pages direct
upload, Netlify Drop, an S3-compatible bucket behind a CDN, or any static web server. Build
once per origin because `SITE_URL` is baked in. On a generic static host configure the
equivalent of: `404.html` for missing paths, `index.html` for directories, HTML
`Cache-Control: no-cache`, hashed assets immutable.

## Hosting cutover checklist

- **Pick the canonical origin first.** `stonebrookeinstitute.org` is the domain in the old
  repository's `CNAME`. If the new site will use it, deploy the new build to the new host
  and test it on the provider's preview URL before changing DNS or unpublishing the old
  GitHub Pages site. Do not run both on the same hostname.
- **Validate before launch:** `pnpm build && pnpm check:dist && pnpm test`, then the browser
  suite against the production build, plus a check of a deep link and a missing path.
- **Content sign-off:** have the institute review every scientific claim, number, named
  programme, date and person, including the home page, Benchmarks, Roadmap, Institute and
  the three publications. An engineer can make the site fast and consistent; only the
  institute can approve the science and its public wording.
- **Downloads:** the three PDFs, two LaTeX sources, two datasets and ES-004 code are now
  real files served from this repository. Re-check the ES-004 rerun instructions on a clean
  machine with Python, numpy, pandas and scipy before advertising them as one-command
  reproducibility.
- **Legal and administrative:** confirm the privacy page, copyright line, institute's legal
  status and registered details, and that the contact mailboxes exist and receive mail.
  The social preview image is generated from the real hero (`public/og-image.png`,
  1200 × 630); refresh it if the hero or wordmark changes.
- **Optional privacy improvement:** fonts are currently requested from Google Fonts.
  Self-hosting Newsreader and M PLUS 1 Code removes that third-party request and lets the
  CSP drop `fonts.googleapis.com` / `fonts.gstatic.com`.
- **Optional analytics:** none is installed. If you add analytics later, choose a
  privacy-respecting provider, update the privacy notice, and add its script/connect
  origins to the CSP and `_headers`.

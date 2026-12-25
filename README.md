# Stonebrooke Institute for Life Sciences — website

The institute's public website: an editorial, ink-and-bone research site built as a
pre-rendered React application. Sixteen routes are compiled to static HTML with their own
titles, descriptions and canonical URLs, and the same sources power the interactive Atlas,
the cinematic home page and an accessible FAQ.

## Stack

- **React 19 + TypeScript** for the interface.
- **Vite 8** for the client bundle and the pre-render pass.
- **Express 5** only as a small local/production file server and `/api/health` probe.
- **No database, no server-side state and no runtime secrets.** The earlier event-ticketing
  backend inherited from a template has been removed.

## Quick start

Requires **Node.js 22.18 or newer** (Node 22.21 used here) and **pnpm 11.25**.
With Corepack: `corepack enable && corepack prepare pnpm@11.25.0 --activate`.

```sh
pnpm install
pnpm dev          # http://localhost:3000, Vite HMR through Express
```

There is no `.env` to create. `PORT` (default `3000`) and `HOST` (default `0.0.0.0`)
configure the Node server.

## Build and verify

```sh
pnpm build        # type-check, client bundle, SSR bundle, pre-render, sitemap, robots.txt
pnpm check:dist   # asserts every sitemap route has HTML, metadata and unbroken local links
pnpm test         # 23 Node tests for the Atlas parser and motion helpers
pnpm start        # serve dist/ on http://localhost:3000 (Node, production mode)
```

`pnpm build` writes only static files to `dist/`. Every route gets a directory with its own
`index.html`, plus `404.html`, `sitemap.xml`, `robots.txt`, hashed assets in `assets/` and
downloadable papers/data in `preprints/`, `data/`, `code/` and `media/`. The build defaults
the canonical origin to `https://stonebrookeinstitute.org`; set `SITE_URL` to change it:

```sh
SITE_URL=https://www.example.org pnpm build
```

PowerShell: `$env:SITE_URL = 'https://www.example.org'; pnpm build`.

Browser regression tests use Python Playwright and a running server:

```sh
pnpm build && pnpm start
# in a second terminal
TEST_BASE_URL=http://127.0.0.1:3000 pnpm test:browser
```

Set `TEST_BROWSER_PATH` to force a specific Chromium executable. The suite is read-only.
Against the production build it runs all seven tests; the packaging/download assertions are
skipped against the dev server, which serves unrendered HTML.

## Project layout

```
src/
  App.tsx                 shell, navigation, skip link, route rendering
  main.tsx                hydrates pre-rendered HTML, or mounts in dev
  entry-server.tsx        renderToString entry used by the pre-render pass
  lib/routes.ts           single source of truth for paths, titles, descriptions
  lib/atlas.ts            Atlas SVG parser and geometry helpers
  lib/motionMath.ts       pure hero/figure motion math
  components/             hero, chapter rail, animated figures, FAQ, interactive Atlas
  pages/                  Home, Research, Institute and record pages
  styles.css, motion.css  design system and motion layer
server/index.mjs          Express: Vite middleware in dev, dist/ + 404.html in production
scripts/
  dev.mjs, start.mjs      cross-platform entry points (set NODE_ENV)
  prerender.mjs           injects rendered markup and per-route metadata into dist/
  check-dist.mjs          post-build integrity check
public/
  preprints/              the three published PDFs and their LaTeX sources
  data/                   machine-readable results for ES-002 and ES-004
  code/ewing-es004/       archival analysis code for ES-004
  media/atlas-v2.svg      supplied Atlas artwork
  og-image.png            1200×630 social preview generated from the home hero
  CNAME                   custom domain for GitHub Pages (stonebrookeinstitute.org)
  _headers                security and cache headers for Cloudflare Pages / Netlify
  icon.svg, icon.png      emblem
tests/                    Node unit tests and the Playwright browser suite
deploy/nginx.conf         nginx config for the Docker image
Dockerfile                multi-stage build → static nginx image
```

### Adding or changing a route

Routes live in `src/lib/routes.ts` (`ROUTES`). Each entry has `path`, `title` and
`description`; `PRERENDER_ROUTES` feeds the build, sitemap and metadata injection. A route
also needs a branch in `App.tsx` and its page component. Unknown paths fall through to the
NotFound view, served from `404.html` with HTTP status 404.

### Assets and provenance

The preprint PDFs, LaTeX sources, datasets and code were carried over from the previous
public site (kept locally, untracked, in `_previous-site/` for reference). Both dataset
files were re-hashed after copying and match the checksums printed on their record pages:

- `q_ew2_es002.json` — `f0e1649d…66e8f4`
- `q_ew4_es004.json` — `9be12c59…7efdd9`

The ES-004 record previously showed a different, older working title and results summary; it
now follows the current 12 December 2026 PDF from the previous site's repository (updated
22 December 2026), including the revised title and key results. The downloadable ES-004 rerun
script's own CLI usage is documented on its page. Raw GEO inputs are not redistributed.

## Deployment

`dist/` is a complete static site: any CDN or static host can serve it without Node,
rewrites or a database. See [DEPLOYMENT.md](DEPLOYMENT.md) for Cloudflare Pages, Netlify,
Vercel, GitHub Pages, Docker and plain Node instructions, plus a launch checklist.

## Status

Content, visual direction and the scientific claims remain the institute's own. The site
has no analytics, tracking or contact forms; enquiries use `mailto:` links. Fonts are loaded
from Google Fonts at runtime. Current year references (2026) are written into the pages and
should be reviewed annually.

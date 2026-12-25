// Builds a fully pre-rendered static site from the client bundle in dist/ and
// the server bundle in .prerender/. Every route gets real HTML plus its own
// title, description and canonical URL, so the output works without a Node
// runtime (GitHub Pages, Cloudflare Pages, Netlify, object storage + CDN).
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, '..');
const dist = join(root, 'dist');
const ssrDir = join(root, '.prerender');
const siteUrl = (process.env.SITE_URL || 'https://stonebrookeinstitute.org').replace(/\/+$/, '');

const { renderRoute, ROUTES, PRERENDER_ROUTES } = await import(
  pathToFileURL(join(ssrDir, 'entry-server.js')).href
);

const template = await readFile(join(dist, 'index.html'), 'utf8');
if (!template.includes('<div id="root"></div>')) {
  throw new Error('dist/index.html has no empty #root placeholder; cannot pre-render.');
}

const escapeHtml = (value) =>
  String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

function buildHead(meta, { notFound = false } = {}) {
  const url = `${siteUrl}${meta.path === '/' ? '/' : meta.path}`;
  const tags = [
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="robots" content="${notFound ? 'noindex, nofollow' : 'index, follow'}" />`,
  ];
  if (!notFound) {
    tags.push(
      `<link rel="canonical" href="${escapeHtml(url)}" />`,
      `<meta property="og:type" content="website" />`,
      `<meta property="og:site_name" content="Stonebrooke Institute for Life Sciences" />`,
      `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
      `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
      `<meta property="og:url" content="${escapeHtml(url)}" />`,
      `<meta property="og:image" content="${escapeHtml(`${siteUrl}/og-image.png`)}" />`,
      '<meta property="og:image:width" content="1200" />',
      '<meta property="og:image:height" content="630" />',
      '<meta property="og:image:alt" content="Stonebrooke Institute wordmark over orbital linework on an ink-black background" />',
      '<meta name="twitter:card" content="summary_large_image" />',
      `<meta name="twitter:image" content="${escapeHtml(`${siteUrl}/og-image.png`)}" />`,
      `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
      `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
    );
  }
  return tags.join('\n    ');
}

function renderPage(routeKey, { notFound = false } = {}) {
  const meta = ROUTES[routeKey];
  const markup = renderRoute(routeKey);
  const head = buildHead(meta, { notFound });
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(meta.title)}</title>`)
    .replace(/\s*<meta\s+name="description"[\s\S]*?\/>/, '')
    .replace('</head>', `  ${head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
  return html;
}

for (const routeKey of PRERENDER_ROUTES) {
  const meta = ROUTES[routeKey];
  const file = meta.path === '/' ? join(dist, 'index.html') : join(dist, meta.path, 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, renderPage(routeKey), 'utf8');
}
await writeFile(join(dist, '404.html'), renderPage('404', { notFound: true }), 'utf8');

const sitemapEntries = PRERENDER_ROUTES.map((routeKey) => {
  const path = ROUTES[routeKey].path;
  return `  <url><loc>${escapeHtml(`${siteUrl}${path === '/' ? '/' : path}`)}</loc></url>`;
}).join('\n');
await writeFile(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries}\n</urlset>\n`,
  'utf8',
);
await writeFile(
  join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
  'utf8',
);

await rm(ssrDir, { recursive: true, force: true });
console.log(`Pre-rendered ${PRERENDER_ROUTES.length} routes + 404 page for ${siteUrl}`);

// Verifies the static artifact produced by `pnpm build`: every route in the
// sitemap has pre-rendered HTML, a unique title and H1, and every local
// href/src used by the HTML resolves to a real file in dist/.
import { readdir, readFile, stat } from 'node:fs/promises';
import { dirname, join, relative, resolve, sep } from 'node:path';

const dist = resolve(import.meta.dirname, '..', 'dist');
const failures = [];
const fail = (message) => failures.push(message);

const exists = async (file) => {
  try {
    return (await stat(file)).isFile();
  } catch {
    return false;
  }
};

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else files.push(full);
  }
  return files;
}

const sitemap = await readFile(join(dist, 'sitemap.xml'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
if (urls.length === 0) fail('sitemap.xml lists no URLs');

const htmlFiles = (await walk(dist)).filter((file) => file.endsWith('.html'));
const titles = new Map();
for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  const rel = relative(dist, file);
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  if (!title) fail(`${rel}: missing title`);
  if (!description) fail(`${rel}: missing meta description`);
  if (!/<h1[\s>]/.test(html)) fail(`${rel}: no H1 in pre-rendered markup`);
  if (!/<main id="content" tabindex="-1">/.test(html)) fail(`${rel}: missing pre-rendered app shell`);
  if (html.includes('<div id="root"></div>')) fail(`${rel}: root is empty`);
  if (title) {
    if (titles.has(title)) fail(`${rel}: title duplicates ${titles.get(title)}`);
    titles.set(title, rel);
  }
  if (/<meta name="robots" content="noindex/.test(html) && rel !== '404.html') {
    fail(`${rel}: unexpectedly marked noindex`);
  }
  const attrs = [...html.matchAll(/\b(?:href|src)="(\/[^"#?]*)/g)].map((match) => match[1]);
  for (const url of new Set(attrs)) {
    const target = resolve(dist, `.${decodeURIComponent(url)}`);
    if (!(target === dist || target.startsWith(dist + sep))) continue;
    const direct = await exists(target);
    const route = await exists(join(target, 'index.html'));
    if (!direct && !route) fail(`${rel}: broken local reference ${url}`);
  }
}

for (const url of urls) {
  const pathname = new URL(url).pathname.replace(/\/+$/, '') || '/';
  const file = pathname === '/' ? join(dist, 'index.html') : join(dist, pathname, 'index.html');
  if (!(await exists(file))) fail(`sitemap URL has no pre-rendered file: ${url}`);
  else {
    const html = await readFile(file, 'utf8');
    if (!html.includes(`<link rel="canonical" href="${url}"`)) fail(`${file}: canonical does not match sitemap URL ${url}`);
  }
}

const notFound = await readFile(join(dist, '404.html'), 'utf8').catch(() => '');
if (!notFound.includes('noindex, nofollow')) fail('404.html is missing or is not noindex');
if (!notFound.includes('<h1>Not Found</h1>') && !notFound.includes('Page not found')) fail('404.html has no not-found heading');

for (const required of [
  'preprints/ES-002/ES_002.pdf',
  'preprints/ES-002/ES_002.zip',
  'preprints/ES-004/ES_004.pdf',
  'preprints/ES-004/preprint-ES-004.tex',
  'preprints/ES-007/ES_007.pdf',
  'preprints/ES-007/preprint-ES-007.tex',
  'data/ewing-es002/q_ew2_es002.json',
  'data/ewing-es004/q_ew4_es004.json',
  'data/ewing-es004/q_ew4b_final_rerun.txt',
  'code/ewing-es004/es004_rerun.py',
  'code/ewing-es004/q_ew4_es004.py',
  'code/ewing-es004/es004_loader.py',
  'code/ewing-es004/test_q_ew4_es004.py',
  'media/atlas-v2.svg',
  'og-image.png',
  'CNAME',
  'robots.txt',
  'sitemap.xml',
]) {
  if (!(await exists(join(dist, required)))) fail(`missing required artifact: dist/${required}`);
}

if (failures.length) {
  console.error(`Static build check failed (${failures.length}):\n- ${failures.join('\n- ')}`);
  process.exit(1);
}
console.log(
  `Static build check passed: ${urls.length} sitemap routes, ${htmlFiles.length} HTML files, ${(await walk(dist)).length} artifacts.`,
);

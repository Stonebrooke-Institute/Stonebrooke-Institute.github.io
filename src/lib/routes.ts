export type RouteKey =
  | 'home'
  | 'programmes'
  | 'preprints'
  | 'data'
  | 'capabilities'
  | 'benchmarks'
  | 'roadmap'
  | 'institute'
  | 'translation'
  | 'journal'
  | 'faq'
  | 'privacy'
  | 'atlas'
  | 'data-ewing-es002'
  | 'data-ewing-es004'
  | 'code-ewing-es004'
  | '404';

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
}

export const SITE_NAME = 'Stonebrooke Institute for Life Sciences';

export const ROUTES: Record<RouteKey, RouteMeta> = {
  home: {
    path: '/',
    title: 'Stonebrooke Institute for Life Sciences',
    description:
      'Stonebrooke Institute for Life Sciences is an independent computational biology institute that discovers disease states and mechanisms, then tests them against independent patient cohorts.',
  },
  programmes: {
    path: '/programmes',
    title: 'Programmes — Stonebrooke Institute for Life Sciences',
    description:
      'Five permanent Stonebrooke research programmes: protein structure, virtual cells, cancer states, biological data infrastructure and tumour immunology.',
  },
  preprints: {
    path: '/preprints',
    title: 'Publications — Stonebrooke Institute for Life Sciences',
    description:
      'Circulated Stonebrooke preprints on Ewing sarcoma transcriptional states, surface antigens and chemoresistance, with PDFs, LaTeX sources and data.',
  },
  data: {
    path: '/data',
    title: 'Data — Stonebrooke Institute for Life Sciences',
    description:
      'Public, de-identified machine-readable datasets accompanying Stonebrooke preprints, with provenance, checksums and reuse notes.',
  },
  capabilities: {
    path: '/capabilities',
    title: 'Capabilities — Stonebrooke Institute for Life Sciences',
    description:
      'What Stonebrooke Institute can do, what it cannot yet do, and how it handles the limits of computational biology.',
  },
  benchmarks: {
    path: '/benchmarks',
    title: 'Benchmarks & Audits — Stonebrooke Institute for Life Sciences',
    description:
      'Benchmarks and audits from Stonebrooke: pairing tolerance, reliability ceilings, cohort independence, SYNTHEBENCH and connectome circuits.',
  },
  roadmap: {
    path: '/roadmap',
    title: 'Open Problems & Roadmap — Stonebrooke Institute for Life Sciences',
    description:
      'Open problems and the Stonebrooke research roadmap across cancer states, structural biochemistry, synthetic data and shared bottlenecks.',
  },
  institute: {
    path: '/institute',
    title: 'Institute — Stonebrooke Institute for Life Sciences',
    description:
      'How Stonebrooke Institute works: its organisational model, verification checks, leadership and contact desks.',
  },
  translation: {
    path: '/translation',
    title: 'Translation — Stonebrooke Institute for Life Sciences',
    description:
      'Partner with Stonebrooke Institute on therapeutic co-development, data and benchmark licensing, and independent scientific diligence.',
  },
  journal: {
    path: '/journal',
    title: 'Journal — Stonebrooke Institute for Life Sciences',
    description:
      'Editorial notes from the Stonebrooke Institute on computational biology, evidence and how research is checked.',
  },
  faq: {
    path: '/faq',
    title: 'FAQ — Stonebrooke Institute for Life Sciences',
    description:
      'Answers to common questions about Stonebrooke Institute, its research, funding, collaborations and publishing model.',
  },
  privacy: {
    path: '/privacy',
    title: 'Privacy — Stonebrooke Institute for Life Sciences',
    description: 'How the Stonebrooke Institute website handles visitor data and privacy.',
  },
  atlas: {
    path: '/atlas',
    title: 'Atlas — Stonebrooke Institute for Life Sciences',
    description:
      'Explore the Stonebrooke research atlas: an interactive view of the institute’s supplied graph of diseases, cohorts and papers.',
  },
  'data-ewing-es002': {
    path: '/data/ewing-es002',
    title: 'Ewing ES-002 Data — Stonebrooke Institute for Life Sciences',
    description:
      'Ewing sarcoma ES-002 machine-readable results: download the data file, check its SHA-256 hash, and read the inputs and provenance.',
  },
  'data-ewing-es004': {
    path: '/data/ewing-es004',
    title: 'Ewing ES-004 Data — Stonebrooke Institute for Life Sciences',
    description:
      'Ewing sarcoma ES-004 machine-readable results and final-run bundle: download the files, check checksums, and read inputs and provenance.',
  },
  'code-ewing-es004': {
    path: '/code/ewing-es004',
    title: 'Ewing ES-004 Code — Stonebrooke Institute for Life Sciences',
    description:
      'Analysis code for the Stonebrooke Ewing sarcoma ES-004 preprint: download the pipeline files and read their roles.',
  },
  '404': {
    path: '/404',
    title: 'Page not found — Stonebrooke Institute for Life Sciences',
    description: 'The requested page could not be found on the Stonebrooke Institute website.',
  },
};

export const PATH_TO_ROUTE: Record<string, RouteKey> = Object.fromEntries(
  (Object.entries(ROUTES) as Array<[RouteKey, RouteMeta]>)
    .filter(([key]) => key !== '404')
    .map(([key, meta]) => [meta.path, key]),
);

export const ROUTE_TO_PATH: Record<RouteKey, string> = Object.fromEntries(
  (Object.entries(ROUTES) as Array<[RouteKey, RouteMeta]>).map(([key, meta]) => [key, meta.path]),
) as Record<RouteKey, string>;

export const HASH_ALIASES: Record<string, RouteKey> = {
  home: 'home',
  programmes: 'programmes',
  preprints: 'preprints',
  data: 'data',
  capabilities: 'capabilities',
  benchmarks: 'benchmarks',
  roadmap: 'roadmap',
  institute: 'institute',
  translation: 'translation',
  journal: 'journal',
  faq: 'faq',
  privacy: 'privacy',
  atlas: 'atlas',
  'data-ewing-es002': 'data-ewing-es002',
  'data-ewing-es004': 'data-ewing-es004',
  'code-ewing-es004': 'code-ewing-es004',
  404: '404',
};

export const HOME_ANCHORS = new Set(['mission', 'research', 'publications', 'partnerships', 'contact']);
export const ROADMAP_ANCHORS = new Set([
  'cancer-states',
  'structural-biochemistry',
  'synthetic-data',
  'bottlenecks',
  'roadmap-contact',
]);

export const PRERENDER_ROUTES = (Object.keys(ROUTES) as RouteKey[]).filter((key) => key !== '404');

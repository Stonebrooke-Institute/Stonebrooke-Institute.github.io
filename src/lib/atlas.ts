export const ATLAS_SOURCE = '/media/atlas-v2.svg';
export const MIN_ATLAS_ZOOM = 1;
export const MAX_ATLAS_ZOOM = 6;

export interface AtlasCircle { x: number; y: number; radius: number; fill: string; opacity: number }
export interface AtlasLine { x1: number; y1: number; x2: number; y2: number; stroke: string; opacity: number; width: number }
export interface AtlasText { x: number; y: number; text: string; circleIndex?: number }
export interface AtlasNode { id: string; x: number; y: number; label: string | null; circles: AtlasCircle[]; lineIndices: number[]; visualClass: string }
export interface AtlasBounds { left: number; top: number; right: number; bottom: number }
export interface AtlasSize { width: number; height: number }
export interface AtlasView { x: number; y: number; zoom: number }
export interface AtlasGraph { nodes: AtlasNode[]; lines: AtlasLine[]; circles: AtlasCircle[]; notes: string[]; bounds: AtlasBounds }
export interface AtlasLabel { id: string; text: string; x: number; y: number; width: number; active: boolean }

const near = (a: number, b: number) => Math.abs(a - b) < 0.15;
const coordinateKey = (x: number, y: number) => `${x.toFixed(2)},${y.toFixed(2)}`;
const limit = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** Coordinate overlays are circle marks, not new scientific records. */
export function buildAtlasGraph(circles: AtlasCircle[], lines: AtlasLine[], texts: AtlasText[]): AtlasGraph {
  if (!circles.length) throw new Error('The source contains no circle marks.');
  const grouped = new Map<string, AtlasNode>();
  circles.forEach(circle => {
    const key = coordinateKey(circle.x, circle.y);
    const existing = grouped.get(key);
    if (existing) existing.circles.push(circle);
    else grouped.set(key, { id: `atlas-node-${grouped.size + 1}`, x: circle.x, y: circle.y, label: null, circles: [circle], lineIndices: [], visualClass: '' });
  });
  const nodes = [...grouped.values()];
  const notes: string[] = [];
  texts.forEach(text => {
    // The supplied graph pairs each node text with its preceding circle.
    // A conservative geometric fallback also supports unpaired SVG labels.
    const anchor = text.circleIndex === undefined ? undefined : circles[text.circleIndex];
    const candidate = anchor && near(anchor.x, text.x) && Math.abs(anchor.y - text.y) <= 32
      ? grouped.get(coordinateKey(anchor.x, anchor.y))
      : nodes.find(node => near(node.x, text.x) && near(node.y - 12, text.y));
    if (candidate && !candidate.label) candidate.label = text.text;
    else notes.push(text.text);
  });
  nodes.forEach(node => {
    node.visualClass = node.circles.some(circle => circle.fill.toLowerCase() === '#a65a50')
      ? 'Claret marker with overlaid circle marks'
      : 'Overlaid circle marks';
    lines.forEach((line, index) => {
      if ((near(node.x, line.x1) && near(node.y, line.y1)) || (near(node.x, line.x2) && near(node.y, line.y2))) node.lineIndices.push(index);
    });
  });
  const xs = [...circles.map(circle => circle.x), ...lines.flatMap(line => [line.x1, line.x2])];
  const ys = [...circles.map(circle => circle.y), ...lines.flatMap(line => [line.y1, line.y2])];
  return {
    nodes, circles, lines, notes,
    bounds: { left: Math.min(...xs) - 44, top: Math.min(...ys) - 44, right: Math.max(...xs) + 44, bottom: Math.max(...ys) + 44 },
  };
}

/** DOM parsing plus an explicit primitive/attribute allowlist; no source markup is inserted. */
export function parseAtlasSvg(source: string): AtlasGraph {
  const document = new DOMParser().parseFromString(source, 'image/svg+xml');
  const root = document.documentElement;
  if (document.querySelector('parsererror') || root.localName !== 'svg' || root.namespaceURI !== 'http://www.w3.org/2000/svg') throw new Error('The source is not a valid SVG.');
  const number = (element: Element, name: string, fallback?: number): number => {
    const raw = element.getAttribute(name);
    if (raw === null && fallback !== undefined) return fallback;
    const value = raw === null || raw.trim() === '' ? NaN : Number(raw);
    if (!Number.isFinite(value)) throw new Error(`Invalid SVG ${name}.`);
    return value;
  };
  const color = (element: Element, name: string, fallback: string): string => {
    const value = element.getAttribute(name) ?? fallback;
    return /^#[\da-f]{3,8}$/i.test(value) ? value : fallback;
  };
  const circles: AtlasCircle[] = [];
  const lines: AtlasLine[] = [];
  const texts: AtlasText[] = [];
  const circleIndices = new Map<Element, number>();
  for (const element of root.querySelectorAll('circle, line, text')) {
    // The trusted project asset contains only direct primitive children.
    // Ignore nested foreign content, executable elements, URLs and styling.
    if (element.parentElement !== root) continue;
    if (element.localName === 'circle') {
      circleIndices.set(element, circles.length);
      circles.push({ x: number(element, 'cx'), y: number(element, 'cy'), radius: Math.max(0, number(element, 'r')), fill: color(element, 'fill', '#EDE6D6'), opacity: limit(number(element, 'fill-opacity', 1), 0, 1) });
    } else if (element.localName === 'line') {
      lines.push({ x1: number(element, 'x1'), y1: number(element, 'y1'), x2: number(element, 'x2'), y2: number(element, 'y2'), stroke: color(element, 'stroke', '#A65A50'), opacity: limit(number(element, 'stroke-opacity', 1), 0, 1), width: Math.max(0, number(element, 'stroke-width', 1)) });
    } else {
      const text = (element.textContent ?? '').trim();
      if (text) texts.push({ x: number(element, 'x'), y: number(element, 'y'), text, circleIndex: element.previousElementSibling ? circleIndices.get(element.previousElementSibling) : undefined });
    }
  }
  return buildAtlasGraph(circles, lines, texts);
}

export function searchAtlasNodes(nodes: AtlasNode[], query: string): AtlasNode[] {
  const term = query.trim().toLocaleLowerCase();
  if (!term) return [];
  return nodes.filter(node => node.label?.toLocaleLowerCase().includes(term)).sort((a, b) => {
    const rank = (node: AtlasNode) => node.label?.toLocaleLowerCase() === term ? 0 : node.label?.toLocaleLowerCase().startsWith(term) ? 1 : 2;
    return rank(a) - rank(b) || (a.label ?? '').localeCompare(b.label ?? '');
  });
}

export function atlasFitScale(bounds: AtlasBounds, size: AtlasSize): number {
  return Math.max(0.01, Math.min(Math.max(1, size.width - 48) / (bounds.right - bounds.left), Math.max(1, size.height - 48) / (bounds.bottom - bounds.top)));
}

export function fitAtlasView(bounds: AtlasBounds, size: AtlasSize): AtlasView {
  const scale = atlasFitScale(bounds, size);
  return { x: size.width / 2 - (bounds.left + bounds.right) / 2 * scale, y: size.height / 2 - (bounds.top + bounds.bottom) / 2 * scale, zoom: 1 };
}

export function clampAtlasView(view: AtlasView, bounds: AtlasBounds, size: AtlasSize): AtlasView {
  const zoom = limit(view.zoom, MIN_ATLAS_ZOOM, MAX_ATLAS_ZOOM);
  const scale = atlasFitScale(bounds, size) * zoom;
  const visibleX = Math.min(96, size.width / 3);
  const visibleY = Math.min(96, size.height / 3);
  return { zoom, x: limit(view.x, visibleX - bounds.right * scale, size.width - visibleX - bounds.left * scale), y: limit(view.y, visibleY - bounds.bottom * scale, size.height - visibleY - bounds.top * scale) };
}

export function zoomAtlasView(view: AtlasView, targetZoom: number, anchor: { x: number; y: number }, bounds: AtlasBounds, size: AtlasSize): AtlasView {
  const zoom = limit(targetZoom, MIN_ATLAS_ZOOM, MAX_ATLAS_ZOOM);
  const ratio = zoom / view.zoom;
  return clampAtlasView({ zoom, x: anchor.x - (anchor.x - view.x) * ratio, y: anchor.y - (anchor.y - view.y) * ratio }, bounds, size);
}

export function focusAtlasNode(node: AtlasNode, view: AtlasView, bounds: AtlasBounds, size: AtlasSize): AtlasView {
  const zoom = Math.max(view.zoom, 2.5);
  const scale = atlasFitScale(bounds, size) * zoom;
  return clampAtlasView({ zoom, x: size.width / 2 - node.x * scale, y: size.height / 2 - node.y * scale }, bounds, size);
}

export function closestAtlasNode(nodes: AtlasNode[], point: { x: number; y: number }, maxDistance: number): AtlasNode | null {
  let closest: AtlasNode | null = null;
  let distance = maxDistance;
  nodes.forEach(node => {
    const current = Math.hypot(node.x - point.x, node.y - point.y);
    if (current <= distance) { closest = node; distance = current; }
  });
  return closest;
}

/** Labels stay screen-sized and collision-free; all source labels remain searchable. */
export function layoutAtlasLabels(nodes: AtlasNode[], view: AtlasView, bounds: AtlasBounds, size: AtlasSize, activeId: string | null): AtlasLabel[] {
  const scale = atlasFitScale(bounds, size) * view.zoom;
  const labeled = nodes.filter(node => node.label);
  // Spatially distribute overview candidates rather than implying scientific importance.
  const stride = Math.max(1, Math.floor(labeled.length / 16));
  const candidates = [...labeled].sort((a, b) => {
    const rank = (node: AtlasNode) => node.id === activeId ? -2 : labeled.indexOf(node) % stride === 0 ? -1 : 0;
    return rank(a) - rank(b);
  });
  const placed: AtlasLabel[] = [];
  for (const node of candidates) {
    const active = node.id === activeId;
    const width = (node.label?.length ?? 0) * 6.5 + 16;
    const nodeX = node.x * scale + view.x;
    const nodeY = node.y * scale + view.y;
    if (nodeX < -12 || nodeX > size.width + 12 || nodeY < 0 || nodeY > size.height) continue;
    const x = limit(nodeX, width / 2 + 8, Math.max(width / 2 + 8, size.width - width / 2 - 8));
    const y = limit(nodeY - Math.max(...node.circles.map(circle => circle.radius)) * scale - 15, 18, size.height - 18);
    if (!active && placed.some(label => Math.abs(label.x - x) < (label.width + width) / 2 + 8 && Math.abs(label.y - y) < 28)) continue;
    placed.push({ id: node.id, text: node.label ?? '', x, y, width, active });
  }
  return placed;
}

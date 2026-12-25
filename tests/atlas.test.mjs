import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import {
  ATLAS_SOURCE, atlasFitScale, buildAtlasGraph, clampAtlasView, closestAtlasNode,
  fitAtlasView, focusAtlasNode, layoutAtlasLabels, searchAtlasNodes, zoomAtlasView,
} from '../src/lib/atlas.ts';

const source = await readFile(new URL('../public/media/atlas-v2.svg', import.meta.url), 'utf8');
// Fixture extraction only. The application uses the browser's XML DOMParser;
// these dependency-free Node tests exercise pure logic against the real asset.
const circles = [];
const lines = [];
const texts = [];
let previousTag = '';
for (const match of source.matchAll(/<(circle|line|text)\b([^>]*?)(?:\/>|>([^<]*)<\/text>)/g)) {
  const [, tag, raw, text] = match;
  const attributes = Object.fromEntries([...raw.matchAll(/([\w-]+)="([^"]*)"/g)].map(attribute => [attribute[1], attribute[2]]));
  const value = (name, fallback) => Number(attributes[name] ?? fallback);
  if (tag === 'circle') circles.push({ x: value('cx'), y: value('cy'), radius: value('r'), fill: attributes.fill, opacity: value('fill-opacity', 1) });
  if (tag === 'line') lines.push({ x1: value('x1'), y1: value('y1'), x2: value('x2'), y2: value('y2'), stroke: attributes.stroke, opacity: value('stroke-opacity', 1), width: value('stroke-width', 1) });
  if (tag === 'text') texts.push({ x: value('x'), y: value('y'), text, circleIndex: previousTag === 'circle' ? circles.length - 1 : undefined });
  previousTag = tag;
}
const graph = buildAtlasGraph(circles, lines, texts);
const size = { width: 900, height: 580 };
const fit = fitAtlasView(graph.bounds, size);
const epsilon = (a, b) => assert.ok(Math.abs(a - b) < 0.000001, `${a} should equal ${b}`);

test('the explorer points to the supplied same-origin asset', () => {
  assert.equal(ATLAS_SOURCE, '/media/atlas-v2.svg');
});

test('all original marks and lines survive, without turning overlays into invented records', () => {
  assert.equal(graph.circles.length, 420);
  assert.equal(graph.lines.length, 140);
  assert.equal(graph.nodes.length, 140);
  assert.equal(graph.nodes.filter(node => node.label).length, 140);
  assert.ok(graph.nodes.every(node => node.circles.length === 3));
  assert.deepEqual(graph.lines, lines);
  assert.equal(graph.nodes.reduce((count, node) => count + node.circles.length, 0), circles.length);
});

test('labels are attached to their source circle, not to an adjacent overlapping label', () => {
  const chcc = graph.nodes.find(node => node.label === 'CHCC');
  assert.equal(chcc.x, 640);
  assert.equal(chcc.y, 100);
  assert.equal(graph.nodes.find(node => node.label === 'COG-D9803').x, 656.2);
  assert.ok(graph.nodes.every(node => node.visualClass === 'Claret marker with overlaid circle marks'));
});

test('the original footer is a source note, never a selectable scientific category', () => {
  assert.deepEqual(graph.notes, ['STONEBROOKE ATLAS · 140 DISEASES · 140 COHORTS · 140 PAPERS']);
  assert.equal(searchAtlasNodes(graph.nodes, 'DISEASES').length, 0);
});

test('unlabeled line endpoints do not become fabricated nodes or edges', () => {
  assert.equal(graph.nodes.reduce((sum, node) => sum + node.lineIndices.length, 0), 140);
  const interior = { x: lines[0].x2, y: lines[0].y2 };
  assert.equal(closestAtlasNode(graph.nodes, interior, 1), null);
  assert.equal(graph.nodes[0].lineIndices.length, 1);
});

test('search uses actual labels, is case-insensitive, trims input, and ranks exact matches first', () => {
  assert.equal(searchAtlasNodes(graph.nodes, '  chcc  ')[0].label, 'CHCC');
  assert.equal(searchAtlasNodes(graph.nodes, 'TCGA')[0].label, 'TCGA');
  assert.ok(searchAtlasNodes(graph.nodes, 'tcga').every(node => node.label.toLowerCase().includes('tcga')));
  assert.equal(searchAtlasNodes(graph.nodes, 'made-up-record').length, 0);
  assert.equal(searchAtlasNodes(graph.nodes, ' ').length, 0);
});

test('fit view centers the actual graph bounds and fits both dimensions', () => {
  const scale = atlasFitScale(graph.bounds, size);
  epsilon((graph.bounds.left + graph.bounds.right) / 2 * scale + fit.x, size.width / 2);
  epsilon((graph.bounds.top + graph.bounds.bottom) / 2 * scale + fit.y, size.height / 2);
  assert.ok((graph.bounds.right - graph.bounds.left) * scale <= size.width - 48 + 0.001);
  assert.ok((graph.bounds.bottom - graph.bounds.top) * scale <= size.height - 48 + 0.001);
});

test('zoom retains the source point under its anchor and is limited to 100–600 percent', () => {
  const anchor = { x: 450, y: 290 };
  const next = zoomAtlasView(fit, 3, anchor, graph.bounds, size);
  epsilon((anchor.x - fit.x) / fit.zoom, (anchor.x - next.x) / next.zoom);
  epsilon((anchor.y - fit.y) / fit.zoom, (anchor.y - next.y) / next.zoom);
  assert.equal(zoomAtlasView(fit, 100, anchor, graph.bounds, size).zoom, 6);
  assert.equal(zoomAtlasView(fit, 0.01, anchor, graph.bounds, size).zoom, 1);
});

test('pan bounds keep a visible part of the drawing on screen', () => {
  for (const direction of [-1, 1]) {
    const view = clampAtlasView({ x: direction * 100000, y: direction * 100000, zoom: 4 }, graph.bounds, size);
    const scale = atlasFitScale(graph.bounds, size) * view.zoom;
    assert.ok(graph.bounds.right * scale + view.x >= 96 - 0.001);
    assert.ok(graph.bounds.left * scale + view.x <= size.width - 96 + 0.001);
    assert.ok(graph.bounds.bottom * scale + view.y >= 96 - 0.001);
    assert.ok(graph.bounds.top * scale + view.y <= size.height - 96 + 0.001);
  }
});

test('a selected search result is centered at a readable scale', () => {
  const node = graph.nodes[35];
  const view = focusAtlasNode(node, fit, graph.bounds, size);
  const scale = atlasFitScale(graph.bounds, size) * view.zoom;
  assert.equal(view.zoom, 2.5);
  epsilon(node.x * scale + view.x, size.width / 2);
  epsilon(node.y * scale + view.y, size.height / 2);
});

test('overview labels remain actual source labels and never overlap', () => {
  const labels = layoutAtlasLabels(graph.nodes, fit, graph.bounds, size, null);
  assert.ok(labels.length > 3 && labels.length < 140);
  assert.ok(labels.every(label => graph.nodes.some(node => node.id === label.id && node.label === label.text)));
  labels.forEach((label, index) => {
    labels.slice(index + 1).forEach(other => {
      assert.ok(Math.abs(label.x - other.x) >= (label.width + other.width) / 2 + 8 || Math.abs(label.y - other.y) >= 28, `${label.text} overlaps ${other.text}`);
    });
  });
});

test('active labels are prioritized, even when densely packed with their neighbors', () => {
  const active = graph.nodes[1];
  const labels = layoutAtlasLabels(graph.nodes, fit, graph.bounds, size, active.id);
  assert.equal(labels[0].id, active.id);
  assert.equal(labels[0].active, true);
  assert.equal(labels[0].text, 'COG-D9803');
});

test('small mobile viewports still receive readable, bounded labels', () => {
  const mobile = { width: 320, height: 420 };
  const labels = layoutAtlasLabels(graph.nodes, fitAtlasView(graph.bounds, mobile), graph.bounds, mobile, graph.nodes[0].id);
  assert.ok(labels.length > 0);
  labels.forEach(label => {
    assert.ok(label.x - label.width / 2 >= 8 - 0.001);
    assert.ok(label.x + label.width / 2 <= mobile.width - 8 + 0.001);
    assert.ok(label.y >= 18 && label.y <= mobile.height - 18);
  });
});

test('pointer hit testing chooses the nearest actual circle and respects its hit radius', () => {
  assert.equal(closestAtlasNode(graph.nodes, { x: 655, y: 100 }, 20).label, 'COG-D9803');
  assert.equal(closestAtlasNode(graph.nodes, { x: 0, y: 0 }, 20), null);
});

test('empty drawing input fails explicitly rather than substituting invented data', () => {
  assert.throws(() => buildAtlasGraph([], [], []), /no circle marks/);
});

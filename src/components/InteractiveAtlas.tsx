import { useEffect, useId, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import {
  ATLAS_SOURCE, MAX_ATLAS_ZOOM, MIN_ATLAS_ZOOM, atlasFitScale, clampAtlasView,
  closestAtlasNode, fitAtlasView, focusAtlasNode, layoutAtlasLabels, parseAtlasSvg,
  searchAtlasNodes, zoomAtlasView,
} from '../lib/atlas';
import type { AtlasGraph, AtlasNode, AtlasSize, AtlasView } from '../lib/atlas';
import './atlas.css';

interface AtlasCanvas extends AtlasSize { view: AtlasView }
interface DragSession { pointerId: number; x: number; y: number; view: AtlasView; moved: boolean }

/** Interactive presentation of the supplied drawing, not a scientific database. */
export function InteractiveAtlas() {
  const instanceId = useId();
  const helpId = `${instanceId}-help`;
  const searchId = `${instanceId}-search`;
  const resultsId = `${instanceId}-results`;
  const [graph, setGraph] = useState<AtlasGraph | null>(null);
  const [loadState, setLoadState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [attempt, setAttempt] = useState(0);
  const [canvas, setCanvas] = useState<AtlasCanvas>({ width: 960, height: 580, view: { x: 0, y: 0, zoom: 1 } });
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [focusId, setFocusId] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [browse, setBrowse] = useState(false);
  const [dragging, setDragging] = useState(false);
  const viewportRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<SVGGElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLUListElement>(null);
  const nodeRefs = useRef(new Map<string, SVGGElement>());
  const dragRef = useRef<DragSession | null>(null);
  const canvasRef = useRef(canvas);
  const graphRef = useRef(graph);
  canvasRef.current = canvas;
  graphRef.current = graph;

  useEffect(() => {
    const controller = new AbortController();
    let current = true;
    setLoadState('loading');
    fetch(ATLAS_SOURCE, { signal: controller.signal, credentials: 'same-origin', headers: { Accept: 'image/svg+xml' } })
      .then(response => {
        if (!response.ok) throw new Error(`Atlas request failed (${response.status}).`);
        return response.text();
      })
      .then(source => {
        const parsed = parseAtlasSvg(source);
        if (!current) return;
        setGraph(parsed);
        setFocusId(parsed.nodes[0]?.id ?? null);
        setLoadState('ready');
      })
      .catch(() => { if (current && !controller.signal.aborted) setLoadState('error'); });
    return () => { current = false; controller.abort(); };
  }, [attempt]);

  useEffect(() => {
    const element = viewportRef.current;
    if (!element || !graph) return;
    let firstMeasurement = true;
    const resize = () => {
      const size = { width: element.clientWidth, height: element.clientHeight };
      if (!size.width || !size.height) return;
      const reset = firstMeasurement;
      firstMeasurement = false;
      setCanvas(previous => {
        if (reset) return { ...size, view: fitAtlasView(graph.bounds, size) };
        if (size.width === previous.width && size.height === previous.height) return previous;
        const oldScale = atlasFitScale(graph.bounds, previous) * previous.view.zoom;
        const newScale = atlasFitScale(graph.bounds, size) * previous.view.zoom;
        const centerX = (previous.width / 2 - previous.view.x) / oldScale;
        const centerY = (previous.height / 2 - previous.view.y) / oldScale;
        return { ...size, view: clampAtlasView({ zoom: previous.view.zoom, x: size.width / 2 - centerX * newScale, y: size.height / 2 - centerY * newScale }, graph.bounds, size) };
      });
    };
    resize();
    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(resize);
      observer.observe(element);
      return () => observer.disconnect();
    }
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, [graph]);

  useEffect(() => {
    const element = viewportRef.current;
    if (!element) return;
    const wheel = (event: WheelEvent) => {
      // An ordinary wheel/trackpad gesture always belongs to the document.
      if (!event.ctrlKey || !graphRef.current) return;
      event.preventDefault();
      const bounds = graphRef.current.bounds;
      const rect = element.getBoundingClientRect();
      const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? element.clientHeight : 1);
      const anchor = { x: event.clientX - rect.left, y: event.clientY - rect.top };
      setCanvas(previous => ({ ...previous, view: zoomAtlasView(previous.view, previous.view.zoom * Math.exp(-delta * 0.003), anchor, bounds, previous) }));
    };
    element.addEventListener('wheel', wheel, { passive: false });
    return () => element.removeEventListener('wheel', wheel);
  }, []);

  useEffect(() => () => { dragRef.current = null; nodeRefs.current.clear(); }, []);

  const selected = graph?.nodes.find(node => node.id === selectedId) ?? null;
  const hovered = graph?.nodes.find(node => node.id === hoveredId) ?? null;
  const inspected = hovered ?? selected;
  const activeId = inspected?.id ?? null;
  const scale = graph ? atlasFitScale(graph.bounds, canvas) * canvas.view.zoom : 1;
  const labels = useMemo(() => graph ? layoutAtlasLabels(graph.nodes, canvas.view, graph.bounds, canvas, activeId) : [], [graph, canvas, activeId]);
  const matches = useMemo(() => {
    if (!graph) return [];
    if (query.trim()) return searchAtlasNodes(graph.nodes, query);
    return browse ? graph.nodes.filter(node => node.label).sort((a, b) => (a.label ?? '').localeCompare(b.label ?? '')) : [];
  }, [graph, query, browse]);
  const showResults = Boolean(query.trim()) || browse;

  const zoom = (factor: number) => {
    if (!graph) return;
    setCanvas(previous => ({ ...previous, view: zoomAtlasView(previous.view, previous.view.zoom * factor, { x: previous.width / 2, y: previous.height / 2 }, graph.bounds, previous) }));
  };
  const reset = () => {
    if (!graph) return;
    dragRef.current = null;
    setDragging(false);
    setHoveredId(null);
    setCanvas(previous => ({ ...previous, view: fitAtlasView(graph.bounds, previous) }));
  };
  const selectNode = (node: AtlasNode, center = false) => {
    setSelectedId(node.id);
    setFocusId(node.id);
    setHoveredId(null);
    if (center && graph) setCanvas(previous => ({ ...previous, view: focusAtlasNode(node, previous.view, graph.bounds, previous) }));
  };
  const pointAt = (clientX: number, clientY: number) => {
    const rect = viewportRef.current?.getBoundingClientRect();
    const current = canvasRef.current;
    const source = graphRef.current;
    if (!rect || !source) return null;
    const matrix = worldRef.current?.getScreenCTM();
    if (matrix && typeof DOMPoint !== 'undefined') {
      const point = new DOMPoint(clientX, clientY).matrixTransform(matrix.inverse());
      return closestAtlasNode(source.nodes, point, 17 / Math.hypot(matrix.a, matrix.b));
    }
    const currentScale = atlasFitScale(source.bounds, current) * current.view.zoom;
    return closestAtlasNode(source.nodes, { x: (clientX - rect.left - current.view.x) / currentScale, y: (clientY - rect.top - current.view.y) / currentScale }, 17 / currentScale);
  };
  const pointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!graph || !event.isPrimary || event.button !== 0) return;
    if (event.pointerType === 'mouse') event.currentTarget.focus({ preventScroll: true });
    dragRef.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, view: canvasRef.current.view, moved: false };
    try { event.currentTarget.setPointerCapture(event.pointerId); } catch { /* The pointer may already have been cancelled. */ }
  };
  const pointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const session = dragRef.current;
    if (session && session.pointerId === event.pointerId && graph) {
      const dx = event.clientX - session.x;
      const dy = event.clientY - session.y;
      if (!session.moved && Math.hypot(dx, dy) < 6) return;
      session.moved = true;
      setDragging(true);
      setHoveredId(null);
      setCanvas(previous => ({ ...previous, view: clampAtlasView({ ...session.view, x: session.view.x + dx, y: session.view.y + dy }, graph.bounds, previous) }));
    } else if (event.pointerType !== 'touch') setHoveredId(pointAt(event.clientX, event.clientY)?.id ?? null);
  };
  const endPointer = (event: PointerEvent<HTMLDivElement>, cancelled = false) => {
    const session = dragRef.current;
    if (!session || session.pointerId !== event.pointerId) return;
    dragRef.current = null;
    setDragging(false);
    if (!cancelled && !session.moved) {
      const node = pointAt(event.clientX, event.clientY);
      if (node) selectNode(node);
      else { setSelectedId(null); setHoveredId(null); }
    }
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
  };
  const viewportKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!graph || event.ctrlKey || event.metaKey || event.altKey) return;
    const moves: Record<string, [number, number]> = { ArrowLeft: [1, 0], ArrowRight: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] };
    if (moves[event.key]) {
      event.preventDefault();
      const [x, y] = moves[event.key];
      const step = event.shiftKey ? 130 : 52;
      setCanvas(previous => ({ ...previous, view: clampAtlasView({ ...previous.view, x: previous.view.x + x * step, y: previous.view.y + y * step }, graph.bounds, previous) }));
    } else if (event.key === '+' || event.key === '=') { event.preventDefault(); zoom(1.3); }
    else if (event.key === '-' || event.key === '_') { event.preventDefault(); zoom(1 / 1.3); }
    else if (event.key === 'Home' || event.key === '0') { event.preventDefault(); reset(); }
    else if (event.key === 'Escape') { event.preventDefault(); setSelectedId(null); setHoveredId(null); }
    else if (event.key === '/') { event.preventDefault(); searchRef.current?.focus(); }
  };
  const nodeKey = (event: KeyboardEvent<SVGGElement>, node: AtlasNode, index: number) => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); event.stopPropagation(); selectNode(node); }
    else if (graph && ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].includes(event.key)) {
      event.preventDefault(); event.stopPropagation();
      const direction = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : -1;
      const next = graph.nodes[(index + direction + graph.nodes.length) % graph.nodes.length];
      setFocusId(next.id);
      setHoveredId(next.id);
      setCanvas(previous => ({ ...previous, view: focusAtlasNode(next, previous.view, graph.bounds, previous) }));
      nodeRefs.current.get(next.id)?.focus({ preventScroll: true });
    }
  };

  return (
    <figure className="interactive-atlas" aria-label="Interactive Stonebrooke atlas">
      <div className="atlas-toolbar">
        <div className="atlas-toolbar-title"><span className="atlas-index">ATLAS / EXPLORER</span><span>Trace the drawing.</span></div>
        <div className="atlas-controls" role="group" aria-label="Atlas view controls">
          <button type="button" onClick={() => zoom(1 / 1.3)} disabled={!graph || canvas.view.zoom <= MIN_ATLAS_ZOOM + 0.001} aria-label="Zoom out"><span aria-hidden="true">−</span></button>
          <output className="atlas-zoom" aria-label="Zoom level">{Math.round(canvas.view.zoom * 100)}%</output>
          <button type="button" onClick={() => zoom(1.3)} disabled={!graph || canvas.view.zoom >= MAX_ATLAS_ZOOM - 0.001} aria-label="Zoom in"><span aria-hidden="true">+</span></button>
          <button type="button" className="atlas-reset" onClick={reset} disabled={!graph}>Reset view <span aria-hidden="true">↺</span></button>
        </div>
      </div>
      <div className="atlas-workspace">
        <div
          ref={viewportRef} className="atlas-viewport" data-dragging={dragging || undefined}
          tabIndex={graph ? 0 : -1} role="region" aria-label="Atlas drawing" aria-describedby={helpId}
          onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={event => endPointer(event)}
          onPointerCancel={event => endPointer(event, true)} onLostPointerCapture={event => endPointer(event, true)}
          onPointerLeave={() => { if (!dragRef.current) setHoveredId(null); }} onKeyDown={viewportKey}
        >
          {loadState === 'ready' && graph ? (
            <>
              <div className="atlas-canvas-note" aria-hidden="true"><span className="atlas-status-mark" />Original geometry / live view</div>
              <svg className="atlas-drawing" viewBox={`0 0 ${canvas.width} ${canvas.height}`} aria-label="Source circle marks and linework" role="group">
                <g ref={worldRef} className="atlas-world" style={{ transform: `translate(${canvas.view.x}px, ${canvas.view.y}px) scale(${scale})` }}>
                  <g aria-hidden="true" className="atlas-linework">
                    {graph.lines.map((line, index) => <line className="atlas-source-line" key={index} x1={line.x1} y1={line.y1} x2={line.x2} y2={line.y2} stroke={line.stroke} strokeOpacity={line.opacity} strokeWidth={line.width} />)}
                  </g>
                  {inspected && <g className="atlas-highlight-lines" aria-hidden="true">{inspected.lineIndices.map(index => {
                    const line = graph.lines[index];
                    return <line key={index} x1={line.x1} y1={line.y1} x2={line.x2} y2={line.y2} stroke="#D08C7D" strokeWidth={1.5 / scale} />;
                  })}</g>}
                  {graph.nodes.map((node, index) => (
                    <g
                      key={node.id} ref={element => { if (element) nodeRefs.current.set(node.id, element); else nodeRefs.current.delete(node.id); }}
                      className="atlas-node" data-atlas-node={node.id} data-label={node.label ?? undefined}
                      data-active={node.id === activeId || undefined} data-selected={node.id === selectedId || undefined}
                      role="button" tabIndex={focusId === node.id ? 0 : -1} aria-label={node.label ?? `Unlabeled circle at ${node.x}, ${node.y}`} aria-pressed={node.id === selectedId}
                      onKeyDown={event => nodeKey(event, node, index)}
                      onFocus={() => { setFocusId(node.id); setHoveredId(node.id); }} onBlur={() => setHoveredId(null)}
                      onClick={event => { if (event.detail === 0) selectNode(node, true); }}
                    >
                      <title>{node.label ?? 'Unlabeled circle mark'}</title>
                      {node.circles.map((circle, mark) => <circle className="atlas-source-circle" key={mark} cx={circle.x} cy={circle.y} r={circle.radius} fill={circle.fill} fillOpacity={circle.opacity} />)}
                      <circle className="atlas-node-ring" aria-hidden="true" cx={node.x} cy={node.y} r={Math.max(12 / scale, 9)} fill="none" strokeWidth={1 / scale} />
                      <circle className="atlas-node-target" aria-hidden="true" cx={node.x} cy={node.y} r={Math.max(12 / scale, 7)} fill="transparent" />
                    </g>
                  ))}
                </g>
                <g className="atlas-screen-labels" aria-hidden="true">
                  {labels.map(label => <g key={label.id} className={`atlas-screen-label${label.active ? ' is-active' : ''}`} style={{ transform: `translate(${label.x}px, ${label.y}px)` }}>
                    <rect x={-label.width / 2} y={-12} width={label.width} height={24} rx={1} />
                    <text textAnchor="middle" dominantBaseline="central">{label.text}</text>
                  </g>)}
                </g>
              </svg>
              <div className="atlas-canvas-caption" aria-hidden="true"><span>Labels adapt to available space.</span><span>{dragging ? 'Panning…' : 'Drag to explore'}</span></div>
            </>
          ) : (
            <div className="atlas-fallback">
              <img src={ATLAS_SOURCE} alt="Original Stonebrooke atlas graph, with its supplied labels and linework" />
              <div className="atlas-load-message" role="status">
                <span>{loadState === 'loading' ? 'Opening the original drawing…' : 'The explorer could not open. The original drawing is shown instead.'}</span>
                {loadState === 'error' && <button type="button" onClick={() => setAttempt(value => value + 1)}>Try again</button>}
              </div>
            </div>
          )}
        </div>
        <aside className="atlas-sidebar" aria-label="Search and inspect the atlas">
          <div className="atlas-search-panel">
            <label className="atlas-eyebrow" htmlFor={searchId}>Find a label</label>
            <div className="atlas-search-field">
              <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><circle cx="8" cy="8" r="5" /><path d="m12 12 5 5" /></svg>
              <input
                ref={searchRef} id={searchId} type="search" placeholder="Search the supplied graph" value={query}
                autoComplete="off" spellCheck={false} disabled={!graph} aria-controls={resultsId}
                onChange={event => { setQuery(event.target.value); setBrowse(false); }}
                onKeyDown={event => {
                  if (event.key === 'Enter' && matches[0]) { event.preventDefault(); selectNode(matches[0], true); }
                  if (event.key === 'ArrowDown' && matches.length) { event.preventDefault(); resultsRef.current?.querySelector<HTMLButtonElement>('button')?.focus(); }
                  if (event.key === 'Escape') { event.preventDefault(); setQuery(''); setBrowse(false); }
                }}
              />
            </div>
            <div className="atlas-search-meta">
              <span role="status">{showResults ? `${matches.length} ${matches.length === 1 ? 'label' : 'labels'} found` : 'Exact source labels only'}</span>
              <button type="button" disabled={!graph} onClick={() => { setQuery(''); setBrowse(value => !value); }}>{browse ? 'Close list' : 'Browse all'}</button>
            </div>
            <ul ref={resultsRef} id={resultsId} className="atlas-results" aria-label="Matching atlas labels" hidden={!showResults}>
              {matches.map(node => <li key={node.id}><button type="button" aria-pressed={selectedId === node.id} onClick={() => selectNode(node, true)}><span>{node.label}</span><span aria-hidden="true">↗</span></button></li>)}
              {matches.length === 0 && <li className="atlas-no-results">No label matches “{query}”. Try a shorter part of its name.</li>}
            </ul>
          </div>
          <div className="atlas-inspector" data-inspecting={Boolean(inspected) || undefined}>
            <div className="atlas-inspector-heading"><span className="atlas-eyebrow">{hovered && hovered.id !== selectedId ? 'Preview / circle mark' : selected ? 'Selected / circle mark' : 'Drawing / inspection'}</span>{selected && <button type="button" className="atlas-clear" aria-label="Clear selected node" onClick={() => { setSelectedId(null); setHoveredId(null); }}>×</button>}</div>
            {inspected ? (
              <>
                <h3>{inspected.label ?? 'Unlabeled mark'}</h3>
                <p className="atlas-visual-class">{inspected.visualClass}</p>
                <dl className="atlas-node-facts">
                  <div><dt>Source position</dt><dd>{inspected.x.toFixed(1)} / {inspected.y.toFixed(1)}</dd></div>
                  <div><dt>Circle overlays</dt><dd>{inspected.circles.length}</dd></div>
                  <div><dt>Lines at this point</dt><dd>{inspected.lineIndices.length}</dd></div>
                </dl>
                {hovered && hovered.id !== selectedId && <button type="button" className="atlas-pin" onClick={() => selectNode(inspected)}>Keep this selection <span aria-hidden="true">↗</span></button>}
                {selected && <button type="button" className="atlas-pin" onClick={() => selectNode(selected, true)}>Centre selected point <span aria-hidden="true">↗</span></button>}
                <p className="atlas-inspector-limit">A drawing-level description, not a scientific classification. The source supplies no further record metadata.</p>
              </>
            ) : (
              <>
                <h3>A closer look.</h3>
                <p>Select a circle or search its label to inspect the supplied geometry.</p>
                <p className="atlas-inspector-limit">The original marks and lines remain intact. Labels are spaced for reading; no records or connections have been added.</p>
              </>
            )}
          </div>
          <div className="atlas-inventory"><span className="atlas-status-mark" aria-hidden="true" /><span>{graph ? `${graph.nodes.filter(node => node.label).length} labeled positions · ${graph.lines.length} drawn lines` : 'Source / atlas-v2.svg'}</span></div>
        </aside>
      </div>
      <figcaption className="atlas-footer">
        <p id={helpId}>Drag to pan; on touch, drag sideways and scroll vertically as usual. Use + / − to zoom, arrow keys to pan, Home to reset, and Escape to clear. On a focused node, arrows move between labels and Enter selects. Ctrl + wheel also zooms.</p>
        <details className="atlas-provenance"><summary>About this drawing</summary><p>Rendered directly from <a href={ATLAS_SOURCE} target="_blank" rel="noreferrer">the supplied SVG <span aria-hidden="true">↗</span></a>. Circle marks at identical coordinates are grouped for inspection; every original circle and line is retained. Visual classes describe appearance only. Unlabeled line endpoints are not treated as additional nodes.</p>{graph?.notes.map((note, index) => <p className="atlas-source-note" key={index}>Source caption (verbatim): {note}</p>)}<p>The caption belongs to the source artwork; explorer counts describe the actual parsed geometry, not validated scientific categories.</p></details>
      </figcaption>
      <p className="atlas-sr-only" role="status" aria-live="polite">{selected ? `Selected ${selected.label ?? 'unlabeled circle mark'}. ${selected.circles.length} circle overlays and ${selected.lineIndices.length} drawn lines at this position.` : 'No circle selected.'}</p>
    </figure>
  );
}

export default InteractiveAtlas;

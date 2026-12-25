/** Pure motion math. Decorative geometry is not research data. */
export function clamp(value: number, min = 0, max = 1): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export function lerp(start: number, end: number, amount: number): number {
  return start + (end - start) * clamp(amount);
}

export function smoothstep(start: number, end: number, value: number): number {
  if (end <= start) return value >= end ? 1 : 0;
  const t = clamp((value - start) / (end - start));
  return t * t * (3 - 2 * t);
}

/** The sticky interval only; no fabricated scroll or document-height assumptions. */
export function scrollProgress(trackTop: number, trackHeight: number, stageHeight: number, stickyOffset = 0): number {
  const distance = trackHeight - stageHeight;
  if (!Number.isFinite(distance) || distance <= 0) return 0;
  return clamp((stickyOffset - trackTop) / distance);
}

/** Frame-rate independent pointer settling, with a capped delta after tab switches. */
export function damp(current: number, target: number, deltaMs: number, halfLifeMs = 80): number {
  if (!Number.isFinite(current) || !Number.isFinite(target)) return 0;
  if (halfLifeMs <= 0) return target;
  return lerp(current, target, 1 - Math.pow(0.5, clamp(deltaMs, 0, 64) / halfLifeMs));
}

export function easeOutCubic(progress: number): number {
  return 1 - Math.pow(1 - clamp(progress), 3);
}

export function heroMotion(progress: number) {
  const p = clamp(progress);
  const depth = smoothstep(0.03, 0.94, p);
  const mission = smoothstep(0.46, 0.82, p);
  return {
    titleY: lerp(0, -118, depth),
    titleScale: lerp(1, 0.9, depth),
    titleOpacity: lerp(1, 0.32, smoothstep(0.3, 0.92, p)),
    sceneY: lerp(0, -56, depth),
    sceneRotation: lerp(0, -9, depth),
    missionOpacity: mission,
    missionY: lerp(30, 0, mission),
  };
}

export function formatFigure(value: number, decimals = 0, suffix = ''): string {
  const precision = Math.round(clamp(decimals, 0, 6));
  const safeValue = Number.isFinite(value) ? value : 0;
  return `${safeValue.toFixed(precision)}${suffix}`;
}

export function clamp01(value: number): number {
  return Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
}

export function readingProgress(scrollY: number, documentHeight: number, viewportHeight: number): number {
  const available = documentHeight - viewportHeight;
  return available > 0 ? clamp01(scrollY / available) : 0;
}

export function activeChapter(tops: number[], threshold: number): number {
  let active = 0;
  tops.forEach((top, index) => {
    if (top <= threshold) active = index;
  });
  return active;
}

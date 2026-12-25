import { useEffect, useRef } from 'react';
import { clamp, easeOutCubic, formatFigure } from '../lib/motionMath';
import './hero.css';

interface AnimatedFigureProps {
  value: number;
  decimals?: number;
  suffix?: string;
  duration?: number;
}

/** Only the aria-hidden visual value changes. The accessible value is always exact. */
export function AnimatedFigure({ value, decimals = 0, suffix = '', duration = 1100 }: AnimatedFigureProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const visualRef = useRef<HTMLSpanElement>(null);
  const finalText = formatFigure(value, decimals, suffix);

  useEffect(() => {
    const container = containerRef.current;
    const visual = visualRef.current;
    if (!container || !visual) return;

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let started = false;
    let observer: IntersectionObserver | undefined;
    const finish = () => {
      window.cancelAnimationFrame(frame);
      observer?.disconnect();
      visual.textContent = finalText;
    };
    const onPreference = () => {
      if (preference.matches) finish();
    };

    // Render the final value until animation is actually possible and in view.
    // This also provides a readable no-JS/unsupported-Observer fallback.
    if (!preference.matches && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver((entries) => {
        if (started || !entries.some((entry) => entry.isIntersecting)) return;
        started = true;
        observer?.disconnect();
        if (preference.matches || duration <= 0) {
          finish();
          return;
        }
        let start: number | undefined;
        const tick = (now: number) => {
          if (preference.matches) {
            finish();
            return;
          }
          start ??= now;
          const progress = clamp((now - start) / duration);
          visual.textContent = progress === 1
            ? finalText
            : formatFigure(value * easeOutCubic(progress), decimals, suffix);
          if (progress < 1) frame = window.requestAnimationFrame(tick);
        };
        frame = window.requestAnimationFrame(tick);
      }, { threshold: 0.5, rootMargin: '0px 0px -24px 0px' });
      observer.observe(container);
    }
    preference.addEventListener('change', onPreference);
    return () => {
      finish();
      preference.removeEventListener('change', onPreference);
    };
  }, [value, decimals, suffix, duration, finalText]);

  return (
    <span className="animated-figure" ref={containerRef}>
      <span className="figure-readable">{finalText}</span>
      <span aria-hidden="true" ref={visualRef}>{finalText}</span>
    </span>
  );
}

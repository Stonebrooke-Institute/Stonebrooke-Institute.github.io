import { useEffect, useRef, type MouseEvent } from 'react';
import { clamp, damp, heroMotion, scrollProgress } from '../lib/motionMath';
import './hero.css';

interface CinematicHeroProps {
  onNavigate: (target: string, event?: MouseEvent) => void;
}

const TICKS = Array.from({ length: 48 }, (_, index) => {
  const angle = index * Math.PI / 24;
  const outer = index % 4 === 0 ? 348 : 342;
  return {
    x1: Math.cos(angle) * 332,
    y1: Math.sin(angle) * 332,
    x2: Math.cos(angle) * outer,
    y2: Math.sin(angle) * outer,
  };
});

/** Abstract orbital construction, deliberately not a molecular model or dataset. */
function OrbitalLinework() {
  return (
    <svg className="cinematic-hero__orbits" viewBox="0 0 1200 900" fill="none" aria-hidden="true" focusable="false">
      <g transform="translate(775 445)">
        <g className="cinematic-hero__construction">
          <circle r="332" />
          <circle r="236" strokeDasharray="1 12" />
          {TICKS.map((tick, index) => <line key={index} {...tick} />)}
          <path d="M-400 0H400M0-400V400" />
          <path d="M-14-14H14V14H-14Z" />
        </g>
        <g className="cinematic-hero__orbital-lines">
          <ellipse rx="314" ry="143" transform="rotate(-32)" />
          <ellipse rx="314" ry="143" transform="rotate(32)" />
          <ellipse rx="314" ry="143" transform="rotate(90)" />
        </g>
        <g className="cinematic-hero__orbital-accent">
          <path d="M-260-158C-203-251-65-290 64-263" />
          <circle cx="-260" cy="-158" r="4" />
          <circle cx="64" cy="-263" r="3" />
          <circle cx="264" cy="156" r="5" />
          <path d="M257 156H271M264 149V163" />
        </g>
      </g>
    </svg>
  );
}

export function CinematicHero({ onNavigate }: CinematicHeroProps) {
  const trackRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const wide = window.matchMedia('(min-width: 901px)');
    const pointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    let frame = 0;
    let active = true;
    let needsMeasure = true;
    let progress = 0;
    let previousTime = 0;
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    let headerOffset = 74;
    let stageRect = stage.getBoundingClientRect();
    let observer: IntersectionObserver | undefined;
    let headerObserver: ResizeObserver | undefined;
    const masthead = document.querySelector('.site-masthead') ?? document.querySelector('header');

    const paint = () => {
      const motion = heroMotion(progress);
      const values: Record<string, string> = {
        '--hero-progress': progress.toFixed(4),
        '--hero-title-y': `${motion.titleY.toFixed(2)}px`,
        '--hero-title-scale': motion.titleScale.toFixed(4),
        '--hero-title-opacity': motion.titleOpacity.toFixed(4),
        '--hero-scene-y': `${motion.sceneY.toFixed(2)}px`,
        '--hero-scene-rotation': `${motion.sceneRotation.toFixed(2)}deg`,
        '--hero-mission-opacity': motion.missionOpacity.toFixed(4),
        '--hero-mission-y': `${motion.missionY.toFixed(2)}px`,
        '--hero-pointer-x': `${(pointerX * 16).toFixed(2)}px`,
        '--hero-pointer-y': `${(pointerY * 10).toFixed(2)}px`,
        '--hero-pointer-far-x': `${(pointerX * -7).toFixed(2)}px`,
        '--hero-pointer-far-y': `${(pointerY * -5).toFixed(2)}px`,
      };
      for (const [key, value] of Object.entries(values)) stage.style.setProperty(key, value);
    };

    const tick = (now: number) => {
      frame = 0;
      if (!active || reduced.matches || !wide.matches || document.hidden) return;
      if (needsMeasure) {
        const rect = track.getBoundingClientRect();
        stageRect = stage.getBoundingClientRect();
        progress = scrollProgress(rect.top, rect.height, stageRect.height, headerOffset);
        needsMeasure = false;
      }
      const delta = previousTime ? now - previousTime : 16;
      previousTime = now;
      pointerX = damp(pointerX, targetX, delta);
      pointerY = damp(pointerY, targetY, delta);
      const settling = Math.abs(pointerX - targetX) + Math.abs(pointerY - targetY) > 0.002;
      if (!settling) {
        pointerX = targetX;
        pointerY = targetY;
      }
      paint();
      if (settling) frame = window.requestAnimationFrame(tick);
    };
    const schedule = () => {
      if (!frame && active && !reduced.matches && wide.matches && !document.hidden) {
        frame = window.requestAnimationFrame(tick);
      }
    };
    const measure = () => {
      needsMeasure = true;
      schedule();
    };
    const measureHeader = () => {
      headerOffset = masthead?.getBoundingClientRect().height ?? 74;
      stage.style.setProperty('--hero-header-offset', `${headerOffset.toFixed(2)}px`);
    };
    const resize = () => {
      measureHeader();
      measure();
    };
    const movePointer = (event: PointerEvent) => {
      if (!pointer.matches || event.pointerType === 'touch' || reduced.matches || !wide.matches) return;
      targetX = clamp((event.clientX - stageRect.left) / stageRect.width * 2 - 1, -1, 1);
      targetY = clamp((event.clientY - stageRect.top) / stageRect.height * 2 - 1, -1, 1);
      schedule();
    };
    const leavePointer = () => {
      targetX = 0;
      targetY = 0;
      schedule();
    };
    const syncPreferences = () => {
      window.cancelAnimationFrame(frame);
      frame = 0;
      previousTime = 0;
      progress = pointerX = pointerY = targetX = targetY = 0;
      stage.classList.toggle('is-animated', !reduced.matches);
      measureHeader();
      paint();
      measure();
    };
    const visibility = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      } else {
        previousTime = 0;
        measure();
      }
    };

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(([entry]) => {
        active = entry.isIntersecting;
        if (active) {
          previousTime = 0;
          measure();
        } else {
          window.cancelAnimationFrame(frame);
          frame = 0;
        }
      }, { rootMargin: '80px 0px' });
      observer.observe(track);
    }
    if (masthead && 'ResizeObserver' in window) {
      headerObserver = new ResizeObserver(resize);
      headerObserver.observe(masthead);
    }
    window.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', resize, { passive: true });
    stage.addEventListener('pointermove', movePointer, { passive: true });
    stage.addEventListener('pointerleave', leavePointer);
    document.addEventListener('visibilitychange', visibility);
    reduced.addEventListener('change', syncPreferences);
    wide.addEventListener('change', syncPreferences);
    pointer.addEventListener('change', leavePointer);
    syncPreferences();

    return () => {
      window.cancelAnimationFrame(frame);
      observer?.disconnect();
      headerObserver?.disconnect();
      window.removeEventListener('scroll', measure);
      window.removeEventListener('resize', resize);
      stage.removeEventListener('pointermove', movePointer);
      stage.removeEventListener('pointerleave', leavePointer);
      document.removeEventListener('visibilitychange', visibility);
      reduced.removeEventListener('change', syncPreferences);
      wide.removeEventListener('change', syncPreferences);
      pointer.removeEventListener('change', leavePointer);
    };
  }, []);

  const navigateToMission = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    onNavigate('#mission', event);
  };

  return (
    <section className="cinematic-hero" ref={trackRef} aria-labelledby="stonebrooke-title">
      <div className="cinematic-hero__stage" ref={stageRef}>
        <div className="cinematic-hero__grid" aria-hidden="true" />
        <div className="cinematic-hero__scene" aria-hidden="true"><OrbitalLinework /></div>

        <div className="cinematic-hero__folio" aria-hidden="true">
          <span>Independent research</span>
          <span><i /> Est. 2026</span>
        </div>

        <div className="cinematic-hero__title-depth">
          <h1 className="cinematic-hero__title" id="stonebrooke-title">
            <span className="cinematic-hero__word-window"><span className="cinematic-hero__word">Stonebrooke</span></span>{' '}
            <span className="cinematic-hero__word-window"><span className="cinematic-hero__word">Institute</span></span>
          </h1>
          <p className="cinematic-hero__tagline mono">
            Independent life-sciences research &middot; Computational biology &middot; Est. 2026
          </p>
        </div>

        <div className="cinematic-hero__mission" aria-hidden="true">
          <span className="cinematic-hero__chapter">02 / Our mission</span>
          <p>To make biological discovery<br className="cinematic-hero__desktop-break" /> trustworthy.</p>
          <span className="cinematic-hero__mission-tail">And to use it to design better medicines.</span>
        </div>

        <div className="cinematic-hero__foot">
          <span className="cinematic-hero__edition" aria-hidden="true">Life sciences<br /><span>In the open. By design.</span></span>
          <a className="cinematic-hero__cue" href="#mission" onClick={navigateToMission}>
            <span>Discover our mission</span>
            <span className="cinematic-hero__cue-icon" aria-hidden="true">
              <svg width="18" height="30" viewBox="0 0 18 30" fill="none" focusable="false"><path d="M9 2V26M3 20L9 26L15 20" /></svg>
            </span>
          </a>
        </div>
        <div className="cinematic-hero__track-line" aria-hidden="true"><span /></div>
      </div>
    </section>
  );
}

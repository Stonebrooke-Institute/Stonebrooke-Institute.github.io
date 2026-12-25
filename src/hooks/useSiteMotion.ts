import { useEffect, useLayoutEffect } from 'react';
import { readingProgress } from '../lib/scrollMath';

// Layout effects do not run during server rendering; using useEffect there
// keeps pre-rendering warning-free while browsers still apply motion before paint.
const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const REVEAL_SELECTORS = [
  '.page-head', '.statement > .label', '.statement .big', '.statement .txt',
  '.statement .note', '.statement .cta', '.goals li', '.checks li',
  '.section .hd', '.section .intro', '.programme', '.cap', '.record',
  '.band .label', '.band .big', '.band .blurb', '.band .num', '.band .link',
  '.contact > h2', '.contact > .intro', '.contact-card', '.programme-entry',
  '.prose > h2', '.prose > p', '.prose > ul:not(.checks)', '.offer',
  '.note > h2', '.note > p', '.faq-item', '.callout', '.topic', '.newpage > .stmt',
].join(',');

/** Progressive enhancement only: the content remains visible without JS or motion support. */
export function useSiteMotion(route: string) {
  useIsomorphicLayoutEffect(() => {
    const root = document.getElementById('content');
    if (!root) return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const elements = Array.from(root.querySelectorAll<HTMLElement>(REVEAL_SELECTORS));
    const animations: Animation[] = [];
    const removers: Array<() => void> = [];
    let observer: IntersectionObserver | undefined;
    let scrollFrame = 0;

    const updateScroll = () => {
      scrollFrame = 0;
      const progress = readingProgress(window.scrollY, document.documentElement.scrollHeight, window.innerHeight);
      document.documentElement.style.setProperty('--reading-progress', String(progress));
      document.documentElement.classList.toggle('is-scrolled', window.scrollY > 36);
    };
    const onScroll = () => {
      if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateScroll);
    };

    const startMotion = () => {
      observer?.disconnect();
      animations.forEach((animation) => animation.cancel());
      animations.length = 0;
      document.documentElement.classList.toggle('motion-ready', !media.matches);
      elements.forEach((element, index) => {
        element.classList.add('scroll-reveal');
        // An already revealing ancestor owns its descendants' entrance.
        const parentReveal = element.parentElement?.closest('.scroll-reveal');
        if (parentReveal) element.classList.add('is-revealed');
        const siblings = element.parentElement ? Array.from(element.parentElement.children) : [];
        const sequence = siblings.indexOf(element);
        element.style.setProperty('--reveal-delay', `${Math.min(Math.max(sequence, 0), 4) * 60}ms`);
        if (media.matches || !('IntersectionObserver' in window)) element.classList.add('is-revealed');
        if (index === 0 && element.matches('.page-head')) element.style.setProperty('--reveal-delay', '0ms');
      });
      if (!media.matches && 'IntersectionObserver' in window) {
        observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              observer?.unobserve(entry.target);
            }
          });
        }, { rootMargin: '0px 0px -28px 0px', threshold: 0.05 });
        elements.filter((element) => !element.classList.contains('is-revealed')).forEach((element) => observer?.observe(element));
        const stage = root.querySelector('.route-stage');
        if (stage && typeof stage.animate === 'function') {
          animations.push(stage.animate([
            { opacity: 0, transform: 'translateY(14px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ], { duration: 650, easing: 'cubic-bezier(.22,1,.36,1)' }));
        }
      }
    };

    root.querySelectorAll<HTMLElement>('.button').forEach((button) => {
      let magneticFrame = 0;
      const move = (event: PointerEvent) => {
        if (media.matches || !finePointer.matches || event.pointerType !== 'mouse') return;
        const rect = button.getBoundingClientRect();
        const x = Math.max(-6, Math.min(6, (event.clientX - rect.left - rect.width / 2) * 0.06));
        const y = Math.max(-5, Math.min(5, (event.clientY - rect.top - rect.height / 2) * 0.08));
        cancelAnimationFrame(magneticFrame);
        magneticFrame = requestAnimationFrame(() => {
          button.style.setProperty('--magnetic-x', `${x}px`);
          button.style.setProperty('--magnetic-y', `${y}px`);
        });
      };
      const reset = () => {
        cancelAnimationFrame(magneticFrame);
        button.style.setProperty('--magnetic-x', '0px');
        button.style.setProperty('--magnetic-y', '0px');
      };
      button.addEventListener('pointermove', move);
      button.addEventListener('pointerleave', reset);
      button.addEventListener('blur', reset);
      removers.push(() => {
        reset();
        button.removeEventListener('pointermove', move);
        button.removeEventListener('pointerleave', reset);
        button.removeEventListener('blur', reset);
      });
    });

    startMotion();
    updateScroll();
    media.addEventListener('change', startMotion);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      observer?.disconnect();
      animations.forEach((animation) => animation.cancel());
      removers.forEach((remove) => remove());
      cancelAnimationFrame(scrollFrame);
      media.removeEventListener('change', startMotion);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [route]);
}

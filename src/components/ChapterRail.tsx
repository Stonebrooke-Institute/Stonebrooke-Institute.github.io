import { useEffect, useState, type MouseEvent } from 'react';
import { activeChapter } from '../lib/scrollMath';

const chapters = [
  { id: 'page-home', label: 'Introduction', target: '/' },
  { id: 'mission', label: 'Our mission', target: '#mission' },
  { id: 'research', label: 'Research', target: '#research' },
  { id: 'publications', label: 'Publications', target: '#publications' },
  { id: 'partnerships', label: 'Partnerships', target: '#partnerships' },
  { id: 'contact', label: 'Connect', target: '#contact' },
];

export function ChapterRail({ onNavigate }: { onNavigate: (target: string, event?: MouseEvent) => void }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const tops = chapters.map((chapter) => document.getElementById(chapter.id)?.getBoundingClientRect().top ?? Infinity);
      setActive(activeChapter(tops, window.innerHeight * 0.4));
    };
    const request = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    update();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
    };
  }, []);
  return (
    <nav className="chapter-rail" aria-label="Research page chapters">
      <span className="chapter-rail__title" aria-hidden="true">Explore</span>
      {chapters.map((chapter, index) => (
        <a key={chapter.id} href={chapter.target} className={index === active ? 'is-active' : ''}
          aria-current={index === active ? 'location' : undefined}
          aria-label={chapter.label} onClick={(event) => onNavigate(chapter.target, event)}>
          <span className="chapter-rail__index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          <span className="chapter-rail__label" aria-hidden="true">{chapter.label}</span>
        </a>
      ))}
    </nav>
  );
}

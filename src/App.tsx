import React, { useCallback, useEffect, useState } from 'react';
import { useSiteMotion } from './hooks/useSiteMotion';
import { ChapterRail } from './components/ChapterRail';
import {
  HASH_ALIASES,
  HOME_ANCHORS,
  PATH_TO_ROUTE,
  ROADMAP_ANCHORS,
  ROUTES,
  ROUTE_TO_PATH,
  type RouteKey,
} from './lib/routes';
import { HomePage } from './pages/HomePage';
import {
  BenchmarksPage,
  CapabilitiesPage,
  DataPage,
  PreprintsPage,
  ProgrammesPage,
  RoadmapPage,
} from './pages/ResearchPages';
import {
  AtlasPage,
  FaqPage,
  InstitutePage,
  JournalPage,
  NotFoundPage,
  PrivacyPage,
  TranslationPage,
} from './pages/InstitutePages';
import { CodeEs004Page, DataEs002Page, DataEs004Page } from './pages/RecordPages';

export interface InitialLocation {
  route: RouteKey;
  anchor: string | null;
}

function resolveLocation(): InitialLocation {
  const hash = window.location.hash.replace(/^#/, '');
  if (hash) {
    if (HASH_ALIASES[hash]) {
      return { route: HASH_ALIASES[hash], anchor: null };
    }
    if (HOME_ANCHORS.has(hash)) {
      return { route: 'home', anchor: hash };
    }
    if (ROADMAP_ANCHORS.has(hash)) {
      return { route: 'roadmap', anchor: hash };
    }
  }

  const normalizedPath = window.location.pathname.replace(/\/+$/, '') || '/';
  const matched = PATH_TO_ROUTE[normalizedPath];
  if (matched) {
    return { route: matched, anchor: null };
  }
  if (window.location.pathname.replace(/\/+$/, '') === '/home') {
    return { route: 'home', anchor: null };
  }
  return { route: '404', anchor: null };
}

export default function App({ initialLocation }: { initialLocation?: InitialLocation } = {}) {
  const [{ route, anchor }, setLocationState] = useState<InitialLocation>(
    () => initialLocation ?? resolveLocation(),
  );

  useSiteMotion(route);

  useEffect(() => {
    const meta = ROUTES[route];
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
    document.querySelector('meta[name="robots"]')?.setAttribute(
      'content',
      route === '404' ? 'noindex, nofollow' : 'index, follow',
    );
    document.querySelector('link[rel="canonical"]')?.setAttribute(
      'href',
      `${window.location.origin}${meta.path}`,
    );
  }, [route]);

  useEffect(() => {
    if (anchor) {
      const target = document.getElementById(anchor);
      if (target) {
        target.scrollIntoView({ block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [route, anchor]);

  useEffect(() => {
    const syncFromBrowser = () => {
      setLocationState(resolveLocation());
    };
    window.addEventListener('popstate', syncFromBrowser);
    window.addEventListener('hashchange', syncFromBrowser);
    return () => {
      window.removeEventListener('popstate', syncFromBrowser);
      window.removeEventListener('hashchange', syncFromBrowser);
    };
  }, []);

  const handleNavigate = useCallback((target: string, e?: React.MouseEvent) => {
    if (e && (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)) return;
    if (e) e.preventDefault();

    if (target.startsWith('#')) {
      const anchorId = target.slice(1);
      if (HASH_ALIASES[anchorId]) {
        const nextRoute = HASH_ALIASES[anchorId];
        window.history.pushState(null, '', ROUTE_TO_PATH[nextRoute]);
        setLocationState({ route: nextRoute, anchor: null });
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        return;
      }
      if (HOME_ANCHORS.has(anchorId)) {
        window.history.pushState(null, '', `/#${anchorId}`);
        setLocationState({ route: 'home', anchor: anchorId });
        if (route === 'home') document.getElementById(anchorId)?.scrollIntoView({ block: 'start' });
        return;
      }
      if (ROADMAP_ANCHORS.has(anchorId)) {
        window.history.pushState(null, '', `/roadmap#${anchorId}`);
        setLocationState({ route: 'roadmap', anchor: anchorId });
        if (route === 'roadmap') document.getElementById(anchorId)?.scrollIntoView({ block: 'start' });
        return;
      }
    }

    const normalized = target.replace(/\/+$/, '') || '/';
    const nextRoute = PATH_TO_ROUTE[normalized] ?? '404';
    window.history.pushState(null, '', normalized);
    setLocationState({ route: nextRoute, anchor: null });
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [route]);

  const isActive = (navRoute: RouteKey) => {
    if (route === navRoute) return true;
    if (route === 'code-ewing-es004' && navRoute === 'preprints') return true;
    if ((route === 'data-ewing-es002' || route === 'data-ewing-es004') && navRoute === 'data') {
      return true;
    }
    return false;
  };

  return (
    <>
      <a
        className="skip"
        href="#content"
        onClick={(e) => {
          e.preventDefault();
          const main = document.getElementById('content');
          main?.focus();
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        }}
      >
        Skip to content
      </a>

      <header className="site-masthead">
        <div className="wrap bar">
          <nav className="nav nav--start" aria-label="Research">
            <a
              href="/"
              aria-current={isActive('home') ? 'page' : undefined}
              onClick={(e) => handleNavigate('/', e)}
            >
              Research
            </a>
            <a
              href="/programmes"
              aria-current={isActive('programmes') ? 'page' : undefined}
              onClick={(e) => handleNavigate('/programmes', e)}
            >
              Programmes
            </a>
            <a
              href="/preprints"
              aria-current={isActive('preprints') ? 'page' : undefined}
              onClick={(e) => handleNavigate('/preprints', e)}
            >
              Publications
            </a>
            <a
              href="/data"
              aria-current={isActive('data') ? 'page' : undefined}
              onClick={(e) => handleNavigate('/data', e)}
            >
              Data
            </a>
          </nav>

          <a className="wordmark" href="/" onClick={(e) => handleNavigate('/', e)}>
            Stonebrooke Institute
          </a>

          <nav className="nav nav--end" aria-label="Institute">
            <a
              href="/capabilities"
              aria-current={isActive('capabilities') ? 'page' : undefined}
              onClick={(e) => handleNavigate('/capabilities', e)}
            >
              Capabilities
            </a>
            <a
              href="/translation"
              aria-current={isActive('translation') ? 'page' : undefined}
              onClick={(e) => handleNavigate('/translation', e)}
            >
              Translation
            </a>
            <a
              href="/institute"
              aria-current={isActive('institute') ? 'page' : undefined}
              onClick={(e) => handleNavigate('/institute', e)}
            >
              Institute
            </a>
          </nav>
        </div>
        <div className="reading-line" aria-hidden="true" />
      </header>

      {route === 'home' && <ChapterRail onNavigate={handleNavigate} />}
      <main id="content" tabIndex={-1}>
        <div key={route} className="route-stage">
        {route === 'home' && <HomePage onNavigate={handleNavigate} />}
        {route === 'programmes' && <ProgrammesPage />}
        {route === 'preprints' && <PreprintsPage onNavigate={handleNavigate} />}
        {route === 'data' && <DataPage onNavigate={handleNavigate} />}
        {route === 'capabilities' && <CapabilitiesPage onNavigate={handleNavigate} />}
        {route === 'benchmarks' && <BenchmarksPage />}
        {route === 'roadmap' && <RoadmapPage onNavigate={handleNavigate} />}
        {route === 'institute' && <InstitutePage />}
        {route === 'translation' && <TranslationPage />}
        {route === 'journal' && <JournalPage />}
        {route === 'faq' && <FaqPage onNavigate={handleNavigate} />}
        {route === 'privacy' && <PrivacyPage />}
        {route === 'atlas' && <AtlasPage />}
        {route === 'data-ewing-es002' && <DataEs002Page onNavigate={handleNavigate} />}
        {route === 'data-ewing-es004' && <DataEs004Page onNavigate={handleNavigate} />}
        {route === 'code-ewing-es004' && <CodeEs004Page onNavigate={handleNavigate} />}
        {route === '404' && <NotFoundPage onNavigate={handleNavigate} />}
        </div>
      </main>

      <footer>
        <div className="wrap foot">
          <div className="foot-brand">
            <a className="wordmark" href="/" onClick={(e) => handleNavigate('/', e)}>
              Stonebrooke Institute
            </a>
            <p>
              Independent research and translation institute for computational biology. United
              States &middot; Est. 2026.
            </p>
            <div className="foot-contact">
              <a href="mailto:research@stonebrookeinstitute.org">
                research@stonebrookeinstitute.org
              </a>
              <a href="mailto:partnerships@stonebrookeinstitute.org">
                partnerships@stonebrookeinstitute.org
              </a>
              <a
                href="https://github.com/Stonebrooke-Institute"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </div>
          </div>

          <nav className="foot-cols" aria-label="Site">
            <div className="foot-col">
              <span className="label">Research</span>
              <a href="/" onClick={(e) => handleNavigate('/', e)}>
                Research
              </a>
              <a href="/programmes" onClick={(e) => handleNavigate('/programmes', e)}>
                Programmes
              </a>
              <a href="/capabilities" onClick={(e) => handleNavigate('/capabilities', e)}>
                Capabilities
              </a>
              <a href="/benchmarks" onClick={(e) => handleNavigate('/benchmarks', e)}>
                Benchmarks
              </a>
              <a href="/roadmap" onClick={(e) => handleNavigate('/roadmap', e)}>
                Open problems
              </a>
            </div>
            <div className="foot-col">
              <span className="label">Publications</span>
              <a href="/preprints" onClick={(e) => handleNavigate('/preprints', e)}>
                Publications
              </a>
              <a href="/data" onClick={(e) => handleNavigate('/data', e)}>
                Data
              </a>
              <a href="/journal" onClick={(e) => handleNavigate('/journal', e)}>
                Journal
              </a>
            </div>
            <div className="foot-col">
              <span className="label">Institute</span>
              <a href="/institute" onClick={(e) => handleNavigate('/institute', e)}>
                Institute
              </a>
              <a href="/translation" onClick={(e) => handleNavigate('/translation', e)}>
                Translation
              </a>
              <a href="/faq" onClick={(e) => handleNavigate('/faq', e)}>
                FAQ
              </a>
              <a href="/privacy" onClick={(e) => handleNavigate('/privacy', e)}>
                Privacy
              </a>
              <a href="/atlas" onClick={(e) => handleNavigate('/atlas', e)}>
                Atlas
              </a>
            </div>
          </nav>

          <div className="foot-legal">
            <span>&copy; 2026 Stonebrooke Institute for Life Sciences</span>
            <span>Independent &middot; United States</span>
          </div>
        </div>
      </footer>
    </>
  );
}

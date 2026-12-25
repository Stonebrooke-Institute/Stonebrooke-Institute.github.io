import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { PRERENDER_ROUTES, ROUTES, type RouteKey } from './lib/routes';

export { PRERENDER_ROUTES, ROUTES };
export type { RouteKey };

export function renderRoute(route: RouteKey): string {
  return renderToString(<App initialLocation={{ route, anchor: null }} />);
}

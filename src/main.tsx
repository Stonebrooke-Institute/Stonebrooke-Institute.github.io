import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './styles.css';
import './motion.css';

const container = document.getElementById('root')!;
const tree = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Production builds are pre-rendered per route; the development server serves
// an empty root. Hydrate pre-rendered markup and mount from scratch otherwise.
if (container.hasChildNodes()) hydrateRoot(container, tree);
else createRoot(container).render(tree);

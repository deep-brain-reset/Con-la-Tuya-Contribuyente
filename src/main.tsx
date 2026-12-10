import {StrictMode} from 'react';
import {createRoot, hydrateRoot} from 'react-dom/client';
import App from './App.tsx';
import {normalizePath} from './seo/routes';
import './index.css';

// Los enlaces viejos usaban rutas hash (/#/mapa). Se reescriben a la ruta real
// (/mapa) antes de montar el router, sin recargar ni sumar entradas al historial.
const legacyHash = window.location.hash;
if (legacyHash.startsWith('#/')) {
  window.history.replaceState(window.history.state, '', legacyHash.slice(1) || '/');
}

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Cada sección indexable llega prerenderizada; se hidrata sólo si el HTML
// corresponde a la ruta actual (p. ej. no en el fallback de rutas desconocidas).
const prerenderedPath = root.dataset.prerendered;
if (prerenderedPath && prerenderedPath === normalizePath(window.location.pathname)) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}

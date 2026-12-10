import React from 'react';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderToString } from 'react-dom/server';
import { prerenderToNodeStream } from 'react-dom/static';
import { MemoryRouter } from 'react-router-dom';
import { AppContent } from '../src/App';
import { INDEXABLE_ROUTES, buildSitemap, resolveSeo } from '../src/seo/routes';

/**
 * Genera un HTML por sección indexable (dist/index.html, dist/mapa.html,
 * dist/mapa-tributario/buscador.html, …) con su título, descripción y canonical
 * propios, más dist/sitemap.xml. Se renderizan los mismos componentes que usa
 * el navegador, que luego hidrata la página.
 *
 * Las vistas que necesitan el navegador para renderizar (Leaflet) se emiten con
 * el marco común (navegación, pie e índice de secciones) y el cliente las
 * renderiza al cargar.
 */
const CLIENT_ONLY_PATHS = new Set(['/mapa']);

const distDir = new URL('../dist/', import.meta.url);
const template = await readFile(new URL('index.html', distDir), 'utf8');
const placeholder = '<div id="root"></div>';
if (!template.includes(placeholder)) throw new Error('Missing root placeholder; run vite build first.');

const escapeAttr = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escapeText = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function replaceOnce(html: string, pattern: RegExp, replacement: string, label: string) {
  if (!pattern.test(html)) throw new Error(`Template is missing ${label}`);
  return html.replace(pattern, replacement);
}

function applyHead(html: string, path: string) {
  const seo = resolveSeo(path);
  const title = escapeAttr(seo.title);
  const description = escapeAttr(seo.description);
  const url = escapeAttr(seo.canonicalUrl);
  html = replaceOnce(html, /<title>[\s\S]*?<\/title>/, `<title>${escapeText(seo.title)}</title>`, '<title>');
  html = replaceOnce(html, /<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${description}" />`, 'meta description');
  html = replaceOnce(html, /<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />`, 'canonical');
  html = replaceOnce(html, /<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${url}" />`, 'og:url');
  html = replaceOnce(html, /<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${title}" />`, 'og:title');
  html = replaceOnce(html, /<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${description}" />`, 'og:description');
  html = replaceOnce(html, /<meta name="twitter:title" content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${title}" />`, 'twitter:title');
  html = replaceOnce(html, /<meta name="twitter:description" content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${description}" />`, 'twitter:description');
  return html;
}

async function renderComplete(path: string): Promise<string> {
  // prerenderToNodeStream espera a que se resuelvan las vistas lazy.
  const errors: unknown[] = [];
  const { prelude } = await prerenderToNodeStream(
    <MemoryRouter initialEntries={[path]}><AppContent /></MemoryRouter>,
    {
      // Sin esto React 19.2 deja las secciones grandes ocultas y las inserta con un
      // script; con un límite infinito el contenido queda inline en el HTML.
      progressiveChunkSize: Number.MAX_SAFE_INTEGER,
      onError(error) { errors.push(error); },
    },
  );
  let markup = '';
  for await (const chunk of prelude) markup += chunk.toString();
  if (errors.length) throw new Error(`Prerender of ${path} failed: ${String(errors[0])}`, { cause: errors[0] });
  return markup;
}

function renderShell(path: string): string {
  // renderToString no espera las vistas lazy: deja el fallback de Suspense.
  return renderToString(<MemoryRouter initialEntries={[path]}><AppContent /></MemoryRouter>);
}

function outputFile(path: string) {
  return new URL(path === '/' ? 'index.html' : `.${path}.html`, distDir);
}

const written: string[] = [];
for (const route of INDEXABLE_ROUTES) {
  const clientOnly = CLIENT_ONLY_PATHS.has(route.path);
  const markup = clientOnly ? renderShell(route.path) : await renderComplete(route.path);

  if (!markup.includes('Todas las secciones')) {
    throw new Error(`Prerender of ${route.path} is missing the site frame.`);
  }
  if (!clientOnly && (markup.includes('Cargando sección…') || !markup.includes('<h1') && !markup.includes('<h2'))) {
    throw new Error(`Prerender of ${route.path} did not produce the section content.`);
  }
  if (route.path === '/' && !markup.includes('landing-view')) {
    throw new Error('Home prerender did not produce the landing content.');
  }

  const rootAttr = clientOnly ? '' : ` data-prerendered="${escapeAttr(route.path)}"`;
  const html = applyHead(template, route.path).replace(placeholder, `<div id="root"${rootAttr}>${markup}</div>`);
  const file = outputFile(route.path);
  await mkdir(dirname(fileURLToPath(file)), { recursive: true });
  await writeFile(file, html);
  written.push(route.path);
}

// El bundle de Express (npm start) no debe publicarse como archivo estático en Cloudflare.
await writeFile(new URL('.assetsignore', distDir), 'server.cjs\nserver.cjs.map\n');

const lastmod = new Date().toISOString().slice(0, 10);
await writeFile(new URL('sitemap.xml', distDir), buildSitemap(lastmod));

console.log(`Prerendered ${written.length} sections and dist/sitemap.xml (${CLIENT_ONLY_PATHS.size} client-only frame).`);

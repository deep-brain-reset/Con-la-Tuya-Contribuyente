# Con La Tuya Contribuyente

CivicTech / GovTech web platform focused on making public spending and political information easier to explore, understand, and audit through an interactive digital experience.

## Overview

Con La Tuya Contribuyente is an end-to-end web product that combines structured public-information interfaces, interactive maps, dashboards and data visualisation. The project was built as a practical product rather than a static frontend exercise, with emphasis on navigation, information architecture, responsive UI and extensible application structure.

## Tech Stack

- React 19
- TypeScript
- Node.js / Express
- Vite
- React Router
- Leaflet + React-Leaflet
- Recharts
- Tailwind CSS
- Motion
- REST-oriented application architecture
- Google Gemini integration capability

## Key Product Areas

- Interactive geographic exploration with Leaflet
- Data dashboards and visualisation with Recharts
- Responsive React interface
- Client-side routing and structured navigation
- Node/Express server layer
- AI-ready architecture using Google Gemini
- Component-based TypeScript codebase

## Development Approach

This project was developed using an AI-assisted engineering workflow. AI coding tools are used as development accelerators for implementation, debugging, refactoring and iteration, while product definition, architecture decisions, integration, testing and final output remain under human direction and review.

The objective of this workflow is not simply code generation: it is rapid product iteration while maintaining ownership of the complete application lifecycle.

## Local Development

### Prerequisites

- Node.js
- npm

### Setup

```bash
npm install
```

Create a local environment file from `.env.example` and configure only the services required for your environment.

```bash
npm run dev
```

Type checking:

```bash
npm run lint
```

Production build:

```bash
npm run build
```

## Security

Runtime credentials and local environment files are intentionally excluded from version control. `.env.example` contains placeholders only and must never contain production credentials.

## Portfolio

Created by Marcelo Julián Simeoni / Deep Brain Reset.

Portfolio: https://deepbrainreset.com

This repository is presented as a technical portfolio project demonstrating AI-assisted full-stack product development, React/TypeScript application architecture, interactive mapping and data visualisation.

## SEO, routes and prerendering

Every section has its own path (`/tributos`, `/mapa-tributario/buscador`, …)
served by `BrowserRouter`. Old hash links (`/#/tributos`) are rewritten to the
real path in the browser before the app mounts, so existing bookmarks keep
working.

`src/seo/routes.ts` is the single list of indexable sections with their title,
description and canonical URL. The build (`scripts/prerender.tsx`) uses it to:

- render each section from the same React components the browser uses into
  `dist/<path>.html` (for example `dist/mapa-tributario/buscador.html`), with its
  own `<title>`, description, canonical, Open Graph and Twitter tags;
- write `dist/sitemap.xml` with every indexable section.

The browser hydrates the prerendered HTML. `/mapa` is the exception: Leaflet
needs a browser, so its HTML carries the page frame and metadata, and the map
renders on load. `/expedientes` and `/consultas` redirect (301) to
`/observatorio` and `/contribucion`; `/admin/*` is marked `noindex`.

Production runs as a Cloudflare Worker with static assets (`wrangler.jsonc`):
it serves `dist/<path>.html` for `/<path>`, falls back to `index.html` for other
client routes, and the `previews` block lets pull requests build a preview with
`wrangler preview`. The build writes `dist/.assetsignore` so the Express bundle
is not published. `server.ts` (`npm start`) does the same for self-hosting and
also redirects trailing slashes and the aliases above with 301.

To add a section, add its `<Route>` in `src/App.tsx` and its entry in
`src/seo/routes.ts`; the build fails if a section renders without content.
This makes content available to crawlers; it does not guarantee indexing,
ranking or inclusion in AI answers.

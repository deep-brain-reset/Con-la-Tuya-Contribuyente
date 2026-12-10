/**
 * Metadatos SEO por sección. Es la única fuente para:
 *  - los <title>/<meta> que el cliente actualiza al navegar (App.tsx),
 *  - las páginas HTML prerenderizadas en el build (scripts/prerender.tsx),
 *  - el sitemap.xml generado en el build.
 */

export const SITE_URL = 'https://conlatuyacontribuyente.com';
export const SITE_NAME = 'Con La Tuya, Contribuyente';

export interface RouteSeo {
  /** Ruta canónica, sin barra final (salvo la portada). */
  path: string;
  title: string;
  description: string;
  /** Nombre corto para el índice de secciones del pie de página. */
  label: string;
  /** Prioridad orientativa para sitemap.xml. */
  priority?: number;
}

const suffix = ` | ${SITE_NAME}`;

export const HOME_SEO: RouteSeo = {
  path: '/',
  title: `Impuestos y gasto público en Argentina${suffix}`,
  description:
    'Observatorio histórico, fiscal y político de Argentina (1946–actualidad): recaudación, impuestos, presupuestos, gastos, votaciones nominales, declaraciones públicas y auditoría ciudadana.',
  label: 'Inicio',
  priority: 1,
};

/** Secciones indexables, en el orden en que aparecen en el sitemap. */
export const INDEXABLE_ROUTES: RouteSeo[] = [
  HOME_SEO,
  {
    path: '/observatorio',
    title: `Observatorio Histórico (1946–2026)${suffix}`,
    description: 'Línea temporal fiscal y política 1946–2026, regímenes monetarios históricos y expedientes interactivos auditados con fuentes primarias.',
    label: 'Observatorio histórico',
    priority: 0.9,
  },
  {
    path: '/archivo-historico',
    title: `Archivo Histórico, Hemeroteca y Contexto Social (1946–2026)${suffix}`,
    description: 'Línea de tiempo histórica unificada (1946–2026), portadas de diarios de época (Hemeroteca BNMM), matriz Antes decía → Después dijo → Después hizo y repositorio de evidencia independiente de URL.',
    label: 'Archivo histórico',
  },
  {
    path: '/declaraciones',
    title: `Archivo de Declaraciones y Comparador${suffix}`,
    description: 'Comparador contextual de declaraciones históricas de funcionarios públicos argentinos contrastadas con leyes, decretos y votaciones nominales.',
    label: 'Declaraciones',
  },
  {
    path: '/congruencia',
    title: `Blog de Congruencia: Archivo TV/YouTube vs. Votos y Actos${suffix}`,
    description: 'Escrutinio multipartidario diario de archivos televisivos y de YouTube (TN, LN+, C5N, Diputados TV, Senado TV) frente a votos nominales, firmas y críticas cruzadas.',
    label: 'Blog de congruencia',
  },
  {
    path: '/auditorias',
    title: `Auditorías Temáticas Sectoriales${suffix}`,
    description: 'Auditorías sectoriales de jubilaciones (SIPA), universidades nacionales, ciencia y CONICET, educación, salud, subsidios y contrataciones públicas.',
    label: 'Auditorías sectoriales',
  },
  {
    path: '/evidencia-vs-relato',
    title: `Relato Mediático vs. Proceso Administrativo y Evidencia${suffix}`,
    description: 'Contraste diario independiente entre narrativas instaladas en medios o discursos políticos y el proceso legal, contable y administrativo real del Estado argentino.',
    label: 'Evidencia vs. relato',
  },
  {
    path: '/mapa',
    title: `Mapa Nacional${suffix}`,
    description: 'Mapa interactivo de las 24 jurisdicciones provinciales, localidades censales y municipios con geometrías oficiales IGN/Georef.',
    label: 'Mapa nacional',
    priority: 0.9,
  },
  {
    path: '/tributos',
    title: `Registro Tributario${suffix}`,
    description: 'Registro auditado de impuestos nacionales, provinciales y tasas municipales con norma de creación y enlaces oficiales.',
    label: 'Registro tributario',
    priority: 0.9,
  },
  {
    path: '/inflacion',
    title: `Inflación Histórica${suffix}`,
    description: 'Serie histórica de inflación en Argentina desde 1983 hasta la actualidad con fuentes del INDEC y BCRA.',
    label: 'Inflación histórica',
  },
  {
    path: '/responsabilidad-politica',
    title: `Responsabilidad Política${suffix}`,
    description: 'Trazabilidad parlamentaria y ejecutiva: quién propuso, quién votó nominalmente y quién promulgó cada reforma fiscal y previsional.',
    label: 'Responsabilidad política',
  },
  {
    path: '/calculadora',
    title: `Calculadora de Presión Fiscal${suffix}`,
    description: 'Simulador de carga tributaria directa, previsional e indirecta sobre el ingreso mensual con referencias normativas verificadas.',
    label: 'Calculadora fiscal',
    priority: 0.9,
  },
  {
    path: '/simulador',
    title: `Simulador de Precio Final y Boletas${suffix}`,
    description: 'Desglose de impuestos nacionales, provinciales y tasas municipales contenidos en bienes de consumo y boletas de servicios en Argentina.',
    label: 'Simulador de precios',
  },
  {
    path: '/boletas-y-subsidios',
    title: `Impuestos en Luz, Gas, Agua y ABL${suffix}`,
    description: 'Casos documentados de tributos en servicios públicos, fuentes oficiales y criterios para distinguir acumulación económica, cobros duplicados e ilegalidad.',
    label: 'Impuestos en servicios',
    priority: 0.9,
  },
  {
    path: '/politicos',
    title: `Registro Político y Patrimonial${suffix}`,
    description: 'Fichas de autoridades ejecutivas y legislativas de las 24 jurisdicciones con fuentes oficiales, patrimonio y acciones fiscales.',
    label: 'Registro político',
  },
  {
    path: '/partidos',
    title: `Integridad Partidaria desde 1983${suffix}`,
    description: 'Registro de partidos y coaliciones políticas desde 1983 con resoluciones judiciales firmes y cobertura metodológica.',
    label: 'Integridad partidaria',
  },
  {
    path: '/mapa-tributario',
    title: `Mapa Tributario${suffix}`,
    description: 'Explorador del mapa tributario argentino por jurisdicción, normas legales, alícuotas y trazabilidad política verificada.',
    label: 'Mapa tributario',
    priority: 0.9,
  },
  {
    path: '/mapa-tributario/buscador',
    title: `Buscador de Tributos · Mapa Tributario${suffix}`,
    description: 'Buscador de impuestos, tasas y contribuciones de Argentina por nombre, nivel de gobierno, jurisdicción y norma legal.',
    label: 'Buscador de tributos',
  },
  {
    path: '/mapa-tributario/jurisdicciones',
    title: `Tributos por Jurisdicción · Mapa Tributario${suffix}`,
    description: 'Comparación de tributos nacionales, provinciales y municipales por jurisdicción argentina con normas y alícuotas verificadas.',
    label: 'Tributos por jurisdicción',
  },
  {
    path: '/mapa-tributario/responsabilidad-politica',
    title: `Responsabilidad Política por Tributo · Mapa Tributario${suffix}`,
    description: 'Responsabilidad política documentada sobre tributos argentinos: normas, votaciones nominales y fuentes oficiales, sin imputaciones judiciales.',
    label: 'Responsabilidad por tributo',
  },
  {
    path: '/mapa-tributario/fuentes',
    title: `Fuentes Oficiales · Mapa Tributario${suffix}`,
    description: 'Fuentes oficiales, normas y repositorios usados para construir el mapa tributario argentino.',
    label: 'Fuentes del mapa tributario',
  },
  {
    path: '/mapa-tributario/metodologia',
    title: `Metodología · Mapa Tributario${suffix}`,
    description: 'Criterios de clasificación, verificación y actualización del mapa tributario argentino.',
    label: 'Metodología del mapa tributario',
  },
  {
    path: '/pauta-publicitaria',
    title: `Pauta Publicitaria Estatal${suffix}`,
    description: 'Registro documental de publicidad oficial por organismo, medio, proveedor y beneficiario comprobado.',
    label: 'Pauta publicitaria',
  },
  {
    path: '/gasto',
    title: `Gasto Público${suffix}`,
    description: 'Análisis de presupuesto aprobado vs. gasto ejecutado por jurisdicción, finalidad, compras públicas COMPR.AR y publicidad oficial.',
    label: 'Gasto público',
    priority: 0.9,
  },
  {
    path: '/transparencia',
    title: `Transparencia del Estado${suffix}`,
    description: 'Índice de disponibilidad documental verificada en Nación, las 23 provincias, CABA y municipios.',
    label: 'Transparencia del Estado',
  },
  {
    path: '/metodologia',
    title: `Metodología${suffix}`,
    description: 'Manual de neutralidad partidaria, niveles de evidencia, taxonomía epistémica y reglas de verificación documental.',
    label: 'Metodología',
  },
  {
    path: '/contribucion',
    title: `Consultas Ciudadanas y Gobernanza${suffix}`,
    description: 'Generador de solicitudes de acceso a la información pública (Ley 27.275), propuestas de evidencia y bitácora pública de correcciones.',
    label: 'Consultas Ley 27.275',
  },
  {
    path: '/donacion',
    title: `Sostener la Plataforma${suffix}`,
    description: 'Información para colaborar con el mantenimiento de servidores y preservación documental de Con La Tuya, Contribuyente.',
    label: 'Donaciones',
  },
];

/** Rutas que muestran el mismo contenido que otra y apuntan a ella como canónica. */
export const ROUTE_ALIASES: Record<string, string> = {
  '/expedientes': '/observatorio',
  '/consultas': '/contribucion',
};

/** Rutas que existen pero no deben indexarse. */
const NOINDEX_PREFIXES = ['/admin/'];

const byPath = new Map(INDEXABLE_ROUTES.map(route => [route.path, route]));

export function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

export interface ResolvedSeo {
  title: string;
  description: string;
  canonicalUrl: string;
  noindex: boolean;
}

export function canonicalUrl(path: string): string {
  return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}

/** Devuelve título, descripción y URL canónica para cualquier ruta de la app. */
export function resolveSeo(pathname: string): ResolvedSeo {
  const path = normalizePath(pathname);
  const canonicalPath = ROUTE_ALIASES[path] ?? path;
  const noindex = NOINDEX_PREFIXES.some(prefix => path.startsWith(prefix));

  let route = byPath.get(canonicalPath);
  if (!route && canonicalPath.startsWith('/mapa-tributario/')) {
    // Fichas individuales (/mapa-tributario/tributo/:id) y otras subrutas.
    route = byPath.get('/mapa-tributario');
    return {
      title: route!.title,
      description: route!.description,
      canonicalUrl: canonicalUrl(canonicalPath),
      noindex,
    };
  }
  if (!route) route = HOME_SEO;
  return {
    title: route.title,
    description: route.description,
    canonicalUrl: canonicalUrl(route.path),
    noindex,
  };
}

export function buildSitemap(lastmod: string): string {
  const urls = INDEXABLE_ROUTES.map(route => [
    '  <url>',
    `    <loc>${canonicalUrl(route.path)}</loc>`,
    `    <lastmod>${lastmod}</lastmod>`,
    `    <priority>${(route.priority ?? 0.7).toFixed(1)}</priority>`,
    '  </url>',
  ].join('\n'));
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

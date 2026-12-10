/**
 * Matriz de conciliación de autoridades y fuentes fiscales (issue #4, ciclo 10/12/2026).
 *
 * Reglas:
 * - `checkedAt` es la fecha en que la plataforma consultó la fuente; `sourceDate` es la fecha
 *   del documento o de la copia consultada.
 * - «not_found» nunca equivale a «no publicado»: sólo `not_published_confirmed` lo afirma, y exige
 *   una búsqueda documentada en la jurisdicción.
 * - El partido de cada autoridad queda pendiente de verificación con documento primario
 *   (acta de proclamación / resultado oficial). No se marca como verificado.
 */
import { EXECUTIVE_AUTHORITIES_2026 } from './autoridadesEjecutivas2026';
import { TransparencyStatus } from './transparenciaEstado';

const CHECKED = '2026-12-10';

/** official_named: fuente oficial que nombra explícitamente al titular y su cargo.
 *  official_secondary: gacetilla oficial de otra jurisdicción que lo nombra como titular.
 *  confirmed_press: nota periodística leída que lo nombra como titular en ejercicio.
 *  not_contradicted: sólo títulos de búsqueda recientes; no se leyó una fuente que lo confirme.
 *  changed: el titular cambió y el registro se actualizó en este ciclo (fuente periodística). */
export type AuthorityEvidence = 'official_named' | 'official_secondary' | 'confirmed_press' | 'not_contradicted' | 'changed';

export interface AuthorityReconciliation {
  jurisdictionId: string;
  holder: string;
  evidence: AuthorityEvidence;
  sourceUrl: string;
  sourceDate: string;
  checkedAt: string;
  partyStatus?: 'pending_primary';
  note: string;
}

export const EXECUTIVE_AUTHORITY_RECONCILIATION: AuthorityReconciliation[] = EXECUTIVE_AUTHORITIES_2026.map(item => ({
  jurisdictionId: item.id,
  holder: item.name,
  evidence: 'official_named',
  sourceUrl: item.roleSource.url,
  sourceDate: item.roleSource.verifiedAt,
  checkedAt: CHECKED,
  partyStatus: 'pending_primary',
  note: item.roleSource.label
}));

export const MUNICIPAL_AUTHORITY_RECONCILIATION: AuthorityReconciliation[] = [
  { jurisdictionId: 'la_matanza', holder: 'Fernando Espinoza', evidence: 'confirmed_press', sourceUrl: 'https://semanarionuestragente.com/24/10/2026/181361/', sourceDate: '2026-10-24', checkedAt: CHECKED, partyStatus: 'pending_primary', note: 'Nombrado como intendente en ejercicio (prensa, 24/10/2026) y en encuesta de Perfil (20/05/2026).' },
  { jurisdictionId: 'vicente_lopez', holder: 'Soledad Martínez', evidence: 'confirmed_press', sourceUrl: 'https://semanarionuestragente.com/24/10/2026/181361/', sourceDate: '2026-10-24', checkedAt: CHECKED, partyStatus: 'pending_primary', note: 'En ejercicio tras la salida de Jorge Macri (2021). La nota la ubica en la «zona gris» sobre habilitación para reelección; no afecta su titularidad actual.' },
  { jurisdictionId: 'san_isidro', holder: 'Ramón Lanús', evidence: 'not_contradicted', sourceUrl: 'https://www.letrap.com.ar/conurbano/san-isidro-ramon-lanus-enfrenta-reclamos-su-gestion-y-crece-la-disputa-la-intendencia-n5427774', sourceDate: '2026-12-10', checkedAt: CHECKED, partyStatus: 'pending_primary', note: 'Sólo títulos de búsqueda de 2026 lo refieren como intendente; no se leyó una fuente primaria.' },
  { jurisdictionId: 'san_fernando', holder: 'Juan Andreotti', evidence: 'not_contradicted', sourceUrl: 'https://www.letrap.com.ar/politica/sergio-massa-lo-empuja-la-carrera-la-gobernacion-pero-andreotti-no-se-mueve-san-fernando-n5424565', sourceDate: '2026-12-10', checkedAt: CHECKED, partyStatus: 'pending_primary', note: 'Sólo títulos de búsqueda de 2026; sin fuente primaria leída.' },
  { jurisdictionId: 'tigre', holder: 'Julio Zamora', evidence: 'confirmed_press', sourceUrl: 'https://semanarionuestragente.com/24/10/2026/181361/', sourceDate: '2026-10-24', checkedAt: CHECKED, partyStatus: 'pending_primary', note: 'Nombrado como intendente en ejercicio (prensa, 24/10/2026).' },
  { jurisdictionId: 'pilar', holder: 'Federico Achával', evidence: 'confirmed_press', sourceUrl: 'https://semanarionuestragente.com/24/10/2026/181361/', sourceDate: '2026-10-24', checkedAt: CHECKED, partyStatus: 'pending_primary', note: 'Nombrado en prensa 24/10/2026 y 20/05/2026.' },
  { jurisdictionId: 'san_martin', holder: 'Fernando Moreira', evidence: 'confirmed_press', sourceUrl: 'https://www.perfil.com/noticias/politica/encuesta-de-intendentes-mendez-nardini-y-otermin-lideran-la-imagen-en-el-gba-mientras-crece-la-crisis-de-conocimiento-en-jose-c-paz-y-qui.phtml', sourceDate: '2026-05-20', checkedAt: CHECKED, partyStatus: 'pending_primary', note: 'Nombrado en encuesta de Perfil (20/05/2026); asumió como interino por la salida de Gabriel Katopodis.' },
  { jurisdictionId: 'avellaneda', holder: 'Magdalena Sierra', evidence: 'changed', sourceUrl: 'https://www.perfil.com/noticias/politica/magdalena-sierra-asumio-como-intendenta-tras-la-renuncia-de-jorge-ferraresi.phtml', sourceDate: '2026-07-03', checkedAt: CHECKED, partyStatus: 'pending_primary', note: 'CAMBIO: asumió el 03/07/2026 tras la renuncia de Jorge Ferraresi. Falta decreto u acta del Concejo.' },
  { jurisdictionId: 'lanus', holder: 'Julián Álvarez', evidence: 'confirmed_press', sourceUrl: 'https://www.perfil.com/noticias/politica/encuesta-de-intendentes-mendez-nardini-y-otermin-lideran-la-imagen-en-el-gba-mientras-crece-la-crisis-de-conocimiento-en-jose-c-paz-y-qui.phtml', sourceDate: '2026-05-20', checkedAt: CHECKED, partyStatus: 'pending_primary', note: 'Nombrado en encuesta de Perfil (20/05/2026).' },
  { jurisdictionId: 'quilmes', holder: 'Eva Mieri', evidence: 'changed', sourceUrl: 'https://www.letrap.com.ar/politica/sucesiones-buenos-aires-quienes-reemplazan-los-intendentes-que-asumieron-cargos-legislativos-n5420690', sourceDate: '2025-12-09', checkedAt: CHECKED, partyStatus: 'pending_primary', note: 'CAMBIO: en ejercicio desde el 10/12/2025 por licencia de Mayra Mendoza (diputada provincial). Confirmado también por Perfil (20/05/2026) y prensa del 24/10/2026.' },
  { jurisdictionId: 'lomas_de_zamora', holder: 'Federico Otermín', evidence: 'confirmed_press', sourceUrl: 'https://www.perfil.com/noticias/politica/encuesta-de-intendentes-mendez-nardini-y-otermin-lideran-la-imagen-en-el-gba-mientras-crece-la-crisis-de-conocimiento-en-jose-c-paz-y-qui.phtml', sourceDate: '2026-05-20', checkedAt: CHECKED, partyStatus: 'pending_primary', note: 'Nombrado en encuesta de Perfil (20/05/2026).' },
  { jurisdictionId: 'almirante_brown', holder: 'Juan José Fabiani', evidence: 'changed', sourceUrl: 'https://www.letrap.com.ar/politica/sucesiones-buenos-aires-quienes-reemplazan-los-intendentes-que-asumieron-cargos-legislativos-n5420690', sourceDate: '2025-12-09', checkedAt: CHECKED, partyStatus: 'pending_primary', note: 'CAMBIO: en ejercicio desde el 10/12/2025; Mariano Cascallares asumió como diputado provincial. Confirmado por Perfil (20/05/2026).' },
  { jurisdictionId: 'berazategui', holder: 'Carlos Balor', evidence: 'confirmed_press', sourceUrl: 'https://www.perfil.com/noticias/politica/encuesta-de-intendentes-mendez-nardini-y-otermin-lideran-la-imagen-en-el-gba-mientras-crece-la-crisis-de-conocimiento-en-jose-c-paz-y-qui.phtml', sourceDate: '2026-05-20', checkedAt: CHECKED, partyStatus: 'pending_primary', note: 'Sucedió a Juan José Mussi, fallecido el 24/11/2025.' },
  { jurisdictionId: 'florencio_varela', holder: 'Andrés Watson', evidence: 'confirmed_press', sourceUrl: 'https://semanarionuestragente.com/24/10/2026/181361/', sourceDate: '2026-10-24', checkedAt: CHECKED, partyStatus: 'pending_primary', note: 'Nombrado en prensa 24/10/2026.' },
  { jurisdictionId: 'moron', holder: 'Lucas Ghi', evidence: 'confirmed_press', sourceUrl: 'https://semanarionuestragente.com/24/10/2026/181361/', sourceDate: '2026-10-24', checkedAt: CHECKED, partyStatus: 'pending_primary', note: 'Nombrado en prensa 24/10/2026.' },
  { jurisdictionId: 'tres_de_febrero', holder: 'Rodrigo Aybar', evidence: 'confirmed_press', sourceUrl: 'https://www.letrap.com.ar/politica/sucesiones-buenos-aires-quienes-reemplazan-los-intendentes-que-asumieron-cargos-legislativos-n5420690', sourceDate: '2025-12-09', checkedAt: CHECKED, partyStatus: 'pending_primary', note: 'En ejercicio desde el 10/12/2025 por la salida de Diego Valenzuela al Senado bonaerense; reconfirmado en prensa 24/10/2026.' },
  { jurisdictionId: 'ituzingo', holder: 'Pablo Descalzo', evidence: 'not_contradicted', sourceUrl: 'https://www.letrap.com.ar/politica/buenos-aires-problemas-gestion-y-un-peronismo-dividido-pablo-descalzo-va-la-reeleccion-n5427649', sourceDate: '2026-12-10', checkedAt: CHECKED, partyStatus: 'pending_primary', note: 'Sólo títulos de búsqueda de 2026; sin fuente primaria leída.' },
  { jurisdictionId: 'hurlingham', holder: 'Damián Selci', evidence: 'official_secondary', sourceUrl: 'https://gba.gob.ar/transporte/noticias/marinucci_y_selci_entregaron_200_nuevos_pases_libres_multimodales', sourceDate: '2026-10-31', checkedAt: CHECKED, partyStatus: 'pending_primary', note: 'Gacetilla oficial de la Provincia (31/10/2026): «el intendente de Hurlingham, Damián Selci». Una nota de prensa del 24/10/2026 menciona a Juan Zabaleta en un listado ambiguo; se prioriza la gacetilla oficial.' },
  { jurisdictionId: 'merlo', holder: 'Gustavo Menéndez', evidence: 'confirmed_press', sourceUrl: 'https://semanarionuestragente.com/24/10/2026/181361/', sourceDate: '2026-10-24', checkedAt: CHECKED, partyStatus: 'pending_primary', note: 'Nombrado en prensa 24/10/2026 y 20/05/2026.' },
  { jurisdictionId: 'moreno', holder: 'Mariel Fernández', evidence: 'not_contradicted', sourceUrl: 'https://www.infobae.com/politica/2026/08/06/mariel-fernandez-si-kicillof-quiere-gobernar-la-argentina-tiene-que-hablar-con-cristina/', sourceDate: '2026-08-06', checkedAt: CHECKED, partyStatus: 'pending_primary', note: 'Sólo títulos de búsqueda de 2026; sin fuente primaria leída.' },
  { jurisdictionId: 'san_miguel', holder: 'Jaime Méndez', evidence: 'confirmed_press', sourceUrl: 'https://www.perfil.com/noticias/politica/encuesta-de-intendentes-mendez-nardini-y-otermin-lideran-la-imagen-en-el-gba-mientras-crece-la-crisis-de-conocimiento-en-jose-c-paz-y-qui.phtml', sourceDate: '2026-05-20', checkedAt: CHECKED, partyStatus: 'pending_primary', note: 'Nombrado en Perfil (20/05/2026) y prensa 24/10/2026.' },
  { jurisdictionId: 'jose_c_paz', holder: 'Lorena Espina', evidence: 'changed', sourceUrl: 'https://www.letrap.com.ar/politica/sucesiones-buenos-aires-quienes-reemplazan-los-intendentes-que-asumieron-cargos-legislativos-n5420690', sourceDate: '2025-12-09', checkedAt: CHECKED, partyStatus: 'pending_primary', note: 'CAMBIO: en ejercicio desde el 10/12/2025; Mario Ishii asumió como senador provincial. Confirmado por Perfil (20/05/2026).' },
  { jurisdictionId: 'malvinas_argentinas', holder: 'Leonardo Nardini', evidence: 'confirmed_press', sourceUrl: 'https://www.perfil.com/noticias/politica/encuesta-de-intendentes-mendez-nardini-y-otermin-lideran-la-imagen-en-el-gba-mientras-crece-la-crisis-de-conocimiento-en-jose-c-paz-y-qui.phtml', sourceDate: '2026-05-20', checkedAt: CHECKED, partyStatus: 'pending_primary', note: 'Nombrado en Perfil (20/05/2026) y prensa 24/10/2026.' },
  { jurisdictionId: 'la_plata', holder: 'Julio Alak', evidence: 'confirmed_press', sourceUrl: 'https://semanarionuestragente.com/24/10/2026/181361/', sourceDate: '2026-10-24', checkedAt: CHECKED, partyStatus: 'pending_primary', note: 'Nombrado en prensa 24/10/2026.' },
  { jurisdictionId: 'mar_del_plata', holder: 'Guillermo Montenegro', evidence: 'changed', sourceUrl: 'https://www.lacapitalmdp.com/en-su-vuelta-a-la-intendencia-montenegro-brindara-una-conferencia-de-prensa/', sourceDate: '2026-10-07', checkedAt: CHECKED, partyStatus: 'pending_primary', note: 'Reasumió el 07/10/2026 tras diez meses como senador bonaerense; Agustín Neme fue interino. Se corrige el partido cargado (PRO): la prensa lo identifica con La Libertad Avanza; queda sin verificar con documento primario.' },
  { jurisdictionId: 'bahia_blanca', holder: 'Federico Susbielles', evidence: 'not_contradicted', sourceUrl: 'https://infosexta.com.ar/2026/08/07/susbielles-pidio-licencia-una-semana-y-tiene-reemplazo/', sourceDate: '2026-08-07', checkedAt: CHECKED, partyStatus: 'pending_primary', note: 'Licencia de una semana en agosto de 2026; sin indicios de cambio de titular.' },
  { jurisdictionId: 'tandil', holder: 'Miguel Lunghi', evidence: 'confirmed_press', sourceUrl: 'https://semanarionuestragente.com/24/10/2026/181361/', sourceDate: '2026-10-24', checkedAt: CHECKED, partyStatus: 'pending_primary', note: 'Nombrado en prensa 24/10/2026.' },
  { jurisdictionId: 'san_nicolas', holder: 'Santiago Passaglia', evidence: 'not_contradicted', sourceUrl: 'https://www.lacapitalmdp.com/santiago-passaglia-la-provincia-es-una-catastrofe-y-nacion-esta-ausente/', sourceDate: '2026-12-10', checkedAt: CHECKED, partyStatus: 'pending_primary', note: 'Sólo títulos de búsqueda; sin fuente primaria leída.' },
  { jurisdictionId: 'junin', holder: 'Juan Fiorini', evidence: 'confirmed_press', sourceUrl: 'https://semanarionuestragente.com/24/10/2026/181361/', sourceDate: '2026-10-24', checkedAt: CHECKED, partyStatus: 'pending_primary', note: 'En ejercicio desde el 10/12/2025 por licencia de Pablo Petrecca (senador provincial).' },
  { jurisdictionId: 'rosario', holder: 'Pablo Javkin', evidence: 'not_contradicted', sourceUrl: 'https://www.letrap.com.ar/politica/el-plan-politico-2026-pablo-javkin-n5420780', sourceDate: '2026-12-10', checkedAt: CHECKED, partyStatus: 'pending_primary', note: 'Mandato 2023-2027; sólo títulos de búsqueda de 2026.' },
  { jurisdictionId: 'santiago_capital', holder: 'Mario Benavente', evidence: 'changed', sourceUrl: 'https://diariopanorama.com/noticia/571409/mario-benavente-asumio-como-intendente-capital-principales-ejes-gestion', sourceDate: '2026-10-31', checkedAt: CHECKED, partyStatus: 'pending_primary', note: 'CAMBIO: asumió el 31/10/2026 (mandato 2026-2030) en reemplazo de Norma Fuentes.' }

];

export interface FiscalSourceRow {
  scope: 'nacion' | 'provincias_24' | 'buenos_aires';
  dimensionId: string;
  period: string;
  unit: string;
  sourceUrl?: string;
  sourceLabel: string;
  checkedAt: string;
  status: TransparencyStatus;
  note: string;
}

const COORD = 'https://www.argentina.gob.ar/economia/sechacienda/coordinacion-fiscal-provincial/ejecucion-presupuestaria-provincial';

/** Fuentes federales que cubren a las 24 jurisdicciones (23 provincias + CABA) con clasificación homogénea. */
export const FISCAL_SOURCE_MATRIX: FiscalSourceRow[] = [
  { scope: 'provincias_24', dimensionId: 'budget', period: 'Ejercicio no indicado en la página', unit: 'Pesos corrientes, esquema AIF', sourceUrl: `${COORD}/presupuestos`, sourceLabel: 'Presupuestos provinciales (XLS por jurisdicción)', checkedAt: '2026-12-02', status: 'partial', note: 'Sólo presupuestos con aprobación legislativa. La página no informa año ni norma de cada archivo: falta abrir los 24 XLS y contrastarlos con cada ley provincial.' },
  { scope: 'provincias_24', dimensionId: 'execution', period: '2026 — I y II trimestre (acumulado)', unit: 'Pesos corrientes, APNF', sourceUrl: `${COORD}/ejecuciones`, sourceLabel: 'Ejecuciones presupuestarias provinciales', checkedAt: '2026-12-07', status: 'published', note: 'No figura todavía el III trimestre 2026. La página no distingue crédito vigente/devengado/pagado en su texto: verificar en cada XLS antes de citar montos.' },
  { scope: 'provincias_24', dimensionId: 'functional', period: '2026 — I y II trimestre (acumulado)', unit: 'Pesos corrientes, APNF', sourceUrl: `${COORD}/gastos-por`, sourceLabel: 'Gastos por finalidad y función', checkedAt: '2026-11-23', status: 'published', note: 'XLSX trimestrales 2026 por jurisdicción; 2025 sólo IV trimestre.' },
  { scope: 'provincias_24', dimensionId: 'payroll', period: '1987–2025', unit: 'Cargos ocupados, planta y gasto salarial medio mensual', sourceUrl: `${COORD}/ocupacion-y`, sourceLabel: 'Ocupación y salarios provinciales', checkedAt: '2026-12-10', status: 'partial', note: 'Sin dato 2026 en la fuente federal.' },
  { scope: 'provincias_24', dimensionId: 'object', period: 'No reverificado', unit: 'No reverificado', sourceUrl: 'https://www.argentina.gob.ar/interior/subsecretaria-de-relaciones-con-provincias/informacion-presupuestaria', sourceLabel: 'Información Presupuestaria Provincial (Interior)', checkedAt: '2026-09-13', status: 'published', note: 'El 10/12/2026 el sitio devolvió error; se conserva la última consulta efectiva (13/09/2026).' },
  { scope: 'provincias_24', dimensionId: 'debt', period: '—', unit: '—', sourceLabel: 'Sin fuente federal identificada', checkedAt: '2026-12-10', status: 'not_found', note: 'Las secciones de Coordinación Fiscal Provincial no incluyen stock de deuda. Falta revisar cada provincia (p. ej. informes trimestrales de deuda de PBA). No implica que no se publique.' },
  { scope: 'nacion', dimensionId: 'budget', period: '2026', unit: 'Pesos corrientes — gasto total Administración Nacional', sourceUrl: 'https://www.argentina.gob.ar/normativa/nacional/ley-27798-2025-422000/texto', sourceLabel: 'Ley 27.798 — Presupuesto 2026', checkedAt: '2026-09-13', status: 'published', note: '148,069 billones (gastoPublico.ts). El valor de 52 billones en jurisdictions.ts no está conciliado con esta ley y no se muestra en la interfaz.' },
  { scope: 'buenos_aires', dimensionId: 'budget', period: '2026', unit: 'Pesos corrientes — erogaciones corrientes y de capital', sourceUrl: 'https://normas.gba.gob.ar/ar-b/ley/2025/15557/554023', sourceLabel: 'Ley 15.557 — Presupuesto PBA 2026', checkedAt: '2026-09-13', status: 'published', note: '43,021 billones (gastoPublico.ts). El valor de 15,4 billones en jurisdictions.ts no está conciliado y no se muestra en la interfaz.' }
];

/** Registros de jurisdictions.ts cuyos montos (presupuesto, deuda, empleo) no tienen fuente específica. */
export const JURISDICTION_FIGURE_FLAGS = {
  status: 'sin_fuente_especifica' as const,
  checkedAt: CHECKED,
  note: 'budgetAvailable, debtAmount y publicEmployeesCount de Nación, PBA, CABA, Córdoba, Santa Fe, Santiago del Estero y los 31 municipios no citan fuente por cifra (sólo portales). No se renderizan en la interfaz; no deben usarse hasta conciliarlos con presupuesto aprobado, crédito vigente, devengado o pagado y el universo institucional correspondiente.'
};

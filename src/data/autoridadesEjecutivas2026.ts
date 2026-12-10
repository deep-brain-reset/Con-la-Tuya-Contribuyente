import { PoliticalTransparencyRecord } from './transparenciaPolitica';

/**
 * Autoridades ejecutivas (Nación, 23 provincias y CABA).
 *
 * Conciliación 10/12/2026 (issue #4): cada `roleSource` apunta a la ficha oficial que nombra
 * explícitamente al titular y al cargo (no a una portada genérica). `verifiedAt` es la fecha de
 * la copia consultada de esa ficha, distinta por jurisdicción. El partido NO está verificado con
 * documento primario (acta de proclamación o resultado oficial): por eso no se carga `partySource`.
 * Las cuentas en X conservan la fecha de carga anterior (30/10/2026) y no se reverificaron.
 */
const SOCIALS_LOADED_AT = '2026-10-30';

const mk = (
  id: string,
  name: string,
  role: string,
  jurisdiction: string,
  level: 'Nacion' | 'Provincia' | 'CABA',
  party: string,
  url: string,
  verifiedAt: string,
  sourceLabel: string,
  xHandle?: string
): PoliticalTransparencyRecord => ({
  id,
  name,
  role,
  jurisdiction,
  level,
  party,
  roleSource: { label: sourceLabel, url, kind: 'official_role', verifiedAt },
  officialSocials: [
    ...(xHandle
      ? [
          {
            network: 'X' as const,
            url: `https://x.com/${xHandle.replace(/^@/, '')}`,
            handle: xHandle.startsWith('@') ? xHandle : `@${xHandle}`,
            source: { label: `Cuenta en X registrada (${xHandle}); no reverificada en la conciliación del 10/12/2026`, url: `https://x.com/${xHandle.replace(/^@/, '')}`, kind: 'social' as const, verifiedAt: SOCIALS_LOADED_AT }
          }
        ]
      : []),
    {
      network: 'Web' as const,
      url,
      handle: jurisdiction,
      source: { label: sourceLabel, url, kind: 'social' as const, verifiedAt }
    }
  ],
  salary: [{ period: '2026', grossMonthlyArs: null, netMonthlyArs: null, note: 'Sin remuneración individual oficial 2026 verificada cargada. No se publica una cifra estimada ni periodística.' }],
  assets: [],
  judicial: [],
  judicialCoverageNote: 'Sin expediente judicial oficial individual verificado cargado. Esto no equivale a afirmar que no existan causas.',
  fiscalActions: [],
  profileStatus: 'partial'
});

const FICHA = (province: string, detail: string) => `Argentina.gob.ar — ficha oficial de ${province}: nombra al gobernador (${detail})`;

export const EXECUTIVE_AUTHORITIES_2026: PoliticalTransparencyRecord[] = [
  mk('javier_milei_exec', 'Javier Gerardo Milei', 'Presidente de la Nación', 'República Argentina', 'Nacion', 'La Libertad Avanza', 'https://www.argentina.gob.ar/presidencia', '2026-11-13', 'Argentina.gob.ar — Presidencia de la Nación: «Javier Gerardo Milei, Presidente de la Nación»', '@JMilei'),
  mk('axel_kicillof_exec', 'Axel Kicillof', 'Gobernador', 'Provincia de Buenos Aires', 'Provincia', 'Unión por la Patria', 'https://www.argentina.gob.ar/buenosaires', '2026-10-29', FICHA('Buenos Aires', 'electo en 2019, reelecto en 2023'), '@Kicillofok'),
  mk('jorge_macri_exec', 'Jorge Macri', 'Jefe de Gobierno', 'Ciudad Autónoma de Buenos Aires', 'CABA', 'PRO', 'https://buenosaires.gob.ar/perfil_institucional/jefatura-de-gobierno', '2026-12-10', 'Buenos Aires Ciudad — perfil institucional de la Jefatura de Gobierno: «Desde 2023 es Jefe de Gobierno de la Ciudad»', '@jorgemacri'),
  mk('raul_jalil', 'Raúl Alejandro Jalil', 'Gobernador', 'Catamarca', 'Provincia', 'Unión por la Patria / PJ', 'https://www.argentina.gob.ar/catamarca', '2026-11-30', FICHA('Catamarca', 'asumió el 10/12/2019, reelecto en 2023'), '@RaulJalil_ok'),
  mk('leandro_zdero', 'Leandro César Zdero', 'Gobernador', 'Chaco', 'Provincia', 'UCR / Chaco Cambia', 'https://www.argentina.gob.ar/chaco', '2026-12-10', FICHA('Chaco', 'electo en 2023'), '@LeandroZdero'),
  mk('ignacio_torres', 'Ignacio Agustín Torres', 'Gobernador', 'Chubut', 'Provincia', 'PRO / Despierta Chubut', 'https://www.argentina.gob.ar/chubut', '2026-12-04', FICHA('Chubut', 'gobernador desde diciembre de 2023'), '@NachoTorresCh'),
  mk('martin_llaryora', 'Martín Miguel Llaryora', 'Gobernador', 'Córdoba', 'Provincia', 'Hacemos Unidos por Córdoba', 'https://www.argentina.gob.ar/cordoba', '2026-11-14', FICHA('Córdoba', 'gobernador desde 2023'), '@MartinLlaryora'),
  mk('juan_pablo_valdes', 'Juan Pablo Valdés', 'Gobernador', 'Corrientes', 'Provincia', 'Vamos Corrientes / UCR', 'https://www.argentina.gob.ar/corrientes', '2026-11-30', FICHA('Corrientes', 'la ficha no indica fecha de inicio'), '@GobCorrientes'),
  mk('rogelio_frigerio', 'Rogelio Frigerio', 'Gobernador', 'Entre Ríos', 'Provincia', 'PRO / Juntos por Entre Ríos', 'https://www.argentina.gob.ar/entre-rios', '2026-12-10', FICHA('Entre Ríos', 'período 2023-2027'), '@frigeriorogelio'),
  mk('gildo_insfran', 'Gildo Insfrán', 'Gobernador', 'Formosa', 'Provincia', 'Partido Justicialista', 'https://www.argentina.gob.ar/formosa', '2026-12-01', FICHA('Formosa', 'reelecto en 2019 y 2023'), '@insfran_gildo'),
  mk('carlos_sadir', 'Carlos Sadir', 'Gobernador', 'Jujuy', 'Provincia', 'UCR / Frente Cambia Jujuy', 'https://www.argentina.gob.ar/jujuy', '2026-11-15', FICHA('Jujuy', 'electo en 2023'), '@carlossadirjuy'),
  mk('sergio_ziliotto', 'Sergio Ziliotto', 'Gobernador', 'La Pampa', 'Provincia', 'Partido Justicialista / FREJUPA', 'https://www.argentina.gob.ar/lapampa', '2026-10-17', FICHA('La Pampa', 'gobernador desde 2019, reelecto en 2023'), '@ZiliottoSergio'),
  mk('ricardo_quintela', 'Ricardo Clemente Quintela', 'Gobernador', 'La Rioja', 'Provincia', 'Partido Justicialista / Unión por la Patria', 'https://www.argentina.gob.ar/la-rioja', '2026-12-09', FICHA('La Rioja', 'ejerce desde 2019, reelecto en 2023'), '@QuintelaRicardo'),
  mk('alfredo_cornejo', 'Alfredo Víctor Cornejo', 'Gobernador', 'Mendoza', 'Provincia', 'UCR / Cambia Mendoza', 'https://www.argentina.gob.ar/mendoza', '2026-11-13', FICHA('Mendoza', 'período 2023-2027'), '@alfredocornejo'),
  mk('hugo_passalacqua', 'Hugo Mario Passalacqua', 'Gobernador', 'Misiones', 'Provincia', 'Frente Renovador de la Concordia', 'https://www.argentina.gob.ar/node/194595', '2026-11-13', FICHA('Misiones', 'período 2023-2027'), '@passalacquaok'),
  mk('rolando_figueroa', 'Rolando Ceferino Figueroa', 'Gobernador', 'Neuquén', 'Provincia', 'Comunidad', 'https://www.argentina.gob.ar/node/204309', '2026-12-10', FICHA('Neuquén', 'gobernador desde el 10/12/2023'), '@Rolo_Figueroa'),
  mk('alberto_weretilneck', 'Alberto Edgardo Weretilneck', 'Gobernador', 'Río Negro', 'Provincia', 'Juntos Somos Río Negro', 'https://www.argentina.gob.ar/rionegro', '2026-11-15', FICHA('Río Negro', 'período 2023-2027'), '@Weretilneck'),
  mk('gustavo_saenz', 'Gustavo Adolfo Ruberto Sáenz', 'Gobernador', 'Salta', 'Provincia', 'Alianza Gustavo Gobernador', 'https://www.argentina.gob.ar/salta', '2026-12-04', FICHA('Salta', 'gobernador desde el 10/12/2019, reelecto en 2023'), '@GustavoSaenzOK'),
  mk('marcelo_orrego', 'Humberto Marcelo Orrego', 'Gobernador', 'San Juan', 'Provincia', 'Producción y Trabajo', 'https://www.argentina.gob.ar/sanjuan', '2026-11-16', FICHA('San Juan', 'gobernador desde el 10/12/2023'), '@DrMarceloOrrego'),
  mk('claudio_poggi', 'Claudio Javier Poggi', 'Gobernador', 'San Luis', 'Provincia', 'Avanzar / Cambia San Luis', 'https://www.argentina.gob.ar/sanluis', '2026-11-27', FICHA('San Luis', 'electo nuevamente en 2023'), '@claudiojpoggi'),
  mk('claudio_vidal', 'Claudio Vidal', 'Gobernador', 'Santa Cruz', 'Provincia', 'SER Santa Cruz / Por Santa Cruz', 'https://www.argentina.gob.ar/santacruz', '2026-11-05', FICHA('Santa Cruz', 'gobernador desde diciembre de 2023'), '@ClaudioVidalSer'),
  mk('maximiliano_pullaro', 'Maximiliano Nicolás Pullaro', 'Gobernador', 'Santa Fe', 'Provincia', 'UCR / Unidos para Cambiar Santa Fe', 'https://www.argentina.gob.ar/santafe', '2026-10-17', FICHA('Santa Fe', 'gobernador desde el 10/12/2023'), '@maxipullaro'),
  mk('elias_suarez', 'Elías Suárez', 'Gobernador', 'Santiago del Estero', 'Provincia', 'Frente Cívico por Santiago', 'https://www.argentina.gob.ar/santiago', '2026-11-07', FICHA('Santiago del Estero', 'la ficha no indica fecha de inicio'), '@GobSantiago'),
  mk('gustavo_melella', 'Gustavo Adrián Melella', 'Gobernador', 'Tierra del Fuego, Antártida e Islas del Atlántico Sur', 'Provincia', 'Concertación FORJA', 'https://www.argentina.gob.ar/node/193843', '2026-12-10', FICHA('Tierra del Fuego', 'gobernador desde 2019, reelecto en 2023'), '@gustavomelella'),
  mk('osvaldo_jaldo', 'Osvaldo Francisco Jaldo', 'Gobernador', 'Tucumán', 'Provincia', 'Partido Justicialista', 'https://www.argentina.gob.ar/tucuman', '2026-10-17', FICHA('Tucumán', 'asumió el 29/10/2023'), '@OsvaldoJaldo')
];

# Conciliación de jurisdicciones y fuentes — 10/12/2026 (issue #4)

La matriz completa está en `src/data/conciliacionFuentes.ts` y la valida `npm test` (prueba 17).

## Autoridades ejecutivas (Nación + 23 provincias + CABA)

- Las 25 fuentes se revisaron una por una. Las fichas de Argentina.gob.ar por provincia **sí nombran explícitamente al gobernador** y casi siempre el inicio del mandato. Se dejaron como fuente y se cambió la etiqueta genérica («Portal oficial de la jurisdicción») por una que dice qué documenta cada ficha.
- `verifiedAt` ya no es una fecha común: es la fecha de la copia consultada de cada ficha (entre el 17/10 y el 10/12/2026).
- CABA: se reemplazó la página `gcaba_historico/...` por el perfil institucional vigente de la Jefatura de Gobierno.
- Ningún titular cambió respecto de los datos cargados.
- **Partidos: no verificados con documento primario** (acta de proclamación o resultado oficial). Por eso no se carga `partySource`.
- Cuentas en X: no se reverificaron. Conservan la fecha de carga anterior y la etiqueta lo dice.

## Municipios (31)

Cambios aplicados en `jurisdictions.ts`:

| Municipio | Antes | Ahora | Desde |
|---|---|---|---|
| Avellaneda | Jorge Ferraresi | Magdalena Sierra | 03/07/2026 (renuncia) |
| Quilmes | Mayra Mendoza | Eva Mieri | 10/12/2025 (licencia) |
| Almirante Brown | Mariano Cascallares | Juan José Fabiani | 10/12/2025 |
| José C. Paz | Mario Ishii | Lorena Espina | 10/12/2025 |
| Santiago del Estero (Capital) | Norma Fuentes (2022-2026) | Mario Benavente (2026-2030) | 31/10/2026 |
| Gral. Pueyrredon | Montenegro, «PRO» | Montenegro, partido sin verificar | reasumió 07/10/2026 |

También se precisaron los períodos de Tres de Febrero, Berazategui y Junín.

Calidad de la evidencia por municipio: 6 con cambio aplicado, 17 confirmados por una nota de prensa leída, 1 por gacetilla oficial de PBA (Hurlingham) y **7 sólo «no contradichos»** (San Isidro, San Fernando, Ituzaingó, Moreno, Bahía Blanca, San Nicolás y Rosario). Para estos 7 sólo hay títulos de búsqueda de 2026. Ninguno de los 31 tiene todavía un documento primario municipal (decreto o acta del Concejo).

## Fuentes fiscales

- Las 24 jurisdicciones tienen, en Coordinación Fiscal Provincial, ejecución y finalidad-función 2026 publicadas **sólo hasta el II trimestre**.
- **Presupuesto**: la página federal publica un XLS por provincia, pero no dice de qué año ni con qué ley. Por eso queda `partial` hasta abrir cada archivo y contrastarlo con la ley provincial.
- **Personal**: la serie federal llega hasta 2025, así que queda `partial`.
- **Deuda provincial**: no hay fuente federal en esas secciones. Queda `not_found`, que no significa «no publicado».
- **Objeto del gasto** (Interior): el sitio devolvió error el 10/12/2026. Se conserva la última consulta efectiva (13/09/2026).
- Ninguna dimensión se marcó `not_published_confirmed`.

## Cifras sin fuente

`budgetAvailable`, `debtAmount` y `publicEmployeesCount` en `jurisdictions.ts` (Nación, PBA, CABA, Córdoba, Santa Fe, Santiago del Estero y los 31 municipios) no tienen fuente por cifra. Hoy no se muestran en la interfaz. Se documentaron como `sin_fuente_especifica` y no se reemplazaron: 52/15,4 billones **no** se sustituyeron por 148,069/43,021 sin conciliar.

## Pendiente

1. Abrir los 24 XLS de presupuestos provinciales y citar la ley de presupuesto 2026 de cada provincia.
2. Conseguir documentos primarios de proclamación para los partidos y de asunción para los intendentes.
3. Correr `scripts/audit-links.ts` desde una red con acceso a los dominios `.gob.ar`. Desde este entorno no fue posible, y las fuentes se consultaron mediante copias almacenadas.
4. Decidir si se eliminan las cifras municipales sin fuente de `jurisdictions.ts`.

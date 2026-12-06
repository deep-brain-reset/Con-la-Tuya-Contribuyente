import React, { useState } from 'react';
import { taxActions, taxDecisions, taxLevels } from '../data/historialTributario';

const normalize = (value: string) => value.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').trim();
const optionsClass = 'w-full rounded-lg border border-slate-400 bg-white px-3 py-2 text-slate-900';

export default function HistorialTributario() {
  React.useEffect(() => {
    if (window.location.hash === '#historial-tributario') {
      document.getElementById('historial-tributario')?.scrollIntoView();
    }
  }, []);

  const [query, setQuery] = useState('');
  const [level, setLevel] = useState('');
  const [action, setAction] = useState('');
  const [onlyTerms, setOnlyTerms] = useState(false);
  const visible = taxDecisions.filter(item =>
    (!level || item.level === level) &&
    (!action || item.action === action) &&
    (!onlyTerms || item.term) &&
    normalize([item.tax, item.administration, item.jurisdiction, item.year].join(' ')).includes(normalize(query))
  );

  return <section id="historial-tributario" aria-labelledby="titulo-historial-tributario"
    className="mx-auto mt-6 max-w-7xl scroll-mt-32 px-4 sm:px-6 lg:px-8">
    <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 text-slate-900 sm:p-6">
      <h2 id="titulo-historial-tributario" className="text-xl font-extrabold sm:text-2xl">Quién creó, subió, bajó o eliminó impuestos y tasas</h2>
      <p className="max-w-4xl text-sm text-slate-700">Registro abierto desde 1945. Los primeros casos verificados de esta sección son de 1946. Buscá un tributo para seguir quién lo aprobó, cuánto cambió y qué pasó con su vencimiento.</p>
      <p className="max-w-4xl text-sm text-slate-700">La cobertura de provincias y municipios es parcial. Los conteos describen las decisiones cargadas. Comparar gobiernos por carga tributaria total requiere series comparables de recaudación, bases y vigencia.</p>
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="space-y-1 text-sm font-medium">
          <span className="block">Tributo, gobierno, lugar o año</span>
          <input type="search" className={optionsClass} value={query} onChange={event => setQuery(event.target.value)} />
        </label>
        <label className="space-y-1 text-sm font-medium">
          <span className="block">Nivel de gobierno</span>
          <select className={optionsClass} value={level} onChange={event => setLevel(event.target.value)}>
            <option value="">Todos los niveles</option>
            {taxLevels.map(item => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className="space-y-1 text-sm font-medium">
          <span className="block">Tipo de decisión</span>
          <select className={optionsClass} value={action} onChange={event => setAction(event.target.value)}>
            <option value="">Todas las decisiones</option>
            {taxActions.map(item => <option key={item}>{item}</option>)}
          </select>
        </label>
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={onlyTerms} onChange={event => setOnlyTerms(event.target.checked)} />
        Mostrar solo casos con plazo, vencimiento o prórroga comentados
      </label>
      <p className="text-sm text-slate-700" aria-live="polite">{visible.length} de {taxDecisions.length} decisiones documentadas.</p>

      <ol className="space-y-3">
        {visible.map(item => <li key={item.id} className="rounded-lg border border-slate-200 p-3">
          <details className="space-y-2">
            <summary className="cursor-pointer font-semibold">
              {item.year} · {item.tax} · {item.action}
              <span className="mt-1 block text-sm font-normal text-slate-700">{item.level} · {item.jurisdiction} · Gobierno de {item.administration}</span>
            </summary>
            <p className="text-sm text-slate-700">{item.decision}</p>
            <p className="text-sm text-slate-700">{item.impact}</p>
            {item.term && <p className="text-sm text-slate-700"><strong>Plazo y seguimiento. </strong>{item.term}</p>}
            <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
              {item.sources.map(source => <li key={source.url}><a className="text-blue-800 underline" href={source.url}>{source.label}</a></li>)}
            </ul>
          </details>
        </li>)}
      </ol>

      <details className="space-y-2 text-sm text-slate-700">
        <summary className="cursor-pointer font-semibold text-slate-900">Cómo distinguir una promesa incumplida de una prórroga</summary>
        <p>Para verificar una promesa pública hacen falta la declaración original, su autor y su fecha. El vencimiento de una ley permite contrastar qué dispuso cada norma posterior y quién tuvo responsabilidad institucional. Una alegación de delito requiere evidencia específica y, si existe una actuación judicial, su estado y alcance.</p>
      </details>
      <a className="inline-block text-sm font-semibold text-blue-800 underline" href="/boletas-y-subsidios#comparar-facturas">Comparar el impacto en dos boletas y en tu ingreso</a>
    </div>
  </section>;
}

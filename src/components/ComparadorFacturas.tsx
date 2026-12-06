import React, { useState } from 'react';

const money = new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' });
const percent = new Intl.NumberFormat('es-AR', { maximumFractionDigits: 2 });
const asPercent = (value: number) => `${percent.format(value)} %`;
const variation = (before: number, after: number) =>
  before > 0 ? ((after - before) / before) * 100 : null;
const cents = (value: string) => Math.round(Number(value) * 100);
const inputClass = 'w-full min-w-0 rounded-lg border border-slate-600 bg-slate-950 px-3 py-2 text-white';
const taxKind = 'Impuesto o tasa';
const kinds = ['Tarifa o cargo fijo', 'Consumo facturado', 'Subsidio o descuento', taxKind, 'Intereses, deuda u otro'];
const jurisdictions = ['Sin verificar', 'Nación', 'Provincia', 'CABA', 'Municipio', 'Prestador'];
const example = {
  beforeMonth: '2026-08', afterMonth: '2026-09',
  beforeTotal: '20000', afterTotal: '26000', beforeIncome: '500000', afterIncome: '550000',
};
const blank = { beforeMonth: '', afterMonth: '', beforeTotal: '', afterTotal: '', beforeIncome: '', afterIncome: '' };

type Line = {
  id: number;
  name: string;
  kind: string;
  jurisdiction: string;
  authority: string;
  evidence: string;
  before: string;
  after: string;
};

const emptyLine = (id: number): Line => ({
  id, name: '', kind: kinds[0], jurisdiction: jurisdictions[0], authority: '', evidence: '', before: '', after: '',
});

function Field({ label, value, onChange, type = 'text', min }: {
  label: string; value: string; onChange: (value: string) => void; type?: string; min?: number;
}) {
  return <label className="block min-w-0 space-y-1">
    <span className="block text-sm text-slate-300">{label}</span>
    <input className={inputClass} type={type} value={value} min={min}
      step={type === 'number' ? '0.01' : undefined} onChange={event => onChange(event.target.value)} />
  </label>;
}

function SelectField({ label, options, value, onChange }: {
  label: string; options: string[]; value: string; onChange: (value: string) => void;
}) {
  return <label className="block min-w-0 space-y-1">
    <span className="block text-sm text-slate-300">{label}</span>
    <select className={inputClass} value={value} onChange={event => onChange(event.target.value)}>
      {options.map(option => <option key={option}>{option}</option>)}
    </select>
  </label>;
}

export default function ComparadorFacturas() {
  React.useEffect(() => {
    if (window.location.hash === '#comparar-facturas') {
      document.getElementById('comparar-facturas')?.scrollIntoView();
    }
  }, []);

  const [values, setValues] = useState(blank);
  const [lines, setLines] = useState<Line[]>([]);
  const [nextId, setNextId] = useState(1);
  const [sample, setSample] = useState(false);

  const field = (key: keyof typeof blank, label: string, type = 'number') =>
    <Field label={label} value={values[key]} type={type} min={0}
      onChange={value => setValues(previous => ({ ...previous, [key]: value }))} />;

  const updateLine = (id: number, key: keyof Omit<Line, 'id'>, value: string) =>
    setLines(previous => previous.map(line => line.id === id ? { ...line, [key]: value } : line));

  function loadExample() {
    setValues(example);
    setLines([
      { ...emptyLine(1), name: 'Cargo fijo', before: '17000', after: '24000' },
      { ...emptyLine(2), name: 'Tributo A (ficticio)', kind: taxKind, before: '2000', after: '0' },
      { ...emptyLine(3), name: 'Tasa B (ficticia)', kind: taxKind, before: '1000', after: '2000' },
    ]);
    setNextId(4);
    setSample(true);
  }

  const ordered = Boolean(values.beforeMonth && values.beforeMonth < values.afterMonth);
  const beforeTotal = cents(values.beforeTotal);
  const afterTotal = cents(values.afterTotal);
  const beforeIncome = cents(values.beforeIncome);
  const afterIncome = cents(values.afterIncome);
  const hasTotals = ordered && values.beforeTotal !== '' && values.afterTotal !== '' && beforeTotal >= 0 && afterTotal >= 0;
  const hasIncome = beforeIncome > 0 && afterIncome > 0;
  const billChange = variation(beforeTotal, afterTotal);
  const incomeChange = variation(beforeIncome, afterIncome);
  const officialPeriod = values.beforeMonth === '2026-08' && values.afterMonth === '2026-09';
  const complete = lines.filter(line => line.name.trim() && line.before !== '' && line.after !== '');
  const described = complete.reduce((sum, line) => sum + (cents(line.after) - cents(line.before)), 0);
  const taxChanges = complete.filter(line => line.kind === taxKind)
    .map(line => cents(line.after) - cents(line.before));
  const taxIncreases = taxChanges.reduce((sum, change) => sum + Math.max(change, 0), 0);
  const taxDecreases = taxChanges.reduce((sum, change) => sum + Math.max(-change, 0), 0);
  const difference = afterTotal - beforeTotal;
  const residual = difference - described;

  return <section aria-labelledby="comparar-facturas" className="space-y-5 rounded-2xl border border-slate-700 bg-slate-900 p-4 sm:p-6">
    <h2 id="comparar-facturas" className="scroll-mt-32 text-xl font-bold text-white">¿Por qué cambió tu factura y cuánto pesa en tu ingreso?</h2>
    <p className="text-sm text-slate-300">Compará dos facturas de luz, gas, agua, otro servicio o una boleta de impuestos. Usá la misma cuenta y períodos de igual duración. Para comparar con ingresos mensuales, ingresá facturas mensuales o convertí los dos totales y sus renglones a un equivalente mensual.</p>
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" onClick={loadExample} className="rounded-lg border border-cyan-700 px-3 py-2 text-sm font-semibold text-cyan-200">Ver ejemplo con boletas ficticias</button>
      <button type="button" onClick={() => { setValues(blank); setLines([]); setSample(false); }} className="rounded-lg border border-slate-600 px-3 py-2 text-sm text-white">Limpiar datos</button>
      {sample && <span className="text-sm text-amber-200">Los importes y cargos del ejemplo son ficticios.</span>}
    </div>

    <div className="grid gap-4 sm:grid-cols-2">
      <fieldset className="min-w-0 space-y-3 rounded-xl border border-slate-700 p-3">
        <legend className="px-1 font-semibold text-white">Antes</legend>
        {field('beforeMonth', 'Mes anterior', 'month')}
        {field('beforeTotal', 'Total de la boleta ($)')}
        {field('beforeIncome', 'Ingreso neto mensual ($, opcional)')}
      </fieldset>
      <fieldset className="min-w-0 space-y-3 rounded-xl border border-slate-700 p-3">
        <legend className="px-1 font-semibold text-white">Después</legend>
        {field('afterMonth', 'Mes posterior', 'month')}
        {field('afterTotal', 'Total de la boleta ($)')}
        {field('afterIncome', 'Ingreso neto mensual ($, opcional)')}
      </fieldset>
    </div>

    <div aria-live="polite" className="space-y-2 rounded-xl border border-emerald-800 bg-slate-950 p-4 text-sm text-slate-200">
      {hasTotals ? <>
        <p className="text-base font-bold text-white">La boleta {difference > 0 ? 'subió' : difference < 0 ? 'bajó' : 'quedó igual'}{difference !== 0 && ` ${money.format(Math.abs(difference) / 100)}`}{billChange !== null && ` (variación: ${asPercent(billChange)})`}.</p>
        {billChange === null && <p>El total anterior era cero. La variación se muestra en pesos.</p>}
        {hasIncome ? <p>Tu ingreso cambió {asPercent(incomeChange!)}. La boleta representaba <strong>{asPercent(beforeTotal / beforeIncome * 100)}</strong> de tu ingreso y ahora representa <strong>{asPercent(afterTotal / afterIncome * 100)}</strong>.</p>
          : <p>Ingresá el sueldo neto o ingreso del hogar de ambos meses para calcular qué parte se lleva la boleta.</p>}
      </> : <p>Ingresá los dos totales y elegí dos meses en orden cronológico para ver la comparación.</p>}
      {officialPeriod && <p>En ese mismo período, el índice de salarios total del INDEC subió <strong>1,3 %</strong> y el IPC nacional <strong>1,9 %</strong>. El poder de compra del índice salarial cayó cerca de <strong>0,6 %</strong>. El índice es una referencia general y puede diferir de tu ingreso.</p>}
    </div>

    <div className="space-y-3">
      <h3 className="text-lg font-bold text-white">¿Qué cambió en cada renglón?</h3>
      <p className="text-sm text-slate-300">Cargá los importes en pesos. Usá 0 si el cargo no existía y un valor negativo para un descuento. Separá el cargo fijo del consumo si la boleta los detalla. Si cambian los kWh, m³, días de lectura o la categoría, revisá esos datos y el precio unitario antes de atribuir la diferencia a la tarifa.</p>
      {lines.map((line, index) => {
        const change = cents(line.after) - cents(line.before);
        const rate = variation(cents(line.before), cents(line.after));
        return <fieldset key={line.id} className="min-w-0 space-y-3 rounded-xl border border-slate-700 p-3">
          <legend className="px-1 text-sm font-semibold text-white">Concepto {index + 1}</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Nombre en la boleta" value={line.name} onChange={value => updateLine(line.id, 'name', value)} />
            <SelectField label="Tipo" options={kinds} value={line.kind} onChange={value => updateLine(line.id, 'kind', value)} />
            <Field label="Monto anterior ($)" value={line.before} type="number" onChange={value => updateLine(line.id, 'before', value)} />
            <Field label="Monto posterior ($)" value={line.after} type="number" onChange={value => updateLine(line.id, 'after', value)} />
            <SelectField label="Quién lo fija, según la fuente" options={jurisdictions} value={line.jurisdiction} onChange={value => updateLine(line.id, 'jurisdiction', value)} />
            <Field label="Organismo o autoridad (opcional)" value={line.authority} onChange={value => updateLine(line.id, 'authority', value)} />
          </div>
          <Field label="Ley, ordenanza, resolución o cuadro tarifario (opcional)" value={line.evidence} onChange={value => updateLine(line.id, 'evidence', value)} />
          {line.before !== '' && line.after !== '' && <p className="text-sm text-emerald-200">
            Impacto en el total: {change > 0 ? '+' : ''}{money.format(change / 100)}{rate !== null && ` (variación del monto: ${asPercent(rate)})`}.
          </p>}
          <button type="button" className="rounded border border-slate-600 px-3 py-2 text-sm text-slate-200" onClick={() => setLines(previous => previous.filter(item => item.id !== line.id))}>Quitar concepto {index + 1}</button>
        </fieldset>;
      })}
      <button type="button" className="rounded-lg border border-cyan-700 px-3 py-2 text-sm font-semibold text-cyan-200"
        onClick={() => { setLines(previous => [...previous, emptyLine(nextId)]); setNextId(nextId + 1); }}>Agregar concepto</button>
      {(taxIncreases > 0 || taxDecreases > 0) && <p className="text-sm text-slate-200" aria-live="polite">
        En los impuestos y tasas cargados, las subas suman <strong>{money.format(taxIncreases / 100)}</strong> y las bajas <strong>{money.format(taxDecreases / 100)}</strong>. El cambio neto de esos renglones es <strong>{money.format((taxIncreases - taxDecreases) / 100)}</strong>.
      </p>}
      {hasTotals && complete.length > 0 && <p className="text-sm text-slate-200" aria-live="polite">
        Los conceptos completos suman una variación de <strong>{money.format(described / 100)}</strong>.
        {residual !== 0 ? <> Quedan <strong>{money.format(residual / 100)}</strong> de diferencia por explicar. Revisá los renglones sin cargar y los importes.</> : ' El cambio neto coincide con la diferencia entre los dos totales.'}
      </p>}
    </div>

    <details className="space-y-3 rounded-xl border border-slate-700 p-4 text-sm text-slate-300">
      <summary className="cursor-pointer font-bold text-white">Cómo interpretar una baja de impuestos junto con un aumento</summary>
      <p>Una tasa puede bajar mientras aumenta la tarifa, se reduce un subsidio o sube otro tributo. Si el comprobante muestra ambas variaciones, podés medir cuánto se compensan en pesos. Para afirmar que una medida reemplazó a la otra, buscá evidencia explícita que vincule las decisiones.</p>
      <p>Una alícuota sin cambios puede generar un impuesto más alto si sube la base sobre la que se aplica. Revisá ambas cosas. Una actualización del cuadro tarifario y una reducción del subsidio también son cambios distintos: verificá el cuadro vigente y el descuento reconocido en cada boleta.</p>
      <p>Buscá leyes nacionales o provinciales, normas de CABA u ordenanzas municipales según el caso. Para tarifas, consultá el cuadro aplicable a la distribuidora, localidad, categoría y fecha de consumo. El prestador que incluye el cargo puede ser distinto de la autoridad que lo fijó. Si desapareció un renglón, verificá si se derogó, cambió de factura o dejó de aplicarse a tu cuenta. La autoridad que ingreses queda como dato aportado por vos.</p>
      <p>Como referencia histórica, en septiembre de 2026 el índice salarial total aumentó 1,3 % mensual. El privado registrado subió 1,9 %, el público 1,8 % y el privado no registrado bajó 0,8 %. El IPC nacional subió 1,9 %. Para otros meses, consultá las series del mismo período.</p>
      <div className="flex flex-wrap gap-4 text-cyan-300 underline">
        <a href="https://www.indec.gob.ar/uploads/informesdeprensa/salarios_11_2682D43EDD23.pdf">INDEC · Salarios de septiembre de 2026</a>
        <a href="https://www.indec.gob.ar/indec/web/Nivel4-Tema-3-5-31-0">INDEC · IPC de septiembre de 2026</a>
        <a href="https://www.indec.gob.ar/indec/web/Nivel4-Tema-3-5-31">INDEC · Informes y series del IPC</a>
      </div>
    </details>
  </section>;
}

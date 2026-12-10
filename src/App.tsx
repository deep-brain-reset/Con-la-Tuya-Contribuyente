/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { lazy, Suspense, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link, useNavigate, useLocation } from 'react-router-dom';
import { Landmark, Heart, Github, Mail, ArrowUp } from 'lucide-react';

import Navbar from './components/Navbar';
import Landing from './views/Landing';
import { INDEXABLE_ROUTES, resolveSeo } from './seo/routes';
const MapaNacional = lazy(() => import('./views/MapaNacional'));
const RegistroTributosAuditado = lazy(() => import('./views/RegistroTributosAuditado'));
const CalculadoraFiscal = lazy(() => import('./views/CalculadoraFiscal'));
const SimuladorPrecios = lazy(() => import('./views/SimuladorPrecios'));
const RegistroPolitico = lazy(() => import('./views/RegistroPolitico'));
const IntegridadPartidaria = lazy(() => import('./views/IntegridadPartidaria'));
const GastoPublico = lazy(() => import('./views/GastoPublico'));
const PautaPublicitaria = lazy(() => import('./views/PautaPublicitaria'));
const TransparenciaEstado = lazy(() => import('./views/TransparenciaEstado'));
const MethodologyPage = lazy(() => import('./views/MethodologyPage'));
const Donaciones = lazy(() => import('./views/Donaciones'));
const PropuestasContribucion = lazy(() => import('./views/PropuestasContribucion'));
const MapaTributarioDashboard = lazy(() => import('./views/MapaTributarioDashboard'));
const Inflacion = lazy(() => import('./views/Inflacion'));
const ResponsabilidadPolitica = lazy(() => import('./views/ResponsabilidadPolitica'));
const ObservatorioHistorico = lazy(() => import('./views/ObservatorioHistorico'));
const DeclaracionesComparador = lazy(() => import('./views/DeclaracionesComparador'));
const AuditoriasTematicas = lazy(() => import('./views/AuditoriasTematicas'));
const ContrasteEvidencia = lazy(() => import('./views/ContrasteEvidencia'));
const BlogCongruencia = lazy(() => import('./views/BlogCongruencia'));
const FacturasServiciosSubsidios = lazy(() => import('./views/FacturasServiciosSubsidios'));
const ArchivoHistoricoContexto = lazy(() => import('./views/ArchivoHistoricoContexto'));

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export function AppContent() {
  const navigate = useNavigate();
  const location = useLocation();

  const [selectedJurisdictionId, setSelectedJurisdictionId] = useState<string | undefined>('nacion');
  const [_selectedPoliticianId, setSelectedPoliticianId] = useState<string | undefined>('axel_kicillof');
  const [selectedDossierId, setSelectedDossierId] = useState<string | undefined>(undefined);
  const [selectedAuditSlug, setSelectedAuditSlug] = useState<string | undefined>(undefined);
  const [selectedContrastSlug, setSelectedContrastSlug] = useState<string | undefined>(undefined);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [visits, setVisits] = useState<number | null>(null);
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);

  React.useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  React.useEffect(() => {
    const hasVisitedThisSession = sessionStorage.getItem('visited_session');
    const fetchVisits = async () => {
      try {
        const endpoint = hasVisitedThisSession ? '/api/visits' : '/api/visits/increment';
        const response = await fetch(endpoint, {
          method: hasVisitedThisSession ? 'GET' : 'POST',
          headers: { 'Content-Type': 'application/json' }
        });
        const data = await response.json();
        if (data && typeof data.views === 'number') {
          setVisits(data.views);
          if (!hasVisitedThisSession) sessionStorage.setItem('visited_session', 'true');
        }
      } catch (error) {
        console.error('Error fetching state from counter API:', error);
      }
    };
    fetchVisits();
  }, []);

  const currentTab = location.pathname === '/' || location.pathname === '' ? 'landing' : location.pathname.substring(1);

  React.useEffect(() => {
    const { title, description, canonicalUrl, noindex } = resolveSeo(location.pathname);
    document.title = title;
    const setAttr = (selector: string, attr: string, value: string) => {
      document.querySelector(selector)?.setAttribute(attr, value);
    };
    setAttr('meta[name="description"]', 'content', description);
    setAttr('meta[property="og:title"]', 'content', title);
    setAttr('meta[property="og:description"]', 'content', description);
    setAttr('meta[property="og:url"]', 'content', canonicalUrl);
    setAttr('meta[name="twitter:title"]', 'content', title);
    setAttr('meta[name="twitter:description"]', 'content', description);
    setAttr('meta[name="robots"]', 'content', noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large');
    setAttr('link[rel="canonical"]', 'href', canonicalUrl);
  }, [location.pathname]);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const handleNavigate = (tab: string, param?: string) => {
    navigate(tab === 'landing' ? '/' : `/${tab}`);
    if (param) {
      if (tab === 'politicos' || tab === 'congruencia') setSelectedPoliticianId(param);
      else if (tab === 'observatorio' || tab === 'expedientes') setSelectedDossierId(param);
      else if (tab === 'auditorias') setSelectedAuditSlug(param);
      else if (tab === 'evidencia-vs-relato') setSelectedContrastSlug(param);
      else setSelectedJurisdictionId(param);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans antialiased" id="main-layout-root">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[9999] focus:bg-emerald-500 focus:text-slate-950 focus:font-bold focus:px-4 focus:py-2 focus:rounded-lg"
      >
        Saltar al contenido principal
      </a>
      <Navbar currentTab={currentTab} onNavigate={handleNavigate} visits={visits} />

      <main id="main-content" className="flex-grow max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-8 md:py-10 min-w-0">
        <div className="space-y-6 min-w-0">
          <Suspense fallback={<p role="status" className="text-slate-300 py-8">Cargando sección…</p>}>
          <Routes>
            <Route path="/" element={<Landing onNavigate={handleNavigate} searchQuery={searchQuery} setSearchQuery={setSearchQuery} />} />
            <Route path="/observatorio" element={<ObservatorioHistorico onNavigate={handleNavigate} initialDossierId={selectedDossierId} />} />
            <Route path="/expedientes" element={<ObservatorioHistorico onNavigate={handleNavigate} initialDossierId={selectedDossierId} />} />
            <Route path="/archivo-historico" element={<ArchivoHistoricoContexto />} />
            <Route path="/declaraciones" element={<DeclaracionesComparador onNavigate={handleNavigate} />} />
            <Route path="/congruencia" element={<BlogCongruencia onNavigate={handleNavigate} initialPoliticianId={_selectedPoliticianId} />} />
            <Route path="/auditorias" element={<AuditoriasTematicas onNavigate={handleNavigate} initialSlug={selectedAuditSlug} />} />
            <Route path="/evidencia-vs-relato" element={<ContrasteEvidencia onNavigate={handleNavigate} initialSlug={selectedContrastSlug} />} />
            <Route path="/mapa" element={<MapaNacional onNavigate={handleNavigate} selectedJurisdictionId={selectedJurisdictionId} setSelectedJurisdictionId={setSelectedJurisdictionId} />} />
            <Route path="/tributos" element={<RegistroTributosAuditado searchQuery={searchQuery} setSearchQuery={setSearchQuery} />} />
            <Route path="/inflacion" element={<Inflacion />} />
            <Route path="/responsabilidad-politica" element={<ResponsabilidadPolitica />} />
            <Route path="/calculadora" element={<CalculadoraFiscal />} />
            <Route path="/simulador" element={<SimuladorPrecios />} />
            <Route path="/boletas-y-subsidios" element={<FacturasServiciosSubsidios />} />
            <Route path="/politicos" element={<RegistroPolitico onNavigate={handleNavigate} initialPoliticianId={_selectedPoliticianId} />} />
            <Route path="/partidos" element={<IntegridadPartidaria />} />
            <Route path="/mapa-tributario" element={<MapaTributarioDashboard />} />
            <Route path="/mapa-tributario/buscador" element={<MapaTributarioDashboard />} />
            <Route path="/mapa-tributario/tributo/:id" element={<MapaTributarioDashboard />} />
            <Route path="/mapa-tributario/jurisdicciones" element={<MapaTributarioDashboard />} />
            <Route path="/mapa-tributario/responsabilidad-politica" element={<MapaTributarioDashboard />} />
            <Route path="/mapa-tributario/rankings" element={<MapaTributarioDashboard />} />
            <Route path="/mapa-tributario/fuentes" element={<MapaTributarioDashboard />} />
            <Route path="/mapa-tributario/metodologia" element={<MapaTributarioDashboard />} />
            <Route path="/admin/mapa-tributario" element={<MapaTributarioDashboard />} />
            <Route path="/pauta-publicitaria" element={<PautaPublicitaria />} />
            <Route path="/gasto" element={<GastoPublico />} />
            <Route path="/transparencia" element={<TransparenciaEstado />} />
            <Route path="/metodologia" element={<MethodologyPage />} />
            <Route path="/contribucion" element={<PropuestasContribucion />} />
            <Route path="/consultas" element={<PropuestasContribucion />} />
            <Route path="/donacion" element={<Donaciones />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          </Suspense>
        </div>
      </main>

      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Volver arriba"
          className="fixed bottom-20 lg:bottom-6 right-4 z-30 p-3 rounded-full bg-emerald-500 text-slate-950 shadow-xl hover:bg-emerald-400 transition cursor-pointer flex items-center gap-1.5 text-xs font-extrabold"
        >
          <ArrowUp className="w-4 h-4" />
          <span className="hidden sm:inline">Subir</span>
        </button>
      )}

      <footer className="bg-slate-950 border-t border-slate-900 pt-10 pb-24 lg:pb-12 px-4 text-slate-500 mt-12" id="global-footer">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-xs text-left">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Landmark className="w-5 h-5 text-emerald-400" />
              <span className="font-extrabold text-white tracking-tight">Con La Tuya Contribuyente</span>
            </div>
            <p className="text-slate-400 leading-relaxed max-w-xs">Observatorio histórico, cívico y fiscal independiente (1946–actualidad) para el libre acceso e interpretación de recursos, gastos y decisiones públicas en Argentina.</p>
            <p className="text-[10px] text-slate-500 font-mono">Fase Actual: v0.2.0 — Observatorio Histórico 1946–2026</p>
            {visits !== null && (
              <div className="flex items-center gap-1.5 text-[11px] text-emerald-400 font-mono bg-emerald-500/5 px-2.5 py-1 rounded-md border border-emerald-500/10 w-fit">
                <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span></span>
                <span>{visits.toLocaleString()} visitas públicas</span>
              </div>
            )}
          </div>

          <div className="space-y-3">
            <span className="font-bold text-white uppercase tracking-wider font-mono text-[10px]">Aviso Legal de Garantías</span>
            <p className="text-slate-400 leading-relaxed">La plataforma recopila información normativa pública, series estadísticas y estimaciones con fines educativos y de auditoría. No sustituye asesoramiento legal ni contable. Las atribuciones políticas, patrimoniales y judiciales se publican sólo cuando existe documentación verificable y se distingue entre propuesta, promulgación, voto nominal, denuncia, procesamiento y sentencia.</p>
          </div>

          <div className="space-y-3 font-mono text-[11px]">
            <span className="font-bold text-white uppercase tracking-wider block text-[10px]">Políticas y Gobernanza</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-2">
              <Link to="/observatorio" onClick={scrollToTop} className="hover:text-white transition text-left cursor-pointer">Observatorio Histórico (1946–2026)</Link>
              <Link to="/boletas-y-subsidios" onClick={scrollToTop} className="hover:text-white transition text-left cursor-pointer">Impuestos en Servicios</Link>
              <Link to="/evidencia-vs-relato" onClick={scrollToTop} className="hover:text-white transition text-left cursor-pointer">Evidencia vs. Relato Mediático</Link>
              <Link to="/congruencia" onClick={scrollToTop} className="hover:text-white transition text-left cursor-pointer">Blog de Congruencia (TV / YouTube)</Link>
              <Link to="/auditorias" onClick={scrollToTop} className="hover:text-white transition text-left cursor-pointer">Auditorías Sectoriales (CONICET, SPU, SIPA)</Link>
              <Link to="/metodologia" onClick={scrollToTop} className="hover:text-white transition text-left cursor-pointer">Manual de Neutralidad Partidaria</Link>
              <Link to="/contribucion" onClick={scrollToTop} className="hover:text-white transition text-left cursor-pointer">Consultas Ley 27.275 y Correcciones</Link>
              <Link to="/donacion" onClick={scrollToTop} className="flex items-center gap-1.5 hover:text-white transition text-left cursor-pointer text-emerald-400"><Heart className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400/20" /><span>Donar para Servidores</span></Link>
            </div>
            <div className="pt-3 border-t border-slate-900/60 flex items-center gap-4 text-slate-600">
              <a href="https://github.com/deepbrainreset/Con-la-Tuya-Contribuyente" target="_blank" rel="noreferrer" className="hover:text-slate-400 transition" aria-label="Github link"><Github className="w-4 h-4" /></a>
              <a href="mailto:deepsynapsis@gmail.com" target="_blank" rel="noreferrer" className="hover:text-slate-400 transition" aria-label="Mail link"><Mail className="w-4 h-4" /></a>
            </div>
          </div>
        </div>
        <nav aria-label="Todas las secciones" className="max-w-7xl mx-auto mt-10 pt-6 border-t border-slate-900/60">
          <span className="font-bold text-white uppercase tracking-wider font-mono text-[10px] block mb-3">Todas las secciones</span>
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-4 gap-y-2 text-[11px]">
            {INDEXABLE_ROUTES.map(route => (
              <li key={route.path}>
                <Link to={route.path} onClick={scrollToTop} className="hover:text-white transition">{route.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-slate-900/60 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-slate-600 font-mono text-center sm:text-left">
          <span>&copy; {new Date().getFullYear()} Con La Tuya Contribuyente. Licencia MIT de Código Libre.</span>
          <span>Desarrollado con fines pedagógicos y de auditoría pública.</span>
        </div>
      </footer>
    </div>
  );
}

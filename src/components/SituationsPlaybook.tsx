import React, { useState, useMemo } from 'react';
import { 
  Building2, 
  CheckCircle2, 
  Circle, 
  AlertTriangle, 
  BookOpen, 
  Lightbulb, 
  FileText, 
  Key, 
  Camera, 
  Scale, 
  Search, 
  Copy, 
  Check, 
  ShieldCheck, 
  Sparkles, 
  Filter, 
  Clock, 
  ArrowRight, 
  ChevronRight, 
  ChevronDown, 
  ChevronUp, 
  Bot, 
  Zap, 
  Home, 
  Workflow, 
  MessageSquare, 
  MapPin, 
  Dumbbell, 
  Waves, 
  Flame, 
  Car, 
  Boxes, 
  RotateCcw,
  Sliders,
  Award,
  Send
} from 'lucide-react';
import { SituacionInmobiliaria, SituacionPaso, SituacionCategory } from '../types';
import { SITUACIONES_INMOBILIARIAS } from '../data/situacionesData';

interface SituationsPlaybookProps {
  onEarnXP?: (amount: number, reason: string) => void;
  onOpenAiMentorWithContext?: (contextTopic: string, initialQuestion?: string) => void;
}

const STORAGE_KEY_SITUACIONES_PROGRESS = 'corretaje_pro_situaciones_progress_v1';

export const SituationsPlaybook: React.FC<SituationsPlaybookProps> = ({
  onEarnXP,
  onOpenAiMentorWithContext
}) => {
  const [selectedSituationId, setSelectedSituationId] = useState<string>('sit-01');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedOperation, setSelectedOperation] = useState<'all' | 'Venta' | 'Arriendo'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'playbook' | 'interactive_generator' | 'comparative_guide'>('playbook');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Completed steps tracker stored in localStorage
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_SITUACIONES_PROGRESS);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Error reading situaciones progress:', e);
    }
    return {
      'sit-01_p01-a': true,
      'sit-01_p01-b': true
    };
  });

  // Generator State for Custom Case Assistant
  const [generatorData, setGeneratorData] = useState({
    operation: 'Venta' as 'Venta' | 'Arriendo',
    propertyType: 'Departamento',
    priceUf: 1800,
    comuna: 'Santiago Centro (cerca de Metro Moneda)',
    hasMortgageDebt: true,
    debtAmountUf: 1100,
    hasBodega: true,
    hasEstacionamiento: true,
    metroStation: 'Línea 1 - Estación Moneda a 4 min a pie',
    amenities: ['Gimnasio', 'Piscina', 'Quincho', 'Lavandería', 'Conserjería 24/7 vigilada con CCTV', 'Áreas Verdes'],
    situationComplication: 'Venta con Deuda Bancaria vigente y arriendo transitorio',
  });

  const [generatedPlan, setGeneratedPlan] = useState<boolean>(false);

  // Toggle step completion
  const toggleStep = (stepKey: string) => {
    const nextState = !completedSteps[stepKey];
    const updated = { ...completedSteps, [stepKey]: nextState };
    setCompletedSteps(updated);
    try {
      localStorage.setItem(STORAGE_KEY_SITUACIONES_PROGRESS, JSON.stringify(updated));
    } catch (e) {
      console.warn(e);
    }

    if (nextState && onEarnXP) {
      onEarnXP(25, 'Paso de Situación Inmobiliaria Completado');
    }
  };

  const resetSituationChecklist = (situationId: string) => {
    const updated = { ...completedSteps };
    const current = SITUACIONES_INMOBILIARIAS.find(s => s.id === situationId);
    if (current) {
      current.pasos.forEach(p => {
        delete updated[`${situationId}_${p.id}`];
      });
      setCompletedSteps(updated);
      try {
        localStorage.setItem(STORAGE_KEY_SITUACIONES_PROGRESS, JSON.stringify(updated));
      } catch (e) {
        console.warn(e);
      }
    }
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  // Filter situations
  const filteredSituaciones = useMemo(() => {
    return SITUACIONES_INMOBILIARIAS.filter(sit => {
      // Category filter
      if (selectedCategory !== 'all' && sit.category !== selectedCategory) {
        return false;
      }
      // Operation filter
      if (selectedOperation !== 'all') {
        if (selectedOperation === 'Venta' && sit.operationType === 'Arriendo') return false;
        if (selectedOperation === 'Arriendo' && sit.operationType === 'Venta') return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const inTitle = sit.title.toLowerCase().includes(q);
        const inCode = sit.code.toLowerCase().includes(q);
        const inSummary = sit.summary.toLowerCase().includes(q);
        const inBadge = sit.badge.toLowerCase().includes(q);
        const inSteps = sit.pasos.some(p => 
          p.title.toLowerCase().includes(q) || 
          p.description.toLowerCase().includes(q) ||
          p.actionItems.some(a => a.toLowerCase().includes(q))
        );
        return inTitle || inCode || inSummary || inBadge || inSteps;
      }
      return true;
    });
  }, [selectedCategory, selectedOperation, searchQuery]);

  // Currently selected situation
  const currentSituation = useMemo(() => {
    return SITUACIONES_INMOBILIARIAS.find(s => s.id === selectedSituationId) || SITUACIONES_INMOBILIARIAS[0];
  }, [selectedSituationId]);

  // Calculate progress for current situation
  const currentCompletedCount = useMemo(() => {
    return currentSituation.pasos.filter(p => completedSteps[`${currentSituation.id}_${p.id}`]).length;
  }, [currentSituation, completedSteps]);

  const currentProgressPct = Math.round((currentCompletedCount / currentSituation.pasos.length) * 100);

  const categoriesList: { id: string; label: string }[] = [
    { id: 'all', label: 'Todas las Situaciones' },
    { id: 'venta_bancaria', label: 'Ventas Bancarias & Deuda' },
    { id: 'arriendo_estrategico', label: 'Arriendos Especiales & Ley 21.461' },
    { id: 'herencias_judicial', label: 'Herencias, Embargos & Remates' },
    { id: 'legal_cbr', label: 'Poderes & Conservador (CBR)' },
    { id: 'especiales_terrenos', label: 'Parcelas, Locales & Ley del Mono' }
  ];

  return (
    <div className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 py-6 space-y-8 animate-fade-in">
      
      {/* Top Banner Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 border border-amber-500/30 shadow-2xl p-6 sm:p-8">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
              <Workflow className="w-3.5 h-3.5 text-amber-400" />
              <span>Playbook Operativo de Casos Reales en Chile</span>
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
              Situaciones Inmobiliarias & <span className="text-amber-400">Pasos a Seguir</span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Guía táctica para resolver las operaciones más desafiantes del corretaje chileno: 
              <strong className="text-amber-300 font-semibold"> ventas con deuda bancaria (1.800 UF, visita, fotos, metro, amenidades, bodega y alzamiento)</strong>, 
              arriendos transitorios mientras se vende, sucesiones con herederos sin posesión efectiva, embargos y parcelas.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-slate-400">
              <span className="flex items-center gap-1.5 bg-slate-800/80 px-2.5 py-1 rounded-lg border border-slate-700/60 text-slate-300 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> 12 Situaciones Críticas
              </span>
              <span className="flex items-center gap-1.5 bg-slate-800/80 px-2.5 py-1 rounded-lg border border-slate-700/60 text-slate-300 font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" /> Leyes 21.442, 21.461, CBR & CCom
              </span>
              <span className="flex items-center gap-1.5 bg-slate-800/80 px-2.5 py-1 rounded-lg border border-slate-700/60 text-slate-300 font-medium">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> Checklists Interactivos con Guardado
              </span>
            </div>
          </div>

          {/* Quick Action Badges */}
          <div className="flex flex-wrap lg:flex-col gap-2.5 w-full sm:w-auto">
            <button
              onClick={() => setActiveTab('playbook')}
              className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md ${
                activeTab === 'playbook'
                  ? 'bg-amber-500 text-slate-950 shadow-amber-500/20'
                  : 'bg-slate-800/90 hover:bg-slate-800 text-slate-300 border border-slate-700'
              }`}
            >
              <Workflow className="w-4 h-4" />
              <span>Ver las 12 Situaciones & Pasos</span>
            </button>

            <button
              onClick={() => setActiveTab('interactive_generator')}
              className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md ${
                activeTab === 'interactive_generator'
                  ? 'bg-amber-500 text-slate-950 shadow-amber-500/20'
                  : 'bg-slate-800/90 hover:bg-slate-800 text-slate-300 border border-slate-700'
              }`}
            >
              <Sliders className="w-4 h-4 text-cyan-400" />
              <span>Simulador / Asistente de Situación Propia</span>
            </button>

            {onOpenAiMentorWithContext && (
              <button
                onClick={() => onOpenAiMentorWithContext(
                  currentSituation.title,
                  `Hola Mentor, necesito asesoría paso a paso para la situación "${currentSituation.title}" en una propiedad de ${currentSituation.examplePropertyPrice || '1.800 UF'}. ¿Qué precauciones legales ante notario y en el CBR no debo olvidar?`
                )}
                className="px-4 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white transition-all cursor-pointer shadow-md shadow-indigo-600/20"
              >
                <Bot className="w-4 h-4 text-amber-300" />
                <span>Consultar Caso con Mentor IA</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Mode View */}
      {activeTab === 'playbook' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Situations Directory & Filters */}
          <div className="lg:col-span-4 xl:col-span-4 space-y-4">
            
            {/* Search and Filters Card */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar por caso, 1800 UF, deuda, metro, fotos..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500/50"
                />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* Category Dropdown */}
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-400">Filtrar por Especialidad:</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-xl px-3 py-2 focus:outline-none focus:border-amber-500/50 cursor-pointer"
                >
                  {categoriesList.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.label}</option>
                  ))}
                </select>
              </div>

              {/* Operation Type Buttons */}
              <div className="grid grid-cols-3 gap-1.5 pt-1">
                {(['all', 'Venta', 'Arriendo'] as const).map(op => (
                  <button
                    key={op}
                    onClick={() => setSelectedOperation(op)}
                    className={`py-1.5 text-[11px] font-semibold rounded-lg transition-all cursor-pointer text-center ${
                      selectedOperation === op
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                        : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
                    }`}
                  >
                    {op === 'all' ? 'Todas' : op}
                  </button>
                ))}
              </div>
            </div>

            {/* Situations List Directory */}
            <div className="space-y-2.5 max-h-[750px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-slate-800">
              {filteredSituaciones.length === 0 ? (
                <div className="p-8 text-center bg-slate-900/60 rounded-2xl border border-slate-800 text-slate-400 text-xs">
                  No se encontraron situaciones para los filtros seleccionados.
                </div>
              ) : (
                filteredSituaciones.map(sit => {
                  const isSelected = sit.id === selectedSituationId;
                  const completedForThis = sit.pasos.filter(p => completedSteps[`${sit.id}_${p.id}`]).length;
                  const pct = Math.round((completedForThis / sit.pasos.length) * 100);

                  return (
                    <div
                      key={sit.id}
                      onClick={() => setSelectedSituationId(sit.id)}
                      className={`p-3.5 rounded-2xl border transition-all cursor-pointer relative ${
                        isSelected
                          ? 'bg-slate-800/90 border-amber-500/60 shadow-lg shadow-amber-500/5 ring-1 ring-amber-500/30'
                          : 'bg-slate-900/80 hover:bg-slate-800/60 border-slate-800/80 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] font-black px-2 py-0.5 rounded-md ${
                            isSelected ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                          }`}>
                            {sit.code}
                          </span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            sit.operationType === 'Venta' 
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' 
                              : sit.operationType === 'Arriendo'
                              ? 'bg-blue-500/10 text-blue-400 border border-blue-500/30'
                              : 'bg-purple-500/10 text-purple-400 border border-purple-500/30'
                          }`}>
                            {sit.operationType}
                          </span>
                        </div>

                        <span className="text-[10px] text-slate-400 flex items-center gap-1">
                          <Clock className="w-3 h-3 text-slate-500" />
                          {sit.timeEstimate.split(' ')[0]} {sit.timeEstimate.split(' ')[1]}
                        </span>
                      </div>

                      <h3 className={`text-xs font-bold leading-snug line-clamp-2 ${
                        isSelected ? 'text-amber-300' : 'text-slate-100'
                      }`}>
                        {sit.title}
                      </h3>

                      <p className="text-[11px] text-slate-400 line-clamp-1 mt-1">
                        {sit.badge}
                      </p>

                      {/* Mini Progress Bar */}
                      <div className="mt-2.5 pt-2 border-t border-slate-800/60 flex items-center justify-between gap-2 text-[10px] text-slate-400">
                        <span>{completedForThis}/{sit.pasos.length} pasos</span>
                        <div className="flex-1 max-w-[80px] h-1.5 bg-slate-950 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-amber-500 to-emerald-400 transition-all duration-300"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className={`font-semibold ${pct === 100 ? 'text-emerald-400' : 'text-slate-400'}`}>
                          {pct}%
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Right Column: Detailed Situation Playbook with Steps */}
          <div className="lg:col-span-8 xl:col-span-8 space-y-6">
            
            {/* Active Situation Overview Header Card */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-7 shadow-xl space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="text-sm font-black px-3 py-1 rounded-xl bg-amber-500 text-slate-950 shadow-md">
                    SITUACIÓN {currentSituation.code}
                  </span>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 border border-slate-700">
                    {currentSituation.categoryLabel}
                  </span>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                    Operación: {currentSituation.operationType}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => resetSituationChecklist(currentSituation.id)}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-slate-200 text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                    title="Reiniciar casillas de verificación de esta situación"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Reiniciar Checklist</span>
                  </button>

                  {onOpenAiMentorWithContext && (
                    <button
                      onClick={() => onOpenAiMentorWithContext(
                        currentSituation.title,
                        `Estimado Mentor, necesito tu asesoría específica para resolver la Situación ${currentSituation.code}: "${currentSituation.title}". En el caso particular de ${currentSituation.examplePropertyPrice || 'un departamento en Chile'}, ¿cuál es la mejor estrategia para no trabar la operación?`
                      )}
                      className="px-3 py-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm"
                    >
                      <Bot className="w-3.5 h-3.5 text-amber-400" />
                      <span>Mentor IA</span>
                    </button>
                  )}
                </div>
              </div>

              <div>
                <h2 className="text-xl sm:text-2xl font-black text-white leading-tight">
                  {currentSituation.title}
                </h2>
                <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                  {currentSituation.summary}
                </p>
              </div>

              {/* Example Context Highlight (e.g. 1.800 UF, deuda bancaria, etc.) */}
              {currentSituation.exampleContext && (
                <div className="p-3.5 rounded-2xl bg-amber-500/5 border border-amber-500/20 flex items-start gap-3 text-xs">
                  <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 shrink-0">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-amber-300">
                      Caso Práctico Referencial ({currentSituation.examplePropertyPrice}):
                    </h4>
                    <p className="text-slate-300 mt-0.5 leading-relaxed">
                      {currentSituation.exampleContext}
                    </p>
                  </div>
                </div>
              )}

              {/* Progress Tracker Bar */}
              <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800/80 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-300 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    Progreso de Ejecución del Checklist:
                  </span>
                  <span className="font-bold text-amber-400">
                    {currentCompletedCount} de {currentSituation.pasos.length} pasos completados ({currentProgressPct}%)
                  </span>
                </div>
                <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-amber-500 via-emerald-400 to-cyan-400 transition-all duration-300"
                    style={{ width: `${currentProgressPct}%` }}
                  />
                </div>
                {currentProgressPct === 100 && (
                  <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center gap-2 mt-2">
                    <Award className="w-4 h-4 text-emerald-400" />
                    ¡Excelente trabajo! Has completado el 100% de los pasos operativos y legales de esta situación.
                  </div>
                )}
              </div>

              {/* Quick Metadata Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                <div className="p-2.5 rounded-xl bg-slate-950/50 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block font-medium">Tiempo Estimado</span>
                  <span className="text-xs font-bold text-slate-200">{currentSituation.timeEstimate}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950/50 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block font-medium">Dificultad</span>
                  <span className={`text-xs font-bold ${
                    currentSituation.difficulty === 'Fácil' ? 'text-emerald-400' :
                    currentSituation.difficulty === 'Media' ? 'text-amber-400' : 'text-rose-400'
                  }`}>{currentSituation.difficulty}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950/50 border border-slate-800 sm:col-span-2">
                  <span className="text-[10px] text-slate-400 block font-medium">Marco Jurídico Chileno</span>
                  <span className="text-xs font-semibold text-slate-300 truncate block">
                    {currentSituation.legalBase.join(' • ')}
                  </span>
                </div>
              </div>
            </div>

            {/* Step-by-Step Action Roadmap */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                  <Workflow className="w-5 h-5 text-amber-400" />
                  Pasos a Seguir para Gestionar esta Propiedad
                </h3>
                <span className="text-xs text-slate-400">
                  Haz clic en cada paso para marcarlo como ejecutado
                </span>
              </div>

              <div className="space-y-4">
                {currentSituation.pasos.map((paso, idx) => {
                  const stepKey = `${currentSituation.id}_${paso.id}`;
                  const isDone = !!completedSteps[stepKey];

                  return (
                    <div
                      key={paso.id}
                      className={`rounded-2xl border transition-all ${
                        isDone 
                          ? 'bg-slate-900/90 border-emerald-500/40 shadow-sm'
                          : 'bg-slate-900/70 border-slate-800/90 hover:border-slate-700'
                      }`}
                    >
                      {/* Step Header */}
                      <div className="p-4 sm:p-5 flex items-start justify-between gap-3 border-b border-slate-800/60">
                        <div className="flex items-start gap-3">
                          <button
                            onClick={() => toggleStep(stepKey)}
                            className="mt-0.5 text-slate-400 hover:text-emerald-400 transition-colors cursor-pointer shrink-0"
                            title={isDone ? 'Marcar como pendiente' : 'Marcar como completado'}
                          >
                            {isDone ? (
                              <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                            ) : (
                              <Circle className="w-6 h-6 text-slate-600 hover:text-slate-400" />
                            )}
                          </button>

                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-xs font-black px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/30">
                                Paso {paso.letter || idx + 1})
                              </span>
                              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-800 text-slate-400">
                                {paso.phase}
                              </span>
                              {isDone && (
                                <span className="text-[10px] font-bold text-emerald-400 flex items-center gap-1">
                                  <Check className="w-3 h-3" /> Completado (+25 XP)
                                </span>
                              )}
                            </div>

                            <h4 className={`text-sm sm:text-base font-bold ${
                              isDone ? 'text-slate-300 line-through' : 'text-white'
                            }`}>
                              {paso.title}
                            </h4>
                          </div>
                        </div>
                      </div>

                      {/* Step Content */}
                      <div className="p-4 sm:p-5 space-y-4 text-xs sm:text-sm">
                        <p className="text-slate-300 leading-relaxed">
                          {paso.description}
                        </p>

                        {/* Action Items Checklist */}
                        <div className="space-y-2">
                          <h5 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                            Acciones Clave a Ejecutar:
                          </h5>
                          <ul className="space-y-1.5 pl-1">
                            {paso.actionItems.map((item, aIdx) => (
                              <li key={aIdx} className="flex items-start gap-2 text-xs text-slate-200">
                                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Documents Required */}
                        {paso.documentsRequired && paso.documentsRequired.length > 0 && (
                          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-1">
                            <span className="text-[11px] font-bold text-cyan-300 flex items-center gap-1.5">
                              <FileText className="w-3.5 h-3.5 text-cyan-400" />
                              Documentos Necesarios en esta Etapa:
                            </span>
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {paso.documentsRequired.map((doc, dIdx) => (
                                <span key={dIdx} className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded-md border border-slate-700">
                                  {doc}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* ProTip and Warning Alert */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                          {paso.proTip && (
                            <div className="p-3 rounded-xl bg-amber-500/5 border border-amber-500/20 text-xs">
                              <span className="font-bold text-amber-400 flex items-center gap-1.5 mb-1">
                                <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
                                Consejo de Oro del Broker:
                              </span>
                              <p className="text-slate-300 leading-normal">
                                {paso.proTip}
                              </p>
                            </div>
                          )}

                          {paso.warningAlert && (
                            <div className="p-3 rounded-xl bg-rose-500/5 border border-rose-500/20 text-xs">
                              <span className="font-bold text-rose-400 flex items-center gap-1.5 mb-1">
                                <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                                Alerta Legal & Preventiva:
                              </span>
                              <p className="text-slate-300 leading-normal">
                                {paso.warningAlert}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Recommended Legal Clause & WhatsApp Pitch Tray */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              
              {/* Clause Sample */}
              {currentSituation.recommendedClauseSample && (
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs sm:text-sm font-bold text-white flex items-center gap-2">
                      <Scale className="w-4 h-4 text-amber-400" />
                      Cláusula Legal Notarial Recomendada
                    </h4>
                    <button
                      onClick={() => handleCopy(currentSituation.recommendedClauseSample!, 'clause')}
                      className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      {copiedId === 'clause' ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-400" />
                          <span className="text-emerald-400">¡Copiada!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copiar</span>
                        </>
                      )}
                    </button>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] sm:text-xs text-slate-300 leading-relaxed font-mono max-h-48 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-800">
                    {currentSituation.recommendedClauseSample}
                  </div>
                  <p className="text-[10px] text-slate-500">
                    * Cláusula adaptada para minutas de Promesa o Escritura Pública en Notarías de Chile.
                  </p>
                </div>
              )}

              {/* WhatsApp Pitch Template */}
              {currentSituation.whatsappPitchTemplate && (
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs sm:text-sm font-bold text-white flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-emerald-400" />
                      Script / Mensaje de WhatsApp para el Cliente
                    </h4>
                    <button
                      onClick={() => handleCopy(currentSituation.whatsappPitchTemplate!, 'pitch')}
                      className="px-2.5 py-1 rounded-lg bg-emerald-950/60 hover:bg-emerald-900/60 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      {copiedId === 'pitch' ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-400" />
                          <span className="text-emerald-400">¡Copiado!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copiar</span>
                        </>
                      )}
                    </button>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] sm:text-xs text-slate-300 leading-relaxed max-h-48 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-800">
                    {currentSituation.whatsappPitchTemplate}
                  </div>
                  <p className="text-[10px] text-slate-500">
                    * Envía este mensaje formal por WhatsApp o correo al propietario para transmitir seguridad inmediata.
                  </p>
                </div>
              )}
            </div>

          </div>
        </div>
      )}

      {/* Simulator / Interactive Custom Generator */}
      {activeTab === 'interactive_generator' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-8 animate-fade-in">
          <div className="max-w-3xl space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-bold">
              <Sliders className="w-3.5 h-3.5 text-cyan-400" />
              <span>Generador de Plan Táctico Inmobiliario a Medida</span>
            </div>
            <h2 className="text-xl sm:text-3xl font-black text-white">
              Simulador de Casos Personalizados
            </h2>
            <p className="text-slate-300 text-sm">
              Ingresa los datos de tu captación (ejemplo: departamento de 1.800 UF con deuda hipotecaria al banco, cercanía al metro y amenidades) y obtén de inmediato la hoja de ruta y el pitch de captación listo para imprimir o enviar.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Form Inputs Column 1 */}
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Tipo de Operación:</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setGeneratorData({ ...generatorData, operation: 'Venta' })}
                    className={`py-2 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                      generatorData.operation === 'Venta'
                        ? 'bg-amber-500/20 border-amber-500/50 text-amber-300'
                        : 'bg-slate-950 border-slate-800 text-slate-400'
                    }`}
                  >
                    Venta de Propiedad
                  </button>
                  <button
                    type="button"
                    onClick={() => setGeneratorData({ ...generatorData, operation: 'Arriendo' })}
                    className={`py-2 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                      generatorData.operation === 'Arriendo'
                        ? 'bg-blue-500/20 border-blue-500/50 text-blue-300'
                        : 'bg-slate-950 border-slate-800 text-slate-400'
                    }`}
                  >
                    Arriendo
                  </button>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Tipo de Inmueble:</label>
                <select
                  value={generatorData.propertyType}
                  onChange={(e) => setGeneratorData({ ...generatorData, propertyType: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500/50"
                >
                  <option value="Departamento">Departamento</option>
                  <option value="Casa Habitacional">Casa Habitacional</option>
                  <option value="Parcela de Agrado">Parcela de Agrado (5.000 m²)</option>
                  <option value="Local Comercial">Local Comercial</option>
                  <option value="Oficina">Oficina Comercial</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Precio Referencial (UF):</label>
                <input
                  type="number"
                  value={generatorData.priceUf}
                  onChange={(e) => setGeneratorData({ ...generatorData, priceUf: Number(e.target.value) })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500/50"
                  placeholder="Ej. 1800"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Ubicación / Comuna:</label>
                <input
                  type="text"
                  value={generatorData.comuna}
                  onChange={(e) => setGeneratorData({ ...generatorData, comuna: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500/50"
                  placeholder="Ej. Santiago Centro, Providencia, San Miguel..."
                />
              </div>
            </div>

            {/* Form Inputs Column 2 */}
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-300 block">Deuda Hipotecaria al Banco:</label>
                <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={generatorData.hasMortgageDebt}
                    onChange={(e) => setGeneratorData({ ...generatorData, hasMortgageDebt: e.target.checked })}
                    className="w-4 h-4 rounded text-amber-500 focus:ring-amber-500 bg-slate-950 border-slate-800"
                  />
                  <span>Mantiene deuda / saldo insoluto con banco</span>
                </label>

                {generatorData.hasMortgageDebt && (
                  <div className="pt-1">
                    <span className="text-[11px] text-slate-400 block mb-1">Saldo de Deuda Estimado (UF):</span>
                    <input
                      type="number"
                      value={generatorData.debtAmountUf}
                      onChange={(e) => setGeneratorData({ ...generatorData, debtAmountUf: Number(e.target.value) })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500/50"
                      placeholder="Ej. 1100"
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Bodega y Estacionamiento:</label>
                <div className="space-y-1.5 text-xs text-slate-300">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={generatorData.hasBodega}
                      onChange={(e) => setGeneratorData({ ...generatorData, hasBodega: e.target.checked })}
                      className="w-4 h-4 rounded text-amber-500 bg-slate-950 border-slate-800"
                    />
                    <span>Incluye Bodega subterránea</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={generatorData.hasEstacionamiento}
                      onChange={(e) => setGeneratorData({ ...generatorData, hasEstacionamiento: e.target.checked })}
                      className="w-4 h-4 rounded text-amber-500 bg-slate-950 border-slate-800"
                    />
                    <span>Incluye Estacionamiento propio</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Conectividad & Metro Cercano:</label>
                <input
                  type="text"
                  value={generatorData.metroStation}
                  onChange={(e) => setGeneratorData({ ...generatorData, metroStation: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500/50"
                  placeholder="Ej. Metro Moneda a 4 min a pie"
                />
              </div>
            </div>

            {/* Form Inputs Column 3 */}
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Amenidades del Edificio / Condominio:</label>
                <div className="space-y-1 text-xs text-slate-300">
                  {['Gimnasio', 'Piscina', 'Quincho', 'Lavandería', 'Conserjería 24/7 vigilada con CCTV', 'Áreas Verdes', 'Salón Gourmet'].map(amenity => {
                    const isChecked = generatorData.amenities.includes(amenity);
                    return (
                      <label key={amenity} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setGeneratorData({ ...generatorData, amenities: [...generatorData.amenities, amenity] });
                            } else {
                              setGeneratorData({ ...generatorData, amenities: generatorData.amenities.filter(a => a !== amenity) });
                            }
                          }}
                          className="w-3.5 h-3.5 rounded text-amber-500 bg-slate-950 border-slate-800"
                        />
                        <span>{amenity}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Situación Especial Adicional:</label>
                <select
                  value={generatorData.situationComplication}
                  onChange={(e) => setGeneratorData({ ...generatorData, situationComplication: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500/50"
                >
                  <option value="Venta con Deuda Bancaria vigente y arriendo transitorio">Venta con Deuda Bancaria y arriendo por mientras se vende</option>
                  <option value="Herederos que aún no hacen posesión efectiva">Casa con herederos sin posesión efectiva</option>
                  <option value="Propiedad con embargo o medida precautoria en CBR">Propiedad con embargo judicial civil</option>
                  <option value="Casa con ampliaciones no regularizadas">Casa con ampliaciones no regularizadas (Ley del Mono)</option>
                  <option value="Operación Estándar sin gravámenes">Operación Estándar limpia</option>
                </select>
              </div>

              <button
                type="button"
                onClick={() => {
                  setGeneratedPlan(true);
                  if (onEarnXP) onEarnXP(50, 'Generación de Plan Táctico Personalizado');
                }}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-amber-500/20"
              >
                <Sparkles className="w-4 h-4 text-slate-950" />
                <span>Generar Plan Paso a Paso & Pitch</span>
              </button>
            </div>
          </div>

          {/* Generated Result Sheet */}
          {generatedPlan && (
            <div className="mt-8 p-6 rounded-3xl bg-slate-950 border border-amber-500/40 shadow-2xl space-y-6 animate-fade-in">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
                <div>
                  <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider block">
                    Plan Táctico Inmobiliario Generado
                  </span>
                  <h3 className="text-xl font-black text-white">
                    {generatorData.operation} de {generatorData.propertyType} en {generatorData.comuna} ({generatorData.priceUf} UF)
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      const text = `PLAN TÁCTICO INMOBILIARIO:\n${generatorData.operation} de ${generatorData.propertyType} - ${generatorData.priceUf} UF\nUbicación: ${generatorData.comuna}\nDeuda Banco: ${generatorData.hasMortgageDebt ? `${generatorData.debtAmountUf} UF` : 'Sin deuda'}\nEquipamiento: Bodega (${generatorData.hasBodega ? 'Sí' : 'No'}), Estacionamiento (${generatorData.hasEstacionamiento ? 'Sí' : 'No'}), Metro: ${generatorData.metroStation}\nAmenidades: ${generatorData.amenities.join(', ')}`;
                      handleCopy(text, 'gen-plan');
                    }}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    {copiedId === 'gen-plan' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>Copiar Resumen</span>
                  </button>

                  {onOpenAiMentorWithContext && (
                    <button
                      onClick={() => onOpenAiMentorWithContext(
                        `${generatorData.operation} de ${generatorData.propertyType} (${generatorData.priceUf} UF)`,
                        `Hola Mentor, tengo un caso para ${generatorData.operation.toLowerCase()} un ${generatorData.propertyType.toLowerCase()} de ${generatorData.priceUf} UF en ${generatorData.comuna} con deuda bancaria de ${generatorData.debtAmountUf} UF, bodega, estacionamiento y amenidades (${generatorData.amenities.join(', ')}). ¿Cuáles son los pasos prioritarios para concretar la venta de forma expedita y sin contingencias legales?`
                      )}
                      className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Bot className="w-3.5 h-3.5" />
                      <span>Revisar con Mentor IA</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Financial Calculation Box */}
              {generatorData.hasMortgageDebt && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-900 border border-slate-800 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[11px]">Precio de Venta Acordado:</span>
                    <span className="text-base font-black text-white">{generatorData.priceUf} UF</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">Saldo Insoluto Deuda Banco:</span>
                    <span className="text-base font-black text-rose-400">-{generatorData.debtAmountUf} UF</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">Remanente Neto Propietario (aprox):</span>
                    <span className="text-base font-black text-emerald-400">
                      ~{Math.max(0, generatorData.priceUf - generatorData.debtAmountUf)} UF
                    </span>
                  </div>
                </div>
              )}

              {/* Step-by-Step Personalized Action Checklist */}
              <div className="space-y-3">
                <h4 className="text-sm font-black text-amber-400 uppercase tracking-wider flex items-center gap-2">
                  <Workflow className="w-4 h-4 text-amber-400" />
                  Hoja de Ruta Operativa In Situ:
                </h4>

                <div className="space-y-2 text-xs">
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-start gap-3">
                    <span className="px-2 py-0.5 rounded-md bg-amber-500 text-slate-950 font-bold shrink-0">a)</span>
                    <div>
                      <strong className="text-white block font-bold">Visita Técnica al Inmueble y Diagnóstico de Estado:</strong>
                      <span className="text-slate-300">
                        Inspeccionar personalmente el {generatorData.propertyType} en {generatorData.comuna}. Comprobar griferías, calefont, humedad en zócalos y chequear si está habitado o desocupado.
                      </span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-start gap-3">
                    <span className="px-2 py-0.5 rounded-md bg-amber-500 text-slate-950 font-bold shrink-0">b)</span>
                    <div>
                      <strong className="text-white block font-bold">Solicitud y Custodia de Llaves con la Propietaria:</strong>
                      <span className="text-slate-300">
                        Pedir las llaves de acceso a la propietaria o gestionar autorización escrita en Conserjería. Firmar la Orden de Venta en Exclusiva formalizada ante Notario con comisión del 2% + IVA.
                      </span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-start gap-3">
                    <span className="px-2 py-0.5 rounded-md bg-amber-500 text-slate-950 font-bold shrink-0">c)</span>
                    <div>
                      <strong className="text-white block font-bold">Sesión de Fotos Profesionales de los Mejores Ángulos:</strong>
                      <span className="text-slate-300">
                        Realizar sesión con luz natural de mañana o mediodía. Lente gran angular, encuadres a la altura del pecho. Tomas clave: living hacia terraza, cocina, dormitorios, baños y vistas despejadas.
                      </span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-start gap-3">
                    <span className="px-2 py-0.5 rounded-md bg-amber-500 text-slate-950 font-bold shrink-0">d)</span>
                    <div>
                      <strong className="text-white block font-bold">Dossier de Entorno Urbano, Metro y Servicios:</strong>
                      <span className="text-slate-300">
                        Destacar la conectividad exacta: {generatorData.metroStation}. Resaltar cercanía al centro, supermercados, universidades y clínicas en el dossier de comercialización.
                      </span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-start gap-3">
                    <span className="px-2 py-0.5 rounded-md bg-amber-500 text-slate-950 font-bold shrink-0">e)</span>
                    <div>
                      <strong className="text-white block font-bold">Auditoría de Amenidades y Espacios Comunes:</strong>
                      <span className="text-slate-300">
                        Verificar operatividad y estado de: {generatorData.amenities.join(', ')}. Certificar gasto común mensual y normas de conserjería 24/7 vigilada.
                      </span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-start gap-3">
                    <span className="px-2 py-0.5 rounded-md bg-amber-500 text-slate-950 font-bold shrink-0">f)</span>
                    <div>
                      <strong className="text-white block font-bold">Verificación de Bodega y Estacionamiento:</strong>
                      <span className="text-slate-300">
                        {generatorData.hasBodega ? 'Comprobar bodega subterránea asignada. ' : 'Sin bodega. '}
                        {generatorData.hasEstacionamiento ? 'Comprobar estacionamiento exclusivo y roles SII independientes en el CBR.' : 'Sin estacionamiento.'}
                      </span>
                    </div>
                  </div>

                  {generatorData.hasMortgageDebt && (
                    <div className="p-3 rounded-xl bg-slate-900 border border-amber-500/30 flex items-start gap-3">
                      <span className="px-2 py-0.5 rounded-md bg-amber-500 text-slate-950 font-bold shrink-0">g)</span>
                      <div>
                        <strong className="text-amber-300 block font-bold">Certificado de Deuda / Prepago y Cláusula de Alzamiento:</strong>
                        <span className="text-slate-300">
                          Instruir al dueño para solicitar el Certificado de Prepago bancario con fecha valor a 45 días ({generatorData.debtAmountUf} UF). Redactar la Promesa con cláusula de alzamiento y resguardo de Vales Vista en Notaría.
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Ready-to-Send WhatsApp Text */}
              <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5" />
                    Propuesta de Mensaje por WhatsApp para la Propietaria:
                  </span>
                  <button
                    onClick={() => {
                      const msg = `Estimada propietaria, preparé el plan de venta para su ${generatorData.propertyType.toLowerCase()} en ${generatorData.comuna} (${generatorData.priceUf} UF). Los pasos son:\n1) Coordinamos visita técnica y retiro de llaves bajo orden formal;\n2) Sesión de fotos con gran angular destacando luz natural;\n3) Difusión resaltando ${generatorData.metroStation}, ${generatorData.amenities.slice(0, 3).join(', ')}${generatorData.hasBodega ? ', bodega' : ''}${generatorData.hasEstacionamiento ? ' y estacionamiento' : ''};\n${generatorData.hasMortgageDebt ? `4) Gestionamos la liquidación de deuda de su banco (${generatorData.debtAmountUf} UF) para alzar la hipoteca en Notaría y asegurar que reciba su saldo neto de forma 100% legal.` : '4) Verificación de títulos limpios en el CBR para escriturar rápido.'}\n¿Le acomoda que coordinemos la visita esta semana?`;
                      handleCopy(msg, 'gen-wa');
                    }}
                    className="px-2.5 py-1 rounded-md bg-emerald-900/60 hover:bg-emerald-800 text-emerald-200 text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    {copiedId === 'gen-wa' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>Copiar WhatsApp</span>
                  </button>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed font-sans">
                  "Estimada propietaria, preparé el plan de venta para su {generatorData.propertyType.toLowerCase()} en {generatorData.comuna} ({generatorData.priceUf} UF). Los pasos son:
                  1) Coordinamos visita técnica y retiro de llaves bajo orden formal;
                  2) Sesión de fotos con gran angular destacando luz natural;
                  3) Difusión resaltando {generatorData.metroStation}, {generatorData.amenities.slice(0, 3).join(', ')}{generatorData.hasBodega ? ', bodega' : ''}{generatorData.hasEstacionamiento ? ' y estacionamiento' : ''};
                  {generatorData.hasMortgageDebt ? ` 4) Gestionamos la liquidación de deuda de su banco (${generatorData.debtAmountUf} UF) para alzar la hipoteca en Notaría y asegurar que reciba su saldo neto de forma 100% legal.` : ' 4) Verificación de títulos limpios en el CBR para escriturar rápido.'}
                  ¿Le acomoda que coordinemos la visita esta semana?"
                </p>
              </div>

            </div>
          )}
        </div>
      )}

    </div>
  );
};

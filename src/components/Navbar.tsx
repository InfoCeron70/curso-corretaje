import React from 'react';
import { 
  Building2, 
  GraduationCap, 
  Layers,
  Scale, 
  Sparkles, 
  Calculator, 
  Award, 
  Bot, 
  BookOpen, 
  MessageSquareQuote, 
  CheckCircle2, 
  Sun, 
  Moon, 
  Cloud, 
  CloudCheck, 
  Zap, 
  PhoneCall, 
  Key, 
  Presentation, 
  Compass, 
  Crown,
  FileCheck,
  TrendingUp,
  Share2,
  Receipt,
  Percent,
  Ruler,
  Gavel,
  FileText,
  Mic,
  Workflow,
  RefreshCw,
  Home
} from 'lucide-react';
import { TabType, UserProgress, CareerState } from '../types';
import { COURSE_MODULES } from '../data/courseModules';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  currentTab: TabType;
  setCurrentTab: (tab: TabType) => void;
  progress: UserProgress;
  careerState?: CareerState;
  totalLessonsCount: number;
  onOpenAiMentor: () => void;
  onOpenGlossary: () => void;
  onOpenAuth: () => void;
  onForceSync?: () => void;
  isSyncingCloud?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  setCurrentTab,
  progress,
  careerState,
  totalLessonsCount,
  onOpenAiMentor,
  onOpenGlossary,
  onOpenAuth,
  onForceSync,
  isSyncingCloud
}) => {
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuth();
  const completedCount = progress.completedLessons.length;
  const progressPct = totalLessonsCount > 0 ? Math.round((completedCount / totalLessonsCount) * 100) : 0;

  const navItems: { id: TabType; label: string; badge?: string; icon: React.ComponentType<{ className?: string }>; category?: string }[] = [
    { id: 'academy', label: 'Aula Virtual', badge: `${COURSE_MODULES.length} Módulos`, icon: GraduationCap },
    { id: 'toctoc', label: 'TocToc Propiedades', badge: 'Venta / Arriendo', icon: Home },
    { id: 'situaciones', label: 'Situaciones Inmobiliarias', badge: '12 Casos & Pasos', icon: Workflow },
    { id: 'artifacts', label: 'Artefactos Didácticos', badge: '6 Talleres', icon: Sparkles },
    { id: 'whatsappagent', label: 'Agente Red WhatsApp', badge: 'Canje & Pasos', icon: MessageSquareQuote },
    { id: 'pdfagent', label: 'Agente Manual PDF', badge: '5 Preguntas IA', icon: FileText },
    { id: 'career', label: 'Modo Carrera & XP', badge: `${careerState?.currentXP || 0} XP`, icon: Crown },
    { id: 'coldcalling', label: 'Cold Calling Gym', badge: 'Llamadas', icon: PhoneCall },
    { id: 'showings', label: 'Showings Trainer', badge: 'Visitas', icon: Key },
    { id: 'pitchdeck', label: 'Pitch Deck & ACM', badge: 'Exclusiva 2%', icon: Presentation },
    { id: 'mortgage', label: 'Mortgage & Cierre', badge: 'Finanzas', icon: Calculator },
    { id: 'titleaudit', label: 'Auditor Títulos CBR', badge: '10 Años', icon: Scale },
    { id: 'contracts', label: 'Contratos Notariales', badge: 'Blindados', icon: FileCheck },
    { id: 'crmpipeline', label: 'CRM & Pipeline', badge: 'Ventas', icon: TrendingUp },
    { id: 'rentalsmls', label: 'Arriendos & MLS', badge: 'Canje 50/50', icon: Share2 },
    { id: 'taxhub', label: 'Tributación SII', badge: '8.000 UF', icon: Receipt },
    { id: 'investment', label: 'Inversión & Flipping', badge: 'Cap Rate', icon: Percent },
    { id: 'urbancip', label: 'Cabida & Terrenos', badge: 'Normas CIP', icon: Ruler },
    { id: 'auctions', label: 'Remates Judiciales', badge: 'Purga Hip.', icon: Gavel },
    { id: 'masterplan', label: 'Comunas & PRC', badge: 'Mercado', icon: Compass },
    { id: 'finaldegree', label: 'Examen de Grado', badge: 'Acreditación', icon: Award },
    { id: 'speedquiz', label: 'Speed Quiz', badge: 'Desafío', icon: Zap },
    { id: 'flashcards', label: 'Flashcards 3D', badge: 'Memoria', icon: Layers },
    { id: 'roleplay', label: 'Simulador Objeciones', badge: 'Práctica', icon: MessageSquareQuote },
    { id: 'legal', label: 'Gestión Legal', badge: '12 Apps', icon: Scale },
    { id: 'marketing', label: 'Marketing Studio', badge: 'IA Copy', icon: Sparkles },
    { id: 'calculators', label: 'Calculadoras', badge: '8 Apps', icon: Calculator },
    { id: 'manual', label: 'Manual & Soporte', badge: 'Guía', icon: BookOpen },
    { id: 'exam', label: 'Certificación', badge: 'Diploma', icon: Award }
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-slate-900/98 dark:bg-slate-900/98 light:bg-white/98 backdrop-blur-lg border-b border-slate-800 shadow-2xl transition-colors duration-200">
      
      {/* Tier 1: Brand & Global Control Actions */}
      <div className="w-full border-b border-slate-800/80 px-3 sm:px-6 py-2.5">
        <div className="max-w-[1600px] mx-auto flex items-center justify-between gap-3">
          
          {/* Brand Logo & Tag */}
          <div 
            onClick={() => setCurrentTab('academy')}
            className="flex items-center gap-3 cursor-pointer group shrink-0"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-amber-400 to-orange-500 p-0.5 shadow-md shadow-amber-500/25 group-hover:scale-105 transition-transform shrink-0">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Building2 className="w-5 h-5 text-amber-400" />
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-base sm:text-lg tracking-tight text-white group-hover:text-amber-400 transition-colors whitespace-nowrap">
                  Corretaje Pro
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/40">
                  Chile 🇨🇱
                </span>
              </div>
              <span className="text-[11px] text-slate-400 hidden sm:inline">
                Plataforma de Formación & Gestión Inmobiliaria
              </span>
            </div>
          </div>

          {/* Utility Actions (Theme, Glossary, Cloud Sync, Mentor IA) */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            
            {/* Progress Badge */}
            <div 
              onClick={() => setCurrentTab('academy')}
              title={`Sesión guardada: ${progress.lastVisitedModuleId || 'Módulo 1'} - ${progress.lastVisitedLessonId || 'Lección 1'}. Haz clic para ir al aula.`}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800/90 border border-slate-700/80 text-xs shrink-0 shadow-sm cursor-pointer hover:border-amber-500/50 hover:bg-slate-800 transition-all"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] text-slate-400 font-medium">Avance</span>
                  <span className="text-xs font-bold text-white leading-none">
                    {completedCount}/{totalLessonsCount}
                  </span>
                  <span className="text-[10px] font-semibold text-emerald-400">({progressPct}%)</span>
                </div>
                <div className="w-16 h-1.5 bg-slate-700 rounded-full overflow-hidden mt-1">
                  <div 
                    className="h-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-500 rounded-full"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Career XP Badge */}
            {careerState && (
              <button
                onClick={() => setCurrentTab('career')}
                title="Ver Progreso de Carrera, Rango y Misiones"
                className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-950/60 border border-amber-500/40 hover:border-amber-400 text-amber-300 text-xs font-bold transition-all shrink-0 cursor-pointer shadow-sm active:scale-95"
              >
                <Crown className="w-4 h-4 text-amber-400" />
                <div className="flex flex-col text-left leading-tight">
                  <span className="text-[10px] text-amber-400/80 uppercase font-black">Rango</span>
                  <span className="text-xs font-black text-white">{careerState.currentXP} XP</span>
                </div>
              </button>
            )}

            {/* Theme Toggle Button (Dark / Light) */}
            <button
              id="btn-toggle-theme"
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Cambiar a Modo Claro' : 'Cambiar a Modo Oscuro'}
              aria-label={theme === 'dark' ? 'Cambiar a Modo Claro' : 'Cambiar a Modo Oscuro'}
              className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 text-xs font-semibold flex items-center gap-2 transition-all shadow-sm active:scale-95 cursor-pointer shrink-0"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span className="text-xs font-bold">Claro</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-indigo-400" />
                  <span className="text-xs font-bold">Oscuro</span>
                </>
              )}
            </button>

            {/* Glossary Button */}
            <button
              id="btn-open-glossary"
              onClick={onOpenGlossary}
              title="Glosario Inmobiliario y Legal de Chile"
              className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 text-xs font-semibold flex items-center gap-2 transition-colors shrink-0 shadow-sm"
            >
              <BookOpen className="w-4 h-4 text-blue-400" />
              <span className="text-xs font-bold">Glosario</span>
            </button>

            {/* Firestore Cloud Sync / Account Button */}
            <button
              id="btn-open-auth-cloud"
              onClick={onOpenAuth}
              title={user ? `Conectado como ${user.displayName || user.email || 'Estudiante'} (Firestore Sincronizado)` : 'Conectar Cuenta Firebase Firestore'}
              className={`px-3 py-2 rounded-xl border text-xs font-bold flex items-center gap-2 transition-all shadow-sm active:scale-95 cursor-pointer shrink-0 ${
                user 
                  ? 'bg-emerald-950/70 border-emerald-500/50 text-emerald-300 hover:bg-emerald-900/80' 
                  : 'bg-indigo-950/70 border-indigo-500/50 text-indigo-300 hover:bg-indigo-900/80'
              }`}
            >
              {user ? (
                <>
                  {user.photoURL ? (
                    <img 
                      src={user.photoURL} 
                      alt="Avatar" 
                      className="w-4 h-4 rounded-full border border-emerald-400 object-cover" 
                    />
                  ) : (
                    <CloudCheck className="w-4 h-4 text-emerald-400" />
                  )}
                  <span className="text-xs font-bold text-emerald-300 max-w-[90px] truncate">
                    {user.displayName?.split(' ')[0] || 'Nube'}
                  </span>
                </>
              ) : (
                <>
                  <Cloud className="w-4 h-4 text-indigo-400" />
                  <span className="text-xs font-bold">Nube</span>
                </>
              )}
            </button>

            {/* Force Sync Button */}
            <button
              id="btn-force-sync"
              onClick={onForceSync}
              disabled={isSyncingCloud}
              title="Forzar Sincronización Inmediata con la Nube (soluciona desfase entre computadores)"
              className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm active:scale-95 cursor-pointer shrink-0 disabled:opacity-60"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-cyan-400 ${isSyncingCloud ? 'animate-spin' : ''}`} />
              <span className="text-xs font-bold hidden sm:inline">
                {isSyncingCloud ? 'Sincronizando...' : 'Forzar Sync'}
              </span>
            </button>

            {/* TocToc Direct Access Button */}
            <button
              id="btn-nav-toctoc"
              onClick={() => setCurrentTab('toctoc')}
              title="Consultar Propiedades & Tasador TocToc Chile"
              className={`px-3 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition-all shadow-sm active:scale-95 cursor-pointer shrink-0 ${
                currentTab === 'toctoc'
                  ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 ring-2 ring-orange-400 font-black'
                  : 'bg-slate-800 hover:bg-slate-700 text-orange-400 border border-orange-500/40 hover:border-orange-400'
              }`}
            >
              <Building2 className="w-4 h-4 text-orange-400" />
              <span className="font-black tracking-tight">TocToc</span>
              <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-orange-500/20 text-orange-300 hidden md:inline">
                Propiedades
              </span>
            </button>

            {/* Situaciones Direct Access Button */}
            <button
              id="btn-nav-situaciones"
              onClick={() => setCurrentTab('situaciones')}
              title="Situaciones Inmobiliarias & Pasos a Seguir (12 Casos)"
              className={`px-3 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition-all shadow-sm active:scale-95 cursor-pointer shrink-0 ${
                currentTab === 'situaciones'
                  ? 'bg-amber-500 text-slate-950 ring-2 ring-amber-400'
                  : 'bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/40'
              }`}
            >
              <Workflow className="w-4 h-4 text-amber-400" />
              <span className="font-black">Situaciones</span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-400/20 text-amber-300 hidden md:inline">
                Pasos
              </span>
            </button>

            {/* AI Real Estate Mentor (Primary Call to Action) */}
            <button
              id="btn-open-ai-mentor"
              onClick={onOpenAiMentor}
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-extrabold text-xs flex items-center gap-2 shadow-lg shadow-amber-500/25 hover:scale-105 active:scale-95 transition-all shrink-0 cursor-pointer"
            >
              <Bot className="w-4 h-4 text-slate-950" />
              <span>Mentor IA</span>
              <span className="flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-slate-950/20 text-[10px] font-black uppercase tracking-wider">
                <Mic className="w-2.5 h-2.5" />
                <span>Voz</span>
              </span>
            </button>
          </div>

        </div>
      </div>

      {/* Tier 2: Dedicated, Spacious Navigation Bar for All 9 Modules */}
      <div className="w-full bg-slate-950/95 dark:bg-slate-950/95 light:bg-slate-100/95 border-b border-slate-800/80 px-2 sm:px-6 py-1.5 shadow-inner">
        <div className="max-w-[1600px] mx-auto flex items-center gap-1.5 sm:gap-2 overflow-x-auto scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent py-0.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-btn-${item.id}`}
                onClick={() => setCurrentTab(item.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs sm:text-sm transition-all duration-200 whitespace-nowrap cursor-pointer shrink-0 ${
                  isActive 
                    ? 'bg-amber-500 text-slate-950 font-extrabold shadow-md shadow-amber-500/30 scale-[1.02]' 
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/90 font-medium'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-slate-950' : 'text-amber-400'}`} />
                <span>{item.label}</span>
                {item.badge && !isActive && (
                  <span className="hidden 2xl:inline text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

    </header>
  );
};

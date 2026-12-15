import React, { useState, useEffect } from 'react';
import { 
  Target, 
  Scale, 
  Sparkles, 
  TrendingUp, 
  Building2,
  CheckCircle2, 
  Circle, 
  Clock, 
  Copy, 
  Check, 
  AlertTriangle, 
  ChevronRight, 
  ChevronLeft, 
  HelpCircle, 
  PlayCircle,
  Award,
  ArrowRight,
  Bookmark,
  BookOpenCheck,
  MessageSquareCode,
  Lightbulb,
  Eye,
  EyeOff,
  Send,
  Layers,
  CheckSquare,
  Square,
  CheckCheck,
  User,
  Bot,
  BadgePercent,
  Edit3
} from 'lucide-react';
import { COURSE_MODULES } from '../data/courseModules';
import { Module, Lesson, TabType } from '../types';
import { ActionPlan30Days } from './ActionPlan30Days';

interface CourseAcademyProps {
  completedLessons: string[];
  onToggleLessonComplete: (lessonId: string, moduleId?: string) => void;
  onNavigateToTab: (tab: TabType) => void;
  onNavigateToFlashcards?: (moduleId: string) => void;
  lastVisitedModuleId?: string;
  lastVisitedLessonId?: string;
  lastLessonByModule?: Record<string, string>;
  onUpdateLastPosition?: (moduleId: string, lessonId: string) => void;
  onRecordQuizEvaluation?: (lessonTitle: string, moduleId: string, lessonId: string, scorePct: number, passed: boolean) => void;
}

export const CourseAcademy: React.FC<CourseAcademyProps> = ({
  completedLessons,
  onToggleLessonComplete,
  onNavigateToTab,
  onNavigateToFlashcards,
  lastVisitedModuleId,
  lastVisitedLessonId,
  lastLessonByModule,
  onUpdateLastPosition,
  onRecordQuizEvaluation
}) => {
  const [academyView, setAcademyView] = useState<'modules' | 'action_plan'>('modules');
  
  // Track last visited lesson per module
  const [moduleLastLessons, setModuleLastLessons] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = { ...(lastLessonByModule || {}) };
    if (lastVisitedModuleId && lastVisitedLessonId) {
      initial[lastVisitedModuleId] = lastVisitedLessonId;
    }
    return initial;
  });

  const [selectedModuleId, setSelectedModuleId] = useState<string>(
    lastVisitedModuleId && COURSE_MODULES.some(m => m.id === lastVisitedModuleId)
      ? lastVisitedModuleId
      : COURSE_MODULES[0].id
  );
  const [selectedLessonId, setSelectedLessonId] = useState<string>(
    lastVisitedLessonId || COURSE_MODULES[0].lessons[0].id
  );
  const [copiedScriptId, setCopiedScriptId] = useState<string | null>(null);

  // Sync state if user logs in and cloud/localStorage restores last position
  useEffect(() => {
    if (lastVisitedModuleId && COURSE_MODULES.some(m => m.id === lastVisitedModuleId)) {
      setSelectedModuleId(lastVisitedModuleId);
    }
    if (lastVisitedLessonId) {
      setSelectedLessonId(lastVisitedLessonId);
    }
  }, [lastVisitedModuleId, lastVisitedLessonId]);

  useEffect(() => {
    if (lastLessonByModule && Object.keys(lastLessonByModule).length > 0) {
      setModuleLastLessons(prev => ({ ...prev, ...lastLessonByModule }));
    }
  }, [lastLessonByModule]);

  // Ensure selectedLessonId always belongs to selectedModuleId and persists
  useEffect(() => {
    const mod = COURSE_MODULES.find(m => m.id === selectedModuleId);
    if (mod) {
      const lessonExists = mod.lessons.some(l => l.id === selectedLessonId);
      if (!lessonExists) {
        const savedInMod = moduleLastLessons[selectedModuleId];
        const targetLesson = (savedInMod && mod.lessons.some(l => l.id === savedInMod))
          ? savedInMod
          : (mod.lessons.find(l => !completedLessons.includes(l.id))?.id || mod.lessons[0].id);
        setSelectedLessonId(targetLesson);
        setModuleLastLessons(prev => ({ ...prev, [selectedModuleId]: targetLesson }));
        onUpdateLastPosition?.(selectedModuleId, targetLesson);
      }
    }
  }, [selectedModuleId, selectedLessonId, moduleLastLessons, completedLessons, onUpdateLastPosition]);
  
  // Quiz state for current lesson
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<Record<string, boolean>>({});

  // Practical Feedback state
  const [userFeedbackAnswers, setUserFeedbackAnswers] = useState<Record<string, string>>({});
  const [revealedFeedback, setRevealedFeedback] = useState<Record<string, boolean>>({});
  const [checkedRubricItems, setCheckedRubricItems] = useState<Record<string, number[]>>({});

  const currentModule = COURSE_MODULES.find(m => m.id === selectedModuleId) || COURSE_MODULES[0];
  const currentLesson = currentModule.lessons.find(l => l.id === selectedLessonId) || currentModule.lessons[0];

  // All lessons flat for next/prev navigation
  const allLessons = COURSE_MODULES.flatMap(m => m.lessons);
  const currentIndex = allLessons.findIndex(l => l.id === currentLesson.id);
  const prevLesson = currentIndex > 0 ? allLessons[currentIndex - 1] : null;
  const nextLesson = currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null;

  const isLessonCompleted = completedLessons.includes(currentLesson.id);

  const handleCopyScript = (scriptText: string, scriptId: string) => {
    navigator.clipboard.writeText(scriptText);
    setCopiedScriptId(scriptId);
    setTimeout(() => setCopiedScriptId(null), 2500);
  };

  const handleSelectQuizOption = (questionId: string, optionIndex: number) => {
    setQuizAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleSubmitQuiz = (lessonId: string) => {
    setQuizSubmitted(prev => ({ ...prev, [lessonId]: true }));
    if (!completedLessons.includes(lessonId)) {
      onToggleLessonComplete(lessonId, selectedModuleId);
    }
    setModuleLastLessons(prev => ({ ...prev, [selectedModuleId]: lessonId }));
    onUpdateLastPosition?.(selectedModuleId, lessonId);

    // Calculate score and record evaluation
    if (currentLesson.quiz && currentLesson.quiz.length > 0) {
      let correct = 0;
      currentLesson.quiz.forEach(q => {
        if (quizAnswers[q.id] === q.correctIndex) {
          correct++;
        }
      });
      const scorePct = Math.round((correct / currentLesson.quiz.length) * 100);
      onRecordQuizEvaluation?.(currentLesson.title, selectedModuleId, lessonId, scorePct, scorePct >= 70);
    }
  };

  const handleToggleRubricItem = (fbId: string, itemIdx: number) => {
    setCheckedRubricItems(prev => {
      const current = prev[fbId] || [];
      if (current.includes(itemIdx)) {
        return { ...prev, [fbId]: current.filter(i => i !== itemIdx) };
      } else {
        return { ...prev, [fbId]: [...current, itemIdx] };
      }
    });
  };

  const getModuleIcon = (iconName: string) => {
    switch (iconName) {
      case 'Target': return <Target className="w-5 h-5" />;
      case 'Scale': return <Scale className="w-5 h-5" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5" />;
      case 'Building2': return <Building2 className="w-5 h-5" />;
      case 'TrendingUp': return <TrendingUp className="w-5 h-5" />;
      case 'Award': return <Award className="w-5 h-5" />;
      default: return <BookOpenCheck className="w-5 h-5" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
      
      {/* Hero Banner with Course Overview */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border border-slate-800 p-6 sm:p-8 shadow-2xl">
        <div className="absolute -right-10 -bottom-10 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 grid lg:grid-cols-3 gap-6 items-center">
          <div className="lg:col-span-2 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold tracking-wide uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              Programa Certificado • Red Corredores de Propiedades Chile
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
              Curso de Corretaje de Propiedades
            </h1>
            <p className="text-amber-400 font-semibold text-sm sm:text-base">
              Mención Tasaciones de Bienes Raíces Urbanos y Marketing Inmobiliario Digital
            </p>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Basado en el manual y metodología de <strong className="text-white">Félix San Martín Rebolledo</strong> (Ingeniero de Ejecución, Tasador y Broker Inmobiliario). Domina los {COURSE_MODULES.length} módulos ({allLessons.length} lecciones): Formalidades SII 2ª/1ª categoría, Engranaje CBRS y Archivo Judicial, Tasaciones y Estudio de Cabida, Financiamiento Hipotecario y 16 pasos, Marketing Digital multicanal y Gestión Notarial de Arriendos.
            </p>
          </div>

          <div className="bg-slate-950/70 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-slate-700/60 space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Tu Progreso General</span>
              <span className="text-amber-400 font-bold">
                {completedLessons.length} de {allLessons.length} Lecciones
              </span>
            </div>
            <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-amber-500 to-emerald-500 rounded-full transition-all duration-500"
                style={{ width: `${(completedLessons.length / allLessons.length) * 100}%` }}
              />
            </div>
            <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
              <button
                onClick={() => onNavigateToTab('artifacts')}
                className="col-span-2 p-2.5 rounded-xl bg-gradient-to-r from-indigo-500/25 via-purple-500/25 to-teal-500/15 hover:from-indigo-500/35 hover:to-purple-500/35 text-slate-200 border border-indigo-500/50 text-left transition-all cursor-pointer flex items-center justify-between shadow-sm"
              >
                <div>
                  <span className="block text-[10px] text-indigo-300 font-bold">✨ 6 Artefactos Didácticos Interactivos</span>
                  <span className="font-extrabold text-indigo-200 text-xs">Role-Play • Flujograma CBR • Auditor de Títulos • Calculadoras</span>
                </div>
                <ChevronRight className="w-4 h-4 text-indigo-400 shrink-0" />
              </button>

              <button
                onClick={() => onNavigateToTab('pdfagent')}
                className="col-span-2 p-2 rounded-xl bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-amber-500/10 hover:from-amber-500/30 hover:to-orange-500/30 text-slate-200 border border-amber-500/40 text-left transition-all cursor-pointer flex items-center justify-between shadow-sm"
              >
                <div>
                  <span className="block text-[10px] text-amber-400 font-bold">🤖 Agente Manual PDF (MANUAL-DEL-CURSO...)</span>
                  <span className="font-extrabold text-amber-300">Consultas con IA & 5 Preguntas Didácticas</span>
                </div>
                <ChevronRight className="w-4 h-4 text-amber-400 shrink-0" />
              </button>
              <button
                onClick={() => onNavigateToTab('speedquiz')}
                className="p-2 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-slate-200 border border-amber-500/30 text-left transition-colors cursor-pointer"
              >
                <span className="block text-[10px] text-amber-400 font-bold">⚡ Desafío</span>
                <span className="font-bold text-amber-300">Speed Quiz & Ranking</span>
              </button>
              <button
                onClick={() => onNavigateToTab('legal')}
                className="p-2 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 text-slate-200 border border-blue-500/30 text-left transition-colors cursor-pointer"
              >
                <span className="block text-[10px] text-blue-400 font-bold">📁 Documental</span>
                <span className="font-bold text-blue-300">Carpetas & Contratos</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Academy Navigation Tabs (Study Modules vs 30-Day Action Plan) */}
      <div className="bg-slate-900 p-1.5 rounded-2xl border border-slate-800 flex items-center overflow-x-auto gap-2 shadow-md">
        <button
          onClick={() => setAcademyView('modules')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
            academyView === 'modules'
              ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <BookOpenCheck className="w-4 h-4" />
          <span>{COURSE_MODULES.length} Módulos del Curso Oficial</span>
        </button>

        <button
          onClick={() => setAcademyView('action_plan')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
            academyView === 'action_plan'
              ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <TrendingUp className="w-4 h-4" />
          <span>Plan de Acción a 30 Días & Hoja de Ruta (M7)</span>
        </button>
      </div>

      {academyView === 'action_plan' ? (
        <ActionPlan30Days />
      ) : (
        <>
          {/* Where User Left Off - Smart Cloud Resume Banner */}
          {lastVisitedModuleId && (
            <div className="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-indigo-950/80 via-slate-900 to-slate-950 border border-amber-500/40 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30 shrink-0 shadow-sm">
                  <Bookmark className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-amber-400 uppercase font-black tracking-wider block">
                      Última Posición de Estudio Guardada
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Sincronizado
                    </span>
                  </div>
                  <span className="text-white font-bold text-xs sm:text-sm block mt-0.5">
                    {(() => {
                      const mod = COURSE_MODULES.find(m => m.id === lastVisitedModuleId);
                      const lesson = COURSE_MODULES.flatMap(m => m.lessons).find(l => l.id === lastVisitedLessonId);
                      const modTitle = mod ? mod.title.replace(/^Módulo\s+\d+:\s*/i, '') : 'Módulo';
                      const modNum = mod?.number || 1;
                      return (
                        <>
                          <span className="text-white">Módulo {modNum}: {modTitle}</span>
                          <span className="text-slate-500 mx-1.5">›</span>
                          <span className="text-amber-300 font-semibold">{lesson?.title || ''}</span>
                        </>
                      );
                    })()}
                  </span>
                </div>
              </div>
              <button
                onClick={() => {
                  setSelectedModuleId(lastVisitedModuleId);
                  if (lastVisitedLessonId) {
                    setSelectedLessonId(lastVisitedLessonId);
                  }
                  window.scrollTo({ top: 350, behavior: 'smooth' });
                }}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs inline-flex items-center gap-2 transition-all shadow-md shrink-0 self-start sm:self-auto hover:scale-105 active:scale-95 cursor-pointer"
              >
                <span>Continuar Estudiando</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Module Selector Tabs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {COURSE_MODULES.map((module) => {
          const isSelected = module.id === selectedModuleId;
          const completedInModule = module.lessons.filter(l => completedLessons.includes(l.id)).length;
          const isModuleDone = completedInModule === module.lessons.length;
          const savedLessonId = moduleLastLessons[module.id];
          const savedLessonObj = module.lessons.find(l => l.id === savedLessonId);

          return (
            <button
              key={module.id}
              id={`mod-card-${module.id}`}
              onClick={() => {
                setSelectedModuleId(module.id);
                // Retrieve saved lesson in this module or first uncompleted
                let targetLessonId: string;
                if (savedLessonId && module.lessons.some(l => l.id === savedLessonId)) {
                  targetLessonId = savedLessonId;
                } else {
                  const firstUncompleted = module.lessons.find(l => !completedLessons.includes(l.id));
                  targetLessonId = firstUncompleted ? firstUncompleted.id : module.lessons[0].id;
                }
                setSelectedLessonId(targetLessonId);
                setModuleLastLessons(prev => ({ ...prev, [module.id]: targetLessonId }));
                onUpdateLastPosition?.(module.id, targetLessonId);
              }}
              className={`relative rounded-2xl p-4 sm:p-5 text-left transition-all duration-300 border flex flex-col justify-between min-h-[145px] ${
                isSelected
                  ? 'bg-slate-800/90 border-amber-500 shadow-lg shadow-amber-500/10 ring-2 ring-amber-500/20'
                  : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 hover:bg-slate-800/50'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                    isSelected ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-400 border border-slate-700'
                  }`}>
                    Módulo 0{module.number}
                  </span>
                  {isModuleDone ? (
                    <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/30">
                      <CheckCircle2 className="w-3 h-3" /> Listo
                    </span>
                  ) : (
                    <span className="text-[10px] text-slate-400 font-medium">
                      {completedInModule}/{module.lessons.length}
                    </span>
                  )}
                </div>

                <div className="flex items-start gap-3">
                  <div className={`p-2.5 rounded-xl bg-gradient-to-br ${module.color} text-white shrink-0 shadow-md`}>
                    {getModuleIcon(module.iconName)}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-sm text-white leading-tight">
                      {module.title}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-2 mt-1">
                      {module.subtitle}
                    </p>
                  </div>
                </div>

                {/* Module current session tag */}
                {(() => {
                  const targetLesson = savedLessonObj || module.lessons.find(l => !completedLessons.includes(l.id)) || module.lessons[0];
                  if (isModuleDone) {
                    return (
                      <span className="text-[10px] text-emerald-400 font-semibold truncate flex items-center gap-1 mt-2.5 pt-2 border-t border-slate-800/60">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                        <span className="truncate">Completado al 100%</span>
                      </span>
                    );
                  }
                  return (
                    <div className="mt-2.5 pt-2 border-t border-slate-800/60 flex items-center justify-between gap-1 text-[10px]">
                      <span className="text-amber-300 font-semibold truncate flex items-center gap-1">
                        <Bookmark className="w-3 h-3 text-amber-400 shrink-0" />
                        <span className="truncate">Sesión: {targetLesson.title.replace(/^\d+\.\s*/, '')}</span>
                      </span>
                      {isSelected && (
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30 shrink-0">
                          En Curso
                        </span>
                      )}
                    </div>
                  );
                })()}
              </div>

              {/* Progress bar inside module card */}
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden mt-3">
                <div 
                  className="h-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-300"
                  style={{ width: `${(completedInModule / module.lessons.length) * 100}%` }}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Content Area: Lessons Navigator + Active Lesson Reader */}
      <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        
        {/* Left Sidebar: Lessons in this module (Sticky on desktop) */}
        <div className="lg:col-span-4 bg-slate-900/90 rounded-2xl border border-slate-800 p-4 sm:p-5 space-y-4 lg:sticky lg:top-24 max-h-[calc(100vh-7rem)] overflow-y-auto">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-wider text-amber-400">
                {currentModule.badge}
              </span>
              <h2 className="text-base font-bold text-white">
                Lecciones del Módulo
              </h2>
            </div>
            <span className="text-xs font-semibold text-slate-400">
              {currentModule.lessons.length} temas
            </span>
          </div>

          <div className="space-y-2">
            {currentModule.lessons.map((lesson, idx) => {
              const isSelected = lesson.id === selectedLessonId;
              const isCompleted = completedLessons.includes(lesson.id);

              return (
                <button
                  key={lesson.id}
                  id={`lesson-item-${lesson.id}`}
                  onClick={() => {
                    setSelectedLessonId(lesson.id);
                    setModuleLastLessons(prev => ({ ...prev, [selectedModuleId]: lesson.id }));
                    onUpdateLastPosition?.(selectedModuleId, lesson.id);
                  }}
                  className={`w-full text-left p-3.5 rounded-xl transition-all flex items-start gap-3 border ${
                    isSelected
                      ? 'bg-amber-500/10 border-amber-500/60 text-white shadow-md ring-1 ring-amber-500/30'
                      : 'bg-slate-950/50 border-slate-800/80 hover:bg-slate-800/60 text-slate-300'
                  }`}
                >
                  <div className="mt-0.5 shrink-0">
                    {isCompleted ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    ) : (
                      <Circle className={`w-5 h-5 ${isSelected ? 'text-amber-400' : 'text-slate-600'}`} />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">
                        Lección 0{idx + 1}
                      </span>
                      {isSelected ? (
                        <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                          Estudiando Ahora
                        </span>
                      ) : (
                        <span className="text-[10px] text-slate-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {lesson.durationMinutes} min
                        </span>
                      )}
                    </div>
                    <p className={`text-xs font-semibold mt-0.5 line-clamp-2 ${isSelected ? 'text-amber-300 font-bold' : 'text-slate-200'}`}>
                      {lesson.title.replace(/^\d+\.\s*/, '')}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Direct module toolkit link & Flashcards */}
          <div className="pt-2 border-t border-slate-800 space-y-2">
            <button
              onClick={() => {
                if (onNavigateToFlashcards) {
                  onNavigateToFlashcards(currentModule.id);
                } else {
                  onNavigateToTab('flashcards');
                }
              }}
              className="w-full py-2.5 px-3 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/40 text-indigo-300 hover:text-indigo-200 text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-md"
            >
              <Layers className="w-4 h-4 text-indigo-400" />
              <span>Flashcards de Repaso (M{currentModule.number})</span>
            </button>

            {currentModule.number === 1 && (
              <button
                onClick={() => onNavigateToTab('roleplay')}
                className="w-full py-2 px-3 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs font-bold flex items-center justify-center gap-2 transition-colors"
              >
                <span>Probar Simulador de Captación</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
            {currentModule.number === 2 && (
              <button
                onClick={() => onNavigateToTab('legal')}
                className="w-full py-2 px-3 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 text-blue-400 text-xs font-bold flex items-center justify-center gap-2 transition-colors"
              >
                <span>Ver Modelos de Contratos Editables</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
            {currentModule.number === 3 && (
              <button
                onClick={() => onNavigateToTab('marketing')}
                className="w-full py-2 px-3 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center justify-center gap-2 transition-colors"
              >
                <span>Generador de Fichas & Copies con IA</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
            {currentModule.number === 4 && (
              <button
                onClick={() => onNavigateToTab('calculators')}
                className="w-full py-2 px-3 rounded-xl bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/30 text-purple-400 text-xs font-bold flex items-center justify-center gap-2 transition-colors"
              >
                <span>Calculadora de Comisiones y Gastos</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Right Reader: Active Lesson Deep Dive */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Lesson Header Card */}
          <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-6 sm:p-8 space-y-4 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold">
                  {currentModule.title}
                </span>
                <span className="text-xs text-slate-400 flex items-center gap-1 font-medium">
                  <Clock className="w-3.5 h-3.5" /> {currentLesson.durationMinutes} minutos de estudio
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-800 text-[11px] font-semibold text-emerald-400 border border-emerald-500/30">
                  <CheckCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Guardado en tiempo real</span>
                </span>

                <button
                  id="btn-toggle-complete"
                onClick={() => {
                  onToggleLessonComplete(currentLesson.id, selectedModuleId);
                  setModuleLastLessons(prev => ({ ...prev, [selectedModuleId]: currentLesson.id }));
                  onUpdateLastPosition?.(selectedModuleId, currentLesson.id);
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-md cursor-pointer ${
                  isLessonCompleted
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
                    : 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{isLessonCompleted ? 'Lección Completada' : 'Marcar como Completada'}</span>
              </button>
            </div>
          </div>

            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              {currentLesson.title}
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              {currentLesson.description}
            </p>

            {/* Key Summary Points Box */}
            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Puntos Clave que Aprenderás
              </h3>
              <ul className="grid sm:grid-cols-2 gap-2 text-xs text-slate-300">
                {currentLesson.summaryKeyPoints.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Lesson Structured Content Sections */}
          <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-6 sm:p-8 space-y-6 shadow-xl">
            {currentLesson.contentSections.map((sec, idx) => (
              <div key={idx} className="space-y-3 pb-6 border-b border-slate-800/80 last:border-0 last:pb-0">
                <h3 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  {sec.heading}
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {sec.body}
                </p>

                {sec.highlight && (
                  <div className="p-4 rounded-xl bg-amber-500/10 border-l-4 border-amber-400 text-amber-200 text-sm font-medium">
                    {sec.highlight}
                  </div>
                )}

                {sec.bulletPoints && sec.bulletPoints.length > 0 && (
                  <div className="space-y-2 pt-1">
                    {sec.bulletPoints.map((bp, bIdx) => (
                      <div key={bIdx} className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-xs sm:text-sm text-slate-300 flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{bp}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Useful Practical Scripts & Templates (If Any) */}
          {currentLesson.scripts && currentLesson.scripts.length > 0 && (
            <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-6 sm:p-8 space-y-4 shadow-xl">
              <div className="flex items-center gap-2">
                <Copy className="w-5 h-5 text-amber-400" />
                <h3 className="text-lg font-bold text-white">
                  Guiones & Scripts Profesionales Listos para Usar
                </h3>
              </div>

              <div className="space-y-4">
                {currentLesson.scripts.map((script) => (
                  <div key={script.id} className="p-4 sm:p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="font-bold text-sm text-amber-300">
                          {script.title}
                        </h4>
                        <p className="text-xs text-slate-400 mt-0.5">
                          <span className="font-semibold text-slate-300">Situación:</span> {script.situation}
                        </p>
                      </div>
                      <button
                        onClick={() => handleCopyScript(script.script, script.id)}
                        className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors shrink-0"
                      >
                        {copiedScriptId === script.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-emerald-400">¡Copiado!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copiar Guion</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="p-3.5 rounded-lg bg-slate-900/90 border border-slate-800/80 text-xs sm:text-sm text-slate-200 leading-relaxed italic">
                      {script.script}
                    </div>

                    {script.tips.length > 0 && (
                      <div className="space-y-1">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
                          Consejos de Ejecución:
                        </span>
                        <ul className="text-xs text-slate-400 space-y-1">
                          {script.tips.map((tip, tIdx) => (
                            <li key={tIdx} className="flex items-center gap-2">
                              <span className="w-1 h-1 rounded-full bg-amber-400" />
                              <span>{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Real Case Study & Fatal Errors */}
          {currentLesson.caseStudy && (
            <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-6 sm:p-8 space-y-4 shadow-xl">
              <div className="flex items-center gap-2 text-rose-400">
                <AlertTriangle className="w-5 h-5" />
                <h3 className="text-lg font-bold text-white">
                  Caso Real: Error Fatal vs. Solución Profesional
                </h3>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                <h4 className="font-bold text-sm text-amber-300">
                  {currentLesson.caseStudy.title}
                </h4>
                
                <div className="text-xs sm:text-sm space-y-2">
                  <p className="text-slate-300">
                    <strong className="text-slate-200">Escenario:</strong> {currentLesson.caseStudy.scenario}
                  </p>
                  
                  <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
                    <strong className="block text-rose-400 font-bold mb-1">❌ Error Cometido:</strong>
                    {currentLesson.caseStudy.errorCometido}
                  </div>

                  <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs">
                    <strong className="block text-emerald-400 font-bold mb-1">✔️ Solución del Corredor Pro:</strong>
                    {currentLesson.caseStudy.solucionProfesional}
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
                  💡 Lección Clave: {currentLesson.caseStudy.leccionClave}
                </div>
              </div>
            </div>
          )}

          {/* Interactive Lesson Quiz */}
          {currentLesson.quiz && currentLesson.quiz.length > 0 && (
            <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-6 sm:p-8 space-y-5 shadow-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-amber-400" />
                  <h3 className="text-lg font-bold text-white">
                    Comprobación de Conocimientos
                  </h3>
                </div>
                <span className="text-xs text-slate-400">Mini-Quiz de la Lección</span>
              </div>

              {currentLesson.quiz.map((q) => {
                const selectedOption = quizAnswers[q.id];
                const isSubmitted = quizSubmitted[currentLesson.id];
                const isCorrect = selectedOption === q.correctIndex;

                return (
                  <div key={q.id} className="p-4 sm:p-5 rounded-2xl bg-slate-950 border border-slate-800 shadow-lg space-y-3">
                    <div className="flex items-start gap-2.5">
                      <span className="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-500/40 text-amber-300 text-[10px] font-black uppercase shrink-0 mt-0.5">
                        Pregunta
                      </span>
                      <p className="font-bold text-sm text-white leading-relaxed">
                        {q.question}
                      </p>
                    </div>

                    <div className="space-y-2 pt-1">
                      {q.options.map((opt, optIdx) => {
                        const isOptionSelected = selectedOption === optIdx;
                        let optionStyle = 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-850 hover:border-slate-600';

                        if (isSubmitted) {
                          if (optIdx === q.correctIndex) {
                            optionStyle = 'bg-emerald-600 border-emerald-400 text-white font-bold shadow-lg shadow-emerald-600/30';
                          } else if (isOptionSelected && !isCorrect) {
                            optionStyle = 'bg-rose-600 border-rose-400 text-white font-bold shadow-lg shadow-rose-600/30';
                          }
                        } else if (isOptionSelected) {
                          optionStyle = 'bg-amber-500/20 border-amber-400 text-amber-200 font-bold ring-2 ring-amber-400/40';
                        }

                        return (
                          <button
                            key={optIdx}
                            disabled={isSubmitted}
                            onClick={() => handleSelectQuizOption(q.id, optIdx)}
                            className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm transition-all flex items-center justify-between gap-3 ${optionStyle}`}
                          >
                            <div className="flex items-center gap-2.5">
                              <span className={`w-5 h-5 rounded-full border flex items-center justify-center text-xs font-bold shrink-0 ${
                                isSubmitted && optIdx === q.correctIndex
                                  ? 'border-white bg-white text-emerald-800'
                                  : 'border-current'
                              }`}>
                                {String.fromCharCode(65 + optIdx)}
                              </span>
                              <span>{opt}</span>
                            </div>
                            {isSubmitted && optIdx === q.correctIndex && (
                              <span className="text-[10px] bg-white text-emerald-900 px-2 py-0.5 rounded font-black uppercase tracking-wider shrink-0">
                                Correcta ✓
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {!isSubmitted && (
                      <button
                        disabled={selectedOption === undefined}
                        onClick={() => handleSubmitQuiz(currentLesson.id)}
                        className="mt-3 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-40 text-slate-950 font-black text-xs transition-all shadow-md shadow-amber-400/20 hover:scale-[1.02]"
                      >
                        Verificar Respuesta
                      </button>
                    )}

                    {isSubmitted && (
                      <div className={`p-4 rounded-xl text-xs leading-relaxed border ${
                        isCorrect 
                          ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-100 shadow-md' 
                          : 'bg-rose-950/60 border-rose-500/40 text-rose-100 shadow-md'
                      }`}>
                        <div className="flex items-center gap-2 mb-1.5 font-black text-sm">
                          {isCorrect ? (
                            <span className="text-emerald-400 flex items-center gap-1.5">
                              <CheckCircle2 className="w-4 h-4" />
                              ¡Excelente! Respuesta Correcta
                            </span>
                          ) : (
                            <span className="text-rose-400 flex items-center gap-1.5">
                              <AlertTriangle className="w-4 h-4" />
                              Respuesta Incorrecta — Retroalimentación Técnica
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-200">
                          {q.explanation}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Interactive Practical Feedback & Reflection on Topics */}
          {currentLesson.practicalFeedback && currentLesson.practicalFeedback.length > 0 && (
            <div className="bg-slate-900 rounded-3xl border-2 border-indigo-500/40 p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                    <MessageSquareCode className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-black text-white">
                      Retroalimentación y Aplicación Práctica del Tema
                    </h3>
                    <p className="text-xs text-slate-400">
                      Taller de Razonamiento Inmobiliario & Comparador de Respuestas
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-amber-500/20 to-emerald-500/20 text-amber-300 border border-amber-500/40 text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  Caso de Aplicación Real
                </span>
              </div>

              <div className="space-y-6">
                {currentLesson.practicalFeedback.map((fb, fbIdx) => {
                  const userAnswer = userFeedbackAnswers[fb.id] || '';
                  const isRevealed = revealedFeedback[fb.id] || false;
                  const checkedIndices = checkedRubricItems[fb.id] || [];
                  const rubricScore = Math.round((checkedIndices.length / (fb.rubricCriteria.length || 1)) * 100);

                  return (
                    <div key={fb.id} className="p-5 sm:p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-5 shadow-lg">
                      
                      {/* Question Header */}
                      <div className="flex items-start gap-3">
                        <span className="w-7 h-7 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center text-xs font-black shrink-0 mt-0.5 shadow-md">
                          {fbIdx + 1}
                        </span>
                        <div className="space-y-1">
                          <span className="text-[10px] font-bold uppercase text-amber-400 tracking-wider">
                            Pregunta de Razonamiento Profesional
                          </span>
                          <p className="text-sm sm:text-base font-bold text-white leading-relaxed">
                            {fb.prompt}
                          </p>
                        </div>
                      </div>

                      {/* User's Answer Input */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                            <Edit3 className="w-3.5 h-3.5 text-amber-400" />
                            <span>Tu respuesta o análisis del tema:</span>
                          </label>
                          <span className="text-[11px] px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400 font-mono">
                            {userAnswer.trim().length > 0 ? `${userAnswer.trim().split(/\s+/).length} palabras` : '0 palabras'}
                          </span>
                        </div>
                        <textarea
                          rows={3}
                          value={userAnswer}
                          onChange={(e) => setUserFeedbackAnswers(prev => ({ ...prev, [fb.id]: e.target.value }))}
                          placeholder="Escribe cómo abordarías este caso antes de ver la retroalimentación técnica del experto..."
                          className="w-full p-3.5 rounded-xl bg-slate-900 border-2 border-slate-700 text-slate-100 placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 transition-all resize-y leading-relaxed font-sans"
                        />
                      </div>

                      {/* Prominent High-Visibility Action Buttons */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <button
                          onClick={() => setRevealedFeedback(prev => ({ ...prev, [fb.id]: !prev[fb.id] }))}
                          className={`px-5 py-3 rounded-xl text-xs sm:text-sm font-black flex items-center gap-2.5 transition-all shadow-xl ${
                            isRevealed
                              ? 'bg-slate-800 hover:bg-slate-700 text-amber-400 border-2 border-amber-500/50'
                              : 'bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 shadow-emerald-500/30 hover:scale-[1.02] ring-2 ring-emerald-400/30'
                          }`}
                        >
                          {isRevealed ? (
                            <>
                              <EyeOff className="w-4 h-4 text-amber-400" />
                              <span>Ocultar Comparativa de Respuestas</span>
                            </>
                          ) : (
                            <>
                              <Scale className="w-4 h-4 text-slate-950" />
                              <span>👁️ Comparar con Respuesta Modelo del Experto</span>
                            </>
                          )}
                        </button>

                        <span className="text-[11px] text-slate-400 flex items-center gap-1.5">
                          <CheckCheck className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Compara tu planteamiento con la rúbrica oficial</span>
                        </span>
                      </div>

                      {/* Expanded Side-by-Side Comparison & Evaluation Matrix */}
                      {isRevealed && (
                        <div className="mt-5 p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-indigo-950/40 via-slate-950 to-slate-950 border-2 border-indigo-500/40 space-y-6 animate-in fade-in duration-300 shadow-2xl">
                          
                          {/* Banner Header */}
                          <div className="flex items-center justify-between border-b border-indigo-900/50 pb-3">
                            <span className="text-xs font-black uppercase text-indigo-300 flex items-center gap-2">
                              <Scale className="w-4 h-4 text-indigo-400" />
                              Comparador en Paralelo: Tu Respuesta vs. Respuesta Oficial
                            </span>
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30">
                              Solución Técnica Acreditada
                            </span>
                          </div>

                          {/* DUAL COLUMN: User Answer vs Model Answer */}
                          <div className="grid md:grid-cols-2 gap-4 items-stretch">
                            
                            {/* Left Column: User's Response */}
                            <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-700 space-y-2.5 flex flex-col justify-between">
                              <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                  <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                                    <User className="w-3.5 h-3.5 text-amber-400" />
                                    📝 Tu Planteamiento Escrito:
                                  </span>
                                  <span className="text-[10px] text-slate-400 font-mono">
                                    {userAnswer.trim().length > 0 ? `${userAnswer.trim().split(/\s+/).length} palabras` : 'Sin texto'}
                                  </span>
                                </div>

                                {userAnswer.trim().length > 0 ? (
                                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans bg-slate-950 p-3 rounded-lg border border-slate-800 whitespace-pre-wrap">
                                    {userAnswer}
                                  </p>
                                ) : (
                                  <div className="p-4 rounded-lg bg-slate-950 border border-dashed border-slate-800 text-center space-y-1">
                                    <p className="text-xs text-amber-300/80 font-medium">
                                      No ingresaste una respuesta previa.
                                    </p>
                                    <p className="text-[11px] text-slate-400">
                                      Compara tus ideas con la respuesta modelo de la derecha.
                                    </p>
                                  </div>
                                )}
                              </div>
                            </div>

                            {/* Right Column: Expert Model Answer */}
                            <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-br from-emerald-950/80 via-slate-900 to-slate-950 border-2 border-emerald-500/50 space-y-2.5 flex flex-col justify-between shadow-lg">
                              <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                  <strong className="text-xs font-black text-emerald-400 flex items-center gap-1.5 uppercase tracking-wider">
                                    <Award className="w-4 h-4 text-emerald-400" />
                                    ⭐ Respuesta Modelo del Experto:
                                  </strong>
                                  <button
                                    onClick={() => handleCopyScript(fb.sampleModelAnswer, `fb-model-${fb.id}`)}
                                    className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/30 font-bold flex items-center gap-1 transition-colors"
                                  >
                                    {copiedScriptId === `fb-model-${fb.id}` ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3 text-emerald-400" />}
                                    <span>{copiedScriptId === `fb-model-${fb.id}` ? '¡Copiado!' : 'Copiar'}</span>
                                  </button>
                                </div>
                                <div className="p-3.5 rounded-lg bg-slate-950/80 border border-emerald-900/40">
                                  <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed font-sans italic font-normal">
                                    "{fb.sampleModelAnswer}"
                                  </p>
                                </div>
                              </div>
                            </div>

                          </div>

                          {/* Interactive Rubric Self-Assessment Checklist */}
                          <div className="space-y-3 p-4 rounded-xl bg-slate-950 border border-indigo-900/40">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                              <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-300 flex items-center gap-1.5">
                                <CheckSquare className="w-4 h-4 text-indigo-400" />
                                Rúbrica de Cotejo: ¿Qué puntos clave lograste abarcar?
                              </h4>
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-0.5 rounded-full">
                                  Coincidencia: {checkedIndices.length}/{fb.rubricCriteria.length} ({rubricScore}%)
                                </span>
                              </div>
                            </div>

                            <p className="text-[11px] text-slate-400">
                              Haz clic en cada criterio que hayas considerado en tu respuesta o razonamiento:
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                              {fb.rubricCriteria.map((crit, cIdx) => {
                                const isChecked = checkedIndices.includes(cIdx);
                                return (
                                  <button
                                    key={cIdx}
                                    onClick={() => handleToggleRubricItem(fb.id, cIdx)}
                                    className={`flex items-start gap-2.5 p-3 rounded-xl border text-left transition-all ${
                                      isChecked
                                        ? 'bg-emerald-950/50 border-emerald-500/50 text-emerald-200 font-semibold'
                                        : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-850'
                                    }`}
                                  >
                                    <span className="mt-0.5 shrink-0">
                                      {isChecked ? (
                                        <CheckSquare className="w-4 h-4 text-emerald-400" />
                                      ) : (
                                        <Square className="w-4 h-4 text-slate-500" />
                                      )}
                                    </span>
                                    <span className="text-xs leading-snug">{crit}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Expert Tactical Pro-Tip */}
                          <div className="flex items-start gap-3 p-4 rounded-xl bg-gradient-to-r from-amber-950/60 via-slate-900 to-slate-950 border-2 border-amber-500/40 text-amber-200 text-xs shadow-lg">
                            <div className="p-2 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/30 shrink-0">
                              <Lightbulb className="w-4 h-4" />
                            </div>
                            <div className="space-y-1">
                              <strong className="font-bold text-amber-300 block text-xs uppercase tracking-wider">
                                Consejo Táctico de Cierre Profesional:
                              </strong>
                              <p className="text-xs text-amber-100/90 leading-relaxed font-sans">
                                {fb.expertTips}
                              </p>
                            </div>
                          </div>

                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Stepper Navigation Footer */}
          <div className="flex items-center justify-between pt-4 gap-2">
            {prevLesson ? (
              <button
                onClick={() => {
                  const targetModId = prevLesson.moduleId || (COURSE_MODULES.find(m => m.lessons.some(l => l.id === prevLesson.id))?.id || selectedModuleId);
                  setSelectedModuleId(targetModId);
                  setSelectedLessonId(prevLesson.id);
                  setModuleLastLessons(prev => ({ ...prev, [targetModId]: prevLesson.id }));
                  onUpdateLastPosition?.(targetModId, prevLesson.id);
                  window.scrollTo({ top: 300, behavior: 'smooth' });
                }}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-2 transition-colors shrink-0 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Lección Anterior</span>
              </button>
            ) : <div />}

            {/* Center Flashcard quick link */}
            <button
              onClick={() => {
                if (onNavigateToFlashcards) {
                  onNavigateToFlashcards(currentModule.id);
                } else {
                  onNavigateToTab('flashcards');
                }
              }}
              className="hidden md:flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-950/60 hover:bg-indigo-900/60 border border-indigo-500/30 text-indigo-300 text-xs font-semibold transition-all cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5 text-indigo-400" />
              <span>Flashcards M{currentModule.number}</span>
            </button>

            {nextLesson ? (
              <button
                onClick={() => {
                  if (!completedLessons.includes(currentLesson.id)) {
                    onToggleLessonComplete(currentLesson.id, selectedModuleId);
                  }
                  const targetModId = nextLesson.moduleId || (COURSE_MODULES.find(m => m.lessons.some(l => l.id === nextLesson.id))?.id || selectedModuleId);
                  setSelectedModuleId(targetModId);
                  setSelectedLessonId(nextLesson.id);
                  setModuleLastLessons(prev => ({ ...prev, [targetModId]: nextLesson.id }));
                  onUpdateLastPosition?.(targetModId, nextLesson.id);
                  window.scrollTo({ top: 300, behavior: 'smooth' });
                }}
                className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-2 transition-all shadow-lg shadow-amber-500/20 shrink-0 cursor-pointer"
              >
                <span>Siguiente Lección</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={() => onNavigateToTab('exam')}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-emerald-500 hover:from-amber-400 hover:to-emerald-400 text-slate-950 font-extrabold text-xs flex items-center gap-2 shadow-xl shadow-amber-500/20 transition-all hover:scale-105 shrink-0"
              >
                <Award className="w-4 h-4" />
                <span>Rendir Examen Final</span>
              </button>
            )}
          </div>

        </div>

      </div>
      </>
      )}

    </div>
  );
};

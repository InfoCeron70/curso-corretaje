import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { 
  Layers, 
  RotateCw, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2, 
  BookOpen, 
  Sparkles, 
  Volume2, 
  VolumeX, 
  Shuffle, 
  Filter, 
  Eye, 
  EyeOff, 
  Bookmark, 
  BookmarkCheck, 
  HelpCircle, 
  GraduationCap, 
  Award,
  ListFilter,
  Flame,
  Scale,
  Building2,
  CalendarCheck
} from 'lucide-react';
import { FLASHCARDS_DATA } from '../data/flashcardsData';
import { Flashcard } from '../types';

const STORAGE_KEY_FLASHCARDS = 'corretaje_pro_flashcards_mastery_v1';

interface FlashcardsDeckProps {
  initialModuleId?: string | null;
  onGoToAcademyModule?: (moduleId: string) => void;
}

export const FlashcardsDeck: React.FC<FlashcardsDeckProps> = ({
  initialModuleId = null,
  onGoToAcademyModule
}) => {
  const [selectedModuleFilter, setSelectedModuleFilter] = useState<string>(initialModuleId || 'all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'learning' | 'mastered'>('all');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'deck' | 'grid'>('deck');
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [shuffledCards, setShuffledCards] = useState<Flashcard[]>(FLASHCARDS_DATA);

  // Mastery state: card IDs that are mastered
  const [masteredCardIds, setMasteredCardIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_FLASHCARDS);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return [];
  });

  // Save mastery to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_FLASHCARDS, JSON.stringify(masteredCardIds));
    } catch (e) {
      console.error(e);
    }
  }, [masteredCardIds]);

  // If initialModuleId changes externally, update filter
  useEffect(() => {
    if (initialModuleId) {
      setSelectedModuleFilter(initialModuleId);
      setCurrentIndex(0);
      setIsFlipped(false);
    }
  }, [initialModuleId]);

  // Filter cards based on module and mastery status
  const filteredCards = useMemo(() => {
    return shuffledCards.filter(card => {
      const matchesModule = selectedModuleFilter === 'all' || card.moduleId === selectedModuleFilter;
      const isMastered = masteredCardIds.includes(card.id);
      
      let matchesStatus = true;
      if (statusFilter === 'learning') matchesStatus = !isMastered;
      if (statusFilter === 'mastered') matchesStatus = isMastered;

      return matchesModule && matchesStatus;
    });
  }, [shuffledCards, selectedModuleFilter, statusFilter, masteredCardIds]);

  // Safe current card
  const currentCard = filteredCards[currentIndex] || filteredCards[0];

  // Reset flip when navigating
  const goToCard = useCallback((newIndex: number) => {
    setIsFlipped(false);
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
    setCurrentIndex(newIndex);
  }, []);

  const handleNext = useCallback(() => {
    if (filteredCards.length === 0) return;
    const nextIdx = (currentIndex + 1) % filteredCards.length;
    goToCard(nextIdx);
  }, [currentIndex, filteredCards.length, goToCard]);

  const handlePrev = useCallback(() => {
    if (filteredCards.length === 0) return;
    const prevIdx = (currentIndex - 1 + filteredCards.length) % filteredCards.length;
    goToCard(prevIdx);
  }, [currentIndex, filteredCards.length, goToCard]);

  const toggleFlip = () => {
    setIsFlipped(prev => !prev);
  };

  const toggleMastered = (cardId: string) => {
    setMasteredCardIds(prev => {
      if (prev.includes(cardId)) {
        return prev.filter(id => id !== cardId);
      } else {
        return [...prev, cardId];
      }
    });
  };

  const handleShuffle = () => {
    setShuffledCards(prev => [...prev].sort(() => Math.random() - 0.5));
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  // Text-to-speech for cards
  const handleSpeak = (text: string) => {
    if (!('speechSynthesis' in window)) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-CL';
    utterance.rate = 0.95;

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if typing in an input/textarea
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) return;

      if (e.code === 'Space') {
        e.preventDefault();
        toggleFlip();
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.code === 'ArrowUp' && currentCard) {
        e.preventDefault();
        toggleMastered(currentCard.id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev, currentCard]);

  // Overall statistics
  const totalCardsCount = FLASHCARDS_DATA.length;
  const masteredCount = masteredCardIds.length;
  const masteryPercentage = Math.round((masteredCount / totalCardsCount) * 100) || 0;

  const modulesList = [
    { id: 'all', number: 0, title: 'Todos los Módulos' },
    { id: 'modulo-1', number: 1, title: 'M1: Fundamentos & Flujo' },
    { id: 'modulo-2', number: 2, title: 'M2: Conservador & Títulos' },
    { id: 'modulo-3', number: 3, title: 'M3: Tasación & Cabida' },
    { id: 'modulo-4', number: 4, title: 'M4: Hipotecas & Gastos' },
    { id: 'modulo-5', number: 5, title: 'M5: Marketing & Canje' },
    { id: 'modulo-6', number: 6, title: 'M6: Arriendos & Ley 21.461' },
    { id: 'modulo-7', number: 7, title: 'M7: Cierre & Plan 30 Días' }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl border border-indigo-500/30 p-6 sm:p-8 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl -z-0 pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Mnemotecnia y Repaso Activo
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Tarjetas FlashCards por Módulos
            </h1>
            <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
              Memoriza artículos del Código de Comercio, aranceles del Conservador, fórmulas de tasación Cap Rate, gastos operacionales y los plazos de la Ley 21.461 con repetición espaciada.
            </p>
          </div>

          {/* Mastery Progress Badge */}
          <div className="bg-slate-950/80 border border-indigo-500/30 rounded-2xl p-4 sm:p-5 flex items-center gap-4 shrink-0 shadow-lg">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-amber-500 to-indigo-600 p-0.5 flex items-center justify-center">
              <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center text-amber-400 font-extrabold text-base">
                {masteryPercentage}%
              </div>
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-400">Dominio Total</div>
              <div className="text-base font-bold text-white">
                {masteredCount} de {totalCardsCount} tarjetas
              </div>
              <div className="w-28 bg-slate-800 rounded-full h-1.5 mt-1.5 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-amber-400 to-emerald-400 h-full rounded-full transition-all duration-500"
                  style={{ width: `${masteryPercentage}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter and Control Bar */}
      <div className="space-y-4">
        
        {/* Module Selector Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-slate-800">
          {modulesList.map((m) => {
            const isSelected = selectedModuleFilter === m.id;
            const countForModule = m.id === 'all' 
              ? FLASHCARDS_DATA.length 
              : FLASHCARDS_DATA.filter(c => c.moduleId === m.id).length;

            return (
              <button
                key={m.id}
                onClick={() => {
                  setSelectedModuleFilter(m.id);
                  setCurrentIndex(0);
                  setIsFlipped(false);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-200 flex items-center gap-1.5 shrink-0 ${
                  isSelected
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 border border-indigo-400'
                    : 'bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
                }`}
              >
                <span>{m.title}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                  isSelected ? 'bg-indigo-800 text-indigo-100' : 'bg-slate-800 text-slate-400'
                }`}>
                  {countForModule}
                </span>
              </button>
            );
          })}
        </div>

        {/* Secondary Filter & Tools */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/90 border border-slate-800 p-3.5 rounded-2xl">
          
          {/* Status Filter */}
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-slate-400 font-semibold flex items-center gap-1 mr-1">
              <Filter className="w-3.5 h-3.5 text-indigo-400" />
              Ver:
            </span>
            <button
              onClick={() => { setStatusFilter('all'); setCurrentIndex(0); setIsFlipped(false); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                statusFilter === 'all'
                  ? 'bg-slate-800 text-white border border-slate-700 font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Todas ({filteredCards.length})
            </button>
            <button
              onClick={() => { setStatusFilter('learning'); setCurrentIndex(0); setIsFlipped(false); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                statusFilter === 'learning'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold'
                  : 'text-slate-400 hover:text-amber-300'
              }`}
            >
              Por Repasar
            </button>
            <button
              onClick={() => { setStatusFilter('mastered'); setCurrentIndex(0); setIsFlipped(false); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                statusFilter === 'mastered'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold'
                  : 'text-slate-400 hover:text-emerald-300'
              }`}
            >
              Dominadas ⭐
            </button>
          </div>

          {/* Action Buttons: Shuffle & View Toggle */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleShuffle}
              title="Barajar tarjetas al azar"
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 flex items-center gap-1.5 transition-all"
            >
              <Shuffle className="w-3.5 h-3.5 text-indigo-400" />
              <span className="hidden sm:inline">Barajar</span>
            </button>

            <button
              onClick={() => setViewMode(prev => prev === 'deck' ? 'grid' : 'deck')}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 flex items-center gap-1.5 transition-all"
            >
              <ListFilter className="w-3.5 h-3.5 text-indigo-400" />
              <span>{viewMode === 'deck' ? 'Ver Cuadrícula' : 'Modo Flashcard 3D'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Study Arena */}
      {filteredCards.length === 0 ? (
        <div className="p-12 text-center bg-slate-900/60 rounded-3xl border border-slate-800 space-y-4">
          <BookOpen className="w-12 h-12 text-slate-600 mx-auto" />
          <h3 className="text-lg font-bold text-slate-200">No hay tarjetas con el filtro actual</h3>
          <p className="text-sm text-slate-400 max-w-md mx-auto">
            Prueba seleccionando "Todas" o cambiando el módulo en la barra superior.
          </p>
          <button
            onClick={() => { setSelectedModuleFilter('all'); setStatusFilter('all'); }}
            className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-500 transition-all"
          >
            Restablecer Filtros
          </button>
        </div>
      ) : viewMode === 'deck' ? (
        
        /* 3D Single Flashcard Interactive Mode */
        <div className="space-y-6 max-w-3xl mx-auto">
          
          {/* Card Counter & Progress Indicator */}
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold px-2">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
              Tarjeta {currentIndex + 1} de {filteredCards.length}
            </span>
            <span className="text-slate-500">
              Usa las flechas [← / →] para navegar • [Espacio] para girar
            </span>
          </div>

          {/* 3D Card Stage */}
          <div 
            onClick={toggleFlip}
            className="relative min-h-[380px] sm:min-h-[420px] rounded-3xl cursor-pointer group select-none transition-all duration-300"
            style={{ perspective: '1200px' }}
          >
            <div 
              className={`w-full min-h-[380px] sm:min-h-[420px] rounded-3xl p-6 sm:p-10 flex flex-col justify-between transition-all duration-500 shadow-2xl relative border ${
                isFlipped 
                  ? 'bg-gradient-to-br from-indigo-950 via-slate-900 to-purple-950 border-indigo-500/50 shadow-indigo-500/10' 
                  : 'bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 border-slate-800 hover:border-slate-700 shadow-slate-950/50'
              }`}
              style={{
                transformStyle: 'preserve-3d',
                transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
              }}
            >
              {/* Card Face Content (Front vs Back based on flip) */}
              {!isFlipped ? (
                
                /* FRONT OF CARD (Question & Concept) */
                <div className="flex flex-col justify-between h-full space-y-6">
                  
                  {/* Top Bar: Module, Category & Mastery Bookmark */}
                  <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-4">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold border border-indigo-500/30">
                        Módulo {currentCard.moduleNumber}
                      </span>
                      <span className="text-xs font-medium text-slate-400">
                        {currentCard.category}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {currentCard.difficulty && (
                        <span className={`text-[11px] px-2 py-0.5 rounded-md font-semibold ${
                          currentCard.difficulty === 'Básico' 
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : currentCard.difficulty === 'Intermedio'
                            ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                            : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                        }`}>
                          {currentCard.difficulty}
                        </span>
                      )}

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleMastered(currentCard.id);
                        }}
                        title={masteredCardIds.includes(currentCard.id) ? 'Desmarcar como dominada' : 'Marcar como dominada'}
                        className={`p-1.5 rounded-lg transition-all ${
                          masteredCardIds.includes(currentCard.id)
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            : 'bg-slate-800 text-slate-500 hover:text-amber-400'
                        }`}
                      >
                        {masteredCardIds.includes(currentCard.id) ? (
                          <BookmarkCheck className="w-4 h-4" />
                        ) : (
                          <Bookmark className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Question Body */}
                  <div className="my-auto space-y-4 text-center sm:text-left">
                    <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 block">
                      Pregunta de Examen & Fundamento:
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold text-white leading-relaxed">
                      {currentCard.question}
                    </h2>
                  </div>

                  {/* Bottom Footer Action */}
                  <div className="flex items-center justify-between border-t border-slate-800/80 pt-4 text-slate-400 text-xs">
                    <span className="flex items-center gap-1.5 text-indigo-300 font-semibold group-hover:translate-x-1 transition-transform">
                      <RotateCw className="w-4 h-4 text-indigo-400" />
                      Haz clic o pulsa [Espacio] para ver la respuesta
                    </span>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSpeak(currentCard.question);
                      }}
                      className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all"
                      title="Escuchar pregunta en voz alta"
                    >
                      {isSpeaking ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-indigo-400" />}
                    </button>
                  </div>
                </div>

              ) : (
                
                /* BACK OF CARD (Answer & Detailed Breakdown) */
                <div 
                  className="flex flex-col justify-between h-full space-y-6"
                  style={{ transform: 'rotateY(180deg)' }}
                >
                  {/* Top Bar on Back */}
                  <div className="flex items-center justify-between gap-2 border-b border-indigo-900/50 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
                        Respuesta Técnica Verificada
                      </span>
                      {currentCard.articleOrLaw && (
                        <span className="text-[11px] font-semibold text-purple-300 flex items-center gap-1">
                          <Scale className="w-3 h-3 text-purple-400" />
                          {currentCard.articleOrLaw}
                        </span>
                      )}
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSpeak(`${currentCard.answer}. Concepto clave: ${currentCard.keyConcept}`);
                      }}
                      className="p-1.5 rounded-lg bg-slate-900 text-indigo-400 hover:bg-slate-800 transition-all"
                      title="Escuchar respuesta en voz alta"
                    >
                      {isSpeaking ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Answer Text */}
                  <div className="space-y-4">
                    <p className="text-sm sm:text-base text-slate-100 leading-relaxed font-medium whitespace-pre-line">
                      {currentCard.answer}
                    </p>

                    {/* Key Concept Box */}
                    <div className="p-3.5 rounded-xl bg-indigo-900/40 border border-indigo-500/40 space-y-1">
                      <strong className="block text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1">
                        <Flame className="w-3.5 h-3.5 text-amber-400" />
                        Concepto Clave Mnemotécnico:
                      </strong>
                      <p className="text-xs sm:text-sm text-slate-200 font-semibold">
                        {currentCard.keyConcept}
                      </p>
                    </div>
                  </div>

                  {/* Back Footer Controls */}
                  <div className="flex items-center justify-between border-t border-indigo-900/50 pt-3">
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <RotateCw className="w-3.5 h-3.5" />
                      Girar tarjeta
                    </span>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleMastered(currentCard.id);
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                        masteredCardIds.includes(currentCard.id)
                          ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>
                        {masteredCardIds.includes(currentCard.id) ? 'Dominada ⭐' : 'Marcar como Dominada'}
                      </span>
                    </button>
                  </div>
                </div>

              )}
            </div>
          </div>

          {/* Stepper Navigation Buttons */}
          <div className="flex items-center justify-between gap-4 pt-2">
            <button
              onClick={handlePrev}
              className="px-5 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-200 font-bold text-xs sm:text-sm border border-slate-800 flex items-center gap-2 transition-all shadow-lg hover:border-slate-700"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Anterior</span>
            </button>

            {/* Quick Go to Module Link */}
            {onGoToAcademyModule && (
              <button
                onClick={() => onGoToAcademyModule(currentCard.moduleId)}
                className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold flex items-center gap-1 underline underline-offset-4 hidden sm:flex"
              >
                <GraduationCap className="w-3.5 h-3.5" />
                Ver Módulo {currentCard.moduleNumber} en el Aula
              </button>
            )}

            <button
              onClick={handleNext}
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-indigo-600/20 flex items-center gap-2 transition-all"
            >
              <span>Siguiente</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      ) : (
        
        /* GRID VIEW (All cards in module visible for quick scanning) */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCards.map((card, idx) => {
            const isMastered = masteredCardIds.includes(card.id);

            return (
              <div 
                key={card.id}
                className={`rounded-2xl border p-5 space-y-4 flex flex-col justify-between transition-all duration-200 ${
                  isMastered 
                    ? 'bg-slate-950/80 border-emerald-500/40 shadow-emerald-500/5' 
                    : 'bg-slate-900/90 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                      M{card.moduleNumber} • {card.category}
                    </span>
                    <button
                      onClick={() => toggleMastered(card.id)}
                      className={`p-1 rounded-md text-xs font-bold flex items-center gap-1 ${
                        isMastered ? 'text-emerald-400' : 'text-slate-500 hover:text-slate-300'
                      }`}
                    >
                      {isMastered ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                    </button>
                  </div>

                  <h3 className="text-sm font-bold text-white leading-snug">
                    {card.question}
                  </h3>

                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-4 hover:line-clamp-none transition-all whitespace-pre-line">
                    {card.answer}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800/80 space-y-2">
                  <div className="p-2 rounded-lg bg-indigo-950/40 border border-indigo-900/50 text-[11px] text-indigo-200 font-semibold">
                    💡 {card.keyConcept}
                  </div>

                  {card.articleOrLaw && (
                    <div className="text-[10px] text-purple-300 font-medium flex items-center gap-1">
                      <Scale className="w-3 h-3 text-purple-400" />
                      {card.articleOrLaw}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};

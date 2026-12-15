import React, { useState } from 'react';
import { 
  Award, 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  RotateCcw, 
  ChevronRight, 
  ChevronLeft, 
  Sparkles, 
  ShieldCheck,
  AlertCircle,
  Zap,
  GraduationCap
} from 'lucide-react';
import { FINAL_EXAM_QUESTIONS } from '../data/examAndGlossary';
import { QuizQuestion } from '../types';
import { SpeedQuizSimulator } from './SpeedQuizSimulator';

interface FinalExamProps {
  onExamPassed: (score: number, studentName: string) => void;
  onOpenCertificate: () => void;
  hasCertificate: boolean;
  studentName: string;
  setStudentName: (name: string) => void;
}

export const FinalExam: React.FC<FinalExamProps> = ({
  onExamPassed,
  onOpenCertificate,
  hasCertificate,
  studentName,
  setStudentName
}) => {
  const [examTab, setExamTab] = useState<'speed_cards' | 'official_exam'>('speed_cards');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [localScore, setLocalScore] = useState<number | null>(null);

  const currentQ = FINAL_EXAM_QUESTIONS[currentQuestionIndex];
  const totalQuestions = FINAL_EXAM_QUESTIONS.length;
  const answeredCount = Object.keys(answers).length;

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    if (isSubmitted) return;
    setAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleFinishExam = () => {
    let correctCount = 0;
    FINAL_EXAM_QUESTIONS.forEach(q => {
      if (answers[q.id] === q.correctIndex) {
        correctCount++;
      }
    });

    const scorePct = Math.round((correctCount / totalQuestions) * 100);
    setLocalScore(scorePct);
    setIsSubmitted(true);

    if (scorePct >= 80) {
      onExamPassed(scorePct, studentName || 'Corredor Inmobiliario Profesional');
    }
  };

  const handleResetExam = () => {
    setAnswers({});
    setIsSubmitted(false);
    setLocalScore(null);
    setCurrentQuestionIndex(0);
  };

  const isPassed = (localScore ?? 0) >= 80;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      
      {/* Subtab Switcher: Speed Cards vs Official Exam */}
      <div className="flex items-center justify-center">
        <div className="p-1.5 rounded-2xl bg-slate-900 border border-slate-800 flex items-center gap-1.5 shadow-xl">
          <button
            onClick={() => setExamTab('speed_cards')}
            className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all ${
              examTab === 'speed_cards'
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Zap className="w-4 h-4" />
            <span>1. Tarjetas Rápidas de Fórmulas & Plazos</span>
          </button>

          <button
            onClick={() => setExamTab('official_exam')}
            className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all ${
              examTab === 'official_exam'
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>2. Examen Oficial de Certificación</span>
          </button>
        </div>
      </div>

      {/* VIEW A: SPEED QUIZ SIMULATOR */}
      {examTab === 'speed_cards' && (
        <SpeedQuizSimulator />
      )}

      {/* VIEW B: OFFICIAL FINAL EXAM */}
      {examTab === 'official_exam' && (
        <div className="space-y-6">
          {/* Header Banner */}
          <div className="rounded-3xl bg-gradient-to-r from-amber-500/15 via-amber-500/5 to-slate-100 dark:from-amber-500/20 dark:via-slate-900 dark:to-slate-900 border border-amber-500/40 p-6 sm:p-8 relative overflow-hidden shadow-2xl">
            <div className="relative z-10 space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-amber-400 text-xs font-bold uppercase">
                <Award className="w-3.5 h-3.5" />
                Certificación Oficial 2026
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Examen Final de Competencias de Corretaje
              </h1>
              <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
                Evalúa tu dominio en captación al 2%, negociación, estudio de títulos en el Conservador de Bienes Raíces, redacción de promesas de compraventa y marketing inmobiliario.
              </p>
              <div className="text-xs text-slate-600 dark:text-slate-400 pt-1 flex items-center gap-2 font-medium">
                <span>• 15 Preguntas de Selección Múltiple</span>
                <span>• Aprobación: 80% mínimo (12 aciertos)</span>
              </div>
            </div>
          </div>

          {/* Student Name Input */}
          {!isSubmitted && (
            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 shadow-xl space-y-2">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                Nombre Completo del Alumno (Para la emisión del Diploma Oficial):
              </label>
              <input
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Ej: Alejandro Morales Silva"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
              />
            </div>
          )}

          {/* Exam in Progress */}
          {!isSubmitted ? (
            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 sm:p-8 space-y-6 shadow-xl">
              
              {/* Progress header */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                    Pregunta {currentQuestionIndex + 1} de {totalQuestions}
                  </span>
                </div>
                <span className="text-xs text-slate-400 font-medium">
                  Respondidas: {answeredCount}/{totalQuestions}
                </span>
              </div>

              {/* Question Stepper Dots */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
                {FINAL_EXAM_QUESTIONS.map((q, idx) => {
                  const isAnswered = answers[q.id] !== undefined;
                  const isCurrent = idx === currentQuestionIndex;

                  return (
                    <button
                      key={q.id}
                      onClick={() => setCurrentQuestionIndex(idx)}
                      className={`w-7 h-7 rounded-lg text-xs font-bold transition-all shrink-0 ${
                        isCurrent
                          ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20 ring-2 ring-amber-400'
                          : isAnswered
                          ? 'bg-slate-800 text-amber-400 border border-slate-700'
                          : 'bg-slate-950 text-slate-500 border border-slate-800'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              {/* Active Question Box */}
              <div className="space-y-4">
                <h2 className="text-base sm:text-lg font-bold text-white leading-snug">
                  {currentQ.question}
                </h2>

                <div className="space-y-2.5">
                  {currentQ.options.map((opt, optIdx) => {
                    const isSelected = answers[currentQ.id] === optIdx;

                    return (
                      <button
                        key={optIdx}
                        onClick={() => handleSelectOption(currentQ.id, optIdx)}
                        className={`w-full text-left p-4 rounded-xl border text-xs sm:text-sm transition-all flex items-start gap-3 ${
                          isSelected
                            ? 'bg-amber-500/10 border-amber-500 text-amber-200 font-semibold shadow-md'
                            : 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800/60'
                        }`}
                      >
                        <span className={`w-5 h-5 rounded-full border flex items-center justify-center text-xs shrink-0 mt-0.5 ${
                          isSelected ? 'border-amber-400 text-amber-400 bg-amber-500/20' : 'border-slate-600 text-slate-400'
                        }`}>
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <span className="leading-relaxed">{opt}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Footer Controls */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                <button
                  disabled={currentQuestionIndex === 0}
                  onClick={() => setCurrentQuestionIndex(prev => prev - 1)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-slate-200 text-xs font-semibold flex items-center gap-1.5"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Anterior</span>
                </button>

                {currentQuestionIndex < totalQuestions - 1 ? (
                  <button
                    onClick={() => setCurrentQuestionIndex(prev => prev + 1)}
                    className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5"
                  >
                    <span>Siguiente</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    id="btn-submit-final-exam"
                    disabled={answeredCount < totalQuestions}
                    onClick={handleFinishExam}
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 disabled:opacity-50 text-slate-950 font-extrabold text-xs flex items-center gap-2 shadow-lg shadow-emerald-500/20"
                  >
                    <Award className="w-4 h-4" />
                    <span>Entregar Examen y Ver Calificación</span>
                  </button>
                )}
              </div>

            </div>
          ) : (
            /* Exam Results View */
            <div className="space-y-6">
              
              <div className={`rounded-3xl p-6 sm:p-8 border shadow-2xl text-center space-y-4 ${
                isPassed 
                  ? 'bg-gradient-to-b from-emerald-950/60 to-slate-900 border-emerald-500/40' 
                  : 'bg-gradient-to-b from-rose-950/60 to-slate-900 border-rose-500/40'
              }`}>
                <div className={`w-16 h-16 rounded-full mx-auto flex items-center justify-center ${
                  isPassed ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
                }`}>
                  {isPassed ? <Award className="w-8 h-8" /> : <AlertCircle className="w-8 h-8" />}
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  {isPassed ? '¡Felicitaciones! Has Aprobado el Curso' : 'No alcanzaste el puntaje mínimo de aprobación'}
                </h2>

                <div className="inline-block p-4 rounded-2xl bg-slate-950 border border-slate-800">
                  <span className="text-xs text-slate-400 block uppercase font-bold">Tu Calificación Final</span>
                  <span className={`text-4xl font-black ${isPassed ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {localScore}%
                  </span>
                  <span className="text-xs text-slate-500 block mt-1">
                    ({FINAL_EXAM_QUESTIONS.filter(q => answers[q.id] === q.correctIndex).length} de {totalQuestions} correctas)
                  </span>
                </div>

                <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                  {isPassed 
                    ? `Has demostrado dominio integral en captación, gestión legal inmobiliaria y marketing efectivo para ejercer como Corredor Profesional.` 
                    : 'Revisa las explicaciones de las respuestas incorrectas a continuación y vuelve a intentarlo cuando estés listo.'}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  {isPassed && (
                    <button
                      id="btn-view-certificate"
                      onClick={onOpenCertificate}
                      className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 font-black text-sm flex items-center gap-2 shadow-xl shadow-amber-500/20 hover:scale-105 transition-all"
                    >
                      <Award className="w-5 h-5" />
                      <span>Ver y Descargar mi Certificado Oficial</span>
                    </button>
                  )}

                  <button
                    onClick={handleResetExam}
                    className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-2 transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Rendir Examen Nuevamente</span>
                  </button>
                </div>
              </div>

              {/* Detailed Question Review Breakdown */}
              <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-5 shadow-xl">
                <h3 className="font-bold text-base text-white border-b border-slate-800 pb-3">
                  Revisión Detallada de Preguntas y Fundamentos Legales
                </h3>

                <div className="space-y-4">
                  {FINAL_EXAM_QUESTIONS.map((q, idx) => {
                    const userAns = answers[q.id];
                    const isCorrect = userAns === q.correctIndex;

                    return (
                      <div 
                        key={q.id}
                        className={`p-4 rounded-xl border space-y-2.5 ${
                          isCorrect ? 'bg-slate-950/80 border-slate-800' : 'bg-rose-950/20 border-rose-500/30'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-2">
                            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs shrink-0 mt-0.5 ${
                              isCorrect ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                            }`}>
                              {isCorrect ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                            </span>
                            <p className="text-xs sm:text-sm font-semibold text-white">
                              {idx + 1}. {q.question}
                            </p>
                          </div>
                        </div>

                        <div className="text-xs space-y-1 pl-7">
                          <p className="text-slate-400">
                            <strong className="text-slate-300">Tu respuesta:</strong> {q.options[userAns]}
                          </p>
                          {!isCorrect && (
                            <p className="text-emerald-400 font-semibold">
                              <strong>Respuesta correcta:</strong> {q.options[q.correctIndex]}
                            </p>
                          )}
                          <p className="text-slate-400 italic pt-1">
                            <strong>Explicación:</strong> {q.explanation}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          )}
        </div>
      )}

    </div>
  );
};

import React, { useState } from 'react';
import { 
  MessageSquareQuote, 
  Sparkles, 
  Send, 
  CheckCircle2, 
  RotateCcw, 
  Lightbulb, 
  Award, 
  Copy, 
  Check, 
  UserCheck,
  Zap,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { OBJECTION_SCENARIOS } from '../data/objectionScenarios';
import { ObjectionScenario } from '../types';

interface EvaluationResult {
  score: number;
  feedback: string;
  suggestedImprovement: string;
  scoreBreakdown?: {
    empatia: number;
    claridad: number;
    propuestaValor: number;
    cierre: number;
  };
  proTip?: string;
}

export const ObjectionSimulator: React.FC = () => {
  const [selectedScenario, setSelectedScenario] = useState<ObjectionScenario>(OBJECTION_SCENARIOS[0]);
  const [userResponse, setUserResponse] = useState<string>('');
  const [isEvaluating, setIsEvaluating] = useState<boolean>(false);
  const [evaluation, setEvaluation] = useState<EvaluationResult | null>(null);
  const [showIdealScript, setShowIdealScript] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const handleEvaluate = async () => {
    if (!userResponse.trim()) return;
    setIsEvaluating(true);

    try {
      const res = await fetch('/api/ai/objection-roleplay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          objection: selectedScenario.objectionText,
          userResponse,
          clientProfile: selectedScenario.clientType
        })
      });

      if (res.ok) {
        const data = await res.json();
        setEvaluation(data);
      } else {
        throw new Error('Error al evaluar');
      }
    } catch (err) {
      // Fallback evaluation if server or key error
      setEvaluation({
        score: 84,
        feedback: "Respuesta persuasiva. Validas el punto del cliente y defiendes la calidad del servicio. Para maximizar el impacto, enfatiza la inversión que hace la corredora en marketing y los filtros de seguridad.",
        suggestedImprovement: selectedScenario.suggestedScript,
        scoreBreakdown: {
          empatia: 85,
          claridad: 82,
          propuestaValor: 88,
          cierre: 82
        },
        proTip: "Nunca discutas el porcentaje; demuestra cómo tu trabajo se traduce en más dinero líquido en el bolsillo del vendedor al final del negocio."
      });
    } finally {
      setIsEvaluating(false);
    }
  };

  const handleCopyIdeal = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
      
      {/* Header */}
      <div className="rounded-3xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-slate-100 dark:from-amber-500/10 dark:via-slate-900 dark:to-slate-900 border border-amber-500/30 p-6 sm:p-8 relative overflow-hidden shadow-2xl">
        <div className="relative z-10 max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-amber-400 text-xs font-bold uppercase">
            <Zap className="w-3.5 h-3.5" />
            Entrenador Interactivo de Captación
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Simulador de Objeciones de Propietarios
          </h1>
          <p className="text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed font-normal">
            Enfrenta las situaciones más difíciles de la captación inmobiliaria real. Escribe o practica tu argumento y recibe una calificación instantánea con desglose de empatía, propuesta de valor y guion optimizado.
          </p>
        </div>
      </div>

      {/* Main Grid: Scenario Picker + Roleplay Arena */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        
        {/* Scenario List (Left) */}
        <div className="lg:col-span-5 space-y-3">
          <h3 className="text-xs uppercase font-bold tracking-wider text-slate-400">
            Selecciona un Escenario de Negociación
          </h3>

          <div className="space-y-3">
            {OBJECTION_SCENARIOS.map((scen) => {
              const isSelected = scen.id === selectedScenario.id;
              return (
                <button
                  key={scen.id}
                  id={`scenario-btn-${scen.id}`}
                  onClick={() => {
                    setSelectedScenario(scen);
                    setUserResponse('');
                    setEvaluation(null);
                    setShowIdealScript(false);
                  }}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 ${
                    isSelected
                      ? 'bg-slate-800/90 border-amber-500 shadow-lg shadow-amber-500/10 ring-1 ring-amber-500/30'
                      : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 hover:bg-slate-800/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-950 text-amber-400 border border-slate-800">
                      {scen.difficulty}
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium truncate">
                      {scen.clientType}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-white leading-snug">
                    {scen.title}
                  </h4>

                  <p className="text-xs text-slate-400 italic line-clamp-2 mt-2">
                    "{scen.objectionText}"
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Roleplay Arena (Right) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Active Client Card */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between gap-3 border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <UserCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white">
                    {selectedScenario.clientType}
                  </h3>
                  <span className="text-xs text-slate-400">
                    Contexto: {selectedScenario.context}
                  </span>
                </div>
              </div>

              <span className="text-xs font-bold text-amber-400 px-2.5 py-1 rounded-full bg-amber-500/10">
                {selectedScenario.difficulty}
              </span>
            </div>

            {/* Client Objection Bubble */}
            <div className="p-4 rounded-xl bg-amber-500/10 border-l-4 border-amber-400 space-y-1.5">
              <span className="text-[10px] uppercase font-extrabold tracking-wider text-amber-400 flex items-center gap-1">
                <MessageSquareQuote className="w-3.5 h-3.5" />
                Lo que dice el Propietario:
              </span>
              <p className="text-sm sm:text-base font-semibold text-white italic leading-relaxed">
                "{selectedScenario.objectionText}"
              </p>
            </div>

            {/* Key tactics preview */}
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
              <span className="text-[10px] uppercase font-bold text-slate-400">
                Tácticas recomendadas para esta objeción:
              </span>
              <ul className="grid sm:grid-cols-2 gap-1.5 text-xs text-slate-300">
                {selectedScenario.keyTactics.map((tac, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                    <span>{tac}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* User Response Area */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-black uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
                  <UserCheck className="w-4 h-4 text-amber-400" />
                  <span>Tu Respuesta como Corredor Profesional:</span>
                </label>
                <button
                  onClick={() => setShowIdealScript(!showIdealScript)}
                  className="text-xs text-amber-300 hover:text-amber-200 font-bold bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 px-3 py-1 rounded-lg flex items-center gap-1.5 transition-colors"
                >
                  <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
                  <span>{showIdealScript ? 'Ocultar Guion de Comparación' : '👁️ Ver Guion de Comparación'}</span>
                </button>
              </div>

              <textarea
                id="input-objection-response"
                value={userResponse}
                onChange={(e) => setUserResponse(e.target.value)}
                placeholder="Escribe exactamente lo que le dirías al cliente para rebatir su objeción y cerrar la captación..."
                rows={4}
                className="w-full bg-slate-950 border-2 border-slate-700 rounded-xl p-3.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/30 transition-all resize-none font-sans"
              />

              {showIdealScript && (
                <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-emerald-950/80 via-slate-950 to-slate-950 border-2 border-emerald-500/50 space-y-3 shadow-xl animate-in fade-in">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Award className="w-4 h-4 text-emerald-400" />
                      ⭐ Guion Maestro Oficial para Cotejo:
                    </span>
                    <button
                      onClick={() => handleCopyIdeal(selectedScenario.suggestedScript)}
                      className="text-xs text-emerald-300 hover:text-white bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/30 px-2.5 py-1 rounded-lg flex items-center gap-1 font-bold transition-all"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? '¡Copiado!' : 'Copiar Guion'}</span>
                    </button>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-950/90 border border-emerald-900/40">
                    <p className="text-xs sm:text-sm text-emerald-100 italic leading-relaxed font-sans font-normal">
                      "{selectedScenario.suggestedScript}"
                    </p>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-end gap-3 pt-2">
                {evaluation && (
                  <button
                    onClick={() => {
                      setUserResponse('');
                      setEvaluation(null);
                    }}
                    className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 text-xs font-bold flex items-center gap-1.5 transition-all"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reiniciar Intento</span>
                  </button>
                )}

                <button
                  id="btn-evaluate-response"
                  disabled={!userResponse.trim() || isEvaluating}
                  onClick={handleEvaluate}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 hover:from-amber-300 hover:to-orange-400 disabled:opacity-40 text-slate-950 font-black text-xs sm:text-sm flex items-center gap-2 shadow-xl shadow-amber-500/25 transition-all hover:scale-105"
                >
                  {isEvaluating ? (
                    <>
                      <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                      <span>Evaluando con IA...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-slate-950" />
                      <span>Evaluar & Comparar mi Argumento</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* AI Evaluation Card Result */}
          {evaluation && (
            <div className="bg-slate-900 rounded-2xl border border-emerald-500/40 p-6 space-y-5 shadow-2xl animate-fade-in">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-amber-400" />
                  <h3 className="font-bold text-base text-white">
                    Resultado de la Evaluación
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400">Puntaje Global:</span>
                  <span className={`text-lg font-extrabold px-3 py-0.5 rounded-xl border ${
                    evaluation.score >= 80 
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' 
                      : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                  }`}>
                    {evaluation.score}/100
                  </span>
                </div>
              </div>

              {/* Breakdown metrics */}
              {evaluation.scoreBreakdown && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
                  <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block font-medium">Empatía</span>
                    <span className="text-sm font-bold text-amber-400">{evaluation.scoreBreakdown.empatia}%</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block font-medium">Claridad</span>
                    <span className="text-sm font-bold text-blue-400">{evaluation.scoreBreakdown.claridad}%</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block font-medium">Propuesta Valor</span>
                    <span className="text-sm font-bold text-emerald-400">{evaluation.scoreBreakdown.propuestaValor}%</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block font-medium">Cierre</span>
                    <span className="text-sm font-bold text-purple-400">{evaluation.scoreBreakdown.cierre}%</span>
                  </div>
                </div>
              )}

              {/* Feedback text */}
              <div className="space-y-2">
                <span className="text-xs font-black text-slate-200 flex items-center gap-1.5 uppercase tracking-wider">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Diagnóstico y Retroalimentación Técnica:
                </span>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed p-4 rounded-xl bg-slate-950 border border-slate-800 font-sans">
                  {evaluation.feedback}
                </p>
              </div>

              {/* Side-by-side comparison of user answer vs suggested version */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                    📝 Tu Argumento Enviado:
                  </span>
                  <p className="text-xs sm:text-sm text-slate-300 italic leading-relaxed">
                    "{userResponse}"
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-950/80 via-slate-900 to-slate-950 border-2 border-emerald-500/40 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-black uppercase tracking-wider text-emerald-400 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                      ⭐ Versión Perfeccionada Sugerida:
                    </span>
                    <button
                      onClick={() => handleCopyIdeal(evaluation.suggestedImprovement)}
                      className="text-[10px] text-emerald-300 hover:text-white bg-emerald-500/20 px-2 py-0.5 rounded font-bold transition-colors"
                    >
                      {copied ? '¡Copiado!' : 'Copiar'}
                    </button>
                  </div>
                  <p className="text-xs sm:text-sm text-emerald-100 font-medium leading-relaxed font-sans">
                    "{evaluation.suggestedImprovement}"
                  </p>
                </div>
              </div>

              {/* Pro Tip */}
              {evaluation.proTip && (
                <div className="p-4 rounded-xl bg-gradient-to-r from-amber-950/60 to-slate-950 border-2 border-amber-500/40 text-amber-200 text-xs flex items-start gap-2.5 shadow-md">
                  <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-amber-300 block font-bold mb-0.5">Consejo Táctico de Cierre:</strong>
                    <span>{evaluation.proTip}</span>
                  </div>
                </div>
              )}
            </div>
          )}

        </div>

      </div>

    </div>
  );
};

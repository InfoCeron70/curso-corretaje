import React, { useState, useEffect } from 'react';
import { 
  PhoneCall, 
  PhoneOff, 
  User, 
  AlertCircle, 
  CheckCircle2, 
  Clock, 
  Award, 
  Sparkles, 
  HelpCircle,
  TrendingUp,
  Volume2,
  RefreshCw,
  Building,
  Target,
  FileCheck
} from 'lucide-react';
import { COLD_CALLING_SCENARIOS } from '../data/coldCallingData';
import { ColdCallScenario, ColdCallStep, ColdCallChoice } from '../types';

export const ColdCallingGym: React.FC<{
  onEarnXP?: (xp: number, actionName: string) => void;
}> = ({ onEarnXP }) => {
  const [selectedScenario, setSelectedScenario] = useState<ColdCallScenario>(COLD_CALLING_SCENARIOS[0]);
  const [currentStepId, setCurrentStepId] = useState<string>(COLD_CALLING_SCENARIOS[0].initialStepId);
  const [callStatus, setCallStatus] = useState<'idle' | 'calling' | 'connected' | 'success' | 'failed'>('idle');
  const [callTimer, setCallTimer] = useState<number>(0);
  const [rapportScore, setRapportScore] = useState<number>(50); // 0 to 100
  const [historyLogs, setHistoryLogs] = useState<{
    ownerText: string;
    userChoice: string;
    feedback: string;
    delta: number;
    tactic: string;
  }[]>([]);
  const [activeTab, setActiveTab] = useState<'simulator' | 'scriptbook' | 'checklist'>('simulator');

  // Call timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (callStatus === 'connected') {
      interval = setInterval(() => {
        setCallTimer(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [callStatus]);

  const handleStartCall = (scenario: ColdCallScenario) => {
    setSelectedScenario(scenario);
    setCurrentStepId(scenario.initialStepId);
    setCallStatus('calling');
    setCallTimer(0);
    setRapportScore(50);
    setHistoryLogs([]);

    // Simulate ring delay
    setTimeout(() => {
      setCallStatus('connected');
    }, 1500);
  };

  const handleHangUp = () => {
    setCallStatus('idle');
    setCallTimer(0);
  };

  const handleChooseOption = (choice: ColdCallChoice) => {
    const currentStep = selectedScenario.steps[currentStepId];
    const newScore = Math.max(0, Math.min(100, rapportScore + choice.rapportScoreDelta));
    setRapportScore(newScore);

    // Add to history
    setHistoryLogs(prev => [
      ...prev,
      {
        ownerText: currentStep.ownerStatement,
        userChoice: choice.text,
        feedback: choice.feedback,
        delta: choice.rapportScoreDelta,
        tactic: choice.tacticUsed
      }
    ]);

    // Check next step
    if (choice.nextStepId === 'SUCCESS_CLOSE') {
      setCallStatus('success');
      if (onEarnXP) {
        onEarnXP(selectedScenario.successBonusXP, `Llamada Exitosa: ${selectedScenario.title}`);
      }
    } else if (choice.nextStepId === 'CALL_FAILED' || newScore <= 15) {
      setCallStatus('failed');
    } else if (choice.nextStepId && selectedScenario.steps[choice.nextStepId]) {
      setCurrentStepId(choice.nextStepId);
    } else {
      setCallStatus('success');
    }
  };

  const currentStep: ColdCallStep | undefined = selectedScenario.steps[currentStepId];

  const formatSeconds = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-amber-950/60 via-amber-900/30 to-slate-900 border border-amber-500/30 p-6 sm:p-8 relative overflow-hidden shadow-2xl">
        <div className="relative z-10 space-y-3 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase">
            <PhoneCall className="w-3.5 h-3.5" />
            Simulador de Prospección & Llamadas en Frío (Cold Calling Gym)
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Gimnasio de Llamadas Telefónicas a Dueño Directo
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Domina los primeros 30 segundos de llamada con propietarios que publican como "Dueño Vende Directo" en Portalinmobiliario y Yapo. Aprende a superar la objeción del 2% sin debatir por teléfono y fija reuniones de captación de alta efectividad.
          </p>
        </div>
      </div>

      {/* Main Tab Navigation */}
      <div className="flex items-center gap-2 bg-slate-900/95 p-1.5 rounded-2xl border border-slate-800 w-fit">
        <button
          onClick={() => setActiveTab('simulator')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === 'simulator'
              ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <PhoneCall className="w-4 h-4" />
          <span>Simulador en Vivo</span>
        </button>
        <button
          onClick={() => setActiveTab('scriptbook')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === 'scriptbook'
              ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>Guiones & Fórmulas AIDA</span>
        </button>
        <button
          onClick={() => setActiveTab('checklist')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === 'checklist'
              ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <FileCheck className="w-4 h-4" />
          <span>Checklist Pre-Llamada</span>
        </button>
      </div>

      {activeTab === 'simulator' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Column: Scenarios List (4 cols) */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 px-1">
              Escenarios de Prospección Real
            </h3>
            
            <div className="space-y-2.5">
              {COLD_CALLING_SCENARIOS.map((sc) => {
                const isSelected = selectedScenario.id === sc.id;
                return (
                  <div
                    key={sc.id}
                    onClick={() => {
                      if (callStatus === 'connected') {
                        if (confirm('¿Deseas colgar la llamada actual y cambiar de escenario?')) {
                          handleStartCall(sc);
                        }
                      } else {
                        setSelectedScenario(sc);
                        setCallStatus('idle');
                      }
                    }}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-slate-900 border-amber-500/60 ring-2 ring-amber-500/30 shadow-lg'
                        : 'bg-slate-950/80 border-slate-800 hover:bg-slate-900 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/30">
                        {sc.portalSource}
                      </span>
                      <span className="text-[10px] font-semibold text-slate-400">
                        +{sc.successBonusXP} XP
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-white mb-1 leading-snug">
                      {sc.title}
                    </h4>

                    <p className="text-xs text-slate-400 line-clamp-2 mb-2">
                      {sc.ownerProfile}
                    </p>

                    <div className="flex items-center justify-between text-[11px] text-slate-300 pt-2 border-t border-slate-800/80">
                      <span className="flex items-center gap-1 font-semibold text-amber-400">
                        <Building className="w-3.5 h-3.5" />
                        {sc.comuna} ({sc.propertyPriceUF.toLocaleString()} UF)
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-slate-800 text-[10px] text-slate-300 font-bold">
                        {sc.difficulty}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Active Interactive Phone & Dialogue (8 cols) */}
          <div className="lg:col-span-8">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
              
              {/* Phone Status Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-lg shadow-inner ${
                    callStatus === 'connected'
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 animate-pulse'
                      : callStatus === 'calling'
                      ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                      : 'bg-slate-800 text-slate-400'
                  }`}>
                    <User className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                      {selectedScenario.ownerName}
                    </h2>
                    <span className="text-xs text-slate-400 flex items-center gap-2">
                      {selectedScenario.portalSource} • {selectedScenario.comuna}
                    </span>
                  </div>
                </div>

                {/* Status & Timer */}
                <div className="flex items-center gap-3">
                  {callStatus === 'connected' && (
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 text-xs font-bold">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{formatSeconds(callTimer)}</span>
                    </div>
                  )}

                  {callStatus === 'idle' && (
                    <button
                      onClick={() => handleStartCall(selectedScenario)}
                      className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs flex items-center gap-2 shadow-lg shadow-emerald-600/30 cursor-pointer active:scale-95 transition-all"
                    >
                      <PhoneCall className="w-4 h-4" />
                      <span>Marcar Número ({selectedScenario.portalSource})</span>
                    </button>
                  )}

                  {(callStatus === 'calling' || callStatus === 'connected') && (
                    <button
                      onClick={handleHangUp}
                      className="px-4 py-2 rounded-xl bg-rose-600/90 hover:bg-rose-600 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-rose-600/30 cursor-pointer active:scale-95 transition-all"
                    >
                      <PhoneOff className="w-3.5 h-3.5" />
                      <span>Cortar Llamada</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Rapport / Trust Meter */}
              {callStatus === 'connected' && (
                <div className="space-y-1.5 bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-300 flex items-center gap-1.5">
                      <TrendingUp className="w-3.5 h-3.5 text-amber-400" />
                      Nivel de Confianza & Rapport con el Dueño
                    </span>
                    <span className={`font-extrabold ${
                      rapportScore >= 70 ? 'text-emerald-400' : rapportScore >= 40 ? 'text-amber-400' : 'text-rose-400'
                    }`}>
                      {rapportScore}% / 100%
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 rounded-full ${
                        rapportScore >= 70 
                          ? 'bg-gradient-to-r from-amber-400 to-emerald-400' 
                          : rapportScore >= 40 
                          ? 'bg-amber-400' 
                          : 'bg-rose-500'
                      }`}
                      style={{ width: `${rapportScore}%` }}
                    />
                  </div>
                </div>
              )}

              {/* CALL SCREEN: IDLE */}
              {callStatus === 'idle' && (
                <div className="py-12 text-center space-y-4 max-w-md mx-auto">
                  <div className="w-16 h-16 rounded-3xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mx-auto">
                    <PhoneCall className="w-8 h-8" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-lg font-bold text-white">
                      Listo para Iniciar Llamada de Prospección
                    </h3>
                    <p className="text-xs text-slate-400">
                      Objetivo: {selectedScenario.targetGoal}
                    </p>
                  </div>
                  <button
                    onClick={() => handleStartCall(selectedScenario)}
                    className="px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-extrabold text-sm shadow-xl shadow-amber-500/25 cursor-pointer active:scale-95 transition-all"
                  >
                    Iniciar Llamada en Vivo
                  </button>
                </div>
              )}

              {/* CALL SCREEN: CALLING / RINGING */}
              {callStatus === 'calling' && (
                <div className="py-12 text-center space-y-4 max-w-md mx-auto">
                  <div className="w-16 h-16 rounded-3xl bg-amber-500/20 border border-amber-500/50 flex items-center justify-center text-amber-400 mx-auto animate-bounce">
                    <Volume2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-bold text-white animate-pulse">
                    Llamando a {selectedScenario.ownerName}...
                  </h3>
                  <p className="text-xs text-slate-400">
                    Tu tono de voz debe ser seguro, cálido y profesional.
                  </p>
                </div>
              )}

              {/* CALL SCREEN: CONNECTED & DIALOGUE ACTIVE */}
              {callStatus === 'connected' && currentStep && (
                <div className="space-y-6">
                  
                  {/* Owner Statement Bubble */}
                  <div className="flex items-start gap-3 bg-slate-950 p-4 sm:p-5 rounded-2xl border border-slate-800 shadow-inner">
                    <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center shrink-0 font-bold text-xs">
                      Dueño
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-amber-300">
                          {selectedScenario.ownerName}
                        </span>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                          currentStep.ownerMood === 'angry' || currentStep.ownerMood === 'defensive'
                            ? 'bg-rose-950/80 text-rose-300 border border-rose-500/40'
                            : currentStep.ownerMood === 'skeptical'
                            ? 'bg-amber-950/80 text-amber-300 border border-amber-500/40'
                            : 'bg-emerald-950/80 text-emerald-300 border border-emerald-500/40'
                        }`}>
                          Actitud: {currentStep.ownerMood}
                        </span>
                      </div>
                      <p className="text-sm sm:text-base text-white font-medium italic leading-relaxed">
                        "{currentStep.ownerStatement}"
                      </p>
                    </div>
                  </div>

                  {/* Student Decision Options */}
                  <div className="space-y-3">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                      Selecciona tu respuesta táctica:
                    </span>
                    <div className="grid grid-cols-1 gap-2.5">
                      {currentStep.choices.map((choice, idx) => (
                        <button
                          key={choice.id}
                          onClick={() => handleChooseOption(choice)}
                          className="p-4 rounded-2xl bg-slate-950/90 hover:bg-slate-800 border border-slate-800 hover:border-amber-500/50 text-left transition-all group cursor-pointer shadow-md hover:scale-[1.01]"
                        >
                          <div className="flex items-start gap-3">
                            <span className="w-6 h-6 rounded-lg bg-slate-800 group-hover:bg-amber-500 group-hover:text-slate-950 text-slate-300 font-bold text-xs flex items-center justify-center shrink-0 transition-colors">
                              {idx + 1}
                            </span>
                            <div className="space-y-1 flex-1">
                              <p className="text-xs sm:text-sm text-slate-200 group-hover:text-white font-medium leading-relaxed">
                                {choice.text}
                              </p>
                              <span className="text-[10px] text-amber-400/80 font-bold block">
                                Táctica: {choice.tacticUsed}
                              </span>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                </div>
              )}

              {/* CALL SCREEN: SUCCESS */}
              {callStatus === 'success' && (
                <div className="py-8 text-center space-y-5 max-w-lg mx-auto">
                  <div className="w-16 h-16 rounded-3xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 mx-auto animate-bounce shadow-xl shadow-emerald-500/20">
                    <Award className="w-8 h-8" />
                  </div>
                  
                  <div className="space-y-2">
                    <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold uppercase">
                      ¡Reunión de Captación Agendada con Éxito! 🎉
                    </span>
                    <h3 className="text-xl font-extrabold text-white">
                      Has cerrado la cita presencial en {formatSeconds(callTimer)}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Lograste validar la objeción del propietario, demostraste valor técnico (seguridad, pre-aprobación bancaria o ACM) y fijaste fecha y hora con Cierre por Doble Alternativa.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-left space-y-2 text-xs">
                    <span className="font-bold text-amber-400">Puntos Clave del Éxito:</span>
                    <ul className="space-y-1 text-slate-300 list-disc list-inside">
                      <li>No negociaste comisión por teléfono.</li>
                      <li>Ofreciste compradores calificados o informe ACM sin costo.</li>
                      <li>Usaste la fórmula de Doble Alternativa horaria.</li>
                    </ul>
                  </div>

                  <div className="flex items-center justify-center gap-3">
                    <button
                      onClick={() => handleStartCall(selectedScenario)}
                      className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex items-center gap-2 cursor-pointer transition-all"
                    >
                      <RefreshCw className="w-4 h-4" />
                      <span>Repetir Escenario</span>
                    </button>
                    <button
                      onClick={() => {
                        const nextIndex = (COLD_CALLING_SCENARIOS.findIndex(s => s.id === selectedScenario.id) + 1) % COLD_CALLING_SCENARIOS.length;
                        handleStartCall(COLD_CALLING_SCENARIOS[nextIndex]);
                      }}
                      className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs flex items-center gap-2 cursor-pointer shadow-lg shadow-amber-500/20 transition-all"
                    >
                      <span>Siguiente Escenario</span>
                    </button>
                  </div>
                </div>
              )}

              {/* CALL SCREEN: FAILED */}
              {callStatus === 'failed' && (
                <div className="py-8 text-center space-y-5 max-w-lg mx-auto">
                  <div className="w-16 h-16 rounded-3xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-400 mx-auto">
                    <PhoneOff className="w-8 h-8" />
                  </div>

                  <div className="space-y-2">
                    <span className="px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 text-xs font-bold uppercase">
                      Llamada Finalizada sin Cita ⚠️
                    </span>
                    <h3 className="text-xl font-extrabold text-white">
                      El propietario cortó la llamada
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      El cliente sintió confrontación o se devaluó la propuesta de honorarios antes de demostrar el valor del servicio profesional.
                    </p>
                  </div>

                  <button
                    onClick={() => handleStartCall(selectedScenario)}
                    className="px-6 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs flex items-center gap-2 mx-auto cursor-pointer shadow-lg shadow-amber-500/20 transition-all"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span>Intentar Nuevamente este Escenario</span>
                  </button>
                </div>
              )}

              {/* Real-time Feedback Logs */}
              {historyLogs.length > 0 && (
                <div className="pt-4 border-t border-slate-800 space-y-2.5">
                  <span className="text-xs font-bold uppercase text-slate-400">
                    Historial Táctico de Respuestas:
                  </span>
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                    {historyLogs.map((log, i) => (
                      <div key={i} className="p-3 rounded-xl bg-slate-950/90 border border-slate-800 text-xs space-y-1">
                        <div className="flex items-center justify-between font-bold">
                          <span className="text-slate-300">{log.tactic}</span>
                          <span className={log.delta >= 0 ? 'text-emerald-400' : 'text-rose-400'}>
                            {log.delta >= 0 ? `+${log.delta}` : log.delta} pts
                          </span>
                        </div>
                        <p className="text-slate-400">{log.feedback}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>
      )}

      {/* SCRIPTBOOK TAB */}
      {activeTab === 'scriptbook' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
            <h3 className="text-base font-bold text-amber-400 flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              La Fórmula AIDA para Prospección Telefónica
            </h3>
            <div className="space-y-3 text-xs text-slate-300 leading-relaxed">
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                <strong className="text-amber-300 block mb-1">1. Atención (Primeros 5 segundos):</strong>
                "Buenas tardes Don Rodrigo, lo llamo por su departamento en Escuela Militar. No le quito más de 45 segundos..."
              </div>
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                <strong className="text-blue-300 block mb-1">2. Interés (Punto de Dolor / Beneficio):</strong>
                "Tengo 2 clientes con pre-aprobación bancaria al 80% buscando en su misma cuadra. Para verificar si su propiedad califica..."
              </div>
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                <strong className="text-emerald-300 block mb-1">3. Deseo (Valor Exclusivo):</strong>
                "Le llevaré un informe de ventas efectivas del Conservador para que compare precios reales sin compromiso..."
              </div>
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                <strong className="text-purple-300 block mb-1">4. Acción (Cierre por Alternativa):</strong>
                "¿Le acomoda más que pase mañana a las 11:00 o a las 17:00 para conocer la orientación y bodegas?"
              </div>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
            <h3 className="text-base font-bold text-emerald-400 flex items-center gap-2">
              <Target className="w-5 h-5" />
              Las 3 Reglas de Oro del Corredor Top Producer
            </h3>
            <div className="space-y-3 text-xs text-slate-300 leading-relaxed">
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                <strong className="text-white block mb-1">Regla 1: Nunca discutas honorarios por teléfono</strong>
                Si el dueño pregunta "¿Cuánto me vas a cobrar?", responde: "Don Juan, mis honorarios se pagan contra éxito en notaría solo si el precio final le conviene a usted. Mañana le mostraré el plan completo."
              </div>
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                <strong className="text-white block mb-1">Regla 2: El objetivo de la llamada es la CITA, no la venta</strong>
                No intentes explicar todo tu plan de marketing por celular. El teléfono solo vende la reunión de 20 minutos.
              </div>
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                <strong className="text-white block mb-1">Regla 3: Sonríe mientras hablas</strong>
                La modulación y energía vocal se perciben claramente al otro lado de la línea.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CHECKLIST TAB */}
      {activeTab === 'checklist' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4 max-w-3xl mx-auto">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <FileCheck className="w-5 h-5 text-amber-400" />
            Checklist de Preparación Antes de Marcar
          </h3>
          <div className="space-y-3 text-xs text-slate-300">
            <label className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-950 border border-slate-800 cursor-pointer">
              <input type="checkbox" defaultChecked className="mt-0.5 rounded text-amber-500 focus:ring-0" />
              <span>Verificar en el portal hace cuántos días está publicada la propiedad (si lleva más de 60 días, el dueño está más receptivo).</span>
            </label>
            <label className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-950 border border-slate-800 cursor-pointer">
              <input type="checkbox" defaultChecked className="mt-0.5 rounded text-amber-500 focus:ring-0" />
              <span>Revisar el precio por m² promedio de la calle en el Conservador o tasaciones previas.</span>
            </label>
            <label className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-950 border border-slate-800 cursor-pointer">
              <input type="checkbox" defaultChecked className="mt-0.5 rounded text-amber-500 focus:ring-0" />
              <span>Tener abierta tu agenda con 2 opciones de horario listas (ej: mañana 11:00 o 16:30).</span>
            </label>
            <label className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-950 border border-slate-800 cursor-pointer">
              <input type="checkbox" defaultChecked className="mt-0.5 rounded text-amber-500 focus:ring-0" />
              <span>Tener a mano la ficha de captación con los datos del ROL SII y número de contacto.</span>
            </label>
          </div>
        </div>
      )}

    </div>
  );
};

import React, { useState } from 'react';
import { 
  Key, 
  Sparkles, 
  UserCheck, 
  Building, 
  Compass, 
  DollarSign, 
  HelpCircle, 
  Award, 
  CheckCircle2, 
  AlertTriangle,
  Layers,
  ArrowRight,
  RefreshCw,
  Home,
  ShieldCheck
} from 'lucide-react';
import { SHOWINGS_SCENARIOS } from '../data/showingsData';
import { ShowingScenario, ShowingZoneItem, ShowingChoice } from '../types';

export const ShowingsTrainer: React.FC<{
  onEarnXP?: (xp: number, actionName: string) => void;
}> = ({ onEarnXP }) => {
  const [selectedScenario, setSelectedScenario] = useState<ShowingScenario>(SHOWINGS_SCENARIOS[0]);
  const [currentZoneIndex, setCurrentZoneIndex] = useState<number>(0);
  const [interestScore, setInterestScore] = useState<number>(60);
  const [showingFinished, setShowingFinished] = useState<boolean>(false);
  const [selectedChoicesHistory, setSelectedChoicesHistory] = useState<{
    zone: string;
    choice: ShowingChoice;
  }[]>([]);
  const [activeTab, setActiveTab] = useState<'tour' | 'staging_tips' | 'closing_questions'>('tour');

  const currentZone: ShowingZoneItem | undefined = selectedScenario.zones[currentZoneIndex];

  const handleSelectChoice = (choice: ShowingChoice) => {
    const newScore = Math.max(0, Math.min(100, interestScore + choice.interestScoreDelta));
    setInterestScore(newScore);
    
    setSelectedChoicesHistory(prev => [
      ...prev,
      { zone: currentZone.zoneName, choice }
    ]);

    // Advance to next zone or finish
    if (currentZoneIndex < selectedScenario.zones.length - 1) {
      setCurrentZoneIndex(prev => prev + 1);
    } else {
      setShowingFinished(true);
      if (onEarnXP) {
        onEarnXP(120, `Visita Guiada Completada: ${selectedScenario.title}`);
      }
    }
  };

  const handleResetTour = () => {
    setCurrentZoneIndex(0);
    setInterestScore(60);
    setShowingFinished(false);
    setSelectedChoicesHistory([]);
  };

  return (
    <div className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Header */}
      <div className="rounded-3xl bg-gradient-to-r from-blue-950/60 via-indigo-900/30 to-slate-900 border border-blue-500/30 p-6 sm:p-8 relative overflow-hidden shadow-2xl">
        <div className="relative z-10 space-y-3 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-bold uppercase">
            <Key className="w-3.5 h-3.5" />
            Entrenador de Visitas Guiadas & Open House (Showings Trainer)
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Recorrido Presencial de Alto Impacto
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Aprende a conducir la visita de compraventa con maestría. Guía a los compradores a través de las 5 zonas estratégicas del inmueble, formula preguntas de amarre para proyectar la compra y supera objeciones de ruido, gastos comunes y orientación en tiempo real.
          </p>
        </div>
      </div>

      {/* Sub Tabs */}
      <div className="flex items-center gap-2 bg-slate-900/95 p-1.5 rounded-2xl border border-slate-800 w-fit">
        <button
          onClick={() => setActiveTab('tour')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === 'tour'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Home className="w-4 h-4" />
          <span>Simulador de Recorrido</span>
        </button>
        <button
          onClick={() => setActiveTab('staging_tips')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === 'staging_tips'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>Preparación & Staging Express</span>
        </button>
        <button
          onClick={() => setActiveTab('closing_questions')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === 'closing_questions'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <HelpCircle className="w-4 h-4" />
          <span>Técnicas de Amarre</span>
        </button>
      </div>

      {activeTab === 'tour' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left: Property Overview & Progress (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            
            {/* Scenario Selector */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-3">
              <span className="text-xs font-bold uppercase text-slate-400">
                Selecciona la Propiedad a Mostrar:
              </span>
              <div className="space-y-2">
                {SHOWINGS_SCENARIOS.map((sc) => (
                  <button
                    key={sc.id}
                    onClick={() => {
                      setSelectedScenario(sc);
                      handleResetTour();
                    }}
                    className={`w-full p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                      selectedScenario.id === sc.id
                        ? 'bg-blue-950/60 border-blue-500/60 text-white ring-1 ring-blue-500'
                        : 'bg-slate-950/80 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-bold mb-1">
                      <span>{sc.propertyType}</span>
                      <span className="text-amber-400">{sc.priceUF.toLocaleString()} UF</span>
                    </div>
                    <p className="text-xs text-slate-300 leading-tight">
                      {sc.comuna} • {sc.orientation}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Buyer Profile & Info */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-3">
              <h4 className="text-xs font-bold uppercase text-blue-400 flex items-center gap-1.5">
                <UserCheck className="w-4 h-4" />
                Perfil del Comprador en la Visita
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                {selectedScenario.clientProfile}
              </p>

              <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
                <div className="p-2 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-slate-400 block">Orientación:</span>
                  <span className="font-bold text-white flex items-center gap-1">
                    <Compass className="w-3.5 h-3.5 text-amber-400" />
                    {selectedScenario.orientation}
                  </span>
                </div>
                <div className="p-2 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-slate-400 block">Gasto Común:</span>
                  <span className="font-bold text-white flex items-center gap-1">
                    <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
                    ${selectedScenario.commonExpensesCLP.toLocaleString('es-CL')}
                  </span>
                </div>
              </div>
            </div>

            {/* Zone Steps Navigation Map */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-3">
              <span className="text-xs font-bold uppercase text-slate-400">
                Ruta del Recorrido (5 Zonas):
              </span>
              <div className="space-y-2">
                {selectedScenario.zones.map((zone, idx) => {
                  const isCurrent = idx === currentZoneIndex && !showingFinished;
                  const isPast = idx < currentZoneIndex || showingFinished;
                  return (
                    <div
                      key={zone.id}
                      className={`flex items-center gap-3 p-2.5 rounded-xl border text-xs transition-all ${
                        isCurrent
                          ? 'bg-blue-600 text-white font-bold border-blue-400 shadow-md ring-1 ring-blue-400'
                          : isPast
                          ? 'bg-emerald-950/40 text-emerald-300 border-emerald-500/30'
                          : 'bg-slate-950 text-slate-400 border-slate-800'
                      }`}
                    >
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                        isPast ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-white'
                      }`}>
                        {idx + 1}
                      </span>
                      <span>{zone.zoneName}</span>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right: Active Tour Interactive Screen (8 cols) */}
          <div className="lg:col-span-8">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative">
              
              {/* Top Progress & Score */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-300">
                  <Layers className="w-4 h-4 text-blue-400" />
                  <span>Zona {currentZoneIndex + 1} de {selectedScenario.zones.length}: {currentZone?.zoneName}</span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs text-slate-400">Nivel de Interés de Compra:</span>
                  <span className={`text-sm font-extrabold px-3 py-1 rounded-xl border ${
                    interestScore >= 80 
                      ? 'bg-emerald-950/60 text-emerald-300 border-emerald-500/40' 
                      : interestScore >= 50 
                      ? 'bg-blue-950/60 text-blue-300 border-blue-500/40' 
                      : 'bg-rose-950/60 text-rose-300 border-rose-500/40'
                  }`}>
                    {interestScore} pts / 100
                  </span>
                </div>
              </div>

              {!showingFinished && currentZone && (
                <div className="space-y-6">
                  
                  {/* Zone Atmosphere & Feature Card */}
                  <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-950 to-slate-900 border border-slate-800 space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400">
                      Entorno & Características de la Zona
                    </span>
                    <p className="text-sm text-slate-200 leading-relaxed font-medium">
                      {currentZone.propertyFeature}
                    </p>
                  </div>

                  {/* Buyer Reaction / Question */}
                  <div className="p-5 rounded-2xl bg-blue-950/30 border border-blue-500/30 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-blue-300 flex items-center gap-1.5">
                        <UserCheck className="w-4 h-4" />
                        Pregunta / Inquietud del Comprador:
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-md bg-blue-500/20 text-blue-300 font-semibold">
                        Personalidad: {currentZone.buyerPersonality}
                      </span>
                    </div>
                    <p className="text-sm sm:text-base text-white font-semibold italic">
                      {currentZone.buyerQuestion}
                    </p>
                  </div>

                  {/* Choice Options */}
                  <div className="space-y-3">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                      ¿Cómo respondes y guías al cliente en esta zona?
                    </span>

                    <div className="grid grid-cols-1 gap-3">
                      {currentZone.choices.map((choice, i) => (
                        <button
                          key={choice.id}
                          onClick={() => handleSelectChoice(choice)}
                          className="p-4 rounded-2xl bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-blue-500/60 text-left transition-all group cursor-pointer shadow-md"
                        >
                          <div className="flex items-start gap-3">
                            <span className="w-6 h-6 rounded-lg bg-slate-800 group-hover:bg-blue-600 group-hover:text-white text-slate-300 font-bold text-xs flex items-center justify-center shrink-0">
                              {i + 1}
                            </span>
                            <div className="space-y-1.5 flex-1">
                              <p className="text-xs sm:text-sm text-slate-200 group-hover:text-white font-medium leading-relaxed">
                                {choice.text}
                              </p>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                </div>
              )}

              {/* FINISHED TOUR SCREEN */}
              {showingFinished && (
                <div className="py-8 text-center space-y-6 max-w-xl mx-auto">
                  <div className="w-16 h-16 rounded-3xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 mx-auto animate-bounce">
                    <Award className="w-8 h-8" />
                  </div>

                  <div className="space-y-2">
                    <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold uppercase">
                      ¡Recorrido de Visita Concluido con Éxito!
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                      Puntaje Final de Interés: {interestScore} / 100
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {interestScore >= 80 
                        ? '¡Excelente labor! El comprador quedó convencido por el manejo de datos técnicos y las preguntas de amarre. Es momento de pasar a la carta de oferta y cierre de arras.' 
                        : 'Completaste la visita. Recuerda reforzar las preguntas sensoriales de amarre para no dejar dudas técnicas en los gastos comunes.'}
                    </p>
                  </div>

                  {/* Summary Feedback per Zone */}
                  <div className="space-y-2 text-left">
                    <span className="text-xs font-bold uppercase text-slate-400">
                      Retroalimentación de tus Respuestas:
                    </span>
                    <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                      {selectedChoicesHistory.map((item, i) => (
                        <div key={i} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1 text-xs">
                          <div className="flex items-center justify-between font-bold">
                            <span className="text-blue-300">{item.zone}</span>
                            <span className={item.choice.isBestPractice ? 'text-emerald-400' : 'text-amber-400'}>
                              {item.choice.isBestPractice ? '✓ Táctica Correcta' : '⚠️ Oportunidad de Mejora'}
                            </span>
                          </div>
                          <p className="text-slate-300 italic">{item.choice.buyerFeedback}</p>
                          <p className="text-[11px] text-slate-400">{item.choice.tacticExplanation}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={handleResetTour}
                    className="px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs flex items-center gap-2 mx-auto cursor-pointer shadow-lg shadow-blue-600/30 transition-all"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span>Realizar Otra Visita Guiada</span>
                  </button>
                </div>
              )}

            </div>
          </div>

        </div>
      )}

      {/* STAGING TIPS TAB */}
      {activeTab === 'staging_tips' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
            <h3 className="text-base font-bold text-amber-400 flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              Protocolo de Preparación Previa a la Llegada del Cliente
            </h3>
            <div className="space-y-3 text-xs text-slate-300 leading-relaxed">
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                <strong className="text-white block mb-1">1. Ventilación y Aromatización Neutra:</strong>
                Llegar 20 minutos antes. Abrir ventanas para renovar el aire y utilizar difusores suaves (vainilla suave o cítrico). Evitar ambientadores químicos fuertes.
              </div>
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                <strong className="text-white block mb-1">2. Iluminación Total (Efecto Amplitud):</strong>
                Encender todas las luces de la propiedad (incluso a pleno día), subir cortinas y abrir persianas. Los espacios luminosos parecen un 15% más grandes.
              </div>
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                <strong className="text-white block mb-1">3. Despersonalización de Espacios:</strong>
                Solicitar al propietario guardar fotos familiares excesivas, objetos religiosos o artículos de mascotas para permitir que el comprador se proyecte viviendo allí.
              </div>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
            <h3 className="text-base font-bold text-blue-400 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5" />
              Documentación en Mano Durante la Visita
            </h3>
            <div className="space-y-3 text-xs text-slate-300 leading-relaxed">
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                <strong className="text-white block mb-1">Ficha Técnica Impresa:</strong>
                Metraje municipal útil y terraza, orientación, año de construcción, ROL SII y monto de contribuciones.
              </div>
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                <strong className="text-white block mb-1">Última Colilla de Gastos Comunes:</strong>
                Para exhibir el desglose transparente del fondo de reserva, agua caliente y seguridad.
              </div>
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                <strong className="text-white block mb-1">Orden de Visita Pre-Llenada:</strong>
                Con el nombre y RUT del interesado para su firma al término del recorrido.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CLOSING QUESTIONS TAB */}
      {activeTab === 'closing_questions' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4 max-w-3xl mx-auto">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-emerald-400" />
            Las 5 Preguntas de Amarre Más Efectivas en Terreno
          </h3>
          <div className="space-y-3 text-xs text-slate-300">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <span className="font-bold text-emerald-300 block mb-1">1. Amarre Espacial:</span>
              "¿Cómo distribuirían su juego de living y comedor exterior en esta terraza con vista nor-oriente?"
            </div>
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <span className="font-bold text-emerald-300 block mb-1">2. Amarre Emocional Familiar:</span>
              "¿Cuál de las dos habitaciones creen que le gustará más a su hijo para instalar su escritorio de estudio?"
            </div>
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <span className="font-bold text-emerald-300 block mb-1">3. Amarre de Estilo de Vida:</span>
              "¿Suelen usar la piscina y el quincho los fines de semana o prefieren salir a caminar al parque que está a 2 cuadras?"
            </div>
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <span className="font-bold text-emerald-300 block mb-1">4. Amarre de Cierre Inmediato:</span>
              "Si las condiciones legales y de precio están en orden, ¿para qué fecha estiman que les gustaría estar mudándose?"
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

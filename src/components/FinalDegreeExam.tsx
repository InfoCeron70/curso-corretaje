import React, { useState, useEffect } from 'react';
import { 
  Award, 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  Printer, 
  Download, 
  Sparkles, 
  ShieldCheck, 
  RotateCcw, 
  BookOpen, 
  Scale, 
  PhoneCall, 
  Key, 
  Presentation, 
  Calculator,
  QrCode,
  Check
} from 'lucide-react';

interface ExamStation {
  id: number;
  stageName: string;
  stageCategory: string;
  icon: React.ComponentType<{ className?: string }>;
  scenario: string;
  question: string;
  options: {
    id: string;
    text: string;
    score: number;
    feedback: string;
  }[];
}

const EXAM_STATIONS: ExamStation[] = [
  {
    id: 1,
    stageName: 'Estación 1: Captación & Cold Calling',
    stageCategory: 'Prospección Inmobiliaria',
    icon: PhoneCall,
    scenario: 'Llamas a don Fernando, quien publicó su departamento en Portalinmobiliario como "Dueño Directo". Te dice: "No me interesan los corredores, todos cobran el 2% por solo subir fotos y no hacen nada".',
    question: '¿Cuál es la respuesta táctica correcta para lograr la reunión de captación presencial sin debatir honorarios por teléfono?',
    options: [
      {
        id: '1a',
        text: 'Ofrecerle bajar tu comisión al 1% de inmediato para que acepte trabajar contigo.',
        score: 0,
        feedback: 'Error grave: Desvaloriza tu trabajo profesional y demuestra desesperación, perdiendo autoridad.'
      },
      {
        id: '1b',
        text: '"Comprendo perfectamente, don Fernando. No le pido que me contrate hoy. Solo quiero visitar la propiedad por 15 minutos para ver si calza con mis compradores precalificados y dejarle un ACM gratuito con valores reales del CBR. ¿Prefiere mañana a las 11:00 o a las 16:30?"',
        score: 20,
        feedback: '¡Excelente! Aplica empatía, elimina la presión de contratación inmediata, ofrece valor tangible (ACM) y cierra con doble alternativa.'
      },
      {
        id: '1c',
        text: 'Decirle que por ley es obligatorio vender con corredor y que arriesga estafas si vende solo.',
        score: 0,
        feedback: 'Incorrecto: En Chile no es obligatorio contratar corredor y una afirmación falsa destruye la confianza.'
      }
    ]
  },
  {
    id: 2,
    stageName: 'Estación 2: Tasación ACM & Defensa de Exclusividad',
    stageCategory: 'Valoración & Honorarios',
    icon: Presentation,
    scenario: 'El propietario insiste en publicar su departamento en UF 8.500 porque "el vecino de enfrente pide eso". Tu ACM con datos del Conservador de Santiago demuestra que los departamentos cerrados se vendieron a UF 7.200.',
    question: '¿Cómo defiendes el precio de mercado y la exclusividad al 2%?',
    options: [
      {
        id: '2a',
        text: 'Aceptar el precio de UF 8.500 para no contradecir al cliente y esperar que con los meses se dé cuenta solo.',
        score: 0,
        feedback: 'Error: Provoca la "quema de la propiedad" en portales, perdiendo los primeros 30 días de máxima frescura algorítmica.'
      },
      {
        id: '2b',
        text: 'Mostrarle la "Curva de Quema", contrastar valores de oferta vs. precios reales inscritos en el CBRS, y proponer publicar a UF 7.400 con un plan de exclusividad de 60 días con red de canje 50/50 y sesión fotográfica HDR profesional.',
        score: 20,
        feedback: '¡Impecable! Respaldas con datos registrales irrefutables, proteges la frescura del inmueble y justificas el 2% con marketing de alto impacto y canje nacional.'
      },
      {
        id: '2c',
        text: 'Decirle que si no acepta tu precio no tomarás la propiedad.',
        score: 5,
        feedback: 'Inadecuado: Aunque mantienes tu postura, carece de pedagogía comercial y datos para convencer al propietario.'
      }
    ]
  },
  {
    id: 3,
    stageName: 'Estación 3: Visita Guiada & Manejo de Objeciones',
    stageCategory: 'Negociación en Terreno',
    icon: Key,
    scenario: 'Durante la visita con un matrimonio interesado, la compradora dice: "El departamento nos gusta mucho, pero la orientación Poniente hace que en verano sea demasiado caluroso y los gastos comunes de $240.000 me parecen altos".',
    question: '¿Qué técnica de amarre y reencuadre aplicas?',
    options: [
      {
        id: '3a',
        text: '"Tiene toda la razón, es muy caluroso y los gastos comunes son caros, pero el precio es barato".',
        score: 0,
        feedback: 'Error: Valida y agranda la objeción en lugar de reencuadrar los atributos de valor.'
      },
      {
        id: '3b',
        text: '"Comprendo su punto. Fíjense que este departamento cuenta con termopanel con filtro UV de alta eficiencia y la vista despejada al atardecer sobre la cordillera de la costa es inigualable. Además, los gastos comunes incluyen agua caliente y mantención de piscina temperada. Si resolvemos el tema del precio con una oferta formal hoy, ¿estarían dispuestos a reservarlo?"',
        score: 20,
        feedback: '¡Perfecto! Valida la inquietud, reencuadra con soluciones tangibles (termopanel, vista, amenidades) y aplica una pregunta de amarre para cerrar la oferta.'
      },
      {
        id: '3c',
        text: 'Decirles que si no les gusta busquen otro departamento.',
        score: 0,
        feedback: 'Comportamiento antiprofesional que destruye la venta.'
      }
    ]
  },
  {
    id: 4,
    stageName: 'Estación 4: Auditoría de Títulos CBR',
    stageCategory: 'Estudio de Títulos & Legal',
    icon: Scale,
    scenario: 'Al solicitar los certificados de 10 años al CBR, constatas que el vendedor adquirió por herencia de su padre fallecido, pero en el Registro de Propiedad solo figura el Auto de Posesión Efectiva y NO la Inscripción Especial de Herencia (Art. 688 CC). Además, el banco del comprador exige títulos limpios.',
    question: '¿Cuál es el procedimiento legal exacto que debes instruir?',
    options: [
      {
        id: '4a',
        text: 'Firmar la compraventa definitiva de inmediato, ya que la posesión efectiva del Registro Civil es suficiente para transferir el dominio.',
        score: 0,
        feedback: 'Infracción grave al Art. 688 del Código Civil: Sin Inscripción Especial de Herencia, los herederos no pueden disponer de los inmuebles en el CBR.'
      },
      {
        id: '4b',
        text: 'Ingresar con urgencia al CBR la inscripción del Auto de Posesión Efectiva junto con el Formulario 4412 del SII (Impuesto a la Herencia) para practicar la Inscripción Especial de Herencia que radique el inmueble a nombre de los herederos, antes o conjuntamente con la firma de la promesa/escritura.',
        score: 20,
        feedback: '¡Brillante! Conoce con exactitud el flujo registral del Art. 688 N° 2 del Código Civil y los requisitos tributarios del SII para habilitar la tradición.'
      },
      {
        id: '4c',
        text: 'Pedirle al comprador que renuncie al estudio de títulos para no demorar la venta.',
        score: 0,
        feedback: 'Práctica negligente y de alto riesgo que expone al cliente a títulos inoponibles o nulos.'
      }
    ]
  },
  {
    id: 5,
    stageName: 'Estación 5: Promesa & Cierre Financiero',
    stageCategory: 'Cierre Notarial & Crédito',
    icon: Calculator,
    scenario: 'El comprador financiará el 80% con crédito hipotecario del Banco Santander y entregará un 10% de pie en arras en la promesa. Tiene temor de que si el banco tasa bajo o rechaza el crédito pierda su dinero.',
    question: '¿Qué cláusula blindada incluyes en la Promesa de Compraventa para proteger la operación?',
    options: [
      {
        id: '5a',
        text: 'No incluir ninguna condición, porque las arras siempre se pierden si no se compra.',
        score: 0,
        feedback: 'Incorrecto: Sin cláusula de salida, el comprador puede ser demandado por incumplimiento contractual y perder sus ahorros.'
      },
      {
        id: '5b',
        text: 'Incorporar la "Cláusula Resolutoria de Salida Bancaria y Aprobación de Títulos", estipulando que si el crédito es denegado por causas no imputables a culpa grave del comprador o si la tasación bancaria arroja una diferencia mayor al 10%, el contrato se resciliará de pleno derecho con restitución íntegra de los documentos de garantía dejados en notaría.',
        score: 20,
        feedback: '¡Extraordinario! Es la cláusula estándar de protección en el corretaje profesional que equilibra la seguridad jurídica de ambas partes.'
      },
      {
        id: '5c',
        text: 'Pedirle al vendedor que le financie directamente el saldo sin bancos.',
        score: 0,
        feedback: 'Inviable para una operación inmobiliaria estándar regulada.'
      }
    ]
  }
];

interface FinalDegreeExamProps {
  onEarnXP?: (xp: number, action: string) => void;
  studentName?: string;
}

export const FinalDegreeExam: React.FC<FinalDegreeExamProps> = ({ onEarnXP, studentName = '' }) => {
  const [currentStationIdx, setCurrentStationIdx] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  const [isExamSubmitted, setIsExamSubmitted] = useState<boolean>(false);
  const [candidateName, setCandidateName] = useState<string>(studentName);

  useEffect(() => {
    if (studentName && !candidateName.trim()) {
      setCandidateName(studentName);
    }
  }, [studentName]);

  const currentStation = EXAM_STATIONS[currentStationIdx];

  const handleSelectOption = (stationId: number, optionId: string) => {
    if (isExamSubmitted) return;
    setUserAnswers(prev => ({ ...prev, [stationId]: optionId }));
  };

  const calculateTotalScore = (): number => {
    let total = 0;
    EXAM_STATIONS.forEach(station => {
      const selectedOptionId = userAnswers[station.id];
      const option = station.options.find(o => o.id === selectedOptionId);
      if (option) {
        total += option.score;
      }
    });
    return total;
  };

  const handleFinishExam = () => {
    const answeredCount = Object.keys(userAnswers).length;
    if (answeredCount < EXAM_STATIONS.length) {
      alert(`Has respondido ${answeredCount} de ${EXAM_STATIONS.length} estaciones. Por favor responde todas las preguntas antes de entregar.`);
      return;
    }

    setIsExamSubmitted(true);
    const score = calculateTotalScore();
    if (score >= 80 && onEarnXP) {
      onEarnXP(500, '¡Examen de Grado Aprobado! Certificación de Corredor de Propiedades Acreditado');
    }
  };

  const totalScore = calculateTotalScore();
  const hasPassed = totalScore >= 80;

  const handlePrintCertificate = () => {
    window.print();
  };

  return (
    <div className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-amber-950 to-slate-900 border border-amber-500/30 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-bold uppercase tracking-wider">
              <Award className="w-3.5 h-3.5" />
              Examen de Grado Profesional & Acreditación Nacional
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Simulación de Grado: El Caso Integral Inmobiliario
            </h1>
            <p className="text-slate-300 text-sm max-w-3xl leading-relaxed">
              Supera las 5 estaciones prácticas de cierre (Cold Calling ➡️ ACM ➡️ Visita ➡️ Estudio de Títulos CBR ➡️ Promesa Notarial) con un mínimo de <strong>80/100 puntos</strong> para obtener tu Diploma Oficial Acreditado.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 bg-slate-950/60 border border-amber-500/30 rounded-xl p-3">
            <ShieldCheck className="w-8 h-8 text-amber-400 shrink-0" />
            <div>
              <div className="text-[11px] text-slate-400 font-bold uppercase">Acreditación Oficial</div>
              <div className="text-sm font-black text-white">5 Estaciones Prácticas</div>
            </div>
          </div>
        </div>
      </div>

      {!isExamSubmitted ? (
        /* Exam In Progress Layout */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Station Selector Steps (4 cols) */}
          <div className="lg:col-span-4 space-y-3">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
              <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                Ruta del Examen de Grado
              </h3>

              <div className="space-y-2">
                {EXAM_STATIONS.map((st, idx) => {
                  const isCurrent = idx === currentStationIdx;
                  const isAnswered = !!userAnswers[st.id];
                  const Icon = st.icon;

                  return (
                    <button
                      key={st.id}
                      onClick={() => setCurrentStationIdx(idx)}
                      className={`w-full p-3 rounded-xl text-left border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                        isCurrent 
                          ? 'bg-amber-950/70 border-amber-400 shadow-md text-white' 
                          : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div className={`p-2 rounded-lg ${isCurrent ? 'bg-amber-500/20 text-amber-300' : 'bg-slate-900 text-slate-500'}`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-black">{st.stageName.split(':')[0]}</div>
                          <div className="text-[10px] text-slate-400">{st.stageCategory}</div>
                        </div>
                      </div>

                      {isAnswered && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                          Respondida
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-slate-800">
                <button
                  onClick={handleFinishExam}
                  className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-amber-500/30 flex items-center justify-center gap-2 cursor-pointer active:scale-95 transition-all"
                >
                  <Award className="w-4 h-4" />
                  Entregar Examen & Calificar
                </button>
              </div>
            </div>
          </div>

          {/* Current Station Workspace (8 cols) */}
          <div className="lg:col-span-8 space-y-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5 shadow-xl">
              
              {/* Header */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <currentStation.icon className="w-5 h-5 text-amber-400" />
                  <span className="text-sm font-black text-white">{currentStation.stageName}</span>
                </div>
                <span className="text-xs font-mono text-slate-400">Estación {currentStation.id} de 5</span>
              </div>

              {/* Scenario */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                <div className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">
                  Escenario Real en Terreno:
                </div>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans">
                  {currentStation.scenario}
                </p>
              </div>

              {/* Question */}
              <div className="space-y-2">
                <h4 className="text-sm font-black text-white leading-snug">
                  {currentStation.question}
                </h4>

                {/* Options */}
                <div className="space-y-2.5 pt-2">
                  {currentStation.options.map((opt) => {
                    const isSelected = userAnswers[currentStation.id] === opt.id;
                    return (
                      <div
                        key={opt.id}
                        onClick={() => handleSelectOption(currentStation.id, opt.id)}
                        className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                          isSelected
                            ? 'bg-amber-950/70 border-amber-400 text-white shadow-md ring-1 ring-amber-400'
                            : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <div className="mt-0.5 shrink-0">
                          <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                            isSelected ? 'bg-amber-500 border-amber-400 text-slate-950 font-black text-[10px]' : 'border-slate-600'
                          }`}>
                            {isSelected && '✓'}
                          </div>
                        </div>
                        <span className="text-xs font-semibold leading-relaxed">{opt.text}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Station Navigation */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                <button
                  onClick={() => setCurrentStationIdx(prev => Math.max(0, prev - 1))}
                  disabled={currentStationIdx === 0}
                  className="px-4 py-2 rounded-xl bg-slate-800 disabled:opacity-30 text-slate-300 text-xs font-bold cursor-pointer"
                >
                  ← Anterior
                </button>

                <button
                  onClick={() => setCurrentStationIdx(prev => Math.min(EXAM_STATIONS.length - 1, prev + 1))}
                  disabled={currentStationIdx === EXAM_STATIONS.length - 1}
                  className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-30 text-slate-950 font-black text-xs cursor-pointer"
                >
                  Siguiente Estación →
                </button>
              </div>

            </div>
          </div>

        </div>
      ) : (
        /* Results & Official Degree Certificate Layout */
        <div className="space-y-6">
          
          {/* Results Summary Card */}
          <div className={`p-6 rounded-2xl border shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4 ${
            hasPassed 
              ? 'bg-emerald-950/70 border-emerald-500/40 text-emerald-100' 
              : 'bg-amber-950/70 border-amber-500/40 text-amber-100'
          }`}>
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm font-black uppercase tracking-wider">
                <Award className="w-6 h-6 text-amber-400" />
                <span>{hasPassed ? '¡Felicitaciones! Has Aprobado el Examen de Grado' : 'Examen de Grado - Calificación Insuficiente'}</span>
              </div>
              <p className="text-xs text-slate-300">
                {hasPassed 
                  ? 'Has demostrado el dominio técnico, comercial y legal necesario para intermediar operaciones inmobiliarias de alto valor en Chile.' 
                  : 'Se requiere un mínimo de 80 puntos para la certificación. Revisa las correcciones e inténtalo nuevamente.'}
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="text-right">
                <div className="text-[11px] uppercase font-bold text-slate-400">Puntaje Final</div>
                <div className="text-3xl font-black text-white font-mono">{totalScore} / 100 pts</div>
              </div>

              {!hasPassed && (
                <button
                  onClick={() => {
                    setIsExamSubmitted(false);
                    setUserAnswers({});
                    setCurrentStationIdx(0);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" /> Reintentar Examen
                </button>
              )}
            </div>
          </div>

          {/* If Passed: Official Printable Diploma Certificate */}
          {hasPassed && (
            <div className="space-y-4">
              
              {/* Diploma Customizer Header */}
              <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-300">Nombre del Corredor Acreditado:</span>
                  <input
                    type="text"
                    value={candidateName}
                    onChange={(e) => setCandidateName(e.target.value)}
                    placeholder="Ingresa tu nombre completo"
                    className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-amber-300 font-bold placeholder-slate-500 outline-none focus:border-amber-500"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrintCertificate}
                    className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center gap-2 cursor-pointer shadow-lg shadow-amber-500/30 transition-all active:scale-95"
                  >
                    <Printer className="w-4 h-4" />
                    Imprimir / Descargar Diploma Oficial PDF
                  </button>
                </div>
              </div>

              {/* The Official Certificate (Printable Sheet) */}
              <div 
                id="official-diploma-print"
                className="bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 border-4 border-amber-500/40 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden text-center space-y-6 select-text"
              >
                {/* Decorative border corners */}
                <div className="absolute top-3 left-3 w-12 h-12 border-t-2 border-l-2 border-amber-400/80 pointer-events-none" />
                <div className="absolute top-3 right-3 w-12 h-12 border-t-2 border-r-2 border-amber-400/80 pointer-events-none" />
                <div className="absolute bottom-3 left-3 w-12 h-12 border-b-2 border-l-2 border-amber-400/80 pointer-events-none" />
                <div className="absolute bottom-3 right-3 w-12 h-12 border-b-2 border-r-2 border-amber-400/80 pointer-events-none" />

                {/* Institution Badge */}
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-black uppercase tracking-widest">
                    REPÚBLICA DE CHILE 🇨🇱 - ACREDITACIÓN PROFESIONAL INMOBILIARIA
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-300 tracking-wider uppercase font-serif">
                    Academia de Corretaje Pro Chile
                  </h2>
                  <p className="text-xs text-slate-400">
                    Certificación de Competencias y Blindaje en Operaciones Inmobiliarias
                  </p>
                </div>

                <div className="py-2">
                  <span className="text-xs text-slate-400 font-serif italic block">
                    Por cuanto ha cumplido satisfactoriamente con la totalidad de los requisitos académicos, legales y prácticos del Examen de Grado, confiere el:
                  </span>
                  <h1 className="text-3xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-orange-400 font-serif my-3 tracking-tight">
                    DIPLOMA DE CORREDOR INMOBILIARIO ACREDITADO
                  </h1>
                  <span className="text-xs text-slate-400 font-serif italic">a:</span>
                  <div className="text-2xl sm:text-3xl font-black text-white font-serif tracking-wide border-b-2 border-amber-400/40 inline-block px-8 py-1 mt-1">
                    {candidateName.trim() || 'Corredor Inmobiliario Acreditado'}
                  </div>
                </div>

                {/* Competencies Breakdown */}
                <div className="max-w-2xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] text-slate-300 pt-2">
                  <div className="bg-slate-950/80 p-2 rounded-xl border border-slate-800">
                    <span className="block font-bold text-amber-400">Estudio Títulos CBR</span>
                    <span>10 Años Aprobado</span>
                  </div>
                  <div className="bg-slate-950/80 p-2 rounded-xl border border-slate-800">
                    <span className="block font-bold text-amber-400">Contratos Notariales</span>
                    <span>Promesa & Salida</span>
                  </div>
                  <div className="bg-slate-950/80 p-2 rounded-xl border border-slate-800">
                    <span className="block font-bold text-amber-400">Finanzas & Mutuos</span>
                    <span>Créditos & RCI</span>
                  </div>
                  <div className="bg-slate-950/80 p-2 rounded-xl border border-slate-800">
                    <span className="block font-bold text-amber-400">Negociación 2%</span>
                    <span>Exclusiva & Canje</span>
                  </div>
                </div>

                {/* Footer Validation Hash and QR */}
                <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-left text-xs">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-white p-1 flex items-center justify-center shrink-0">
                      <QrCode className="w-10 h-10 text-slate-950" />
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400 uppercase font-bold">Código Único de Validación Registral</div>
                      <div className="font-mono font-bold text-amber-400 text-xs">CL-CORR-2026-9842-88F4</div>
                      <div className="text-[10px] text-slate-500">Fecha de Emisión: {new Date().toLocaleDateString('es-CL')}</div>
                    </div>
                  </div>

                  <div className="text-center sm:text-right">
                    <div className="w-36 border-b border-slate-600 mb-1 mx-auto sm:ml-auto" />
                    <div className="text-xs font-black text-white">Comité Académico & Legal</div>
                    <div className="text-[10px] text-slate-400">Corretaje Pro Chile</div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* Stations Detailed Review */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-black text-white border-b border-slate-800 pb-3 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-amber-400" />
              Revisión Detallada de Respuestas & Criterios Profesionales
            </h3>

            <div className="space-y-4">
              {EXAM_STATIONS.map((st) => {
                const selectedOptId = userAnswers[st.id];
                const selectedOpt = st.options.find(o => o.id === selectedOptId);
                const isCorrect = selectedOpt && selectedOpt.score === 20;

                return (
                  <div
                    key={st.id}
                    className={`p-4 rounded-xl border space-y-2 text-xs ${
                      isCorrect 
                        ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-200' 
                        : 'bg-red-950/40 border-red-500/30 text-red-200'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-black text-white">{st.stageName}</span>
                      <span className="font-bold">{selectedOpt ? `${selectedOpt.score} / 20 pts` : '0 / 20 pts'}</span>
                    </div>
                    <p className="text-slate-300 italic">"{st.scenario}"</p>
                    <div className="bg-slate-950/80 p-3 rounded-lg border border-slate-800/80 space-y-1">
                      <div className="font-bold text-white">Tu Respuesta: {selectedOpt?.text || 'No respondida'}</div>
                      <div className="text-slate-300">{selectedOpt?.feedback}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      )}

    </div>
  );
};

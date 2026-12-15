import React, { useState, useEffect, useMemo } from 'react';
import { 
  Timer, 
  Brain, 
  Sparkles, 
  RotateCcw, 
  CheckCircle2, 
  XCircle, 
  Award, 
  Zap, 
  Scale, 
  Calculator, 
  FileText, 
  Building2, 
  ArrowRight,
  TrendingUp,
  Clock,
  Shuffle,
  Trophy,
  Crown,
  Medal,
  Users,
  Cloud,
  Check,
  Send,
  Flame,
  UserCheck
} from 'lucide-react';
import { NemotecnicCard, SpeedQuizLeaderboardEntry } from '../types';
import { LeaderboardService } from '../services/leaderboardService';
import { useAuth } from '../context/AuthContext';

export const SPEED_CARDS_DATA: NemotecnicCard[] = [
  {
    id: 'sc-1',
    category: 'Plazos Legales',
    concept: 'Estudio de Títulos en el CBR',
    question: '¿Cuántos años continuos hacia atrás debe abarcar un Estudio de Títulos completo para sanear vicios de dominio?',
    options: ['3 años', '5 años', '10 años (Prescripción Extraordinaria)', '20 años'],
    correctIndex: 2,
    explanation: 'El Art. 2510 del Código Civil fija en 10 años la prescripción adquisitiva extraordinaria, plazo tras el cual se extingue cualquier acción de nulidad o reclamo de terceros.',
    articleOrRule: 'Art. 2510 y 2511 Código Civil',
    badge: '10 AÑOS'
  },
  {
    id: 'sc-2',
    category: 'Aranceles & Honorarios',
    concept: 'Tope Legal Arancel CBR Santiago',
    question: '¿Cuál es el arancel oficial y el tope máximo de inscripción de compraventa en el CBR de Santiago?',
    options: ['0,5% sin tope', '0,2% del precio con tope legal de $262.200', '1% del avalúo fiscal', '$500.000 tarifa plana'],
    correctIndex: 1,
    explanation: 'El arancel es del 0,2% del precio con un tope legal de $262.200 (incluye la copia autorizada con vigencia).',
    articleOrRule: 'Decreto Min. de Justicia / Arancel CBR',
    badge: '0,2% (Máx $262.200)'
  },
  {
    id: 'sc-3',
    category: 'Tributación & Franquicias',
    concept: 'Franquicia Ganancia de Capital Personas Naturales',
    question: '¿Cuál es el monto máximo exento de por vida por ganancia de capital en venta de inmuebles (Art. 17 N°8 LIR)?',
    options: ['1.000 UF por cada propiedad', '8.000 UF de por vida acumuladas', '10.000 UF anuales', '5.000 UTM'],
    correctIndex: 1,
    explanation: 'Las personas naturales cuentan con un cupo no acumulable de 8.000 UF de ganancia de capital exenta de impuestos durante toda su vida.',
    articleOrRule: 'Art. 17 N° 8 letra b) Ley de la Renta',
    badge: '8.000 UF'
  },
  {
    id: 'sc-4',
    category: 'Fórmulas Financieras',
    concept: 'Cálculo de Tasa de Capitalización (Cap Rate)',
    question: '¿Cuál es la fórmula matemática del Cap Rate Neto Inmobiliario?',
    options: [
      'Cap Rate = (Arriendo Bruto × 12) ÷ Precio de Venta',
      'Cap Rate = (NOI Anual [Ingreso Neto Operativo] ÷ Valor Total del Activo) × 100',
      'Cap Rate = Dividendo Mensual ÷ Arriendo',
      'Cap Rate = Precio de Compra - Avalúo Fiscal'
    ],
    correctIndex: 1,
    explanation: 'El Cap Rate Neto divide el Ingreso Operativo Neto (renta bruta anual menos contribuciones, mantenciones y vacancia) entre el valor comercial del inmueble.',
    articleOrRule: 'Fórmula de Valoración Patrimonial',
    badge: 'NOI / Precio × 100'
  },
  {
    id: 'sc-5',
    category: 'Plazos Legales',
    concept: 'Protección Orden de Visita del Corredor',
    question: '¿Por cuánto tiempo mantiene su validez probatoria la cláusula penal de una Orden de Visita si el cliente compra directo?',
    options: ['3 meses', '6 meses', '12 meses (1 año)', '3 años'],
    correctIndex: 2,
    explanation: 'La costumbre mercantil y la cláusula penal estándar otorgan 12 meses de blindaje legal frente a elusión directa con el propietario.',
    articleOrRule: 'Costumbre Mercantil & Art. 1545 C. Civil',
    badge: '12 MESES'
  },
  {
    id: 'sc-6',
    category: 'Aranceles & Honorarios',
    concept: 'Honorarios Estándar de Corretaje en Chile',
    question: '¿Cuáles son los porcentajes de corretaje de mercado para Compraventa y Arrendamiento?',
    options: [
      '1% compraventa y 20% arriendo',
      '2% + IVA por cada parte (4% total en venta) y 50% + IVA del 1er mes por parte en arriendo',
      '5% fijo en todas las operaciones',
      'Gratis para el comprador'
    ],
    correctIndex: 1,
    explanation: 'El estándar de mercado es 2% neto + IVA cobrado a cada parte en compraventa, y 50% del valor de un mes de renta + IVA a cada parte en arriendo.',
    articleOrRule: 'Usos y Costumbres Mercantiles de Chile',
    badge: '2% + IVA / 50% + IVA'
  },
  {
    id: 'sc-7',
    category: 'Gravámenes & CBR',
    concept: 'Diferencia entre Hipoteca y Prohibición de Enajenar',
    question: '¿Qué efecto produce la inscripción de una Cláusula de Prohibición Voluntaria de Enajenar en el CBR?',
    options: [
      'Transfiere el dominio al banco acreedor',
      'Inhabilita al Conservador para inscribir una nueva venta sin autorización del acreedor',
      'Anula automáticamente el contrato de promesa',
      'Exime del pago de contribuciones'
    ],
    correctIndex: 1,
    explanation: 'La cláusula de no enajenar inscrita en el Registro de Interdicciones y Prohibiciones del CBR impide que el Conservador inscriba una transferencia sin el consentimiento expreso del acreedor hipotecario.',
    articleOrRule: 'Art. 53 N° 3 Reglamento CBR',
    badge: 'Bloqueo en Registro Prohibiciones'
  },
  {
    id: 'sc-8',
    category: 'Tributación & Franquicias',
    concept: 'Inmuebles Adquiridos antes del 2004',
    question: '¿Cómo tributa la ganancia de capital de un inmueble adquirido por persona natural antes del 01 de enero de 2004?',
    options: [
      'Paga 10% fijo sobre la ganancia',
      '100% Exenta como Ingreso No Constitutivo de Renta (INR), sin límite de 8.000 UF',
      'Paga IVA del 19%',
      'Solo goza de 2.000 UF de franquicia'
    ],
    correctIndex: 1,
    explanation: 'Las propiedades adquiridas antes de 2004 mantienen el régimen tributario original: ganancia no constitutiva de renta total y libre de impuesto.',
    articleOrRule: 'Art. 3° Transitorio Ley 20.780',
    badge: '100% EXENTO (Pre-2004)'
  },
  {
    id: 'sc-9',
    category: 'Gravámenes & CBR',
    concept: 'Certificados Obligatorios para Escrituración',
    question: '¿Cuáles son los 2 certificados fundamentales que emite el CBR para acreditar titularidad y libertad jurídica?',
    options: [
      'Certificado de Matrimonio y DFL2',
      'Copia de Dominio Vigente y Certificado de Hipotecas, Gravámenes e Interdicciones (GP)',
      'Permiso de Edificación y Certificado de Número',
      'Certificado de Aseo Domiciliario y Declaración de Renta'
    ],
    correctIndex: 1,
    explanation: 'El Dominio Vigente acredita quién es el dueño actual y el certificado de Hipotecas y Gravámenes (GP) acredita que no existen embargos, hipotecas o prohibiciones de enajenar.',
    articleOrRule: 'Reglamento Registro Conservatorio de Bienes Raíces',
    badge: 'Dominio Vigente + GP'
  },
  {
    id: 'sc-10',
    category: 'Fórmulas Financieras',
    concept: 'Capacidad de Endeudamiento Hipotecario Bancario',
    question: '¿Qué porcentaje máximo de la renta líquida familiar mensual puede comprometer el dividendo hipotecario según la CMF?',
    options: ['15%', '25% a 30% como máximo', '50%', '70%'],
    correctIndex: 1,
    explanation: 'La banca chilena y la CMF exigen que el dividendo no supere el 25% (óptimo) o máximo 30% de los ingresos líquidos demostrables del solicitante y codeudor.',
    articleOrRule: 'Compendio de Normas Financieras CMF',
    badge: 'Máximo 25% - 30% Renta'
  },
  {
    id: 'sc-11',
    category: 'Plazos Legales',
    concept: 'Desahucio en Contrato de Arriendo Indesahuciable',
    question: 'En un arriendo pactado mes a mes o indefinido, ¿cuál es el plazo mínimo de desahucio otorgado al arrendatario?',
    options: ['15 días', '2 meses como base + 1 mes por cada año completo de arriendo (tope 6 meses)', '6 meses siempre', '1 año'],
    correctIndex: 1,
    explanation: 'La Ley 18.101 estipula 2 meses de plazo base más 1 mes adicional por cada año de permanencia del arrendatario, con un tope máximo de 6 meses.',
    articleOrRule: 'Art. 3° Ley N° 18.101',
    badge: '2 meses + 1 por año (Máx 6)'
  },
  {
    id: 'sc-12',
    category: 'Tributación & Franquicias',
    concept: 'Impuesto de Timbres y Estampillas (DFL 2)',
    question: '¿Cuál es la tasa de Impuesto de Timbres y Estampillas (DL 3.475) aplicable a mutuos hipotecarios para viviendas DFL 2?',
    options: ['0,8% tasa general', '0,2% tasa rebajada preferencial para DFL 2', '0% exento absoluto', '1,5%'],
    correctIndex: 1,
    explanation: 'Las viviendas que cumplen la condición DFL 2 (menos de 140 m² útiles) gozan de una tasa preferencial rebajada de 0,2% sobre el crédito (frente al 0,8% general).',
    articleOrRule: 'D.L. 3.475 y D.F.L. N° 2 de 1959',
    badge: '0,2% (DFL2) vs 0,8% (Normal)'
  },
  {
    id: 'sc-13',
    category: 'Plazos Legales',
    concept: 'Plazo Medida Cautelar Restitución (Ley Devuélveme mi Casa)',
    question: '¿En cuántos días el juez puede decretar la restitución provisoria del inmueble por no pago de rentas bajo la Ley 21.461?',
    options: ['2 días', '10 días corridos tras la notificación', '60 días', '6 meses'],
    correctIndex: 1,
    explanation: 'El Art. 18-A de la Ley 18.101 (incorporado por Ley 21.461) permite ordenar el desalojo precautorio en un plazo expedito de 10 días tras notificar la demanda.',
    articleOrRule: 'Art. 18-A Ley 18.101 / Ley 21.461',
    badge: '10 DÍAS (Medida Cautelar)'
  },
  {
    id: 'sc-14',
    category: 'Tributación & Franquicias',
    concept: 'IVA en Arrendamiento Amoblado (Circular 37 SII)',
    question: '¿En qué caso el arriendo de un inmueble habitacional está GRAVADO con el 19% de IVA según el SII?',
    options: [
      'Siempre que tenga cocina instalada',
      'Cuando incluya bienes muebles suficientes para pernoctar y habitar de inmediato',
      'Solo si el dueño es empresa',
      'Nunca paga IVA habitacional'
    ],
    correctIndex: 1,
    explanation: 'La Ley sobre Impuesto a las Ventas y Servicios grava con IVA el arrendamiento de inmuebles amoblados cuando la dotación mueble permite el uso habitacional inmediato.',
    articleOrRule: 'Art. 8° letra g) DL 825 / Circ. 37 SII',
    badge: 'GRAVADO 19% IVA'
  },
  {
    id: 'sc-15',
    category: 'Plazos Legales',
    concept: 'Devolución de Garantía de Arriendo',
    question: '¿Cuál es el plazo contractual y legal estándar para liquidar y restituir la garantía de arriendo?',
    options: ['En el mismo acto de entrega', 'Hasta 30 a 60 días tras recibir las cuentas de servicios y estado final', '1 año', 'No se devuelve nunca'],
    correctIndex: 1,
    explanation: 'La costumbre mercantil y la jurisprudencia fijan 30 a 60 días para descontar consumos pendientes de luz/agua/gas y reparaciones justificadas con boletas.',
    articleOrRule: 'Jurisprudencia Civil y Usos de Arriendo',
    badge: '30 a 60 Días'
  },
  {
    id: 'sc-16',
    category: 'Aranceles & Honorarios',
    concept: 'Requisitos de Validez de la Promesa (Art. 1554 CC)',
    question: '¿Cuál de los siguientes requisitos NO es exigido por el Art. 1554 del Código Civil para la validez de la Promesa?',
    options: [
      'Que la promesa conste por escrito',
      'Que contenga un plazo o condición que fije la época de celebración',
      'Que se inscriba obligatoriamente en el Conservador de Bienes Raíces',
      'Que se especifique de tal manera que solo falte la tradición'
    ],
    correctIndex: 2,
    explanation: 'La promesa NO requiere inscribirse en el CBR para tener plena validez jurídica; la inscripción es solo facultativa y poco habitual.',
    articleOrRule: 'Art. 1554 Código Civil',
    badge: 'No requiere inscripción CBR'
  }
];

export const SpeedQuizSimulator: React.FC = () => {
  const { user } = useAuth();
  const [activeMainTab, setActiveMainTab] = useState<'game' | 'leaderboard'>('game');
  const [gameState, setGameState] = useState<'intro' | 'playing' | 'review' | 'finished'>('intro');
  const [selectedCards, setSelectedCards] = useState<NemotecnicCard[]>(SPEED_CARDS_DATA);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [hasAnswered, setHasAnswered] = useState<boolean>(false);
  const [timeLeft, setTimeLeft] = useState<number>(90);
  const [totalTimeSpent, setTotalTimeSpent] = useState<number>(0);
  const [mode, setMode] = useState<'timetrial' | 'practice'>('timetrial');
  const [streak, setStreak] = useState<number>(0);
  const [bestStreak, setBestStreak] = useState<number>(0);
  const [answersHistory, setAnswersHistory] = useState<Array<{ card: NemotecnicCard; selected: number; isCorrect: boolean }>>([]);

  // Leaderboard state
  const [leaderboard, setLeaderboard] = useState<SpeedQuizLeaderboardEntry[]>([]);
  const [customPlayerName, setCustomPlayerName] = useState<string>('');
  const [isSubmittingScore, setIsSubmittingScore] = useState<boolean>(false);
  const [scoreSubmitted, setScoreSubmitted] = useState<boolean>(false);

  // Subscribe to real-time leaderboard from Firestore
  useEffect(() => {
    const unsub = LeaderboardService.subscribeLeaderboard((entries) => {
      setLeaderboard(entries);
    });
    return () => unsub();
  }, [user]);

  const currentCard = selectedCards[currentIndex] || selectedCards[0];
  const totalCards = selectedCards.length;

  // Timer logic for Time Trial mode
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (gameState === 'playing' && mode === 'timetrial' && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setGameState('finished');
            return 0;
          }
          return prev - 1;
        });
        setTotalTimeSpent(t => t + 1);
      }, 1000);
    } else if (gameState === 'playing' && mode === 'practice') {
      timer = setInterval(() => {
        setTotalTimeSpent(t => t + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [gameState, mode, timeLeft]);

  const handleStartGame = (selectedMode: 'timetrial' | 'practice') => {
    const shuffled = [...SPEED_CARDS_DATA].sort(() => Math.random() - 0.5);
    setSelectedCards(shuffled);
    setCurrentIndex(0);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setTotalTimeSpent(0);
    setAnswersHistory([]);
    setSelectedOption(null);
    setHasAnswered(false);
    setScoreSubmitted(false);
    setMode(selectedMode);
    setTimeLeft(selectedMode === 'timetrial' ? 90 : 0);
    setGameState('playing');
    setActiveMainTab('game');
  };

  const handleSelectAnswer = (optionIdx: number) => {
    if (hasAnswered) return;
    
    setSelectedOption(optionIdx);
    setHasAnswered(true);
    const isCorrect = optionIdx === currentCard.correctIndex;

    if (isCorrect) {
      setScore(prev => prev + 1);
      setStreak(prev => {
        const newStreak = prev + 1;
        if (newStreak > bestStreak) setBestStreak(newStreak);
        return newStreak;
      });
    } else {
      setStreak(0);
    }

    setAnswersHistory(prev => [...prev, {
      card: currentCard,
      selected: optionIdx,
      isCorrect
    }]);
  };

  const handleNextCard = () => {
    if (currentIndex < totalCards - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setHasAnswered(false);
    } else {
      setGameState('finished');
    }
  };

  const scorePercentage = Math.round((score / totalCards) * 100);

  // Submit high score to Firestore
  const handleSubmitScore = async () => {
    if (scoreSubmitted) return;
    setIsSubmittingScore(true);

    try {
      const displayName = customPlayerName.trim() || user?.displayName || 'Corredor Anónimo';
      await LeaderboardService.submitScore({
        userId: user ? user.uid : 'guest',
        userName: displayName,
        userPhoto: user?.photoURL || null,
        score,
        totalCards,
        scorePercentage,
        bestStreak,
        mode,
        timeSpentSeconds: totalTimeSpent || (mode === 'timetrial' ? 90 - timeLeft : 60)
      });
      setScoreSubmitted(true);
    } catch (e) {
      console.error('Error submitting score:', e);
    } finally {
      setIsSubmittingScore(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Bar Switcher: Juego vs Leaderboard */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 rounded-2xl bg-gradient-to-r from-slate-900 via-blue-950/40 to-slate-900 border border-slate-800 shadow-md">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-400">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-black text-white flex items-center gap-2">
              <span>Speed Quiz: Reflejos & Cifras Críticas</span>
              <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-bold">
                16 Preguntas
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              Pon a prueba tus reflejos con los números, plazos de prescripción y fórmulas de corretaje más exigentes de Chile.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            onClick={() => setActiveMainTab('game')}
            className={`flex-1 sm:flex-initial px-3.5 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all ${
              activeMainTab === 'game'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 ring-1 ring-blue-400'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Brain className="w-4 h-4" />
            <span>Simulador</span>
          </button>

          <button
            onClick={() => setActiveMainTab('leaderboard')}
            className={`flex-1 sm:flex-initial px-3.5 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all ${
              activeMainTab === 'leaderboard'
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20 ring-1 ring-amber-400'
                : 'bg-slate-950 text-slate-400 hover:text-amber-300 border border-slate-800'
            }`}
          >
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>Ranking Nacional ({leaderboard.length})</span>
          </button>
        </div>
      </div>

      {/* VIEW: LEADERBOARD TAB */}
      {activeMainTab === 'leaderboard' && (
        <div className="bg-slate-900 rounded-3xl border border-slate-800 p-5 sm:p-7 space-y-6 shadow-2xl animate-in fade-in">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div className="space-y-1">
              <h2 className="text-lg font-black text-white flex items-center gap-2">
                <Crown className="w-5 h-5 text-amber-400" />
                <span>Salón de la Fama: Top Corredores de Chile</span>
                {user ? (
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold flex items-center gap-1">
                    <Cloud className="w-3 h-3 text-emerald-400" /> Sincronizado en Firestore
                  </span>
                ) : (
                  <span className="px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 text-[10px] font-bold">
                    Ranking Comunitario
                  </span>
                )}
              </h2>
              <p className="text-xs text-slate-400">
                Puntajes más altos y mejores rachas consecutivas en el Speed Quiz de corretaje.
              </p>
            </div>

            <button
              onClick={() => handleStartGame('timetrial')}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center gap-2 shadow-lg shadow-amber-500/20 cursor-pointer"
            >
              <Zap className="w-4 h-4" />
              <span>Desafiar Récords (90s)</span>
            </button>
          </div>

          {/* Podium Top 3 */}
          {leaderboard.length >= 3 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              {/* 2nd place */}
              <div className="p-4 rounded-2xl bg-gradient-to-b from-slate-800/80 to-slate-950 border border-slate-700 text-center space-y-2 order-2 sm:order-1">
                <div className="w-10 h-10 rounded-full mx-auto bg-slate-400/20 border border-slate-400/40 flex items-center justify-center text-slate-300 font-bold text-base">
                  🥈
                </div>
                <div className="space-y-0.5">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">2° Lugar</span>
                  <h4 className="text-xs font-black text-white truncate">{leaderboard[1].userName}</h4>
                  <p className="text-[10px] text-amber-400 font-mono font-bold">{leaderboard[1].badgeTitle}</p>
                </div>
                <div className="text-xs font-black text-emerald-400 font-mono">
                  {leaderboard[1].score}/{leaderboard[1].totalCards} ({leaderboard[1].scorePercentage}%) • {leaderboard[1].timeSpentSeconds}s
                </div>
              </div>

              {/* 1st place */}
              <div className="p-5 rounded-2xl bg-gradient-to-b from-amber-500/20 via-slate-900 to-slate-950 border border-amber-500/50 text-center space-y-2.5 order-1 sm:order-2 shadow-xl shadow-amber-500/10 scale-105">
                <div className="w-12 h-12 rounded-full mx-auto bg-amber-500/30 border border-amber-400 flex items-center justify-center text-amber-300 font-bold text-xl shadow-lg shadow-amber-500/30 animate-bounce">
                  👑
                </div>
                <div className="space-y-0.5">
                  <span className="text-[10px] font-black text-amber-400 uppercase tracking-wider">1° Campeón Nacional</span>
                  <h4 className="text-sm font-black text-white truncate">{leaderboard[0].userName}</h4>
                  <p className="text-[11px] text-amber-300 font-mono font-bold">{leaderboard[0].badgeTitle}</p>
                </div>
                <div className="text-sm font-black text-emerald-400 font-mono bg-slate-950/80 py-1 px-2 rounded-xl border border-slate-800">
                  {leaderboard[0].score}/{leaderboard[0].totalCards} ({leaderboard[0].scorePercentage}%) • {leaderboard[0].timeSpentSeconds}s 🔥 {leaderboard[0].bestStreak}
                </div>
              </div>

              {/* 3rd place */}
              <div className="p-4 rounded-2xl bg-gradient-to-b from-amber-950/40 to-slate-950 border border-amber-800/50 text-center space-y-2 order-3">
                <div className="w-10 h-10 rounded-full mx-auto bg-amber-700/20 border border-amber-700/40 flex items-center justify-center text-amber-600 font-bold text-base">
                  🥉
                </div>
                <div className="space-y-0.5">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">3° Lugar</span>
                  <h4 className="text-xs font-black text-white truncate">{leaderboard[2].userName}</h4>
                  <p className="text-[10px] text-amber-400 font-mono font-bold">{leaderboard[2].badgeTitle}</p>
                </div>
                <div className="text-xs font-black text-emerald-400 font-mono">
                  {leaderboard[2].score}/{leaderboard[2].totalCards} ({leaderboard[2].scorePercentage}%) • {leaderboard[2].timeSpentSeconds}s
                </div>
              </div>
            </div>
          )}

          {/* Full Table */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Medal className="w-3.5 h-3.5 text-amber-400" />
              <span>Tabla de Posiciones Completa</span>
            </h4>

            <div className="rounded-2xl border border-slate-800 overflow-hidden bg-slate-950 divide-y divide-slate-800/60 text-xs">
              {leaderboard.map((entry, idx) => {
                const isUser = user && entry.userId === user.uid;
                return (
                  <div 
                    key={entry.id || idx}
                    className={`p-3 sm:px-4 flex items-center justify-between gap-3 transition-colors ${
                      isUser ? 'bg-blue-950/40 font-bold' : 'hover:bg-slate-900/60'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className={`w-6 text-center font-mono font-black ${
                        idx === 0 ? 'text-amber-400 text-sm' : idx === 1 ? 'text-slate-300' : idx === 2 ? 'text-amber-600' : 'text-slate-500'
                      }`}>
                        #{idx + 1}
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-white font-bold truncate">{entry.userName}</span>
                          {isUser && (
                            <span className="px-1.5 py-0.2 rounded bg-blue-500/20 text-blue-300 text-[9px] font-bold">
                              Tú
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] text-amber-400 font-mono block">
                          {entry.badgeTitle}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 shrink-0 text-right font-mono">
                      <div>
                        <span className="text-xs font-black text-emerald-400 block">
                          {entry.score}/{entry.totalCards} ({entry.scorePercentage}%)
                        </span>
                        <span className="text-[10px] text-slate-400">
                          {entry.timeSpentSeconds}s • Racha: {entry.bestStreak}🔥
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      )}

      {/* VIEW: GAMEPLAY (INTRO, PLAYING, RESULTS) */}
      {activeMainTab === 'game' && (
        <>
          {/* 1. INTRO SCREEN */}
          {gameState === 'intro' && (
            <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6 sm:p-8 space-y-6 shadow-2xl animate-in fade-in">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase">
                    <Zap className="w-3.5 h-3.5" />
                    Entrenamiento de Agilidad Cognitiva
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                    Simulador Rápido: Fórmulas, Plazos y Gravámenes
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-400">
                    Memoriza los números clave del corretaje chileno antes del Examen Final (10 años CBR, 8.000 UF, $262.200 tope arancelario, Cap Rate, 19% IVA amoblado y Ley 21.461).
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <div className="px-4 py-2 rounded-2xl bg-slate-950 border border-slate-800 text-center">
                    <span className="text-[10px] uppercase font-bold text-slate-500 block">Banco de Memoria</span>
                    <span className="text-base font-black text-amber-400">{SPEED_CARDS_DATA.length} Fórmulas</span>
                  </div>
                </div>
              </div>

              {/* Modos de Juego */}
              <div className="grid sm:grid-cols-2 gap-4">
                
                <div className="p-5 rounded-2xl bg-gradient-to-b from-amber-500/10 to-slate-950 border border-amber-500/30 space-y-3 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                      <Timer className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-sm text-white">
                      Modo Contrarreloj (90 Segundos) ⚡
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Responde todas las tarjetas a máxima velocidad antes de que se agote el cronómetro. Tus récords se publican en el Ranking Nacional de Firestore.
                    </p>
                  </div>

                  <button
                    onClick={() => handleStartGame('timetrial')}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 font-black text-xs flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 transition-transform active:scale-95 cursor-pointer"
                  >
                    <Zap className="w-4 h-4" />
                    <span>Iniciar Modo Contrarreloj (90s)</span>
                  </button>
                </div>

                <div className="p-5 rounded-2xl bg-gradient-to-b from-blue-500/10 to-slate-950 border border-blue-500/30 space-y-3 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-500/40 flex items-center justify-center text-blue-400">
                      <Brain className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-sm text-white">
                      Modo Práctica Guiada (Sin Presión) 🧠
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Resuelve las tarjetas a tu propio ritmo con retroalimentación instantánea, citas legales (Código Civil / Ley 18.101) y explicación de cada cálculo.
                    </p>
                  </div>

                  <button
                    onClick={() => handleStartGame('practice')}
                    className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 transition-transform active:scale-95 cursor-pointer"
                  >
                    <Brain className="w-4 h-4" />
                    <span>Iniciar Práctica sin Tiempo</span>
                  </button>
                </div>

              </div>

              {/* Conceptos Nemotécnicos Clave a Memorizar */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">
                  💡 Fórmulas y Cifras de Oro Incluidas en este Simulador:
                </span>
                <div className="flex flex-wrap gap-2">
                  {[
                    '10 Años Prescripción CBR (Art. 2510 CC)',
                    '0,2% con tope $262.200 (Arancel CBRS)',
                    '8.000 UF Exentas de por vida (LIR 17 N°8)',
                    '12 Meses Orden de Visita',
                    '2% + IVA Venta / 50% + IVA Arriendo',
                    '0,2% Timbres DFL2 vs 0,8% General',
                    '10 Días Medida Cautelar Ley 21.461',
                    '19% IVA Arriendo Amoblado (Circ. 37)',
                    'Cap Rate = NOI / Precio'
                  ].map((pill, pIdx) => (
                    <span 
                      key={pIdx}
                      className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[11px] font-semibold text-slate-300"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* 2. PLAYING SCREEN */}
          {gameState === 'playing' && (
            <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6 sm:p-8 space-y-6 shadow-2xl animate-in fade-in">
              
              {/* Header Bar */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-500/40 text-amber-300 font-black text-xs">
                    {currentCard.category}
                  </span>
                  <span className="text-xs font-semibold text-slate-400 hidden sm:inline">
                    Tarjeta {currentIndex + 1} de {totalCards}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  {mode === 'timetrial' && (
                    <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-xs font-bold ${
                      timeLeft <= 15 ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40 animate-pulse' : 'bg-slate-950 text-amber-400 border border-slate-800'
                    }`}>
                      <Clock className="w-3.5 h-3.5" />
                      <span>{timeLeft}s restantes</span>
                    </div>
                  )}

                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-bold text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{score} Aciertos</span>
                  </div>

                  {streak > 1 && (
                    <div className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400 text-xs font-extrabold">
                      <span>🔥 Racha: {streak}</span>
                    </div>
                  )}
                </div>

              </div>

              {/* Question Card Box */}
              <div className="space-y-4">
                
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-500 block">Concepto Clave</span>
                    <h3 className="text-sm font-black text-amber-400">{currentCard.concept}</h3>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-slate-900 border border-slate-700 text-[10px] font-extrabold text-slate-300">
                    {currentCard.badge}
                  </span>
                </div>

                <h2 className="text-base sm:text-lg font-bold text-white leading-snug">
                  {currentCard.question}
                </h2>

                {/* Options List */}
                <div className="space-y-2.5 pt-1">
                  {currentCard.options.map((opt, optIdx) => {
                    const isSelected = selectedOption === optIdx;
                    const isCorrect = optIdx === currentCard.correctIndex;

                    let btnStyle = 'bg-slate-950 border-slate-800 text-slate-200 hover:bg-slate-850 hover:border-slate-700 cursor-pointer';

                    if (hasAnswered) {
                      if (isCorrect) {
                        btnStyle = 'bg-emerald-950/80 border-emerald-500 text-emerald-200 font-bold ring-1 ring-emerald-500 shadow-lg shadow-emerald-500/10';
                      } else if (isSelected && !isCorrect) {
                        btnStyle = 'bg-rose-950/80 border-rose-500 text-rose-200 ring-1 ring-rose-500';
                      } else {
                        btnStyle = 'bg-slate-950/40 border-slate-900 text-slate-600 opacity-40';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        disabled={hasAnswered}
                        onClick={() => handleSelectAnswer(optIdx)}
                        className={`w-full text-left p-3.5 sm:p-4 rounded-2xl border text-xs sm:text-sm transition-all flex items-start gap-3 ${btnStyle}`}
                      >
                        <span className={`w-5 h-5 rounded-full border flex items-center justify-center text-xs font-mono shrink-0 mt-0.5 ${
                          hasAnswered && isCorrect 
                            ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-bold' 
                            : hasAnswered && isSelected 
                            ? 'bg-rose-500 text-white border-rose-400' 
                            : 'border-slate-700 text-slate-400 bg-slate-900'
                        }`}>
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <span className="leading-relaxed flex-1">{opt}</span>
                        {hasAnswered && isCorrect && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        )}
                        {hasAnswered && isSelected && !isCorrect && (
                          <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                        )}
                      </button>
                    );
                  })}
                </div>

              </div>

              {/* Explanation Box when answered */}
              {hasAnswered && (
                <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-950 to-slate-900 border border-slate-800 space-y-2 animate-in fade-in">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-amber-400 flex items-center gap-1.5">
                      <Scale className="w-3.5 h-3.5" />
                      Fundamento Técnico / Legal: {currentCard.articleOrRule}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {currentCard.explanation}
                  </p>
                </div>
              )}

              {/* Bottom Action */}
              <div className="flex items-center justify-between pt-3 border-t border-slate-800">
                <button
                  onClick={() => setGameState('intro')}
                  className="text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  ← Salir al Menú
                </button>

                {hasAnswered && (
                  <button
                    onClick={handleNextCard}
                    className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center gap-2 shadow-lg shadow-amber-500/20 transition-all hover:scale-105 cursor-pointer"
                  >
                    <span>{currentIndex < totalCards - 1 ? 'Siguiente Tarjeta' : 'Ver Resultados Finales'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>

            </div>
          )}

          {/* 3. FINISHED RESULTS SCREEN */}
          {gameState === 'finished' && (
            <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6 sm:p-8 space-y-6 shadow-2xl text-center animate-in fade-in">
              
              <div className="w-16 h-16 rounded-full mx-auto bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                <Award className="w-8 h-8" />
              </div>

              <div className="space-y-1">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  ¡Entrenamiento Completado!
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto">
                  Has puesto a prueba tus reflejos con los números, plazos legales y fórmulas de corretaje más exigentes de Chile.
                </p>
              </div>

              {/* Stats Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto">
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                  <span className="text-[10px] font-bold text-slate-500 uppercase block">Aciertos</span>
                  <span className="text-2xl font-black text-emerald-400">{score} / {totalCards}</span>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                  <span className="text-[10px] font-bold text-slate-500 uppercase block">Rendimiento</span>
                  <span className="text-2xl font-black text-amber-400">{scorePercentage}%</span>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                  <span className="text-[10px] font-bold text-slate-500 uppercase block">Mejor Racha</span>
                  <span className="text-2xl font-black text-purple-400">{bestStreak} 🔥</span>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                  <span className="text-[10px] font-bold text-slate-500 uppercase block">Diagnóstico</span>
                  <span className={`text-xs font-bold block mt-1 ${scorePercentage >= 80 ? 'text-emerald-400' : 'text-amber-400'}`}>
                    {scorePercentage >= 80 ? 'Listo para el Examen Oficial' : 'Reforzar Plazos y Fórmulas'}
                  </span>
                </div>
              </div>

              {/* Publish Record Box */}
              <div className="max-w-md mx-auto p-4 rounded-2xl bg-slate-950 border border-amber-500/30 text-left space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Trophy className="w-4 h-4 text-amber-400" />
                    Publicar Récord en el Ranking Nacional
                  </span>
                  <span className="text-[10px] font-mono text-amber-400">
                    {LeaderboardService.computeBadge(scorePercentage, bestStreak)}
                  </span>
                </div>

                {scoreSubmitted ? (
                  <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>¡Tu récord fue publicado con éxito en el Ranking Comunitario!</span>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <input
                      type="text"
                      placeholder="Tu Nombre o Alias (ej: Matías Lagos)"
                      value={customPlayerName}
                      onChange={(e) => setCustomPlayerName(e.target.value)}
                      defaultValue={user?.displayName || ''}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 font-medium"
                    />
                    <button
                      onClick={handleSubmitScore}
                      disabled={isSubmittingScore}
                      className="w-full py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{isSubmittingScore ? 'Publicando...' : 'Enviar al Ranking en Vivo (Firestore)'}</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-3 pt-4 border-t border-slate-800">
                <button
                  onClick={() => handleStartGame('timetrial')}
                  className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center gap-2 shadow-lg shadow-amber-500/20 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Jugar Nuevamente (90s)</span>
                </button>

                <button
                  onClick={() => setActiveMainTab('leaderboard')}
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-2 border border-blue-500 cursor-pointer"
                >
                  <Trophy className="w-4 h-4" />
                  <span>Ver Tabla de Posiciones</span>
                </button>

                <button
                  onClick={() => setGameState('intro')}
                  className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex items-center gap-2 border border-slate-700 cursor-pointer"
                >
                  <Brain className="w-4 h-4" />
                  <span>Volver al Menú</span>
                </button>
              </div>

            </div>
          )}
        </>
      )}

    </div>
  );
};

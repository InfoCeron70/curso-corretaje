import React, { useState, useMemo } from 'react';
import { 
  Puzzle, 
  CheckCircle2, 
  AlertTriangle, 
  RotateCcw, 
  Sparkles, 
  HelpCircle, 
  Trophy, 
  Landmark, 
  Building, 
  Receipt, 
  UserCheck, 
  ShieldCheck, 
  Check, 
  Info, 
  ArrowRight,
  ScrollText,
  FileSignature,
  FolderCheck,
  MapPin,
  Award,
  FileCheck,
  Building2,
  Lock,
  Unlock,
  MoveHorizontal,
  Key,
  Users,
  ShieldAlert,
  Calculator,
  ChevronRight
} from 'lucide-react';
import { 
  PUZZLE_MODULES,
  ModulePuzzleMetadata,
  FlowPuzzlePiece,
  GenericCategory,
  GenericClassifiedPiece,
  MatchPairPiece,
  // Módulo 1
  M1_FLOW_PUZZLE,
  M1_DOSSIER_CATEGORIES,
  M1_DOSSIER_PIECES,
  M1_BROKER_PAIRS,
  // Módulo 2
  M2_QUORUM_CATEGORIES,
  M2_QUORUM_PIECES,
  M2_REAL_RIGHTS_PAIRS,
  // Módulo 3
  M3_EVICTION_FLOW,
  M3_LEASE_CLAUSE_PAIRS,
  // Módulo 4
  M4_CBR_BOOKS_CATEGORIES,
  M4_CBR_BOOKS_PIECES,
  M4_HERITAGE_FLOW,
  // Módulo 5
  M5_HOMOLOGATION_PAIRS,
  M5_CIP_CATEGORIES,
  M5_CIP_PIECES,
  // Módulo 6
  M6_CANJE_FLOW,
  M6_ETHICS_PAIRS
} from '../data/puzzleArtifactData';

interface ModulePuzzleArtifactProps {
  onEarnXP: (xp: number, actionName: string) => void;
}

export const ModulePuzzleArtifact: React.FC<ModulePuzzleArtifactProps> = ({ onEarnXP }) => {
  // Selected module: 'm1' | 'm2' | 'm3' | 'm4' | 'm5' | 'm6'
  const [activeModuleId, setActiveModuleId] = useState<string>('m1');

  // Sub-challenge index per module (0, 1, 2)
  const [activeChallengeIdx, setActiveChallengeIdx] = useState<number>(0);

  // Track claimed XP across challenges to prevent multiple claims
  const [claimedKeys, setClaimedKeys] = useState<Set<string>>(new Set());

  const currentModule = useMemo(() => {
    return PUZZLE_MODULES.find(m => m.id === activeModuleId) || PUZZLE_MODULES[0];
  }, [activeModuleId]);

  // Handle module change
  const handleSelectModule = (modId: string) => {
    setActiveModuleId(modId);
    setActiveChallengeIdx(0);
  };

  // Helper to check and claim XP
  const claimXPOnce = (uniqueKey: string, xp: number, name: string) => {
    if (!claimedKeys.has(uniqueKey)) {
      onEarnXP(xp, name);
      setClaimedKeys(prev => new Set(prev).add(uniqueKey));
    }
  };

  // Render module icon helper
  const renderModuleIcon = (iconName: string, className = "w-4 h-4") => {
    switch (iconName) {
      case 'Building': return <Building className={className} />;
      case 'Key': return <Key className={className} />;
      case 'Landmark': return <Landmark className={className} />;
      case 'Calculator': return <Calculator className={className} />;
      case 'Award': return <Award className={className} />;
      case 'Target':
      default: return <Puzzle className={className} />;
    }
  };

  // ======================================================================
  // CHALLENGES DEFINITION FOR THE CURRENT MODULE
  // ======================================================================
  const challenges = useMemo(() => {
    switch (activeModuleId) {
      case 'm1':
        return [
          {
            id: 'm1-flow',
            title: '1. Flujo Compraventa (7 Pasos)',
            type: 'sequence' as const,
            sequenceData: M1_FLOW_PUZZLE,
            xp: 150
          },
          {
            id: 'm1-dossier',
            title: '2. Carpeta de Títulos (4 Cuadrantes)',
            type: 'quadrants' as const,
            categories: M1_DOSSIER_CATEGORIES,
            pieces: M1_DOSSIER_PIECES,
            xp: 150
          },
          {
            id: 'm1-pairs',
            title: '3. Blindaje Legal y Tributario',
            type: 'pairs' as const,
            pairsData: M1_BROKER_PAIRS,
            xp: 100
          }
        ];
      case 'm2':
        return [
          {
            id: 'm2-quorums',
            title: '1. Quórums y Asambleas (Ley 21.442)',
            type: 'quadrants' as const,
            categories: M2_QUORUM_CATEGORIES,
            pieces: M2_QUORUM_PIECES,
            xp: 150
          },
          {
            id: 'm2-rights',
            title: '2. Derechos Reales vs Gravámenes',
            type: 'pairs' as const,
            pairsData: M2_REAL_RIGHTS_PAIRS,
            xp: 120
          }
        ];
      case 'm3':
        return [
          {
            id: 'm3-eviction',
            title: '1. Desalojo Express (Ley 21.461)',
            type: 'sequence' as const,
            sequenceData: M3_EVICTION_FLOW,
            xp: 150
          },
          {
            id: 'm3-lease-clauses',
            title: '2. Cláusulas Blindadas de Arriendo',
            type: 'pairs' as const,
            pairsData: M3_LEASE_CLAUSE_PAIRS,
            xp: 120
          }
        ];
      case 'm4':
        return [
          {
            id: 'm4-cbr-books',
            title: '1. Los 4 Libros del Conservador (CBR)',
            type: 'quadrants' as const,
            categories: M4_CBR_BOOKS_CATEGORIES,
            pieces: M4_CBR_BOOKS_PIECES,
            xp: 150
          },
          {
            id: 'm4-heritage-flow',
            title: '2. Cadena de Herencia en el CBR (6 Pasos)',
            type: 'sequence' as const,
            sequenceData: M4_HERITAGE_FLOW,
            xp: 150
          }
        ];
      case 'm5':
        return [
          {
            id: 'm5-cip-params',
            title: '1. Parámetros Urbanísticos CIP (4 Cuadrantes)',
            type: 'quadrants' as const,
            categories: M5_CIP_CATEGORIES,
            pieces: M5_CIP_PIECES,
            xp: 150
          },
          {
            id: 'm5-acm-factors',
            title: '2. Factores de Homologación ACM',
            type: 'pairs' as const,
            pairsData: M5_HOMOLOGATION_PAIRS,
            xp: 120
          }
        ];
      case 'm6':
        return [
          {
            id: 'm6-canje-flow',
            title: '1. Protocolo de Canje 50/50 (5 Pasos)',
            type: 'sequence' as const,
            sequenceData: M6_CANJE_FLOW,
            xp: 150
          },
          {
            id: 'm6-ethics',
            title: '2. Código de Ética y Sanciones Gremiales',
            type: 'pairs' as const,
            pairsData: M6_ETHICS_PAIRS,
            xp: 120
          }
        ];
      default:
        return [];
    }
  }, [activeModuleId]);

  const currentChallenge = challenges[activeChallengeIdx] || challenges[0];

  return (
    <div className="space-y-6">
      
      {/* Top Banner Hero */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm dark:shadow-2xl relative overflow-hidden">
        <div className="absolute -right-8 -top-8 w-48 h-48 bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-pink-500/10 rounded-full blur-2xl pointer-events-none" />
        
        <div className="relative z-10 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-indigo-100 text-indigo-800 dark:bg-indigo-950/80 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                Centro de Rompecabezas Inmobiliarios 2026
              </span>
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                Módulos 1 al 6 Disponibles
              </span>
            </div>
            <span className="text-xs font-mono font-bold text-slate-400">
              Chile • Código Civil & Leyes Especiales
            </span>
          </div>

          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
              <Puzzle className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              Rompecabezas Didácticos Multimodulares
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed mt-1">
              Selecciona un módulo del curso para poner a prueba tu destreza operativa. Cada rompecabezas te enseña a evitar fallas catastróficas, blindar contratos y asegurar el cobro de tus honorarios.
            </p>
          </div>

          {/* Module Selector Bar (6 Modules) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            {PUZZLE_MODULES.map(m => {
              const isActive = activeModuleId === m.id;
              return (
                <button
                  key={m.id}
                  onClick={() => handleSelectModule(m.id)}
                  className={`p-2.5 rounded-2xl text-left transition-all border cursor-pointer flex flex-col justify-between ${
                    isActive
                      ? 'bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-600/30 ring-2 ring-indigo-400'
                      : 'bg-slate-50 hover:bg-slate-100 dark:bg-slate-800/80 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-750'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span className={`text-[9px] font-black uppercase px-1.5 py-0.2 rounded ${
                      isActive ? 'bg-indigo-700 text-indigo-100' : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                    }`}>
                      Módulo {m.number}
                    </span>
                    {renderModuleIcon(m.iconName, `w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-indigo-500'}`)}
                  </div>
                  <span className={`text-xs font-bold leading-tight line-clamp-1 ${isActive ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                    {m.shortTitle.split(':')[1] || m.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Sub-challenge Tab Bar for the Active Module */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                Desafíos del {currentModule.shortTitle}:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {challenges.map((ch, idx) => {
                  const isSelected = activeChallengeIdx === idx;
                  const isClaimed = claimedKeys.has(ch.id);

                  return (
                    <button
                      key={ch.id}
                      onClick={() => setActiveChallengeIdx(idx)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                        isSelected
                          ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-sm'
                          : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      <span>{ch.title}</span>
                      {isClaimed && (
                        <CheckCircle2 className="w-3 h-3 text-emerald-500 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
              <Trophy className="w-3.5 h-3.5 text-amber-500" />
              <span>+{currentChallenge.xp} XP por resolver</span>
            </div>
          </div>
        </div>
      </div>

      {/* ====================================================================== */}
      {/* ACTIVE PUZZLE GAME ENGINE RENDER                                      */}
      {/* ====================================================================== */}

      {/* 1. SEQUENCE ENGINE (CHRONOLOGICAL JIGSAW BOARD) */}
      {currentChallenge.type === 'sequence' && currentChallenge.sequenceData && (
        <SequencePuzzleGame
          key={currentChallenge.id}
          challengeId={currentChallenge.id}
          pieces={currentChallenge.sequenceData}
          xpReward={currentChallenge.xp}
          onCompleted={(xp, name) => claimXPOnce(currentChallenge.id, xp, name)}
        />
      )}

      {/* 2. QUADRANTS / CATEGORIES CLASSIFICATION ENGINE */}
      {currentChallenge.type === 'quadrants' && currentChallenge.categories && currentChallenge.pieces && (
        <QuadrantsPuzzleGame
          key={currentChallenge.id}
          challengeId={currentChallenge.id}
          categories={currentChallenge.categories}
          pieces={currentChallenge.pieces}
          xpReward={currentChallenge.xp}
          onCompleted={(xp, name) => claimXPOnce(currentChallenge.id, xp, name)}
        />
      )}

      {/* 3. MATCHING PAIRS CONNECTOR PUZZLE ENGINE */}
      {currentChallenge.type === 'pairs' && currentChallenge.pairsData && (
        <PairsPuzzleGame
          key={currentChallenge.id}
          challengeId={currentChallenge.id}
          pairs={currentChallenge.pairsData}
          xpReward={currentChallenge.xp}
          onCompleted={(xp, name) => claimXPOnce(currentChallenge.id, xp, name)}
        />
      )}

      {/* Footer Educational Reference */}
      <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          <span>Alineado con el manual y normativa oficial del {currentModule.title}.</span>
        </div>
        <span className="text-[11px] font-mono text-slate-500">
          Curso de Corretaje Profesional de Propiedades en Chile
        </span>
      </div>

    </div>
  );
};

// ======================================================================
// SUB-ENGINE 1: TABLERO DE ENSAMBLE CRONOLÓGICO (SEQUENCE PUZZLE)
// ======================================================================
interface SequencePuzzleGameProps {
  challengeId: string;
  pieces: FlowPuzzlePiece[];
  xpReward: number;
  onCompleted: (xp: number, name: string) => void;
}

const SequencePuzzleGame: React.FC<SequencePuzzleGameProps> = ({
  challengeId,
  pieces,
  xpReward,
  onCompleted
}) => {
  const totalSlots = pieces.length;
  const [slots, setSlots] = useState<(string | null)[]>(new Array(totalSlots).fill(null));
  const [selectedPieceId, setSelectedPieceId] = useState<string | null>(null);
  const [verified, setVerified] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);
  const [errors, setErrors] = useState<{ [slotIdx: number]: string }>({});
  const [showHint, setShowHint] = useState<boolean>(false);

  const placedPieceIds = useMemo(() => {
    return new Set(slots.filter((id): id is string => id !== null));
  }, [slots]);

  const trayPieces = useMemo(() => {
    return pieces.filter(p => !placedPieceIds.has(p.id));
  }, [pieces, placedPieceIds]);

  const handleSlotClick = (slotIndex: number) => {
    setVerified(false);
    setErrors({});

    // If slot has a piece and nothing is selected, remove it back to tray
    if (slots[slotIndex] && !selectedPieceId) {
      const nextSlots = [...slots];
      nextSlots[slotIndex] = null;
      setSlots(nextSlots);
      return;
    }

    // If a piece is selected, place it here (swapping if already placed elsewhere)
    if (selectedPieceId) {
      const nextSlots = [...slots];
      const existingIdx = nextSlots.indexOf(selectedPieceId);
      if (existingIdx !== -1) {
        nextSlots[existingIdx] = nextSlots[slotIndex];
      }
      nextSlots[slotIndex] = selectedPieceId;
      setSlots(nextSlots);
      setSelectedPieceId(null);
    }
  };

  const handlePieceClick = (pieceId: string) => {
    setVerified(false);
    setErrors({});
    if (selectedPieceId === pieceId) {
      setSelectedPieceId(null);
      return;
    }
    // Auto-place in first empty slot
    const firstEmpty = slots.findIndex(s => s === null);
    if (firstEmpty !== -1) {
      const nextSlots = [...slots];
      nextSlots[firstEmpty] = pieceId;
      setSlots(nextSlots);
      setSelectedPieceId(null);
    } else {
      setSelectedPieceId(pieceId);
    }
  };

  const handleReset = () => {
    setSlots(new Array(totalSlots).fill(null));
    setSelectedPieceId(null);
    setVerified(false);
    setSuccess(false);
    setErrors({});
  };

  const handleVerify = () => {
    setVerified(true);
    const errMap: { [slotIdx: number]: string } = {};
    let allOk = true;

    slots.forEach((pieceId, idx) => {
      const expectedStep = idx + 1;
      if (!pieceId) {
        errMap[idx] = `La casilla ${expectedStep} está vacía.`;
        allOk = false;
      } else {
        const piece = pieces.find(p => p.id === pieceId);
        if (piece && piece.correctStep !== expectedStep) {
          errMap[idx] = `¡Pieza Desubicada! "${piece.shortTitle}" corresponde al Paso ${piece.correctStep}. ${piece.catastrophicErrorIfSkipped}`;
          allOk = false;
        }
      }
    });

    setErrors(errMap);
    if (allOk) {
      setSuccess(true);
      onCompleted(xpReward, `Rompecabezas Secuencial ${challengeId} Resuelto`);
    } else {
      setSuccess(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Controls Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-xs">
        <div className="flex items-center gap-2">
          <span className="font-bold text-xs text-slate-800 dark:text-slate-200">
            Progreso de Ensamble:
          </span>
          <span className="px-2 py-0.5 rounded-full text-xs font-mono font-bold bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
            {slots.filter(Boolean).length} / {totalSlots} Piezas Colocadas
          </span>
          {success && (
            <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700 flex items-center gap-1">
              <Trophy className="w-3.5 h-3.5 text-amber-500" /> ¡Ensamble Perfecto! (+{xpReward} XP)
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowHint(!showHint)}
            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <HelpCircle className="w-3.5 h-3.5 text-amber-500" />
            <span>{showHint ? 'Ocultar Pistas' : 'Ver Pista'}</span>
          </button>

          <button
            onClick={handleReset}
            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reiniciar</span>
          </button>

          <button
            onClick={handleVerify}
            disabled={slots.some(s => s === null)}
            className={`px-4 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-md cursor-pointer ${
              slots.some(s => s === null)
                ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-600/30'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Comprobar Secuencia</span>
          </button>
        </div>
      </div>

      {/* Hint Alert */}
      {showHint && (
        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-300 space-y-1">
          <div className="font-bold flex items-center gap-1.5">
            <Info className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>Pista Jurídica:</span>
          </div>
          <p className="leading-relaxed">
            Sigue el orden natural del derecho civil y comercial chileno: desde la causa jurídica inicial, pasando por las formalidades solemnes y resguardos notariales, hasta la inscripción definitiva o ejecución judicial final.
          </p>
        </div>
      )}

      {/* Success Banner */}
      {success && (
        <div className="p-5 rounded-3xl bg-emerald-50 dark:bg-emerald-950/40 border-2 border-emerald-500/80 shadow-lg text-emerald-900 dark:text-emerald-200 space-y-2 animate-fade-in">
          <div className="flex items-center gap-2 text-base font-black">
            <Sparkles className="w-5 h-5 text-amber-500" />
            <span>¡Secuencia Ensamblada con Éxito Absoluto!</span>
          </div>
          <p className="text-xs leading-relaxed">
            Has ordenado los {totalSlots} pasos en la cronología exacta exigida por la legislación chilena. Este orden evita vicios de nulidad procesal, protege el patrimonio de tus clientes y garantiza la eficacia de tus gestiones de corretaje.
          </p>
        </div>
      )}

      {/* Puzzle Board (Slots) */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300 px-1">
          <span>Tablero de Ensamble (Paso 1 al Paso {totalSlots}):</span>
          <span className="text-[11px] text-slate-500">Haz clic en una casilla para colocar o quitar</span>
        </div>

        <div className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-${Math.min(totalSlots, 7)} gap-3 items-stretch`}>
          {slots.map((pieceId, idx) => {
            const stepNumber = idx + 1;
            const piece = pieceId ? pieces.find(p => p.id === pieceId) : null;
            const hasError = verified && !!errors[idx];
            const isCorrect = verified && piece && piece.correctStep === stepNumber;

            return (
              <div
                key={idx}
                onClick={() => handleSlotClick(idx)}
                className={`min-h-[200px] rounded-2xl p-3 border-2 transition-all flex flex-col justify-between cursor-pointer relative group ${
                  isCorrect
                    ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-500 ring-2 ring-emerald-500/30 shadow-md'
                    : hasError
                    ? 'bg-rose-50/70 dark:bg-rose-950/30 border-rose-500 ring-2 ring-rose-500/30 shadow-md'
                    : piece
                    ? 'bg-white dark:bg-slate-900 border-indigo-400 dark:border-indigo-600 shadow-sm'
                    : selectedPieceId
                    ? 'bg-indigo-50/50 dark:bg-indigo-950/20 border-dashed border-indigo-400 hover:border-indigo-600'
                    : 'bg-slate-50 dark:bg-slate-900/60 border-dashed border-slate-300 dark:border-slate-800 hover:border-slate-400'
                }`}
              >
                <div className="flex items-center justify-between gap-1 mb-2">
                  <span className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase ${
                    isCorrect
                      ? 'bg-emerald-200 dark:bg-emerald-900 text-emerald-900 dark:text-emerald-200'
                      : hasError
                      ? 'bg-rose-200 dark:bg-rose-900 text-rose-900 dark:text-rose-200'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}>
                    Paso {stepNumber}
                  </span>
                  {piece && (
                    <span className="text-[10px] font-bold text-slate-400 group-hover:text-rose-500 transition-colors">
                      Quitar ✕
                    </span>
                  )}
                </div>

                {piece ? (
                  <div className="space-y-2 flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="text-xs font-black text-slate-900 dark:text-white leading-tight mb-1">
                        {piece.shortTitle}
                      </h4>
                      <p className="text-[10px] text-slate-600 dark:text-slate-400 leading-snug line-clamp-3">
                        {piece.keyAction}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-slate-200 dark:border-slate-800 text-[9px] font-mono text-indigo-700 dark:text-indigo-300 truncate">
                      ⚖️ {piece.legalAnchor}
                    </div>
                  </div>
                ) : (
                  <div className="flex-1 flex flex-col items-center justify-center text-center p-2">
                    <Puzzle className="w-7 h-7 text-slate-300 dark:text-slate-700 mb-1.5" />
                    <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                      Casilla Vacía
                    </span>
                    <span className="text-[9px] text-slate-400 dark:text-slate-500">
                      Clic para colocar
                    </span>
                  </div>
                )}

                {hasError && (
                  <div className="mt-2 p-1.5 rounded-lg bg-rose-100 dark:bg-rose-950 text-[10px] font-bold text-rose-700 dark:text-rose-300 leading-tight flex items-start gap-1">
                    <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                    <span>¡Incorrecto!</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Error Details Breakdown */}
      {verified && !success && (
        <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-800 text-xs text-rose-900 dark:text-rose-300 space-y-2">
          <div className="font-bold flex items-center gap-1.5 text-rose-700 dark:text-rose-400">
            <AlertTriangle className="w-4 h-4" />
            <span>Auditoría de Inconsistencias en la Secuencia:</span>
          </div>
          <ul className="space-y-1 text-[11px]">
            {Object.entries(errors).map(([idxStr, errMsg]) => (
              <li key={idxStr} className="flex items-start gap-1.5">
                <span className="font-bold">• Paso {Number(idxStr) + 1}:</span>
                <span>{errMsg}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Tray of Pieces */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 space-y-3 shadow-xs">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Puzzle className="w-4 h-4 text-indigo-500" />
              Bandeja de Piezas ({trayPieces.length} pendientes)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Haz clic en cualquier pieza para insertarla en la siguiente casilla vacía.
            </p>
          </div>
        </div>

        {trayPieces.length === 0 ? (
          <div className="p-6 text-center text-xs text-slate-500 font-semibold bg-slate-50 dark:bg-slate-950 rounded-xl border border-dashed border-slate-300 dark:border-slate-800">
            🎉 Todas las piezas están colocadas. Haz clic en "Comprobar Secuencia" arriba para verificar.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {trayPieces.map(piece => {
              const isSelected = selectedPieceId === piece.id;

              return (
                <div
                  key={piece.id}
                  onClick={() => handlePieceClick(piece.id)}
                  className={`p-3.5 rounded-xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between group shadow-xs ${
                    isSelected
                      ? 'bg-indigo-600 text-white border-indigo-500 shadow-md ring-2 ring-indigo-300'
                      : 'bg-slate-50 hover:bg-indigo-50/50 dark:bg-slate-950 dark:hover:bg-slate-850 border-slate-200 dark:border-slate-800 hover:border-indigo-400'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1 mb-1.5">
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                        isSelected ? 'bg-indigo-700 text-indigo-100' : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                      }`}>
                        {piece.phaseName}
                      </span>
                      <Puzzle className="w-3.5 h-3.5 text-indigo-400" />
                    </div>

                    <h4 className={`text-xs font-black leading-tight mb-1 ${
                      isSelected ? 'text-white' : 'text-slate-900 dark:text-white'
                    }`}>
                      {piece.shortTitle}
                    </h4>

                    <p className={`text-[11px] leading-relaxed line-clamp-2 mb-2 ${
                      isSelected ? 'text-indigo-100' : 'text-slate-600 dark:text-slate-400'
                    }`}>
                      {piece.deliverable}
                    </p>
                  </div>

                  <div className={`pt-2 border-t text-[10px] flex items-center justify-between ${
                    isSelected ? 'border-indigo-500/80 text-indigo-200' : 'border-slate-200 dark:border-slate-800 text-slate-500'
                  }`}>
                    <span className="truncate max-w-[170px]">⚖️ {piece.legalAnchor}</span>
                    <span className="font-bold flex items-center gap-0.5 text-xs">
                      Colocar ➔
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
};

// ======================================================================
// SUB-ENGINE 2: TABLERO DE CLASIFICACIÓN EN CUADRANTES (QUADRANTS PUZZLE)
// ======================================================================
interface QuadrantsPuzzleGameProps {
  challengeId: string;
  categories: GenericCategory[];
  pieces: GenericClassifiedPiece[];
  xpReward: number;
  onCompleted: (xp: number, name: string) => void;
}

const QuadrantsPuzzleGame: React.FC<QuadrantsPuzzleGameProps> = ({
  challengeId,
  categories,
  pieces,
  xpReward,
  onCompleted
}) => {
  const [assignments, setAssignments] = useState<{ [pieceId: string]: string }>({});
  const [selectedPieceId, setSelectedPieceId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ msg: string; isError: boolean } | null>(null);
  const [success, setSuccess] = useState<boolean>(false);

  const unassignedPieces = useMemo(() => {
    return pieces.filter(p => !assignments[p.id]);
  }, [pieces, assignments]);

  const handleAssignToCategory = (catId: string) => {
    if (!selectedPieceId) return;
    const piece = pieces.find(p => p.id === selectedPieceId);
    if (!piece) return;

    if (piece.correctCategoryId === catId) {
      setAssignments(prev => {
        const next = { ...prev, [piece.id]: catId };
        if (Object.keys(next).length === pieces.length) {
          setSuccess(true);
          onCompleted(xpReward, `Rompecabezas de Cuadrantes ${challengeId} Resuelto`);
        }
        return next;
      });
      setFeedback({
        msg: `¡Correcto! "${piece.name}" corresponde a esta clasificación. ${piece.whyCrucial}`,
        isError: false
      });
      setSelectedPieceId(null);
    } else {
      setFeedback({
        msg: piece.wrongPlacingAlert,
        isError: true
      });
    }
  };

  const handleRemoveAssignment = (pieceId: string) => {
    setAssignments(prev => {
      const next = { ...prev };
      delete next[pieceId];
      return next;
    });
    setFeedback(null);
    setSuccess(false);
  };

  const handleReset = () => {
    setAssignments({});
    setSelectedPieceId(null);
    setFeedback(null);
    setSuccess(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Controls Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-xs">
        <div className="flex items-center gap-2">
          <span className="font-bold text-xs text-slate-800 dark:text-slate-200">
            Elementos Clasificados:
          </span>
          <span className="px-2 py-0.5 rounded-full text-xs font-mono font-bold bg-purple-50 dark:bg-purple-950 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
            {Object.keys(assignments).length} / {pieces.length} Asignados
          </span>
          {success && (
            <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700 flex items-center gap-1">
              <Trophy className="w-3.5 h-3.5 text-amber-500" /> ¡Clasificación Exitosa! (+{xpReward} XP)
            </span>
          )}
        </div>

        <button
          onClick={handleReset}
          className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer self-start sm:self-auto"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reiniciar Cuadrantes</span>
        </button>
      </div>

      {/* Feedback Toast */}
      {feedback && (
        <div className={`p-4 rounded-2xl border text-xs leading-relaxed flex items-start gap-2.5 transition-all ${
          feedback.isError
            ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-300'
            : 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
        }`}>
          {feedback.isError ? (
            <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          )}
          <div>{feedback.msg}</div>
        </div>
      )}

      {/* 4 Quadrants Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {categories.map(category => {
          const assignedInCat = pieces.filter(p => assignments[p.id] === category.id);
          const isPieceReady = !!selectedPieceId;

          return (
            <div
              key={category.id}
              className={`bg-white dark:bg-slate-900 border-2 rounded-3xl p-5 space-y-4 shadow-sm dark:shadow-xl flex flex-col justify-between transition-all ${
                category.borderColor
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
                  <div>
                    <h3 className="text-sm font-black text-slate-900 dark:text-white">
                      {category.name}
                    </h3>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">
                      {category.subtitle}
                    </span>
                  </div>

                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    {assignedInCat.length} Asignados
                  </span>
                </div>

                <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                  {category.description}
                </p>

                {/* Assigned Pieces List */}
                <div className="mt-3 space-y-2">
                  {assignedInCat.map(p => (
                    <div
                      key={p.id}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-start justify-between gap-2 text-xs"
                    >
                      <div className="space-y-0.5">
                        <span className="font-bold text-slate-900 dark:text-slate-200 block">
                          ✓ {p.name}
                        </span>
                        <span className="text-[10px] text-emerald-600 dark:text-emerald-400 block font-mono">
                          Norma: {p.validityOrRule}
                        </span>
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 block">
                          {p.whyCrucial}
                        </span>
                      </div>

                      <button
                        onClick={() => handleRemoveAssignment(p.id)}
                        className="text-slate-400 hover:text-rose-500 transition-colors p-1 cursor-pointer shrink-0"
                        title="Quitar"
                      >
                        ✕
                      </button>
                    </div>
                  ))}

                  {assignedInCat.length === 0 && (
                    <div className="p-4 rounded-xl border border-dashed border-slate-300 dark:border-slate-800 text-center text-[11px] text-slate-400">
                      Sin elementos asignados a esta categoría aún.
                    </div>
                  )}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => handleAssignToCategory(category.id)}
                  disabled={!isPieceReady}
                  className={`w-full py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    isPieceReady
                      ? `${category.color} text-white shadow-md hover:opacity-95 active:scale-98`
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                  <span>
                    {isPieceReady ? `Asignar Elemento Seleccionado Aquí` : 'Selecciona un elemento de la bandeja abajo'}
                  </span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Dock of Unassigned Pieces */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 space-y-3 shadow-xs">
        <div>
          <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
            <FolderCheck className="w-4 h-4 text-purple-500" />
            Bandeja de Elementos a Clasificar ({unassignedPieces.length} pendientes)
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Haz clic en un elemento para seleccionarlo y luego asígnalo al cuadrante legal correspondiente.
          </p>
        </div>

        {unassignedPieces.length === 0 ? (
          <div className="p-6 text-center text-xs text-emerald-700 dark:text-emerald-300 font-bold bg-emerald-50 dark:bg-emerald-950/40 rounded-xl border border-emerald-300 dark:border-emerald-800">
            🎉 ¡Excelente trabajo! Has completado y blindado todas las categorías de este desafío.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {unassignedPieces.map(piece => {
              const isSelected = selectedPieceId === piece.id;

              return (
                <div
                  key={piece.id}
                  onClick={() => {
                    setSelectedPieceId(isSelected ? null : piece.id);
                    setFeedback(null);
                  }}
                  className={`p-3.5 rounded-xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between shadow-xs ${
                    isSelected
                      ? 'bg-purple-600 text-white border-purple-500 shadow-md ring-2 ring-purple-300'
                      : 'bg-slate-50 hover:bg-purple-50/50 dark:bg-slate-950 dark:hover:bg-slate-850 border-slate-200 dark:border-slate-800 hover:border-purple-400'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                        isSelected ? 'bg-purple-700 text-purple-100' : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                      }`}>
                        {piece.validityOrRule}
                      </span>
                      <Puzzle className="w-3.5 h-3.5 text-purple-400" />
                    </div>

                    <h4 className={`text-xs font-bold leading-snug mb-1.5 ${
                      isSelected ? 'text-white' : 'text-slate-900 dark:text-white'
                    }`}>
                      {piece.name}
                    </h4>

                    <p className={`text-[11px] leading-relaxed line-clamp-2 ${
                      isSelected ? 'text-purple-100' : 'text-slate-600 dark:text-slate-400'
                    }`}>
                      {piece.whyCrucial}
                    </p>
                  </div>

                  <div className={`mt-2 pt-2 border-t text-[10px] font-bold flex items-center justify-between ${
                    isSelected ? 'border-purple-500 text-purple-200' : 'border-slate-200 dark:border-slate-800 text-purple-600 dark:text-purple-400'
                  }`}>
                    <span>{isSelected ? '✓ Seleccionado' : 'Elegir'}</span>
                    <span>Asignar ➔</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
};

// ======================================================================
// SUB-ENGINE 3: ROMPECABEZAS DE PAREJAS DE ENLACE (PAIRS PUZZLE)
// ======================================================================
interface PairsPuzzleGameProps {
  challengeId: string;
  pairs: MatchPairPiece[];
  xpReward: number;
  onCompleted: (xp: number, name: string) => void;
}

const PairsPuzzleGame: React.FC<PairsPuzzleGameProps> = ({
  challengeId,
  pairs,
  xpReward,
  onCompleted
}) => {
  const [selectedTerm, setSelectedTerm] = useState<string | null>(null);
  const [selectedConcept, setSelectedConcept] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Shuffled concepts for Column B
  const shuffledConcepts = useMemo(() => {
    return [...pairs].sort((a, b) => a.conceptTitle.localeCompare(b.conceptTitle));
  }, [pairs]);

  const checkMatch = (termId: string, conceptTargetId: string) => {
    const term = pairs.find(p => p.id === termId);
    if (term && term.matchTargetId === conceptTargetId) {
      const nextMatched = [...matchedIds, term.id];
      setMatchedIds(nextMatched);
      setSelectedTerm(null);
      setSelectedConcept(null);
      setErrorMsg(null);

      if (nextMatched.length === pairs.length) {
        onCompleted(xpReward, `Rompecabezas de Conexiones ${challengeId} Resuelto`);
      }
    } else {
      setErrorMsg('Enlace incompatible. Revisa los conceptos normativos de este módulo.');
      setSelectedTerm(null);
      setSelectedConcept(null);
    }
  };

  const handleSelectTerm = (pairId: string) => {
    if (matchedIds.includes(pairId)) return;
    setErrorMsg(null);
    setSelectedTerm(pairId);

    if (selectedConcept) {
      checkMatch(pairId, selectedConcept);
    }
  };

  const handleSelectConcept = (matchTargetId: string) => {
    const pair = pairs.find(p => p.matchTargetId === matchTargetId);
    if (!pair || matchedIds.includes(pair.id)) return;
    setErrorMsg(null);
    setSelectedConcept(matchTargetId);

    if (selectedTerm) {
      checkMatch(selectedTerm, matchTargetId);
    }
  };

  const handleReset = () => {
    setMatchedIds([]);
    setSelectedTerm(null);
    setSelectedConcept(null);
    setErrorMsg(null);
  };

  return (
    <div className="space-y-6">
      
      {/* Controls Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-xs">
        <div className="flex items-center gap-2">
          <span className="font-bold text-xs text-slate-800 dark:text-slate-200">
            Enlaces Correctos:
          </span>
          <span className="px-2 py-0.5 rounded-full text-xs font-mono font-bold bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
            {matchedIds.length} / {pairs.length} Parejas Conectadas
          </span>
          {matchedIds.length === pairs.length && (
            <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700 flex items-center gap-1">
              <Trophy className="w-3.5 h-3.5 text-amber-500" /> ¡Blindaje Completo! (+{xpReward} XP)
            </span>
          )}
        </div>

        <button
          onClick={handleReset}
          className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer self-start sm:self-auto"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reiniciar Enlaces</span>
        </button>
      </div>

      {/* Error Banner */}
      {errorMsg && (
        <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-800 text-xs text-rose-800 dark:text-rose-300 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Columns: Col A (Terms) vs Col B (Concepts) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        
        {/* Left Column: Requisitos / Términos */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300 px-1">
            <span>1. Figura / Norma Jurídica (Columna A):</span>
            <span className="text-[10px] text-slate-500">Selecciona un elemento</span>
          </div>

          {pairs.map(pair => {
            const isMatched = matchedIds.includes(pair.id);
            const isSelected = selectedTerm === pair.id;

            return (
              <div
                key={pair.id}
                onClick={() => handleSelectTerm(pair.id)}
                className={`p-4 rounded-2xl border-2 transition-all cursor-pointer relative ${
                  isMatched
                    ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-500 text-slate-800 dark:text-slate-200 opacity-90'
                    : isSelected
                    ? 'bg-emerald-600 text-white border-emerald-400 shadow-md ring-2 ring-emerald-300'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-emerald-400 text-slate-800 dark:text-slate-200'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    isMatched
                      ? 'bg-emerald-200 dark:bg-emerald-900 text-emerald-900 dark:text-emerald-200'
                      : isSelected
                      ? 'bg-emerald-700 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                  }`}>
                    {pair.termBadge}
                  </span>
                  {isMatched ? (
                    <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Lock className="w-3.5 h-3.5 text-slate-400" />
                  )}
                </div>

                <h4 className="text-xs font-bold leading-snug">
                  {pair.termTitle}
                </h4>

                <span className={`text-[10px] font-mono mt-1 block ${
                  isSelected ? 'text-emerald-100' : 'text-slate-500 dark:text-slate-400'
                }`}>
                  ⚖️ {pair.legalCode}
                </span>
              </div>
            );
          })}
        </div>

        {/* Right Column: Efecto / Aplicación */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300 px-1">
            <span>2. Consecuencia Práctica & Efecto (Columna B):</span>
            <span className="text-[10px] text-slate-500">Conecta con la Columna A</span>
          </div>

          {shuffledConcepts.map(pair => {
            const isMatched = matchedIds.includes(pair.id);
            const isSelected = selectedConcept === pair.matchTargetId;

            return (
              <div
                key={pair.matchTargetId}
                onClick={() => handleSelectConcept(pair.matchTargetId)}
                className={`p-4 rounded-2xl border-2 transition-all cursor-pointer relative ${
                  isMatched
                    ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-500 text-slate-800 dark:text-slate-200 opacity-90'
                    : isSelected
                    ? 'bg-emerald-600 text-white border-emerald-400 shadow-md ring-2 ring-emerald-300'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-emerald-400 text-slate-800 dark:text-slate-200'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    isMatched
                      ? 'bg-emerald-200 dark:bg-emerald-900 text-emerald-900 dark:text-emerald-200'
                      : isSelected
                      ? 'bg-emerald-700 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                  }`}>
                    {isMatched ? 'Enlazado' : 'Conector'}
                  </span>
                  {isMatched ? (
                    <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Unlock className="w-3.5 h-3.5 text-slate-400" />
                  )}
                </div>

                <h4 className="text-xs font-bold leading-snug mb-1">
                  {pair.conceptTitle}
                </h4>

                <p className={`text-[11px] leading-relaxed ${
                  isSelected ? 'text-emerald-100' : 'text-slate-600 dark:text-slate-400'
                }`}>
                  {pair.conceptDetail}
                </p>
              </div>
            );
          })}
        </div>

      </div>

    </div>
  );
};

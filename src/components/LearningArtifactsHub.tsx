import React, { useState, useEffect } from 'react';
import { DEFAULT_UF_VALUE } from '../services/economicIndicators';
import { 
  GraduationCap, 
  Sparkles, 
  MessageSquareQuote, 
  Map, 
  CheckSquare, 
  Calculator, 
  Zap, 
  FileText, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight, 
  RotateCcw, 
  ShieldCheck, 
  ShieldAlert, 
  Scale, 
  Copy, 
  Check, 
  Award, 
  ChevronRight, 
  TrendingUp, 
  BookOpen, 
  Coins, 
  Building2, 
  UserCheck, 
  DollarSign, 
  Timer,
  Lightbulb,
  Heart,
  Target,
  FileSignature,
  FileCheck2,
  ExternalLink,
  ChevronDown,
  Info,
  Puzzle
} from 'lucide-react';
import { ModulePuzzleArtifact } from './ModulePuzzleArtifact';
import { 
  ROLEPLAY_CASES, 
  RoleplayCase, 
  RoleplayChoice, 
  PURCHASE_FLOW_STAGES, 
  PurchaseStage, 
  AUDIT_CASES, 
  AuditCase, 
  AuditDocument,
  calculateCapitalGainsTax,
  TRAP_SCENARIOS, 
  TrapListingScenario,
  GUIDED_DOCUMENTS, 
  GuidedDocument, 
  InteractiveClause 
} from '../data/learningArtifactsData';

interface LearningArtifactsHubProps {
  onEarnXP: (xp: number, actionName: string) => void;
  liveUfValue?: number;
}

type ArtifactTab = 'roleplay' | 'flowchart' | 'auditor' | 'calculators' | 'gamification' | 'guideddocs' | 'puzzle';

export const LearningArtifactsHub: React.FC<LearningArtifactsHubProps> = ({
  onEarnXP,
  liveUfValue = DEFAULT_UF_VALUE
}) => {
  const [activeTab, setActiveTab] = useState<ArtifactTab>('roleplay');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // -------------------------------------------------------------
  // STATE ARTIFACT 1: ROLEPLAY SIMULATOR
  // -------------------------------------------------------------
  const [selectedCaseId, setSelectedCaseId] = useState<string>(ROLEPLAY_CASES[0].id);
  const currentCase = ROLEPLAY_CASES.find(c => c.id === selectedCaseId) || ROLEPLAY_CASES[0];
  const [currentNodeId, setCurrentNodeId] = useState<string>(currentCase.startNodeId);
  const [empathyScore, setEmpathyScore] = useState<number>(currentCase.initialEmpathy);
  const [closingScore, setClosingScore] = useState<number>(currentCase.initialClosing);
  const [selectedHistory, setSelectedHistory] = useState<{
    nodeId: string;
    choiceText: string;
    feedback: string;
    legalTip: string;
    type: string;
  }[]>([]);
  const [caseCompleted, setCaseCompleted] = useState<boolean>(false);
  const [hasClaimedRoleplayXP, setHasClaimedRoleplayXP] = useState<boolean>(false);

  // Reset roleplay when switching case
  const handleSelectCase = (caseId: string) => {
    const targetCase = ROLEPLAY_CASES.find(c => c.id === caseId) || ROLEPLAY_CASES[0];
    setSelectedCaseId(caseId);
    setCurrentNodeId(targetCase.startNodeId);
    setEmpathyScore(targetCase.initialEmpathy);
    setClosingScore(targetCase.initialClosing);
    setSelectedHistory([]);
    setCaseCompleted(false);
    setHasClaimedRoleplayXP(false);
  };

  const handleChooseOption = (choice: RoleplayChoice) => {
    const newEmpathy = Math.max(0, Math.min(100, empathyScore + choice.empathyDelta));
    const newClosing = Math.max(0, Math.min(100, closingScore + choice.closingDelta));
    setEmpathyScore(newEmpathy);
    setClosingScore(newClosing);

    setSelectedHistory(prev => [
      ...prev,
      {
        nodeId: currentNodeId,
        choiceText: choice.text,
        feedback: choice.feedback,
        legalTip: choice.legalTip,
        type: choice.type
      }
    ]);

    if (choice.nextNodeId && currentCase.nodes[choice.nextNodeId]) {
      const nextNode = currentCase.nodes[choice.nextNodeId];
      setCurrentNodeId(choice.nextNodeId);
      if (nextNode.choices.length === 0) {
        setCaseCompleted(true);
        if (!hasClaimedRoleplayXP) {
          onEarnXP(50, `Simulador Roleplay: ${currentCase.title}`);
          setHasClaimedRoleplayXP(true);
        }
      }
    } else {
      setCaseCompleted(true);
    }
  };

  const handleResetRoleplay = () => {
    setCurrentNodeId(currentCase.startNodeId);
    setEmpathyScore(currentCase.initialEmpathy);
    setClosingScore(currentCase.initialClosing);
    setSelectedHistory([]);
    setCaseCompleted(false);
    setHasClaimedRoleplayXP(false);
  };

  // -------------------------------------------------------------
  // STATE ARTIFACT 2: FLOWCHART VISUAL TIMELINE
  // -------------------------------------------------------------
  const [selectedStageId, setSelectedStageId] = useState<number>(1);
  const activeStage = PURCHASE_FLOW_STAGES.find(s => s.id === selectedStageId) || PURCHASE_FLOW_STAGES[0];
  const [checkedFlowItems, setCheckedFlowItems] = useState<Record<string, boolean>>({});

  const toggleFlowCheck = (key: string) => {
    setCheckedFlowItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // -------------------------------------------------------------
  // STATE ARTIFACT 3: AUDITOR DE EXPEDIENTES
  // -------------------------------------------------------------
  const [selectedAuditCaseId, setSelectedAuditCaseId] = useState<string>(AUDIT_CASES[0].id);
  const currentAuditCase = AUDIT_CASES.find(c => c.id === selectedAuditCaseId) || AUDIT_CASES[0];
  const [userVerdicts, setUserVerdicts] = useState<Record<string, 'valid' | 'expired' | 'critical_defect'>>({});
  const [auditSubmitted, setAuditSubmitted] = useState<boolean>(false);
  const [auditScorePct, setAuditScorePct] = useState<number>(0);

  const handleSetVerdict = (docId: string, verdict: 'valid' | 'expired' | 'critical_defect') => {
    if (auditSubmitted) return;
    setUserVerdicts(prev => ({ ...prev, [docId]: verdict }));
  };

  const handleSubmitAudit = () => {
    let correctCount = 0;
    currentAuditCase.documents.forEach(doc => {
      if (userVerdicts[doc.id] === doc.status) {
        correctCount++;
      }
    });
    const pct = Math.round((correctCount / currentAuditCase.documents.length) * 100);
    setAuditScorePct(pct);
    setAuditSubmitted(true);
    if (pct >= 70) {
      onEarnXP(60, `Auditor de Expedientes: ${currentAuditCase.title}`);
    }
  };

  const handleResetAudit = () => {
    setUserVerdicts({});
    setAuditSubmitted(false);
    setAuditScorePct(0);
  };

  // -------------------------------------------------------------
  // STATE ARTIFACT 4: CALCULADORAS DIDÁCTICAS
  // -------------------------------------------------------------
  const [calcSubtab, setCalcSubtab] = useState<'mortgage' | 'capitalgains' | 'closingcosts'>('mortgage');

  // Mortgage step calculator
  const [mortgageClientName, setMortgageClientName] = useState<string>('Don Pedro');
  const [monthlyIncomeClp, setMonthlyIncomeClp] = useState<number>(2000000);
  const [interestRatePct, setInterestRatePct] = useState<number>(4.8);
  const [loanTermYears, setLoanTermYears] = useState<number>(25);
  const [downPaymentPct, setDownPaymentPct] = useState<number>(20);
  const [mortgagePolicy, setMortgagePolicy] = useState<25 | 30>(25);
  const [mortgageEvalMode, setMortgageEvalMode] = useState<'max_power' | 'target_property'>('max_power');
  const [targetPropertyUf, setTargetPropertyUf] = useState<number>(4500);

  // Chilean Banking Entry Thresholds (Piso Mínimo de Renta Bancaria en Chile)
  // 1. Banca privada comercial tradicional (Chile, Santander, BCI, Itaú): Mínimo ~$1.300.000
  // 2. BancoEstado / Mutuarias / Integración Social DS19: Umbral de entrada ~$1.000.000
  // 3. Menor a $1.000.000: Insuficiente para crédito hipotecario individual; requiere complementar renta o subsidio MINVU.
  const MIN_INCOME_TRADITIONAL_BANK = 1300000;
  const MIN_INCOME_FLEXIBLE_BANK = 1000000;

  // Mortgage calculations - Base & Capacity
  const activeDebtCapPct = mortgagePolicy / 100;
  const maxDividend = monthlyIncomeClp * activeDebtCapPct;
  const maxDividend25 = monthlyIncomeClp * 0.25;
  const maxDividend30 = monthlyIncomeClp * 0.30;
  const monthlyRate = (interestRatePct / 100) / 12;
  const totalMonths = loanTermYears * 12;
  // Present value formula: PV = PMT * [1 - (1+r)^-n] / r
  const maxLoanAmountClp = maxDividend * ((1 - Math.pow(1 + monthlyRate, -totalMonths)) / monthlyRate);
  const maxPropertyPriceClp = maxLoanAmountClp / (1 - downPaymentPct / 100);
  const maxPropertyPriceUf = Math.round(maxPropertyPriceClp / liveUfValue);
  const downPaymentClp = maxPropertyPriceClp * (downPaymentPct / 100);

  // Power mode qualification status
  const isPowerQualified = monthlyIncomeClp >= MIN_INCOME_TRADITIONAL_BANK;
  const isPowerConditional = !isPowerQualified && monthlyIncomeClp >= MIN_INCOME_FLEXIBLE_BANK;
  const isPowerInsufficient = monthlyIncomeClp < MIN_INCOME_FLEXIBLE_BANK;

  // Target property mode calculations
  const targetPropertyPriceClp = targetPropertyUf * liveUfValue;
  const targetLoanAmountClp = targetPropertyPriceClp * (1 - downPaymentPct / 100);
  const targetDownPaymentClp = targetPropertyPriceClp * (downPaymentPct / 100);
  // PMT = PV * [ r / (1 - (1+r)^-n) ]
  const targetMonthlyDividendClp = targetLoanAmountClp * (monthlyRate / (1 - Math.pow(1 + monthlyRate, -totalMonths)));
  const targetDebtRatioPct = (targetMonthlyDividendClp / monthlyIncomeClp) * 100;
  const targetMinIncomeRequiredClp = Math.max(
    targetMonthlyDividendClp / activeDebtCapPct,
    MIN_INCOME_TRADITIONAL_BANK
  );
  const targetIncomeGapClp = targetMinIncomeRequiredClp - monthlyIncomeClp;
  const isTargetQualified = targetDebtRatioPct <= mortgagePolicy && monthlyIncomeClp >= MIN_INCOME_TRADITIONAL_BANK;
  const isTargetFlexibleQualified = !isTargetQualified && targetDebtRatioPct <= 30 && monthlyIncomeClp >= MIN_INCOME_FLEXIBLE_BANK;

  // Capital gains calculator (8000 UF)
  const [purchasePriceUf, setPurchasePriceUf] = useState<number>(3200);
  const [salePriceUf, setSalePriceUf] = useState<number>(5400);
  const [usedExemptionUf, setUsedExemptionUf] = useState<number>(1200);
  const [taxMode, setTaxMode] = useState<'fixed10' | 'global'>('fixed10');

  const capitalGainsResult = calculateCapitalGainsTax(
    purchasePriceUf,
    salePriceUf,
    usedExemptionUf,
    taxMode === 'fixed10' ? 10 : 25
  );

  // Closing costs calculator
  const [closingPriceUf, setClosingPriceUf] = useState<number>(4500);
  const closingPriceClp = closingPriceUf * liveUfValue;
  const notaryEstimateClp = 150000;
  const cbrEstimateClp = Math.min(350000, closingPriceClp * 0.002);
  const appraisalFeeClp = 3.5 * liveUfValue;
  const titleStudyBankClp = 10 * liveUfValue;
  const stampTaxClp = closingPriceClp * 0.002; // DFL2
  const brokerCommission2PctClp = closingPriceClp * 0.02;
  const brokerIvaClp = brokerCommission2PctClp * 0.19;
  const totalOperationalCostsClp = notaryEstimateClp + cbrEstimateClp + appraisalFeeClp + titleStudyBankClp + stampTaxClp + brokerCommission2PctClp + brokerIvaClp;

  // -------------------------------------------------------------
  // STATE ARTIFACT 5: GAMIFICACIÓN "DETECTA LA TRAMPA"
  // -------------------------------------------------------------
  const [selectedTrapScenarioId, setSelectedTrapScenarioId] = useState<string>(TRAP_SCENARIOS[0].id);
  const currentTrapScenario = TRAP_SCENARIOS.find(s => s.id === selectedTrapScenarioId) || TRAP_SCENARIOS[0];
  const [userFoundTraps, setUserFoundTraps] = useState<Record<string, boolean>>({});
  const [revealedItems, setRevealedItems] = useState<Record<string, boolean>>({});
  const [trapCompleted, setTrapCompleted] = useState<boolean>(false);

  const handleToggleFoundTrap = (item: { id: string; isTrap: boolean }) => {
    setUserFoundTraps(prev => ({ ...prev, [item.id]: !prev[item.id] }));
    setRevealedItems(prev => ({ ...prev, [item.id]: true }));
  };

  const detectedTrapsCount = currentTrapScenario.items.filter(item => item.isTrap && userFoundTraps[item.id]).length;

  useEffect(() => {
    if (detectedTrapsCount === currentTrapScenario.trapsTotal && !trapCompleted) {
      setTrapCompleted(true);
      onEarnXP(70, `Detecta la Trampa: ${currentTrapScenario.title}`);
    }
  }, [detectedTrapsCount, currentTrapScenario.trapsTotal, trapCompleted]);

  // -------------------------------------------------------------
  // STATE ARTIFACT 6: GENERADOR GUIADO DE CONTRATOS
  // -------------------------------------------------------------
  const [selectedDocId, setSelectedDocId] = useState<string>(GUIDED_DOCUMENTS[0].id);
  const currentGuidedDoc = GUIDED_DOCUMENTS.find(d => d.id === selectedDocId) || GUIDED_DOCUMENTS[0];
  const [selectedClauseNumber, setSelectedClauseNumber] = useState<string>(currentGuidedDoc.clauses[0].clauseNumber);
  const activeClause = currentGuidedDoc.clauses.find(c => c.clauseNumber === selectedClauseNumber) || currentGuidedDoc.clauses[0];

  const handleCopyDoc = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <div className="learning-artifacts-container max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Top Banner Hero */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950/80 to-slate-900 border border-indigo-500/30 p-6 sm:p-8 shadow-2xl">
        <div className="absolute -right-12 -top-12 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute right-1/4 -bottom-16 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>Laboratorio de Artefactos Didácticos 2026</span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
              Talleres Prácticos & <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-300 to-amber-300">Simulación Inmobiliaria</span>
            </h1>
            <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
              Aprende el corretaje chileno haciendo: rompecabezas multimodulares interactivos (Módulos 1 al 6), role-plays de negociación, flujogramas del CBR, auditoría de carpetas de títulos y calculadoras tributarias.
            </p>
          </div>

          <div className="flex flex-wrap sm:flex-col gap-3 shrink-0">
            <div className="px-4 py-3 rounded-2xl bg-slate-950/80 border border-indigo-500/30 backdrop-blur-md flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 font-black">
                UF
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">UF en vivo</span>
                <span className="text-sm font-extrabold text-white">${liveUfValue.toLocaleString('es-CL')}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 7 Subtabs Navigation */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-2 pt-6 mt-6 border-t border-slate-200 dark:border-slate-800/80">
          <button
            onClick={() => setActiveTab('roleplay')}
            className={`px-3 py-3 rounded-xl font-bold text-xs flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'roleplay'
                ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-600/30 ring-2 ring-indigo-400'
                : 'bg-white dark:bg-slate-900/90 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 shadow-xs'
            }`}
          >
            <MessageSquareQuote className={`w-4 h-4 ${activeTab === 'roleplay' ? 'text-white' : 'text-indigo-600 dark:text-indigo-400'}`} />
            <span className={`text-center ${activeTab === 'roleplay' ? 'font-black text-white' : 'font-semibold text-slate-700 dark:text-slate-300'}`}>1. Role-Play</span>
          </button>

          <button
            onClick={() => setActiveTab('flowchart')}
            className={`px-3 py-3 rounded-xl font-bold text-xs flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'flowchart'
                ? 'bg-teal-600 hover:bg-teal-700 text-white shadow-md shadow-teal-600/30 ring-2 ring-teal-400'
                : 'bg-white dark:bg-slate-900/90 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 shadow-xs'
            }`}
          >
            <Map className={`w-4 h-4 ${activeTab === 'flowchart' ? 'text-white' : 'text-teal-600 dark:text-teal-400'}`} />
            <span className={`text-center ${activeTab === 'flowchart' ? 'font-black text-white' : 'font-semibold text-slate-700 dark:text-slate-300'}`}>2. Flujograma CBR</span>
          </button>

          <button
            onClick={() => setActiveTab('auditor')}
            className={`px-3 py-3 rounded-xl font-bold text-xs flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'auditor'
                ? 'bg-purple-600 hover:bg-purple-700 text-white shadow-md shadow-purple-600/30 ring-2 ring-purple-400'
                : 'bg-white dark:bg-slate-900/90 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 shadow-xs'
            }`}
          >
            <CheckSquare className={`w-4 h-4 ${activeTab === 'auditor' ? 'text-white' : 'text-purple-600 dark:text-purple-400'}`} />
            <span className={`text-center ${activeTab === 'auditor' ? 'font-black text-white' : 'font-semibold text-slate-700 dark:text-slate-300'}`}>3. Auditor Expedientes</span>
          </button>

          <button
            onClick={() => setActiveTab('calculators')}
            className={`px-3 py-3 rounded-xl font-bold text-xs flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'calculators'
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/30 ring-2 ring-emerald-400'
                : 'bg-white dark:bg-slate-900/90 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 shadow-xs'
            }`}
          >
            <Calculator className={`w-4 h-4 ${activeTab === 'calculators' ? 'text-white' : 'text-emerald-600 dark:text-emerald-400'}`} />
            <span className={`text-center ${activeTab === 'calculators' ? 'font-black text-white' : 'font-semibold text-slate-700 dark:text-slate-300'}`}>4. Calculadoras</span>
          </button>

          <button
            onClick={() => setActiveTab('gamification')}
            className={`px-3 py-3 rounded-xl font-bold text-xs flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'gamification'
                ? 'bg-amber-600 hover:bg-amber-700 text-white shadow-md shadow-amber-600/30 ring-2 ring-amber-400'
                : 'bg-white dark:bg-slate-900/90 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 shadow-xs'
            }`}
          >
            <Zap className={`w-4 h-4 ${activeTab === 'gamification' ? 'text-white' : 'text-amber-600 dark:text-amber-400'}`} />
            <span className={`text-center ${activeTab === 'gamification' ? 'font-black text-white' : 'font-semibold text-slate-700 dark:text-slate-300'}`}>5. Detecta Trampas</span>
          </button>

          <button
            onClick={() => setActiveTab('guideddocs')}
            className={`px-3 py-3 rounded-xl font-bold text-xs flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'guideddocs'
                ? 'bg-rose-600 hover:bg-rose-700 text-white shadow-md shadow-rose-600/30 ring-2 ring-rose-400'
                : 'bg-white dark:bg-slate-900/90 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 shadow-xs'
            }`}
          >
            <FileText className={`w-4 h-4 ${activeTab === 'guideddocs' ? 'text-white' : 'text-rose-600 dark:text-rose-400'}`} />
            <span className={`text-center ${activeTab === 'guideddocs' ? 'font-black text-white' : 'font-semibold text-slate-700 dark:text-slate-300'}`}>6. Contratos Guiados</span>
          </button>

          <button
            onClick={() => setActiveTab('puzzle')}
            className={`px-3 py-3 rounded-xl font-bold text-xs flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'puzzle'
                ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-600/30 ring-2 ring-indigo-400'
                : 'bg-white dark:bg-slate-900/90 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 shadow-xs'
            }`}
          >
            <Puzzle className={`w-4 h-4 ${activeTab === 'puzzle' ? 'text-white' : 'text-indigo-600 dark:text-indigo-400'}`} />
            <span className={`text-center ${activeTab === 'puzzle' ? 'font-black text-white' : 'font-semibold text-slate-700 dark:text-slate-300'}`}>7. Rompecabezas M1-M6</span>
          </button>
        </div>
      </div>

      {/* ============================================================= */}
      {/* ARTEFACTO 1: SIMULADOR DE CASOS REALES & ROLE-PLAY */}
      {/* ============================================================= */}
      {activeTab === 'roleplay' && (
        <div className="space-y-6">
          
          {/* Selector de Casos */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {ROLEPLAY_CASES.map(c => (
              <button
                key={c.id}
                onClick={() => handleSelectCase(c.id)}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                  selectedCaseId === c.id
                    ? 'bg-indigo-950/60 border-indigo-500 ring-2 ring-indigo-400/40 shadow-xl'
                    : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">
                    {c.category}
                  </span>
                  <span className="text-[10px] font-semibold text-slate-400">
                    Dificultad: {c.difficulty}
                  </span>
                </div>
                <h3 className="text-sm font-extrabold text-white mb-1">
                  {c.title}
                </h3>
                <p className="text-xs text-slate-400 line-clamp-2">
                  {c.description}
                </p>
              </button>
            ))}
          </div>

          {/* Arena de Simulación */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-7 shadow-2xl space-y-6">
            
            {/* Header con Barras de Empatía y Cierre */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-slate-950 border border-slate-800">
              <div>
                <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                  <span className="flex items-center gap-1.5 text-rose-300">
                    <Heart className="w-4 h-4 text-rose-400" />
                    Empatía & Confianza del Cliente
                  </span>
                  <span className="text-white font-mono">{empathyScore}%</span>
                </div>
                <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-rose-500 to-pink-400 transition-all duration-500 rounded-full"
                    style={{ width: `${empathyScore}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                  <span className="flex items-center gap-1.5 text-emerald-300">
                    <Target className="w-4 h-4 text-emerald-400" />
                    Probabilidad de Cierre del Negocio
                  </span>
                  <span className="text-white font-mono">{closingScore}%</span>
                </div>
                <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-emerald-500 to-teal-300 transition-all duration-500 rounded-full"
                    style={{ width: `${closingScore}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Historial de Turnos Anteriores */}
            {selectedHistory.length > 0 && (
              <div className="space-y-3 pt-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                  Intercambios Previos:
                </span>
                {selectedHistory.map((h, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 text-xs space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-slate-800 text-slate-300">
                        Tú respondiste:
                      </span>
                      <span className="text-slate-300 italic font-medium">"{h.choiceText}"</span>
                    </div>
                    <p className="text-indigo-300 text-[11px] leading-relaxed">
                      💡 <strong>Feedback:</strong> {h.feedback}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Turno Actual del Interlocutor */}
            {currentCase.nodes[currentNodeId] && (
              <div className="p-5 sm:p-6 rounded-2xl bg-slate-950 border border-indigo-500/30 space-y-4">
                <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{currentCase.nodes[currentNodeId].avatar}</span>
                    <div>
                      <h4 className="text-sm font-extrabold text-white">
                        {currentCase.nodes[currentNodeId].speaker}
                      </h4>
                      <span className="text-xs text-indigo-400 font-medium">
                        {currentCase.nodes[currentNodeId].speakerRole}
                      </span>
                    </div>
                  </div>
                  <span className="text-[11px] text-slate-400 italic bg-slate-900 px-3 py-1 rounded-lg border border-slate-800">
                    📍 {currentCase.nodes[currentNodeId].context}
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-100 text-sm leading-relaxed font-medium">
                  "{currentCase.nodes[currentNodeId].message}"
                </div>

                {/* Opciones de Respuesta */}
                {!caseCompleted && currentCase.nodes[currentNodeId].choices.length > 0 ? (
                  <div className="space-y-3 pt-2">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                      Selecciona tu respuesta profesional:
                    </span>
                    <div className="grid grid-cols-1 gap-2.5">
                      {currentCase.nodes[currentNodeId].choices.map((choice) => (
                        <button
                          key={choice.id}
                          onClick={() => handleChooseOption(choice)}
                          className="p-4 rounded-xl text-left bg-slate-900 hover:bg-indigo-950/70 border border-slate-800 hover:border-indigo-500/80 transition-all cursor-pointer group flex items-start justify-between gap-3 shadow-sm hover:shadow-md"
                        >
                          <span className="text-xs sm:text-sm text-slate-200 group-hover:text-white font-medium leading-relaxed">
                            {choice.text}
                          </span>
                          <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-indigo-400 shrink-0 mt-1 transition-transform group-hover:translate-x-1" />
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  /* Estado de Conclusión */
                  <div className="p-5 rounded-2xl bg-indigo-950/40 border border-indigo-500/40 text-center space-y-4">
                    <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 mx-auto">
                      <Award className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-base font-extrabold text-white">
                        ¡Simulación Concluida!
                      </h4>
                      <p className="text-xs text-slate-300 max-w-md mx-auto mt-1">
                        Puntaje final: Empatía {empathyScore}% • Cierre {closingScore}%.
                      </p>
                    </div>

                    <div className="flex items-center justify-center gap-3">
                      <button
                        onClick={handleResetRoleplay}
                        className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-2 transition-all cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Reintentar Caso</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

          </div>
        </div>
      )}

      {/* ============================================================= */}
      {/* ARTEFACTO 2: FLUJOGRAMA VISUAL DEL PROCESO DE COMPRAVENTA */}
      {/* ============================================================= */}
      {activeTab === 'flowchart' && (
        <div className="space-y-6">
          
          {/* Barra de Progreso de Hitos */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-xl">
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="text-xs font-bold text-teal-400 uppercase tracking-wider flex items-center gap-1.5">
                <Map className="w-4 h-4" />
                Ruta Crítica de la Compraventa Inmobiliaria en Chile (7 Hitos)
              </span>
              <span className="text-[11px] text-slate-400">
                Haz clic en cada hito para explorar documentos y riesgos
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
              {PURCHASE_FLOW_STAGES.map((s) => {
                const isActive = selectedStageId === s.id;
                return (
                  <button
                    key={s.id}
                    onClick={() => setSelectedStageId(s.id)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                      isActive
                        ? 'bg-teal-950/80 border-teal-400 text-white shadow-lg ring-2 ring-teal-400/40'
                        : 'bg-slate-950/70 border-slate-800 hover:border-slate-700 text-slate-400'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full mb-1">
                      <span className={`w-5 h-5 rounded-full text-[10px] font-black flex items-center justify-center ${
                        isActive ? 'bg-teal-400 text-slate-950' : 'bg-slate-800 text-slate-400'
                      }`}>
                        {s.id}
                      </span>
                      <span className="text-[9px] font-mono text-teal-300/80">
                        {s.durationDays.split(' ')[0]}d
                      </span>
                    </div>
                    <span className="text-[11px] font-extrabold leading-snug line-clamp-2 text-slate-200">
                      {s.shortTag}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Ficha Detallada del Hito Activo */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
            
            {/* Header del Hito */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/40 text-[10px] font-black uppercase">
                    Etapa {activeStage.id} de 7
                  </span>
                  <span className="text-xs text-slate-400 font-mono">
                    ⏱️ Plazo promedio: <strong>{activeStage.durationDays}</strong>
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-white">
                  {activeStage.name}
                </h3>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-right">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Base Jurídica Chilena</span>
                <span className="text-xs font-semibold text-teal-300">{activeStage.legalFoundation}</span>
              </div>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">
              {activeStage.description}
            </p>

            {/* Grid de 3 Columnas: Documentos, Riesgos y Checklist */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              
              {/* Documentos Requeridos */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                <h4 className="text-xs font-bold text-teal-400 uppercase tracking-wider flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Documentos Clave de la Etapa:
                </h4>
                <ul className="space-y-2 text-xs text-slate-300">
                  {activeStage.requiredDocuments.map((doc, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Riesgos Críticos */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                <h4 className="text-xs font-bold text-red-400 uppercase tracking-wider flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  Riesgos Más Frecuentes:
                </h4>
                <ul className="space-y-2 text-xs text-slate-300">
                  {activeStage.criticalRisks.map((risk, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-400 shrink-0 mt-1.5" />
                      <span className="text-red-200/90">{risk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Checklist del Corredor */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
                  <CheckSquare className="w-4 h-4" />
                  Tu Misión como Corredor:
                </h4>
                <div className="space-y-2 text-xs text-slate-300">
                  {activeStage.brokerChecklist.map((task, i) => {
                    const checkKey = `stage-${activeStage.id}-task-${i}`;
                    const isChecked = !!checkedFlowItems[checkKey];
                    return (
                      <button
                        key={i}
                        onClick={() => toggleFlowCheck(checkKey)}
                        className="w-full text-left flex items-start gap-2 p-1.5 rounded hover:bg-slate-900 transition-colors cursor-pointer"
                      >
                        <div className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 mt-0.5 ${
                          isChecked ? 'bg-amber-500 border-amber-500 text-slate-950' : 'border-slate-700'
                        }`}>
                          {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <span className={isChecked ? 'line-through text-slate-500' : 'text-slate-200'}>
                          {task}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Pro Tip del Broker */}
            <div className="p-4 rounded-2xl bg-teal-950/40 border border-teal-500/30 flex items-start gap-3">
              <Lightbulb className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-xs text-teal-200 block mb-0.5">Consejo del Broker Senior:</strong>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {activeStage.proTip}
                </p>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ============================================================= */}
      {/* ARTEFACTO 3: AUDITOR DE CARPETAS LEGALES & EXPEDIENTES */}
      {/* ============================================================= */}
      {activeTab === 'auditor' && (
        <div className="space-y-6">
          
          {/* Header y Selector de Caso de Auditoría */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl">
            <div>
              <span className="text-xs font-bold text-purple-400 uppercase tracking-wider flex items-center gap-1.5 mb-1">
                <CheckSquare className="w-4 h-4" />
                Laboratorio de Auditoría de Títulos
              </span>
              <h3 className="text-lg font-black text-white">
                Revisa la Carpeta Legal del Inmueble
              </h3>
              <p className="text-xs text-slate-400">
                Identifica qué documentos son válidos, cuáles están vencidos y qué vicios jurídicos impedirán el crédito bancario.
              </p>
            </div>

            <div className="flex items-center gap-2">
              {AUDIT_CASES.map(ac => (
                <button
                  key={ac.id}
                  onClick={() => {
                    setSelectedAuditCaseId(ac.id);
                    handleResetAudit();
                  }}
                  className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    selectedAuditCaseId === ac.id
                      ? 'bg-purple-600 text-white shadow-md'
                      : 'bg-slate-800 text-slate-300 hover:text-white'
                  }`}
                >
                  {ac.propertyType}
                </button>
              ))}
            </div>
          </div>

          {/* Expediente Activo */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
            
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-[10px] text-purple-400 uppercase font-black tracking-wider block">
                  {currentAuditCase.operation}
                </span>
                <h4 className="text-base font-extrabold text-white">
                  {currentAuditCase.title}
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  {currentAuditCase.summary}
                </p>
              </div>

              {auditSubmitted && (
                <div className={`px-4 py-2.5 rounded-2xl border text-center shrink-0 ${
                  auditScorePct >= 70
                    ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                    : 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                }`}>
                  <span className="text-[10px] uppercase font-black block">Calificación de Auditoría</span>
                  <span className="text-xl font-black">{auditScorePct}%</span>
                </div>
              )}
            </div>

            {/* Lista de Documentos para Auditar */}
            <div className="space-y-4">
              {currentAuditCase.documents.map((doc, idx) => {
                const currentVerdict = userVerdicts[doc.id];
                const isSubmitted = auditSubmitted;
                const isCorrect = isSubmitted && currentVerdict === doc.status;

                return (
                  <div
                    key={doc.id}
                    className={`p-5 rounded-2xl border transition-all ${
                      isSubmitted
                        ? isCorrect
                          ? 'bg-emerald-950/30 border-emerald-500/50'
                          : 'bg-red-950/30 border-red-500/50'
                        : 'bg-slate-950 border-slate-800'
                    }`}
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded-full bg-slate-800 text-slate-400 font-mono text-[10px] flex items-center justify-center font-bold">
                            {idx + 1}
                          </span>
                          <h5 className="text-sm font-extrabold text-white">
                            {doc.name}
                          </h5>
                        </div>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400 pl-7">
                          <span>🏢 Emisor: <strong>{doc.issuer}</strong></span>
                          <span>📅 Emisión: <strong>{doc.issueDate}</strong></span>
                          {doc.maxValidDays < 9999 && (
                            <span>⏱️ Vigencia bancaria máxima: <strong>{doc.maxValidDays} días</strong></span>
                          )}
                        </div>
                      </div>

                      {/* Botones de Veredicto */}
                      <div className="flex items-center gap-2 shrink-0 pl-7 md:pl-0">
                        <button
                          disabled={isSubmitted}
                          onClick={() => handleSetVerdict(doc.id, 'valid')}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                            currentVerdict === 'valid'
                              ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-black'
                              : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-emerald-500'
                          }`}
                        >
                          🟢 Aprobado / Vigente
                        </button>

                        <button
                          disabled={isSubmitted}
                          onClick={() => handleSetVerdict(doc.id, 'expired')}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                            currentVerdict === 'expired'
                              ? 'bg-amber-500 text-slate-950 border-amber-400 font-black'
                              : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-amber-500'
                          }`}
                        >
                          🟡 Vencido (Renovar)
                        </button>

                        <button
                          disabled={isSubmitted}
                          onClick={() => handleSetVerdict(doc.id, 'critical_defect')}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                            currentVerdict === 'critical_defect'
                              ? 'bg-red-500 text-white border-red-400 font-black'
                              : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-red-500'
                          }`}
                        >
                          🔴 Vicio Crítico
                        </button>
                      </div>
                    </div>

                    {/* Feedback Pedagógico tras Evaluar */}
                    {isSubmitted && (
                      <div className="mt-4 pt-3 border-t border-slate-800/80 text-xs space-y-1 pl-7">
                        <div className="flex items-center gap-2">
                          <span className={`font-bold ${isCorrect ? 'text-emerald-400' : 'text-red-400'}`}>
                            {isCorrect ? '✓ ¡Veredicto Correcto!' : '✗ Veredicto Incorrecto.'}
                          </span>
                          <span className="text-slate-400">
                            Estado real: <strong className="text-white uppercase">{doc.status}</strong>
                          </span>
                        </div>
                        {doc.defectDetail && (
                          <p className="text-red-300 font-medium">
                            ⚠️ <strong>Observación:</strong> {doc.defectDetail}
                          </p>
                        )}
                        <p className="text-indigo-300">
                          💡 <strong>Fundamento Legal:</strong> {doc.pedagogicalTip}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Acciones de Evaluación */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800">
              <span className="text-xs text-slate-400">
                {Object.keys(userVerdicts).length} de {currentAuditCase.documents.length} documentos calificados.
              </span>

              <div className="flex items-center gap-3">
                {!auditSubmitted ? (
                  <button
                    disabled={Object.keys(userVerdicts).length < currentAuditCase.documents.length}
                    onClick={handleSubmitAudit}
                    className={`px-6 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all cursor-pointer ${
                      Object.keys(userVerdicts).length === currentAuditCase.documents.length
                        ? 'bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-950/50'
                        : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    <CheckSquare className="w-4 h-4" />
                    <span>Evaluar Expediente y Calcular Nota</span>
                  </button>
                ) : (
                  <button
                    onClick={handleResetAudit}
                    className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center gap-2 transition-all cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Re-auditar Expediente</span>
                  </button>
                )}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ============================================================= */}
      {/* ARTEFACTO 4: CALCULADORAS DIDÁCTICAS PASO A PASO */}
      {/* ============================================================= */}
      {activeTab === 'calculators' && (
        <div className="space-y-6">
          
          {/* Subtabs de Calculadoras */}
          <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-900 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-800 w-fit">
            <button
              onClick={() => setCalcSubtab('mortgage')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                calcSubtab === 'mortgage'
                  ? 'bg-emerald-600 text-white shadow-sm font-bold'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              1. Capacidad Crediticia & Dividendo
            </button>
            <button
              onClick={() => setCalcSubtab('capitalgains')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                calcSubtab === 'capitalgains'
                  ? 'bg-emerald-600 text-white shadow-sm font-bold'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              2. Impuesto Ganancia 8.000 UF (SII)
            </button>
            <button
              onClick={() => setCalcSubtab('closingcosts')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                calcSubtab === 'closingcosts'
                  ? 'bg-emerald-600 text-white shadow-sm font-bold'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              3. Gastos Operacionales de Cierre
            </button>
          </div>

          {/* Sub-calculadora 1: Capacidad de Endeudamiento & Viabilidad Hipotecaria */}
          {calcSubtab === 'mortgage' && (
            <div className="bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block mb-1">
                    Aprender Calculando • Regla del 25% al 30% Bancaria en Chile
                  </span>
                  <h3 className="text-xl font-black text-slate-900 dark:text-white">
                    Simulador & Evaluador de Crédito Hipotecario
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 max-w-2xl">
                    Evalúa si tu cliente califica como sujeto de crédito, calcula su poder de compra máximo o prueba si aprueba para una propiedad específica en UF.
                  </p>
                </div>

                {/* Switch de Modo Didáctico */}
                <div className="bg-slate-100 dark:bg-slate-950 p-1 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center gap-1 self-start shrink-0">
                  <button
                    onClick={() => setMortgageEvalMode('max_power')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      mortgageEvalMode === 'max_power'
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    1. Poder de Compra Máximo
                  </button>
                  <button
                    onClick={() => setMortgageEvalMode('target_property')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      mortgageEvalMode === 'target_property'
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    2. ¿Califico para una Propiedad?
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* Controles Interactivos */}
                <div className="space-y-4 bg-slate-50 dark:bg-slate-950 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
                  
                  {/* Selector de Propiedad Específica si está en Modo 2 */}
                  {mortgageEvalMode === 'target_property' && (
                    <div className="p-3.5 rounded-xl bg-indigo-50/80 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-500/40 space-y-2">
                      <div className="flex justify-between text-xs font-bold">
                        <span className="text-indigo-900 dark:text-indigo-300">Valor Propiedad que Desea Comprar:</span>
                        <span className="text-indigo-700 dark:text-indigo-400 font-mono text-sm font-extrabold">{targetPropertyUf.toLocaleString('es-CL')} UF (${Math.round(targetPropertyPriceClp).toLocaleString('es-CL')})</span>
                      </div>
                      <input
                        type="range"
                        min={1500}
                        max={15000}
                        step={100}
                        value={targetPropertyUf}
                        onChange={(e) => setTargetPropertyUf(Number(e.target.value))}
                        className="w-full accent-indigo-600 cursor-pointer"
                      />
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 block">
                        Mueve el valor para simular si el cliente califica para comprar esta propiedad con su sueldo.
                      </span>
                    </div>
                  )}

                  <div>
                    <div className="flex justify-between text-xs font-bold mb-2">
                      <span className="text-slate-700 dark:text-slate-300">Ingreso Líquido Familiar (Renta Mensual):</span>
                      <span className="text-emerald-700 dark:text-emerald-400 font-mono text-sm font-bold">${monthlyIncomeClp.toLocaleString('es-CL')} / mes</span>
                    </div>
                    <input
                      type="range"
                      min={800000}
                      max={8000000}
                      step={100000}
                      value={monthlyIncomeClp}
                      onChange={(e) => setMonthlyIncomeClp(Number(e.target.value))}
                      className="w-full accent-emerald-600 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold mb-2">
                      <span className="text-slate-700 dark:text-slate-300">Tasa de Interés Anual (UF + %):</span>
                      <span className="text-emerald-700 dark:text-emerald-400 font-mono text-sm font-bold">{interestRatePct}%</span>
                    </div>
                    <input
                      type="range"
                      min={3.5}
                      max={6.5}
                      step={0.1}
                      value={interestRatePct}
                      onChange={(e) => setInterestRatePct(Number(e.target.value))}
                      className="w-full accent-emerald-600 cursor-pointer"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Plazo del Crédito:</label>
                      <select
                        value={loanTermYears}
                        onChange={(e) => setLoanTermYears(Number(e.target.value))}
                        className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                      >
                        <option value={20}>20 Años</option>
                        <option value={25}>25 Años</option>
                        <option value={30}>30 Años</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Pie Aportado:</label>
                      <select
                        value={downPaymentPct}
                        onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                        className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                      >
                        <option value={10}>10% Pie (90% Financiamiento)</option>
                        <option value={20}>20% Pie (80% Financiamiento)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Política Bancaria:</label>
                      <select
                        value={mortgagePolicy}
                        onChange={(e) => setMortgagePolicy(Number(e.target.value) as 25 | 30)}
                        className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                      >
                        <option value={25}>25% (Banca Privada Estándar)</option>
                        <option value={30}>30% (BancoEstado / DFL-2 Flexible)</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Nombre del Cliente:</label>
                      <input
                        type="text"
                        value={mortgageClientName}
                        onChange={(e) => setMortgageClientName(e.target.value)}
                        placeholder="Ej. Don Pedro..."
                        className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Desglose Pedagógico de Resultados & Estado de Aprobación */}
                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-emerald-950/30 border border-slate-200 dark:border-emerald-500/30 space-y-4">
                  
                  {/* Badge de Estado Financiero */}
                  {mortgageEvalMode === 'max_power' ? (
                    isPowerQualified ? (
                      <div className="p-3.5 rounded-xl bg-emerald-100/90 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-500/50 flex items-center justify-between gap-3 shadow-sm">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-full bg-emerald-200/80 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-500/40 flex items-center justify-center shrink-0">
                            <CheckCircle2 className="w-5 h-5" />
                          </div>
                          <div>
                            <span className="text-[10px] text-emerald-800 dark:text-emerald-300 font-bold uppercase tracking-wider block">
                              Diagnóstico Bancario • Sujeto de Crédito
                            </span>
                            <span className="text-xs font-black text-slate-900 dark:text-white">
                              ¡CLIENTE SUJETO DE CRÉDITO APROBADO EN TODA LA BANCA!
                            </span>
                          </div>
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-emerald-200/80 dark:bg-emerald-500/20 border border-emerald-300 dark:border-emerald-500/40 text-[10px] font-extrabold text-emerald-800 dark:text-emerald-300 shrink-0">
                          Regla {mortgagePolicy}% OK
                        </span>
                      </div>
                    ) : isPowerConditional ? (
                      <div className="p-3.5 rounded-xl bg-amber-100/90 dark:bg-amber-950/80 border border-amber-300 dark:border-amber-500/50 flex items-center justify-between gap-3 shadow-sm">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-full bg-amber-200/80 dark:bg-amber-500/20 text-amber-700 dark:text-amber-400 border border-amber-300 dark:border-amber-500/40 flex items-center justify-center shrink-0">
                            <Info className="w-5 h-5" />
                          </div>
                          <div>
                            <span className="text-[10px] text-amber-800 dark:text-amber-300 font-bold uppercase tracking-wider block">
                              Diagnóstico Bancario • Umbral de Entrada
                            </span>
                            <span className="text-xs font-black text-slate-900 dark:text-white">
                              CALIFICACIÓN CONDICIONADA (BANCOESTADO / MUTUARIAS / DS19)
                            </span>
                          </div>
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-amber-200/80 dark:bg-amber-500/20 border border-amber-300 dark:border-amber-500/40 text-[10px] font-extrabold text-amber-800 dark:text-amber-300 shrink-0">
                          Renta en Umbral
                        </span>
                      </div>
                    ) : (
                      <div className="p-3.5 rounded-xl bg-rose-100/90 dark:bg-rose-950/80 border border-rose-300 dark:border-rose-500/50 flex items-center justify-between gap-3 shadow-sm">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-full bg-rose-200/80 dark:bg-rose-500/20 text-rose-700 dark:text-rose-400 border border-rose-300 dark:border-rose-500/40 flex items-center justify-center shrink-0">
                            <AlertTriangle className="w-5 h-5" />
                          </div>
                          <div>
                            <span className="text-[10px] text-rose-800 dark:text-rose-300 font-bold uppercase tracking-wider block">
                              Diagnóstico Bancario • Renta Insuficiente
                            </span>
                            <span className="text-xs font-black text-slate-900 dark:text-white">
                              RENTA INSUFICIENTE PARA CRÉDITO INDIVIDUAL EN BANCA TRADICIONAL
                            </span>
                          </div>
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-rose-200/80 dark:bg-rose-500/20 border border-rose-300 dark:border-rose-500/40 text-[10px] font-extrabold text-rose-800 dark:text-rose-300 shrink-0">
                          Mín. $1.2M - $1.3M
                        </span>
                      </div>
                    )
                  ) : (
                    <div className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 shadow-sm ${
                      isTargetQualified 
                        ? 'bg-emerald-100/90 dark:bg-emerald-950/80 border-emerald-300 dark:border-emerald-500/50' 
                        : isTargetFlexibleQualified
                        ? 'bg-amber-100/90 dark:bg-amber-950/80 border-amber-300 dark:border-amber-500/50'
                        : 'bg-rose-100/90 dark:bg-rose-950/80 border-rose-300 dark:border-rose-500/50'
                    }`}>
                      <div className="flex items-center gap-2.5">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border ${
                          isTargetQualified 
                            ? 'bg-emerald-200/80 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-500/40' 
                            : isTargetFlexibleQualified
                            ? 'bg-amber-200/80 dark:bg-amber-500/20 text-amber-700 dark:text-amber-400 border-amber-300 dark:border-amber-500/40'
                            : 'bg-rose-200/80 dark:bg-rose-500/20 text-rose-700 dark:text-rose-400 border-rose-300 dark:border-rose-500/40'
                        }`}>
                          {isTargetQualified ? (
                            <CheckCircle2 className="w-5 h-5" />
                          ) : isTargetFlexibleQualified ? (
                            <Info className="w-5 h-5" />
                          ) : (
                            <AlertTriangle className="w-5 h-5" />
                          )}
                        </div>
                        <div>
                          <span className={`text-[10px] font-bold uppercase tracking-wider block ${
                            isTargetQualified ? 'text-emerald-800 dark:text-emerald-300' : isTargetFlexibleQualified ? 'text-amber-800 dark:text-amber-300' : 'text-rose-800 dark:text-rose-300'
                          }`}>
                            Evaluación para {targetPropertyUf.toLocaleString('es-CL')} UF
                          </span>
                          <span className="text-xs font-black text-slate-900 dark:text-white">
                            {isTargetQualified 
                              ? '¡CALIFICA CON ÉXITO Y TOTAL HOLGURA!' 
                              : isTargetFlexibleQualified
                              ? 'VIABLE CON POLÍTICA FLEXIBLE (HASTA 30% / BANCOESTADO)'
                              : monthlyIncomeClp < MIN_INCOME_FLEXIBLE_BANK
                              ? 'RENTA BAJO EL PISO MÍNIMO BANCARIO ($1.000.000)'
                              : 'REQUIERE COMPLEMENTAR RENTA O MAYOR PIE'}
                          </span>
                        </div>
                      </div>
                      <span className={`px-2.5 py-1 rounded-full border text-[10px] font-extrabold shrink-0 ${
                        isTargetQualified
                          ? 'bg-emerald-200/80 dark:bg-emerald-500/20 border-emerald-300 dark:border-emerald-500/40 text-emerald-800 dark:text-emerald-300'
                          : isTargetFlexibleQualified
                          ? 'bg-amber-200/80 dark:bg-amber-500/20 border-amber-300 dark:border-amber-500/40 text-amber-800 dark:text-amber-300'
                          : 'bg-rose-200/80 dark:bg-rose-500/20 border-rose-300 dark:border-rose-500/40 text-rose-800 dark:text-rose-300'
                      }`}>
                        Usa {targetDebtRatioPct.toFixed(1)}% Renta
                      </span>
                    </div>
                  )}

                  {/* Cuadro Pedagógico para Rentas Menores a $1.000.000 */}
                  {mortgageEvalMode === 'max_power' && isPowerInsufficient && (
                    <div className="p-4 rounded-xl bg-rose-100/80 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-500/40 text-[11px] text-slate-800 dark:text-rose-200 space-y-2.5">
                      <div className="flex items-center gap-1.5 font-bold text-rose-800 dark:text-rose-300 text-xs">
                        <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
                        <span>¿Por qué la banca no abre crédito hipotecario individual con ${monthlyIncomeClp.toLocaleString('es-CL')}?</span>
                      </div>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        Aunque matemáticamente el 25% de ${monthlyIncomeClp.toLocaleString('es-CL')} son ${Math.round(maxDividend25).toLocaleString('es-CL')}, en la práctica bancaria chilena:
                      </p>
                      <ul className="list-disc list-inside space-y-1.5 text-slate-700 dark:text-slate-300">
                        <li>
                          <strong className="text-slate-900 dark:text-white">Piso Mínimo de Entrada:</strong> Los bancos privados (Santander, Chile, BCI, Scotiabank, Itaú) exigen una renta líquida acreditada individual mínima de <strong className="text-slate-900 dark:text-white">$1.200.000 a $1.500.000</strong> para asegurar que el remanente cubra la canasta de subsistencia familiar.
                        </li>
                        <li>
                          <strong className="text-slate-900 dark:text-white">Ticket Mínimo y Realidad de Mercado:</strong> El poder de compra calculado ({maxPropertyPriceUf.toLocaleString('es-CL')} UF) no tiene oferta habitacional libre en el mercado urbano privado y queda bajo el monto mínimo que justifica los costos de escrituración, tasación y estudio de títulos.
                        </li>
                      </ul>
                      <div className="pt-2 border-t border-rose-200 dark:border-rose-500/20 text-emerald-800 dark:text-emerald-300 font-bold flex items-start gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>
                          Estrategia Asesora del Corredor: Recomendar complementar renta con su cónyuge o co-deudor (para superar $1.400.000+) o postular a subsidio habitacional MINVU (DS1 Tramo 2 o DS19 con BancoEstado).
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Cuadro Pedagógico para Rentas en Umbral ($1.000.000 - $1.299.999) */}
                  {mortgageEvalMode === 'max_power' && isPowerConditional && (
                    <div className="p-3.5 rounded-xl bg-amber-100/80 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-500/40 text-[11px] text-slate-800 dark:text-amber-200 space-y-1.5">
                      <div className="flex items-center gap-1.5 font-bold text-amber-800 dark:text-amber-300">
                        <Info className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                        <span>Renta en el umbral de entrada bancario ($1.000.000 a $1.299.999)</span>
                      </div>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        Con este nivel de ingreso el cliente califica preferentemente en <strong className="text-slate-900 dark:text-white">BancoEstado, Mutuarias hipotecarias</strong> o para proyectos con <strong className="text-slate-900 dark:text-white">Subsidio de Integración Social DS19</strong> (hasta 2.200 UF). Para acceder a la gran banca privada (Chile, Santander, BCI) le exigirán co-deudor solidario o pie del 20%.
                      </p>
                    </div>
                  )}

                  {/* Cuadrícula de Métricas Clave */}
                  {mortgageEvalMode === 'max_power' ? (
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-xs">
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold block">Dividendo Autorizado ({mortgagePolicy}%)</span>
                        <span className="text-base font-extrabold text-slate-900 dark:text-white">${Math.round(maxDividend).toLocaleString('es-CL')}</span>
                        <span className="text-[10px] text-emerald-700 dark:text-emerald-400 font-mono block mt-0.5">{(maxDividend / liveUfValue).toFixed(1)} UF/mes</span>
                      </div>

                      <div className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-xs">
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold block">Precio Máximo Propiedad</span>
                        <span className="text-base font-extrabold text-emerald-700 dark:text-emerald-300">{maxPropertyPriceUf.toLocaleString('es-CL')} UF</span>
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono block mt-0.5">${Math.round(maxPropertyPriceClp).toLocaleString('es-CL')}</span>
                      </div>

                      <div className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-xs">
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold block">Monto Crédito Hipotecario</span>
                        <span className="text-sm font-extrabold text-slate-900 dark:text-white">{(maxLoanAmountClp / liveUfValue).toFixed(0)} UF</span>
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono block mt-0.5">${Math.round(maxLoanAmountClp).toLocaleString('es-CL')}</span>
                      </div>

                      <div className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-xs">
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold block">Pie Requerido ({downPaymentPct}%)</span>
                        <span className="text-sm font-extrabold text-amber-700 dark:text-amber-300">{(downPaymentClp / liveUfValue).toFixed(0)} UF</span>
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono block mt-0.5">${Math.round(downPaymentClp).toLocaleString('es-CL')}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-xs">
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold block">Dividendo de esta Propiedad</span>
                        <span className="text-base font-extrabold text-slate-900 dark:text-white">${Math.round(targetMonthlyDividendClp).toLocaleString('es-CL')}</span>
                        <span className="text-[10px] text-emerald-700 dark:text-emerald-400 font-mono block mt-0.5">{(targetMonthlyDividendClp / liveUfValue).toFixed(1)} UF/mes</span>
                      </div>

                      <div className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-xs">
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold block">Renta Familiar Mínima Exigida</span>
                        <span className={`text-base font-extrabold ${isTargetQualified ? 'text-emerald-700 dark:text-emerald-300' : 'text-amber-700 dark:text-amber-300'}`}>
                          ${Math.round(targetMinIncomeRequiredClp).toLocaleString('es-CL')}
                        </span>
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono block mt-0.5">
                          {isTargetQualified ? 'Tu renta supera la exigencia' : `Faltan $${Math.round(targetIncomeGapClp).toLocaleString('es-CL')}`}
                        </span>
                      </div>

                      <div className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-xs">
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold block">Crédito a Solicitar</span>
                        <span className="text-sm font-extrabold text-slate-900 dark:text-white">{(targetLoanAmountClp / liveUfValue).toFixed(0)} UF</span>
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono block mt-0.5">${Math.round(targetLoanAmountClp).toLocaleString('es-CL')}</span>
                      </div>

                      <div className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-xs">
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold block">Pie a Aportar ({downPaymentPct}%)</span>
                        <span className="text-sm font-extrabold text-amber-700 dark:text-amber-300">{(targetDownPaymentClp / liveUfValue).toFixed(0)} UF</span>
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono block mt-0.5">${Math.round(targetDownPaymentClp).toLocaleString('es-CL')}</span>
                      </div>
                    </div>
                  )}

                  {/* Glosa Comercial Positiva & Copiable */}
                  <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-950/90 border border-emerald-300 dark:border-emerald-500/40 text-[11px] text-slate-800 dark:text-slate-200 leading-relaxed shadow-sm space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 font-bold text-emerald-800 dark:text-emerald-400 text-xs">
                        <Lightbulb className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        <span>Cómo explicárselo a tu cliente (Glosa Dinámica & Positiva):</span>
                      </div>
                      <button
                        onClick={() => {
                          const clientPrefix = mortgageClientName.trim() ? mortgageClientName.trim() : 'Estimado cliente';
                          let glosaText = '';
                          if (mortgageEvalMode === 'max_power') {
                            if (isPowerQualified) {
                              glosaText = `"${clientPrefix}, ¡excelentes noticias! Con su renta líquida acreditada de $${monthlyIncomeClp.toLocaleString('es-CL')}, usted SÍ CALIFICA con holgura como sujeto de crédito hipotecario en toda la banca comercial. El banco le autoriza un dividendo de hasta $${Math.round(maxDividend).toLocaleString('es-CL')} al mes (${mortgagePolicy}% de su ingreso). Por lo tanto, a un plazo de ${loanTermYears} años y con un ${downPaymentPct}% de pie ahorrado ($${Math.round(downPaymentClp).toLocaleString('es-CL')}), podemos buscar propiedades de hasta ${maxPropertyPriceUf.toLocaleString('es-CL')} UF ($${Math.round(maxPropertyPriceClp).toLocaleString('es-CL')}) con total respaldo para ofertar y cerrar."`;
                            } else if (isPowerConditional) {
                              glosaText = `"${clientPrefix}, con su renta líquida de $${monthlyIncomeClp.toLocaleString('es-CL')}, usted se encuentra en el umbral de entrada para créditos hipotecarios en Chile. Es un crédito viable tramitándolo prioritariamente en BancoEstado, Mutuarias o para proyectos con Subsidio DS19 (para propiedades de hasta ${maxPropertyPriceUf.toLocaleString('es-CL')} UF). Para acceder a la banca privada tradicional con total holgura, le recomendamos complementar una pequeña renta con un co-deudor o aportar un 20% de pie."`;
                            } else {
                              glosaText = `"${clientPrefix}, con una renta líquida individual de $${monthlyIncomeClp.toLocaleString('es-CL')}, la banca privada tradicional no abre créditos hipotecarios individuales por política de renta mínima (el piso bancario exige al menos $1.200.000 a $1.300.000). Además, un poder de compra de ${maxPropertyPriceUf.toLocaleString('es-CL')} UF no tiene oferta habitacional libre en el mercado urbano actual. Para viabilizar su compra, las dos estrategias efectivas que le propongo son: 1) Complementar renta con su cónyuge o familiar directo para alcanzar sobre $1.400.000 en conjunto y calificar de inmediato en la banca, o 2) Postular a un subsidio habitacional MINVU (DS1 o DS19) con crédito complementario en BancoEstado."`;
                            }
                          } else if (isTargetQualified) {
                            glosaText = `"${clientPrefix}, ¡excelentes noticias! Usted califica con total holgura para adquirir esta propiedad de ${targetPropertyUf.toLocaleString('es-CL')} UF. El dividendo estimado a ${loanTermYears} años será de $${Math.round(targetMonthlyDividendClp).toLocaleString('es-CL')} al mes (${(targetMonthlyDividendClp / liveUfValue).toFixed(1)} UF), lo que representa solo el ${targetDebtRatioPct.toFixed(1)}% de su sueldo (muy por debajo del tope del ${mortgagePolicy}% permitido por la banca). Tenemos luz verde para presentar la oferta formal y firmar la promesa."`;
                          } else if (isTargetFlexibleQualified) {
                            glosaText = `"${clientPrefix}, para esta propiedad de ${targetPropertyUf.toLocaleString('es-CL')} UF el dividendo estimado es de $${Math.round(targetMonthlyDividendClp).toLocaleString('es-CL')} al mes (${targetDebtRatioPct.toFixed(1)}% de su renta). Es un crédito 100% viable tramitándolo con la política flexible del 30% (bancos como BancoEstado, Santander o Scotiabank), o bien complementando una pequeña renta de $${Math.round(targetIncomeGapClp).toLocaleString('es-CL')} con su cónyuge o co-deudor."`;
                          } else {
                            glosaText = `"${clientPrefix}, para adquirir esta propiedad de ${targetPropertyUf.toLocaleString('es-CL')} UF el dividendo mensual es de $${Math.round(targetMonthlyDividendClp).toLocaleString('es-CL')}. Para que el banco apruebe la operación a ${loanTermYears} años, la renta familiar mínima requerida es de $${Math.round(targetMinIncomeRequiredClp).toLocaleString('es-CL')}. La solución es: 1) Complementar renta con su cónyuge o familiar directo por $${Math.round(targetIncomeGapClp).toLocaleString('es-CL')} adicionales, o 2) Aportar un pie adicional para ajustar el monto del crédito."`;
                          }
                          navigator.clipboard.writeText(glosaText);
                          setCopiedId('glosa-mortgage');
                          setTimeout(() => setCopiedId(null), 2500);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 hover:bg-emerald-600 hover:text-white text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700 text-[10px] font-bold flex items-center gap-1 transition-all cursor-pointer shrink-0"
                      >
                        {copiedId === 'glosa-mortgage' ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-600 dark:text-emerald-300 stroke-[3]" />
                            <span className="text-emerald-700 dark:text-emerald-300">¡Copiado!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copiar Glosa</span>
                          </>
                        )}
                      </button>
                    </div>

                    <p className="text-slate-800 dark:text-slate-300 italic bg-white dark:bg-slate-900/60 p-3 rounded-lg border border-slate-200 dark:border-slate-800/80 shadow-xs">
                      {mortgageEvalMode === 'max_power' ? (
                        isPowerQualified ? (
                          <>
                            "{mortgageClientName.trim() ? mortgageClientName.trim() : 'Estimado cliente'}, <strong className="text-emerald-700 dark:text-emerald-300 font-bold">¡excelentes noticias!</strong> Con su renta líquida acreditada de <strong className="text-slate-900 dark:text-white font-semibold">${monthlyIncomeClp.toLocaleString('es-CL')}</strong>, usted <strong className="text-emerald-700 dark:text-emerald-400 font-bold">SÍ CALIFICA</strong> con holgura como sujeto de crédito hipotecario en toda la banca comercial. El banco le autoriza un dividendo de hasta <strong className="text-emerald-700 dark:text-emerald-300 font-semibold">${Math.round(maxDividend).toLocaleString('es-CL')}</strong> al mes ({mortgagePolicy}% de su ingreso). Por lo tanto, a un plazo de <strong className="text-slate-900 dark:text-white font-semibold">{loanTermYears} años</strong> y con un <strong className="text-amber-700 dark:text-amber-300 font-semibold">{downPaymentPct}% de pie</strong> ahorrado (${Math.round(downPaymentClp).toLocaleString('es-CL')}), podemos buscar propiedades de hasta <strong className="text-emerald-700 dark:text-emerald-400 font-bold">{maxPropertyPriceUf.toLocaleString('es-CL')} UF</strong> (${Math.round(maxPropertyPriceClp).toLocaleString('es-CL')}) con total respaldo para ofertar y cerrar."
                          </>
                        ) : isPowerConditional ? (
                          <>
                            "{mortgageClientName.trim() ? mortgageClientName.trim() : 'Estimado cliente'}, con su renta líquida de <strong className="text-slate-900 dark:text-white font-semibold">${monthlyIncomeClp.toLocaleString('es-CL')}</strong>, usted se encuentra en el <strong className="text-amber-700 dark:text-amber-300 font-bold">umbral de entrada</strong> para créditos hipotecarios en Chile. Es un crédito viable tramitándolo prioritariamente en <strong className="text-amber-700 dark:text-amber-300 font-semibold">BancoEstado, Mutuarias</strong> o para proyectos con Subsidio DS19 (propiedades de hasta <strong className="text-slate-900 dark:text-white font-semibold">{maxPropertyPriceUf.toLocaleString('es-CL')} UF</strong>). Para acceder a la banca privada tradicional con total holgura, le recomendamos complementar una pequeña renta con un co-deudor o aportar un 20% de pie."
                          </>
                        ) : (
                          <>
                            "{mortgageClientName.trim() ? mortgageClientName.trim() : 'Estimado cliente'}, con una renta líquida individual de <strong className="text-rose-700 dark:text-rose-300 font-semibold">${monthlyIncomeClp.toLocaleString('es-CL')}</strong>, la banca privada tradicional <strong className="text-rose-700 dark:text-rose-400 font-bold">no abre créditos hipotecarios individuales</strong> por política de renta mínima (el piso bancario exige al menos $1.200.000 a $1.300.000). Además, un poder de compra de <strong className="text-slate-900 dark:text-white font-semibold">{maxPropertyPriceUf.toLocaleString('es-CL')} UF</strong> no cuenta con oferta habitacional libre en el mercado urbano actual. Para viabilizar su compra, las dos estrategias que le propongo son: <strong className="text-emerald-700 dark:text-emerald-300">1) Complementar renta con su cónyuge o familiar directo</strong> para alcanzar sobre $1.400.000 en conjunto y calificar de inmediato en la banca, o <strong className="text-emerald-700 dark:text-emerald-300">2) Postular a un subsidio habitacional MINVU (DS1 o DS19)</strong> con crédito complementario en BancoEstado."
                          </>
                        )
                      ) : isTargetQualified ? (
                        <>
                          "{mortgageClientName.trim() ? mortgageClientName.trim() : 'Estimado cliente'}, <strong className="text-emerald-700 dark:text-emerald-300 font-bold">¡excelentes noticias!</strong> Usted <strong className="text-emerald-700 dark:text-emerald-400 font-bold">califica con total holgura</strong> para adquirir esta propiedad de <strong className="text-slate-900 dark:text-white font-semibold">{targetPropertyUf.toLocaleString('es-CL')} UF</strong>. El dividendo estimado a {loanTermYears} años será de <strong className="text-emerald-700 dark:text-emerald-300 font-semibold">${Math.round(targetMonthlyDividendClp).toLocaleString('es-CL')} al mes</strong> ({(targetMonthlyDividendClp / liveUfValue).toFixed(1)} UF), lo que representa solo el <strong className="text-emerald-700 dark:text-emerald-400 font-bold">{targetDebtRatioPct.toFixed(1)}% de su sueldo</strong> (muy por debajo del tope del {mortgagePolicy}% permitido por la banca). ¡Tenemos luz verde para presentar la oferta formal y firmar la promesa!"
                        </>
                      ) : isTargetFlexibleQualified ? (
                        <>
                          "{mortgageClientName.trim() ? mortgageClientName.trim() : 'Estimado cliente'}, para esta propiedad de <strong className="text-slate-900 dark:text-white font-semibold">{targetPropertyUf.toLocaleString('es-CL')} UF</strong> el dividendo estimado es de <strong className="text-amber-700 dark:text-amber-300 font-semibold">${Math.round(targetMonthlyDividendClp).toLocaleString('es-CL')} al mes</strong> ({targetDebtRatioPct.toFixed(1)}% de su renta). Es un <strong className="text-amber-700 dark:text-amber-300 font-bold">crédito 100% viable</strong> tramitándolo con la política flexible del 30% (bancos como BancoEstado, Santander o Scotiabank), o bien complementando una pequeña renta de <strong className="text-slate-900 dark:text-white font-semibold">${Math.round(targetIncomeGapClp).toLocaleString('es-CL')}</strong> con su cónyuge o co-deudor."
                        </>
                      ) : (
                        <>
                          "{mortgageClientName.trim() ? mortgageClientName.trim() : 'Estimado cliente'}, para adquirir esta propiedad de <strong className="text-slate-900 dark:text-white font-semibold">{targetPropertyUf.toLocaleString('es-CL')} UF</strong> el dividendo mensual es de <strong className="text-rose-700 dark:text-rose-300 font-semibold">${Math.round(targetMonthlyDividendClp).toLocaleString('es-CL')}</strong>. Para que el banco apruebe la operación a {loanTermYears} años, la renta familiar mínima requerida es de <strong className="text-amber-700 dark:text-amber-300 font-semibold">${Math.round(targetMinIncomeRequiredClp).toLocaleString('es-CL')}</strong>. La solución es: 1) Complementar renta con su cónyuge o familiar directo por <strong className="text-slate-900 dark:text-white font-semibold">${Math.round(targetIncomeGapClp).toLocaleString('es-CL')} adicionales</strong>, o 2) Aportar un pie adicional para ajustar el monto del crédito."
                        </>
                      )}
                    </p>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* Sub-calculadora 2: Ganancia de Capital 8.000 UF */}
          {calcSubtab === 'capitalgains' && (
            <div className="bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
              <div>
                <span className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider block mb-1">
                  Artículo 17 N° 8 Ley de la Renta (LIR)
                </span>
                <h3 className="text-xl font-black text-slate-900 dark:text-white">
                  Franquicia Vitalicia de 8.000 UF en Ganancia de Capital
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 max-w-2xl">
                  Toda persona natural en Chile cuenta con una franquicia no tributable de hasta 8.000 UF de mayor valor acumulado de por vida en la venta de bienes raíces. Aprende a calcular el monto afecto.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                <div className="space-y-4 bg-slate-50 dark:bg-slate-950 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
                  <div>
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Precio de Adquisición Original (UF):</label>
                    <input
                      type="number"
                      value={purchasePriceUf}
                      onChange={(e) => setPurchasePriceUf(Number(e.target.value))}
                      className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Precio de Venta Actual (UF):</label>
                    <input
                      type="number"
                      value={salePriceUf}
                      onChange={(e) => setSalePriceUf(Number(e.target.value))}
                      className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Franquicia ya Utilizada en Ventas Anteriores (UF):</label>
                    <input
                      type="number"
                      max={8000}
                      value={usedExemptionUf}
                      onChange={(e) => setUsedExemptionUf(Number(e.target.value))}
                      className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                {/* Desglose Didáctico de la Ganancia */}
                <div className="p-5 rounded-2xl bg-amber-50/80 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-500/30 space-y-3.5 shadow-xs">
                  <span className="text-xs font-bold text-amber-800 dark:text-amber-300 uppercase tracking-wider block">
                    Liquidación Tributaria Estimada:
                  </span>

                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between py-1.5 border-b border-amber-200/60 dark:border-slate-800 text-slate-700 dark:text-slate-300">
                      <span>Mayor Valor Bruto Obtenido:</span>
                      <strong className="text-slate-900 dark:text-white font-mono">{capitalGainsResult.grossGainUf.toLocaleString('es-CL')} UF</strong>
                    </div>

                    <div className="flex justify-between py-1.5 border-b border-amber-200/60 dark:border-slate-800 text-slate-700 dark:text-slate-300">
                      <span>Franquicia Disponible (de 8.000 UF):</span>
                      <strong className="text-emerald-700 dark:text-emerald-400 font-mono">{capitalGainsResult.remainingExemptionUf.toLocaleString('es-CL')} UF</strong>
                    </div>

                    <div className="flex justify-between py-1.5 border-b border-amber-200/60 dark:border-slate-800 text-slate-700 dark:text-slate-300">
                      <span>Monto Exento de Impuesto:</span>
                      <strong className="text-teal-700 dark:text-teal-300 font-mono">{capitalGainsResult.exemptGainUf.toLocaleString('es-CL')} UF</strong>
                    </div>

                    <div className="flex justify-between py-1.5 border-b border-amber-200/60 dark:border-slate-800 text-slate-700 dark:text-slate-300">
                      <span>Monto Gravado / Afecto a Impuesto:</span>
                      <strong className="text-amber-700 dark:text-amber-400 font-mono">{capitalGainsResult.taxableGainUf.toLocaleString('es-CL')} UF</strong>
                    </div>

                    <div className="flex justify-between py-2 border-t border-amber-200 dark:border-slate-700 font-bold text-sm text-slate-900 dark:text-white">
                      <span>Impuesto Sustitutivo Estimado (10%):</span>
                      <span className="text-rose-700 dark:text-rose-400 font-mono">
                        {capitalGainsResult.taxPayableUf.toFixed(1)} UF (${Math.round(capitalGainsResult.taxPayableUf * liveUfValue).toLocaleString('es-CL')})
                      </span>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed pt-1">
                    ⚖️ <strong>Regla clave para el corredor:</strong> Si el propietario vende dentro de su franquicia de 8.000 UF, el mayor valor es un <em>ingreso no constitutivo de renta (INR)</em>, por lo que no paga un solo peso de impuesto ante el SII.
                  </p>
                </div>

              </div>
            </div>
          )}

          {/* Sub-calculadora 3: Gastos Operacionales de Cierre */}
          {calcSubtab === 'closingcosts' && (
            <div className="bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
              <div>
                <span className="text-xs font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-wider block mb-1">
                  Gastos de Notaría, CBR & Aranceles
                </span>
                <h3 className="text-xl font-black text-slate-900 dark:text-white">
                  Costos de Cierre & Operación de Compraventa
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 max-w-2xl">
                  Un buen corredor anticipa todos los gastos que el comprador y vendedor deberán desembolsar el día de la firma para que no haya sorpresas en Notaría.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-4 bg-slate-50 dark:bg-slate-950 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
                  <div>
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Precio de Venta de la Propiedad (UF):</label>
                    <input
                      type="number"
                      value={closingPriceUf}
                      onChange={(e) => setClosingPriceUf(Number(e.target.value))}
                      className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                  <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900 text-xs text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800">
                    Valor en pesos chilenos: <strong className="text-slate-900 dark:text-white font-bold">${closingPriceClp.toLocaleString('es-CL')}</strong>
                  </div>
                </div>

                {/* Desglose de Gastos */}
                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3 shadow-xs">
                  <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                    Desglose de Gastos Operacionales Reales:
                  </h4>

                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between py-1 border-b border-slate-200 dark:border-slate-800/80 text-slate-600 dark:text-slate-400">
                      <span>Notaría (Escritura matriz y copias):</span>
                      <span className="font-mono text-slate-900 dark:text-white font-bold">${notaryEstimateClp.toLocaleString('es-CL')}</span>
                    </div>

                    <div className="flex justify-between py-1 border-b border-slate-200 dark:border-slate-800/80 text-slate-600 dark:text-slate-400">
                      <span>Arancel Conservador de Bienes Raíces (0.2%):</span>
                      <span className="font-mono text-slate-900 dark:text-white font-bold">${Math.round(cbrEstimateClp).toLocaleString('es-CL')}</span>
                    </div>

                    <div className="flex justify-between py-1 border-b border-slate-200 dark:border-slate-800/80 text-slate-600 dark:text-slate-400">
                      <span>Tasación Bancaria Oficial:</span>
                      <span className="font-mono text-slate-900 dark:text-white font-bold">${Math.round(appraisalFeeClp).toLocaleString('es-CL')}</span>
                    </div>

                    <div className="flex justify-between py-1 border-b border-slate-200 dark:border-slate-800/80 text-slate-600 dark:text-slate-400">
                      <span>Estudio de Títulos Abogado Banco:</span>
                      <span className="font-mono text-slate-900 dark:text-white font-bold">${Math.round(titleStudyBankClp).toLocaleString('es-CL')}</span>
                    </div>

                    <div className="flex justify-between py-1 border-b border-slate-200 dark:border-slate-800/80 text-slate-600 dark:text-slate-400">
                      <span>Impuesto Timbres y Estampillas (0.2% DFL2):</span>
                      <span className="font-mono text-slate-900 dark:text-white font-bold">${Math.round(stampTaxClp).toLocaleString('es-CL')}</span>
                    </div>

                    <div className="flex justify-between py-1 border-b border-slate-200 dark:border-slate-800/80 text-slate-600 dark:text-slate-400">
                      <span>Comisión Corretaje (2% + 19% IVA):</span>
                      <span className="font-mono text-emerald-700 dark:text-emerald-400 font-bold">${Math.round(brokerCommission2PctClp + brokerIvaClp).toLocaleString('es-CL')}</span>
                    </div>

                    <div className="flex justify-between py-2 border-t border-slate-200 dark:border-slate-700 font-black text-sm text-slate-900 dark:text-white pt-2">
                      <span>Total Gastos de Cierre Estimados:</span>
                      <span className="text-cyan-700 dark:text-cyan-300 font-mono font-bold">${Math.round(totalOperationalCostsClp).toLocaleString('es-CL')}</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

        </div>
      )}

      {/* ============================================================= */}
      {/* ARTEFACTO 5: GAMIFICACIÓN & "DETECTA LA TRAMPA" */}
      {/* ============================================================= */}
      {activeTab === 'gamification' && (
        <div className="space-y-6">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl">
            <div>
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5 mb-1">
                <Zap className="w-4 h-4" />
                Desafío de Detección de Trampas Inmobiliarias
              </span>
              <h3 className="text-lg font-black text-white">
                Ojo de Halcón Legal: Encuentra los Vicios Ocultos
              </h3>
              <p className="text-xs text-slate-400">
                Lee el aviso real y haz clic en las condiciones sospechosas para revelar por qué son trampas peligrosas.
              </p>
            </div>

            <div className="flex items-center gap-2">
              {TRAP_SCENARIOS.map(ts => (
                <button
                  key={ts.id}
                  onClick={() => {
                    setSelectedTrapScenarioId(ts.id);
                    setUserFoundTraps({});
                    setRevealedItems({});
                    setTrapCompleted(false);
                  }}
                  className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    selectedTrapScenarioId === ts.id
                      ? 'bg-amber-500 text-slate-950 font-black shadow-md'
                      : 'bg-slate-800 text-slate-300 hover:text-white'
                  }`}
                >
                  {ts.title.split(':')[0]}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
            
            {/* Aviso Simulado */}
            <div className="p-5 rounded-2xl bg-slate-950 border border-amber-500/30 font-mono text-xs sm:text-sm text-slate-200 whitespace-pre-wrap leading-relaxed shadow-inner">
              {currentTrapScenario.listingText}
            </div>

            {/* Contador de Trampas */}
            <div className="flex items-center justify-between p-4 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-xs font-bold text-slate-300">
                Trampas detectadas: <strong className="text-amber-400">{detectedTrapsCount}</strong> de <strong>{currentTrapScenario.trapsTotal}</strong>
              </span>
              {detectedTrapsCount === currentTrapScenario.trapsTotal && (
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-black">
                  🎉 ¡Todas las trampas descubiertas! +70 XP
                </span>
              )}
            </div>

            {/* Tarjetas Interactivas de Vicios / Condiciones */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentTrapScenario.items.map((item) => {
                const isSelected = !!userFoundTraps[item.id];
                const isRevealed = !!revealedItems[item.id];

                return (
                  <div
                    key={item.id}
                    onClick={() => handleToggleFoundTrap(item)}
                    className={`p-5 rounded-2xl border transition-all cursor-pointer ${
                      isRevealed
                        ? item.isTrap
                          ? 'bg-red-950/40 border-red-500/60 shadow-lg'
                          : 'bg-slate-950 border-slate-800'
                        : 'bg-slate-950 border-slate-800 hover:border-amber-500/50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                          item.severity === 'Crítica'
                            ? 'bg-red-500/20 text-red-300 border border-red-500/40'
                            : 'bg-slate-800 text-slate-400'
                        }`}>
                          {item.severity}
                        </span>
                        <h4 className="text-sm font-extrabold text-white mt-1">
                          {item.title}
                        </h4>
                      </div>

                      <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                        isRevealed
                          ? item.isTrap ? 'bg-red-500 text-white' : 'bg-slate-700 text-slate-400'
                          : 'bg-slate-800 text-slate-400'
                      }`}>
                        {isRevealed ? (item.isTrap ? '⚠️' : '✓') : '?'}
                      </div>
                    </div>

                    <p className="text-xs text-slate-400 mt-2 italic">
                      "{item.clueText}"
                    </p>

                    {isRevealed && (
                      <div className="mt-3 pt-3 border-t border-slate-800/80 text-xs space-y-1">
                        <p className={item.isTrap ? 'text-red-300 leading-relaxed' : 'text-slate-300 leading-relaxed'}>
                          {item.explanation}
                        </p>
                        <p className="text-amber-300/90 font-mono text-[11px] pt-1">
                          ⚖️ {item.legalArticle}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      )}

      {/* ============================================================= */}
      {/* ARTEFACTO 6: GENERADOR GUIADO DE CONTRATOS (CLÁUSULA POR CLÁUSULA) */}
      {/* ============================================================= */}
      {activeTab === 'guideddocs' && (
        <div className="space-y-6">
          
          {/* Selector de Contrato */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm dark:shadow-xl">
            <div>
              <span className="text-xs font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider flex items-center gap-1.5 mb-1">
                <FileSignature className="w-4 h-4" />
                Estudio Anatómico de Contratos Inmobiliarios
              </span>
              <h3 className="text-lg font-black text-slate-900 dark:text-white">
                Aprende Contratos Cláusula por Cláusula
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Haz clic en cada cláusula para entender qué significa jurídicamente y cómo blinda al corredor.
              </p>
            </div>

            <div className="flex items-center gap-2">
              {GUIDED_DOCUMENTS.map(gd => (
                <button
                  key={gd.id}
                  onClick={() => {
                    setSelectedDocId(gd.id);
                    setSelectedClauseNumber(gd.clauses[0].clauseNumber);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    selectedDocId === gd.id
                      ? 'bg-rose-600 text-white shadow-sm font-bold ring-2 ring-rose-500/30'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {gd.category}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Lista de Cláusulas (Sidebar Izquierdo) */}
            <div className="lg:col-span-5 bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm dark:shadow-xl space-y-3">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-2">
                Cláusulas del Contrato:
              </span>
              {currentGuidedDoc.clauses.map(clause => {
                const isSelected = selectedClauseNumber === clause.clauseNumber;
                return (
                  <button
                    key={clause.clauseNumber}
                    onClick={() => setSelectedClauseNumber(clause.clauseNumber)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-rose-50/90 dark:bg-rose-950/60 border-rose-500 text-slate-900 dark:text-white shadow-sm ring-2 ring-rose-500/30'
                        : 'bg-slate-50 dark:bg-slate-950/80 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                        isSelected
                          ? 'bg-rose-600 text-white'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}>
                        {clause.clauseNumber}
                      </span>
                      <h4 className={`text-xs font-extrabold line-clamp-1 ${
                        isSelected
                          ? 'text-rose-950 dark:text-white'
                          : 'text-slate-900 dark:text-white'
                      }`}>
                        {clause.title}
                      </h4>
                    </div>
                    <p className={`text-[11px] line-clamp-2 leading-relaxed pl-8 font-medium ${
                      isSelected
                        ? 'text-rose-900/90 dark:text-rose-200/90'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}>
                      {clause.plainExplanation}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Análisis Pedagógico de la Cláusula Seleccionada (Panel Derecho) */}
            <div className="lg:col-span-7 bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm dark:shadow-2xl space-y-6">
              
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-rose-50 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-500/40 text-xs font-black uppercase">
                    Cláusula {activeClause.clauseNumber}
                  </span>
                  <h4 className="text-base font-extrabold text-slate-900 dark:text-white">
                    {activeClause.title}
                  </h4>
                </div>
                <button
                  onClick={() => handleCopyDoc(activeClause.contractText, `clause-${activeClause.clauseNumber}`)}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-rose-600 hover:text-white dark:bg-slate-800 dark:hover:bg-rose-600 text-slate-700 dark:text-slate-300 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer border border-slate-200 dark:border-slate-700 shadow-xs"
                >
                  {copiedId === `clause-${activeClause.clauseNumber}` ? (
                    <>
                      <Check className="w-3.5 h-3.5 stroke-[3] text-emerald-600 dark:text-emerald-400" />
                      <span className="text-emerald-700 dark:text-emerald-300 font-bold">¡Copiada!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copiar Cláusula</span>
                    </>
                  )}
                </button>
              </div>

              {/* Texto Contractual Solemne */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-xs text-slate-900 dark:text-slate-200 leading-relaxed shadow-xs select-text">
                {activeClause.contractText}
              </div>

              {/* 4 Dimensiones Pedagógicas */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* 1. En Lenguaje Simple */}
                <div className="p-4 rounded-2xl bg-emerald-50/80 dark:bg-slate-950 border border-emerald-200 dark:border-slate-800 space-y-1.5 shadow-xs">
                  <span className="text-xs font-bold text-emerald-800 dark:text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Lightbulb className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    En Lenguaje Simple:
                  </span>
                  <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
                    {activeClause.plainExplanation}
                  </p>
                </div>

                {/* 2. Por Qué es Crucial */}
                <div className="p-4 rounded-2xl bg-teal-50/80 dark:bg-slate-950 border border-teal-200 dark:border-slate-800 space-y-1.5 shadow-xs">
                  <span className="text-xs font-bold text-teal-800 dark:text-teal-400 uppercase tracking-wider flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                    Por Qué es Crucial:
                  </span>
                  <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
                    {activeClause.whyCrucial}
                  </p>
                </div>

                {/* 3. Error de Novatos (High Contrast in Light and Dark Mode) */}
                <div className="p-4 rounded-2xl bg-rose-50/80 dark:bg-slate-950 border border-rose-200 dark:border-slate-800 space-y-1.5 shadow-xs">
                  <span className="text-xs font-bold text-rose-800 dark:text-red-400 uppercase tracking-wider flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-red-400" />
                    Error de Novatos:
                  </span>
                  <p className="text-xs text-rose-950 dark:text-red-200 font-semibold leading-relaxed">
                    {activeClause.rookieMistake}
                  </p>
                </div>

                {/* 4. Fundamento Jurídico (High Contrast in Light and Dark Mode) */}
                <div className="p-4 rounded-2xl bg-indigo-50/80 dark:bg-slate-950 border border-indigo-200 dark:border-slate-800 space-y-1.5 shadow-xs">
                  <span className="text-xs font-bold text-indigo-800 dark:text-indigo-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Scale className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    Fundamento Jurídico:
                  </span>
                  <p className="text-xs text-indigo-950 dark:text-indigo-200 font-semibold leading-relaxed">
                    {activeClause.legalAnchor}
                  </p>
                </div>

              </div>

            </div>

          </div>
        </div>
      )}

      {/* ============================================================= */}
      {/* ARTEFACTO 7: ROMPECABEZAS JURÍDICO & OPERATIVO (MÓDULO 1) */}
      {/* ============================================================= */}
      {activeTab === 'puzzle' && (
        <ModulePuzzleArtifact onEarnXP={onEarnXP} />
      )}

    </div>
  );
};

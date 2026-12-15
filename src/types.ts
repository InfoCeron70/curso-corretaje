export type TabType = 
  | 'academy' 
  | 'toctoc'
  | 'situaciones'
  | 'artifacts'
  | 'whatsappagent'
  | 'pdfagent'
  | 'career'
  | 'coldcalling'
  | 'showings'
  | 'pitchdeck'
  | 'mortgage'
  | 'titleaudit'
  | 'contracts'
  | 'crmpipeline'
  | 'rentalsmls'
  | 'taxhub'
  | 'investment'
  | 'urbancip'
  | 'auctions'
  | 'masterplan'
  | 'finaldegree'
  | 'speedquiz' 
  | 'flashcards' 
  | 'roleplay' 
  | 'legal' 
  | 'marketing' 
  | 'calculators' 
  | 'manual' 
  | 'exam';

export interface WhatsAppStepItem {
  phase: string;
  title: string;
  description: string;
  timing: string;
  isCritical: boolean;
  actionScript?: string;
}

export interface WhatsAppDocumentItem {
  id: string;
  category: 'CBR' | 'Municipalidad' | 'SII & Tesorería' | 'Propietario' | 'Postulante / Comprador' | 'Notarial';
  name: string;
  description: string;
  validity: string;
  whereToGet: string;
  required: boolean;
  checked?: boolean;
}

export interface WhatsAppMessageTemplate {
  id: string;
  target: 'Colega de Red (WhatsApp)' | 'Propietario / Dueño' | 'Cliente Interesado';
  title: string;
  description: string;
  messageText: string;
}

export interface WhatsAppRiskItem {
  level: 'alta' | 'media' | 'baja';
  title: string;
  detail: string;
  solution: string;
}

export interface WhatsAppRiskScanResult {
  securityScore: number; // 0 to 100
  verdict: 'Seguro para Canje' | 'Riesgo Moderado' | 'Alto Riesgo de Bypass o Problema Legal';
  risks: WhatsAppRiskItem[];
}

export interface WhatsAppCommissionCalc {
  extractedValue: number;
  currency: 'UF' | 'CLP';
  operation: 'Venta' | 'Arriendo';
  captadorPct: number;
  colocadorPct: number;
  fullPct: number;
}

export interface WhatsAppCaseAnalysis {
  operationType: 'Venta' | 'Arriendo' | 'Canje Inmobiliario' | 'Herencia / Sucesión' | 'Terreno / Parcela' | 'Comercial / Oficina';
  summary: string;
  urgencyLevel: 'Normal' | 'Alta' | 'Crítica';
  estimatedPriceInsight?: string;
  firstActionSteps: WhatsAppStepItem[];
  requiredDocuments: WhatsAppDocumentItem[];
  whatsAppTemplates: WhatsAppMessageTemplate[];
  redFlags: string[];
  goldenRule: string;
  commissionProtectionStrategy: string;
  commissionCalc?: WhatsAppCommissionCalc;
  blindListingCopy?: string;
  riskScan?: WhatsAppRiskScanResult;
  canjeContractTemplate?: string;
}

export interface WhatsAppChatMessage {
  id: string;
  sender: 'user' | 'agent';
  text: string;
  timestamp: string;
  tips?: string[];
}

export interface PdfChatMessage {
  id: string;
  sender: 'user' | 'agent';
  text: string;
  timestamp: string;
  citation?: {
    moduleOrSection?: string;
    lawOrArticle?: string;
    pageEstimate?: string;
  };
  didacticTips?: string[];
}

export interface ManualDocument {
  id: string;
  name: string;
  sizeFormatted: string;
  uploadedAt: string;
  isActive: boolean;
  base64?: string;
  type: 'preloaded' | 'user-pdf' | 'user-text';
  description?: string;
  pageEstimate?: string;
}

export interface PdfGeneratedQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  sourceManualRef: string;
  practicalTip: string;
  difficulty: 'Básico' | 'Intermedio' | 'Avanzado';
  didacticAnswer?: string;
  legalBasis?: string;
}

export interface Flashcard {
  id: string;
  moduleId: string;
  moduleNumber: number;
  category: string;
  question: string;
  answer: string;
  keyConcept: string;
  articleOrLaw?: string;
  difficulty: 'Básico' | 'Intermedio' | 'Avanzado';
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonCaseStudy {
  title: string;
  scenario: string;
  errorCometido: string;
  solucionProfesional: string;
  leccionClave: string;
}

export interface UsefulScript {
  id: string;
  title: string;
  situation: string;
  script: string;
  tips: string[];
}

export interface TopicFeedbackQuestion {
  id: string;
  prompt: string;
  rubricCriteria: string[];
  sampleModelAnswer: string;
  expertTips: string;
}

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  durationMinutes: number;
  description: string;
  summaryKeyPoints: string[];
  contentSections: {
    heading: string;
    body: string;
    highlight?: string;
    bulletPoints?: string[];
  }[];
  scripts?: UsefulScript[];
  caseStudy?: LessonCaseStudy;
  quiz?: QuizQuestion[];
  practicalFeedback?: TopicFeedbackQuestion[];
}

export interface Module {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  badge: string;
  color: string;
  iconName: string;
  description: string;
  lessons: Lesson[];
}

export interface LegalDocumentTemplate {
  id: string;
  title: string;
  category: 'captacion' | 'compraventa' | 'arriendo' | 'cierre';
  description: string;
  keyClauses: string[];
  defaultContent: string;
  placeholders: {
    key: string;
    label: string;
    defaultValue: string;
    type: 'text' | 'number' | 'date';
  }[];
}

export interface DueDiligenceItem {
  id: string;
  category: string;
  documentName: string;
  entity: string;
  validityTime: string;
  criticality: 'alta' | 'media' | 'baja';
  whyItMatters: string;
  completed: boolean;
  notes: string;
}

export type PropertyType = 'casa' | 'departamento' | 'herencia' | 'terreno';

export interface PropertyFolder {
  id: string;
  userId: string;
  propertyName: string;
  propertyType: PropertyType;
  address: string;
  comuna: string;
  siiRole: string; // Ej: 1245-12
  priceUF: number;
  ownerName: string;
  ownerRut: string;
  ownerPhone: string;
  status: 'captacion' | 'en_estudio' | 'promesada' | 'escriturada' | 'archivada';
  checkedDocs: Record<string, boolean>; // docId -> boolean
  docNotes: Record<string, string>;
  createdAt: string;
  updatedAt: string;
}

export interface SavedLegalDocument {
  id: string;
  userId: string;
  propertyFolderId?: string;
  templateId: string;
  templateTitle: string;
  category: 'captacion' | 'compraventa' | 'arriendo' | 'cierre';
  customTitle: string;
  formValues: Record<string, string>;
  renderedContent: string;
  clientName?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ObjectionScenario {
  id: string;
  title: string;
  clientType: string;
  difficulty: 'Principiante' | 'Intermedio' | 'Avanzado';
  objectionText: string;
  context: string;
  suggestedScript: string;
  keyTactics: string[];
}

export interface CertificateInfo {
  studentName: string;
  date: string;
  score: number;
  code: string;
}

export interface EvaluationRecord {
  id: string;
  type: 'lesson_quiz' | 'speed_quiz' | 'final_exam' | 'degree_exam' | 'roleplay';
  title: string;
  moduleId?: string;
  lessonId?: string;
  score: number; // 0-100 percentage
  maxScore?: number;
  passed: boolean;
  details?: string;
  date: string;
}

export interface UserProgress {
  completedLessons: string[];
  lastVisitedModuleId?: string;
  lastVisitedLessonId?: string;
  lastVisitedTab?: TabType;
  lastVisitedAt?: string;
  lastLessonByModule?: Record<string, string>;
  quizScores?: Record<string, number>;
  simulationScores?: Record<string, number>;
  evaluationsHistory?: EvaluationRecord[];
  completedQuizzes?: Record<string, number>;
  examScore?: number | null;
  examPassed: boolean;
  studentName?: string;
  certificateId?: string | null;
  completedAt?: string | null;
}

export interface GlossaryTerm {
  term: string;
  category: 'Captación' | 'Legal' | 'Financiero' | 'Marketing';
  definition: string;
  practicalExample: string;
}

export interface NemotecnicCard {
  id: string;
  category: 'Plazos Legales' | 'Fórmulas Financieras' | 'Gravámenes & CBR' | 'Tributación & Franquicias' | 'Aranceles & Honorarios';
  concept: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  articleOrRule: string;
  badge: string;
}

export interface SpeedQuizLeaderboardEntry {
  id: string;
  userId: string;
  userName: string;
  userPhoto?: string | null;
  score: number;
  totalCards: number;
  scorePercentage: number;
  bestStreak: number;
  mode: 'timetrial' | 'practice';
  timeSpentSeconds: number;
  badgeTitle: string;
  createdAt: string;
}

// 1. COLD CALLING GYM
export interface ColdCallChoice {
  id: string;
  text: string;
  response: string;
  rapportScoreDelta: number; // e.g. +25 or -20
  feedback: string;
  tacticUsed: string;
  nextStepId?: string | 'SUCCESS_CLOSE' | 'CALL_FAILED';
}

export interface ColdCallStep {
  id: string;
  ownerStatement: string;
  ownerMood: 'skeptical' | 'angry' | 'curious' | 'receptive' | 'defensive';
  audioNote?: string;
  choices: ColdCallChoice[];
}

export interface ColdCallScenario {
  id: string;
  title: string;
  portalSource: 'Portalinmobiliario' | 'Yapo.cl' | 'MercadoLibre' | 'Cartel en Calle' | 'Referido';
  ownerName: string;
  ownerProfile: string;
  propertySummary: string;
  propertyPriceUF: number;
  comuna: string;
  difficulty: 'Novato' | 'Intermedio' | 'Avanzado';
  targetGoal: string;
  initialStepId: string;
  steps: Record<string, ColdCallStep>;
  successBonusXP: number;
}

// 2. SHOWINGS TRAINER
export interface ShowingChoice {
  id: string;
  text: string;
  buyerFeedback: string;
  interestScoreDelta: number;
  tacticExplanation: string;
  isBestPractice: boolean;
}

export interface ShowingZoneItem {
  id: string;
  zoneName: 'Acceso y Hall' | 'Living-Comedor y Terraza' | 'Cocina y Logia' | 'Dormitorio Principal' | 'Entorno y Áreas Comunes';
  propertyFeature: string;
  buyerQuestion: string;
  buyerPersonality: 'Analítico' | 'Emocional' | 'Regateador' | 'Inversionista';
  choices: ShowingChoice[];
}

export interface ShowingScenario {
  id: string;
  title: string;
  propertyType: 'Departamento DFL-2' | 'Casa en Condominio' | 'Penthouse Exclusivo' | 'Depto Inversión 1D1B';
  comuna: string;
  priceUF: number;
  commonExpensesCLP: number;
  orientation: 'Nor-Oriente' | 'Poniente' | 'Sur' | 'Oriente';
  clientProfile: string;
  zones: ShowingZoneItem[];
}

// 3. LISTING PITCH DECK
export interface ComparableProperty {
  id: string;
  title: string;
  address: string;
  priceUF: number;
  areaM2: number;
  pricePerM2UF: number;
  daysOnMarket: number;
  status: 'Vendido' | 'En Venta' | 'Quemada (Sobreprecio)';
  similarityPct: number;
}

export interface PitchDeckConfig {
  propertyName: string;
  address: string;
  comuna: string;
  ownerName: string;
  suggestedPriceUF: number;
  ownerDreamPriceUF: number;
  marketPricePerM2: number;
  areaM2: number;
  commissionPct: number;
  comparables: ComparableProperty[];
  exclusiveDays: number;
}

// 4. MORTGAGE & CLOSING STUDIO
export interface MortgageInput {
  propertyValueUF: number;
  ufValueCLP: number;
  piePercent: number; // e.g. 10%, 20%
  termYears: number; // 20, 25, 30
  annualInterestRate: number; // e.g. 4.8%
  rateType: 'fija' | 'mixta' | 'variable';
  hasDFL2: boolean;
  hasFOGAES: boolean;
  applicantIncomeCLP: number;
  coBorrowerIncomeCLP?: number;
}

export interface OperationalCostBreakdown {
  tasacionUF: number;
  tasacionCLP: number;
  estudioTitulosUF: number;
  estudioTitulosCLP: number;
  borradorEscrituraUF: number;
  borradorEscrituraCLP: number;
  impuestoTimbresUF: number;
  impuestoTimbresCLP: number;
  timbresRateDesc: string;
  conservadorCBRUF: number;
  conservadorCBRCLP: number;
  gastosNotarialesCLP: number;
  totalOperacionalesUF: number;
  totalOperacionalesCLP: number;
}

// 5. MASTER PLAN & COMUNAS EXPLORER
export interface ComunaProfile {
  id: string;
  name: string;
  region: string;
  zoneType: 'Santiago Oriente' | 'Santiago Centro-Sur' | 'Santiago Norte & Periferia' | 'Santiago Poniente/Norte' | 'Regiones - Costa' | 'Regiones - Sur' | 'Regiones - Norte';
  avgPricePerM2UF: number;
  avgCapRateGross: number; // e.g. 5.2%
  rentalDemandIndex: 'Muy Alta' | 'Alta' | 'Media';
  appreciationTrend5Yr: string;
  topTypology: string;
  urbanPlanHighlights: string[];
  metroConnections: string[];
  idealInvestorProfile: string;
  keyRisks: string[];
}

// 6. CAREER MODE & DAILY MISSIONS
export type CareerTier = 'novato' | 'junior' | 'senior' | 'top_producer' | 'broker_owner';

export interface CareerRank {
  id: CareerTier;
  title: string;
  minXP: number;
  badgeIcon: string;
  color: string;
  privileges: string[];
}

export interface DailyMission {
  id: string;
  title: string;
  description: string;
  category: 'prospeccion' | 'legal' | 'financiero' | 'comercial' | 'certificacion';
  xpReward: number;
  targetTab: TabType;
  actionRequirement: string;
  completed: boolean;
}

export interface CareerAchievement {
  id: string;
  title: string;
  description: string;
  category: string;
  unlocked: boolean;
  unlockedAt?: string;
  iconName: string;
}

export interface CareerState {
  currentXP: number;
  tier: CareerTier;
  completedMissions: string[];
  achievements: string[];
  totalSimulationsDone: number;
  contractsGenerated: number;
  dealsClosed: number;
}

// 7. SITUACIONES INMOBILIARIAS & PLAYBOOK DE PASOS A SEGUIR
export type SituacionCategory = 
  | 'venta_bancaria' 
  | 'arriendo_estrategico' 
  | 'herencias_judicial' 
  | 'legal_cbr' 
  | 'especiales_terrenos';

export interface SituacionPaso {
  id: string;
  letter?: string;
  title: string;
  phase: 'Captación & Terreno' | 'Auditoría Legal & Documental' | 'Marketing & Entorno' | 'Negociación & Promesa' | 'Cierre Notarial & CBR';
  description: string;
  actionItems: string[];
  documentsRequired?: string[];
  proTip: string;
  warningAlert?: string;
}

export interface SituacionInmobiliaria {
  id: string;
  code: string; // e.g. "01", "02", "03"
  title: string;
  category: SituacionCategory;
  categoryLabel: string;
  operationType: 'Venta' | 'Arriendo' | 'Venta o Arriendo';
  badge: string;
  summary: string;
  keyObjective: string;
  difficulty: 'Fácil' | 'Media' | 'Avanzada' | 'Compleja / Crítica';
  timeEstimate: string;
  legalBase: string[];
  pasos: SituacionPaso[];
  examplePropertyPrice?: string;
  exampleContext?: string;
  recommendedClauseSample?: string;
  whatsappPitchTemplate?: string;
}

// -------------------------------------------------------------
// TocToc Property Portal & Database Interfaces
// -------------------------------------------------------------
export type TocTocPropertyType = 'casa' | 'departamento' | 'oficina' | 'terreno' | 'parcela' | 'local' | 'bodega' | 'todos';
export type TocTocOperationType = 'venta' | 'arriendo' | 'todos';

export interface TocTocProperty {
  id: string;
  code: string;
  title: string;
  propertyType: 'casa' | 'departamento' | 'oficina' | 'terreno' | 'parcela' | 'local';
  operation: 'venta' | 'arriendo';
  priceUF: number;
  priceCLP: number;
  pricePerM2UF: number;
  comuna: string;
  region: string;
  address: string;
  sector: string;
  usefulAreaM2: number;
  totalAreaM2: number;
  bedrooms: number;
  bathrooms: number;
  parkingSpots: number;
  storageUnits: number;
  commonExpensesCLP: number;
  estimatedTocTocValuationUF: number;
  cbrRoll?: string;
  capRatePercent: number; // Rentabilidad estimada anual
  estimatedDividendUF: number;
  yearBuilt: number;
  orientation?: string;
  imageUrl: string;
  galleryUrls?: string[];
  features: string[];
  description: string;
  status: 'Disponible' | 'Reservada' | 'Tasada';
  toctocUrl: string;
}

export interface TocTocFilter {
  operation: TocTocOperationType;
  propertyType: TocTocPropertyType;
  comuna: string;
  minPrice: number | null;
  maxPrice: number | null;
  bedrooms: number | null;
  bathrooms: number | null;
  searchQuery: string;
  sortBy: 'price_asc' | 'price_desc' | 'm2_desc' | 'cap_rate_desc' | 'recent';
}

export interface TocTocValuationQuery {
  comuna: string;
  address: string;
  propertyType: 'casa' | 'departamento' | 'oficina' | 'terreno';
  operation: 'venta' | 'arriendo';
  usefulM2: number;
  totalM2: number;
  bedrooms: number;
  bathrooms: number;
  parkingSpots: number;
  storageUnits: number;
  yearBuilt: number;
  condition: 'nuevo' | 'excelente' | 'bueno' | 'regular' | 'remodelar';
}

export interface TocTocValuationResult {
  estimatedValueUF: number;
  estimatedValueCLP: number;
  rangeMinUF: number;
  rangeMaxUF: number;
  avgPricePerM2UF: number;
  suggestedMonthlyRentCLP: number;
  estimatedCapRate: number;
  estimatedMonthlyDividendCLP: number;
  estimatedBrokerCommissionCLP: number;
  liquidityScore: number; // 1 to 10
  daysOnMarketEstimate: number;
  cbrTransactionBenchmark: string;
  summary: string;
  recommendations: string[];
  comparables: TocTocProperty[];
}




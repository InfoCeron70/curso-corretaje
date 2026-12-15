import React, { useState } from 'react';
import { 
  Scale, 
  FileText, 
  CheckSquare, 
  ShieldCheck, 
  AlertTriangle, 
  Copy, 
  Check, 
  Printer, 
  Download, 
  Info,
  Layers,
  Sparkles,
  FolderCheck,
  UserCheck,
  GitMerge,
  Gavel,
  Handshake,
  Key
} from 'lucide-react';
import { LEGAL_TEMPLATES, DUE_DILIGENCE_CHECKLIST } from '../data/legalTemplates';
import { LegalDocumentTemplate, DueDiligenceItem } from '../types';
import { LegalContractsCenter } from './LegalContractsCenter';
import { LegalDossierAuditor } from './LegalDossierAuditor';
import { PropertyDossierManager } from './PropertyDossierManager';
import { TenantRiskScorer } from './TenantRiskScorer';
import { ClosingRoadmap } from './ClosingRoadmap';
import { LeaseSettlementGenerator } from './LeaseSettlementGenerator';
import { RentEvictionMonitorSimulator } from './RentEvictionMonitorSimulator';
import { TitleStudySimulator } from './TitleStudySimulator';
import { OfferClosingNegotiator } from './OfferClosingNegotiator';
import { PropertyHandoverInventory } from './PropertyHandoverInventory';

export const LegalHub: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'property_folders' | 'title_study_sim' | 'offer_negotiator' | 'handover_inventory' | 'dossier' | 'contracts' | 'eviction_monitor' | 'lease_settlement' | 'tenant_risk' | 'roadmap' | 'checklist' | 'guide'>('property_folders');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'titulos' | 'contratos' | 'arriendos'>('all');
  const [checklist, setChecklist] = useState<DueDiligenceItem[]>(DUE_DILIGENCE_CHECKLIST);

  const handleToggleChecklistItem = (id: string) => {
    setChecklist(prev => prev.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  // Due Diligence Risk Score calculation
  const totalItems = checklist.length;
  const completedItems = checklist.filter(i => i.completed).length;
  const highCriticalityCompleted = checklist.filter(i => i.criticality === 'alta' && i.completed).length;
  const highCriticalityTotal = checklist.filter(i => i.criticality === 'alta').length;
  const healthPct = Math.round((completedItems / totalItems) * 100);

  const toolsList = [
    // Category 1: Títulos & Operaciones
    {
      id: 'property_folders' as const,
      category: 'titulos',
      title: 'Carpetas de Títulos (Firestore)',
      shortTitle: 'Carpetas & Captaciones',
      badge: 'Nube / Local',
      icon: FolderCheck,
      color: 'amber'
    },
    {
      id: 'title_study_sim' as const,
      category: 'titulos',
      title: 'Simulador Estudio de Títulos CBR',
      shortTitle: 'Estudio Títulos CBR',
      badge: 'Interactivo',
      icon: Scale,
      color: 'indigo'
    },
    {
      id: 'offer_negotiator' as const,
      category: 'titulos',
      title: 'Ofertas, Arras & Contraofertas',
      shortTitle: 'Ofertas & Arras',
      badge: 'Negociación',
      icon: Handshake,
      color: 'emerald'
    },
    {
      id: 'handover_inventory' as const,
      category: 'titulos',
      title: 'Actas de Entrega & Check-in / Out',
      shortTitle: 'Actas de Entrega',
      badge: 'M6 Entrega',
      icon: Key,
      color: 'blue'
    },
    // Category 2: Contratos & Auditoría
    {
      id: 'contracts' as const,
      category: 'contratos',
      title: 'Generador de Contratos & Mandatos',
      shortTitle: 'Contratos & Minutas',
      badge: 'Minutas Legales',
      icon: FileText,
      color: 'emerald'
    },
    {
      id: 'dossier' as const,
      category: 'contratos',
      title: 'Auditor de Carpeta Legal (10 Años)',
      shortTitle: 'Auditor 10 Años',
      badge: 'Due Diligence',
      icon: FolderCheck,
      color: 'blue'
    },
    {
      id: 'checklist' as const,
      category: 'contratos',
      title: `Due Diligence Checklist (${completedItems}/${totalItems})`,
      shortTitle: 'Checklist Legal',
      badge: `${healthPct}% Completado`,
      icon: CheckSquare,
      color: 'cyan'
    },
    {
      id: 'guide' as const,
      category: 'contratos',
      title: 'Guía de Vicios Ocultos & Riesgos',
      shortTitle: 'Vicios Ocultos',
      badge: 'Prevención',
      icon: ShieldCheck,
      color: 'rose'
    },
    // Category 3: Arriendos & Juicios
    {
      id: 'eviction_monitor' as const,
      category: 'arriendos',
      title: 'Juicio Devuélveme Mi Casa',
      shortTitle: 'Ley 21.461 Juicios',
      badge: 'Ley 21.461',
      icon: Gavel,
      color: 'rose'
    },
    {
      id: 'tenant_risk' as const,
      category: 'arriendos',
      title: 'Scoring Arrendatarios & Riesgo',
      shortTitle: 'Scoring Arriendo',
      badge: 'Evaluación',
      icon: UserCheck,
      color: 'amber'
    },
    {
      id: 'lease_settlement' as const,
      category: 'arriendos',
      title: 'Finiquito & Liquidación Garantía',
      shortTitle: 'Finiquito Arriendo',
      badge: 'M6 Garantías',
      icon: FileText,
      color: 'teal'
    },
    {
      id: 'roadmap' as const,
      category: 'arriendos',
      title: 'Ruta Crítica de Cierre (60 Días)',
      shortTitle: 'Ruta 60 Días',
      badge: 'Cronograma',
      icon: GitMerge,
      color: 'purple'
    }
  ];

  const filteredTools = selectedCategory === 'all' 
    ? toolsList 
    : toolsList.filter(t => t.category === selectedCategory);

  return (
    <div className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      
      {/* Header */}
      <div className="rounded-3xl bg-gradient-to-r from-blue-900/40 via-blue-900/20 to-slate-900 dark:from-blue-900/40 dark:via-slate-900 dark:to-slate-900 border border-blue-500/30 p-6 sm:p-8 relative overflow-hidden shadow-2xl">
        <div className="relative z-10 max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-700 dark:text-blue-400 text-xs font-bold uppercase">
            <Scale className="w-3.5 h-3.5" />
            Centro de Gestión Legal & Due Diligence Inmobiliario
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Contratos Inmobiliarios & Auditoría de Títulos
          </h1>
          <p className="text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
            Genera modelos de contratos blindados con campos editables en tiempo real, audita carpetas legales con el checklist de Due Diligence y previene vicios jurídicos antes de la firma.
          </p>
        </div>
      </div>

      {/* Categorized Filter Bar & Responsive Sub-Navigation Grid */}
      <div className="bg-slate-900/95 dark:bg-slate-900/95 border border-slate-800 p-3 sm:p-4 rounded-3xl space-y-3 shadow-xl">
        
        {/* Category Pills Filter */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/30 ring-1 ring-blue-400'
                  : 'bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700'
              }`}
            >
              🌟 Todas las Herramientas (12)
            </button>
            <button
              onClick={() => setSelectedCategory('titulos')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedCategory === 'titulos'
                  ? 'bg-amber-600 text-white shadow-md shadow-amber-500/30 ring-1 ring-amber-400'
                  : 'bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700'
              }`}
            >
              📁 Títulos & Operaciones (4)
            </button>
            <button
              onClick={() => setSelectedCategory('contratos')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedCategory === 'contratos'
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-500/30 ring-1 ring-emerald-400'
                  : 'bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700'
              }`}
            >
              📑 Contratos & Auditoría (4)
            </button>
            <button
              onClick={() => setSelectedCategory('arriendos')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedCategory === 'arriendos'
                  ? 'bg-rose-600 text-white shadow-md shadow-rose-500/30 ring-1 ring-rose-400'
                  : 'bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700'
              }`}
            >
              ⚖️ Arriendos & Juicios (4)
            </button>
          </div>

          <span className="text-[11px] text-slate-400 font-medium hidden sm:inline">
            Selecciona una herramienta para abrir su panel
          </span>
        </div>

        {/* 12 Tools Navigation Grid (Responsive & Completely Visible) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-2">
          {filteredTools.map((tool) => {
            const Icon = tool.icon;
            const isActive = activeSubTab === tool.id;
            return (
              <button
                key={tool.id}
                onClick={() => setActiveSubTab(tool.id)}
                className={`p-2.5 sm:p-3 rounded-2xl border text-left flex items-center justify-between gap-2.5 transition-all cursor-pointer group ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-blue-400 shadow-lg shadow-blue-500/25 ring-2 ring-blue-400/80 scale-[1.01]'
                    : 'bg-slate-950/80 border-slate-800/80 text-slate-300 hover:bg-slate-800/90 hover:text-white hover:border-slate-700'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                    isActive ? 'bg-white/20 text-white' : 'bg-slate-900 text-blue-400 group-hover:text-amber-400'
                  }`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-xs font-bold leading-tight truncate">
                      {tool.title}
                    </span>
                    <span className={`text-[10px] font-medium ${isActive ? 'text-blue-100' : 'text-slate-400'}`}>
                      {tool.badge}
                    </span>
                  </div>
                </div>

                <div className={`w-2 h-2 rounded-full shrink-0 ${
                  isActive ? 'bg-white animate-pulse' : 'bg-transparent group-hover:bg-slate-700'
                }`} />
              </button>
            );
          })}
        </div>

      </div>

      {/* VIEW: PROPERTY FOLDERS & DUE DILIGENCE (FIRESTORE) */}
      {activeSubTab === 'property_folders' && (
        <PropertyDossierManager />
      )}

      {/* VIEW: TITLE STUDY CASE SIMULATOR */}
      {activeSubTab === 'title_study_sim' && (
        <TitleStudySimulator />
      )}

      {/* VIEW: OFFER & NEGOTIATION CLOSING GENERATOR */}
      {activeSubTab === 'offer_negotiator' && (
        <OfferClosingNegotiator />
      )}

      {/* VIEW: PROPERTY HANDOVER INVENTORY & CHECK-IN / CHECK-OUT */}
      {activeSubTab === 'handover_inventory' && (
        <PropertyHandoverInventory />
      )}

      {/* VIEW: DOSSIER AUDITOR */}
      {activeSubTab === 'dossier' && (
        <LegalDossierAuditor />
      )}

      {/* VIEW: TENANT RISK SCORING */}
      {activeSubTab === 'tenant_risk' && (
        <TenantRiskScorer />
      )}

      {/* VIEW: ROADMAP */}
      {activeSubTab === 'roadmap' && (
        <ClosingRoadmap />
      )}

      {/* VIEW 1: CONTRACTS GENERATOR & EDITOR */}
      {activeSubTab === 'contracts' && (
        <LegalContractsCenter />
      )}

      {/* VIEW: LEASE SETTLEMENT & RECEPTION ACT (M6) */}
      {activeSubTab === 'lease_settlement' && (
        <LeaseSettlementGenerator />
      )}

      {/* VIEW: EVICTION MONITOR SIMULATOR (LEY 21.461) */}
      {activeSubTab === 'eviction_monitor' && (
        <RentEvictionMonitorSimulator />
      )}

      {/* VIEW 2: DUE DILIGENCE CHECKLIST */}
      {activeSubTab === 'checklist' && (
        <div className="space-y-6">
          
          {/* Health Summary Card */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl grid md:grid-cols-3 gap-6 items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Auditoría Legal Preventiva
              </span>
              <h3 className="text-xl font-extrabold text-white mt-0.5">
                Carpeta Legal del Inmueble
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Marca los documentos recopilados para medir el riesgo jurídico de la operación antes de firmar promesa.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-xs text-slate-400 block">Semáforo de Riesgo</span>
                <span className={`text-base font-bold ${
                  healthPct === 100 
                    ? 'text-emerald-400' 
                    : healthPct >= 65 
                    ? 'text-amber-400' 
                    : 'text-rose-400'
                }`}>
                  {healthPct === 100 ? '🟢 100% Blindado' : healthPct >= 65 ? '🟡 Riesgo Medio' : '🔴 Riesgo Crítico'}
                </span>
              </div>
              <div className="text-right">
                <span className="text-2xl font-black text-white">{healthPct}%</span>
                <span className="text-[10px] text-slate-400 block">Completitud</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 space-y-1">
              <div className="flex justify-between">
                <span>Críticos indispensables:</span>
                <span className="font-bold text-amber-400">{highCriticalityCompleted}/{highCriticalityTotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Total de documentos:</span>
                <span className="font-bold text-white">{completedItems}/{totalItems}</span>
              </div>
            </div>
          </div>

          {/* Checklist Items Table */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
            <div className="divide-y divide-slate-800">
              {checklist.map((item) => (
                <div 
                  key={item.id}
                  className={`p-4 sm:p-5 flex items-start gap-4 transition-colors ${
                    item.completed ? 'bg-emerald-950/10' : 'hover:bg-slate-800/30'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={item.completed}
                    onChange={() => handleToggleChecklistItem(item.id)}
                    className="w-5 h-5 rounded-md border-slate-700 bg-slate-950 text-blue-600 focus:ring-blue-500 mt-1 cursor-pointer"
                  />

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className={`text-sm font-bold ${item.completed ? 'text-emerald-300 line-through' : 'text-white'}`}>
                        {item.documentName}
                      </h4>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-slate-950 text-slate-400 border border-slate-800">
                          {item.category}
                        </span>
                        <span className={`text-[10px] uppercase font-extrabold px-2 py-0.5 rounded-full ${
                          item.criticality === 'alta' 
                            ? 'bg-rose-500/10 text-rose-400 border border-rose-500/30' 
                            : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                        }`}>
                          Prioridad {item.criticality}
                        </span>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-2 text-xs text-slate-400 pt-1">
                      <p><strong className="text-slate-300">Entidad Emisora:</strong> {item.entity}</p>
                      <p><strong className="text-slate-300">Vigencia Requerida:</strong> {item.validityTime}</p>
                    </div>

                    <p className="text-xs text-slate-300 pt-1">
                      <span className="text-amber-400 font-semibold">¿Por qué es indispensable?</span> {item.whyItMatters}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* VIEW 3: LEGAL HAZARDS & RISK CASES GUIDE */}
      {activeSubTab === 'guide' && (
        <div className="grid md:grid-cols-2 gap-6">
          
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-4 shadow-xl">
            <div className="flex items-center gap-2 text-rose-400">
              <AlertTriangle className="w-5 h-5" />
              <h3 className="font-bold text-base text-white">
                Riesgo 1: Posesiones Efectivas y Herencias Indivisas
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Cuando el dueño registral falleció, sus herederos NO pueden vender con una simple firma individual. Para vender válidamente se requiere:
            </p>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 flex items-start gap-2">
                <span className="font-bold text-blue-400">1.</span>
                <span>Resolución de Posesión Efectiva emitida por el Registro Civil o Tribunal competente.</span>
              </li>
              <li className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 flex items-start gap-2">
                <span className="font-bold text-blue-400">2.</span>
                <span>Inscripción de la Posesión Efectiva y la <strong>Inscripción Especial de Herencia</strong> en el Conservador de Bienes Raíces.</span>
              </li>
              <li className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 flex items-start gap-2">
                <span className="font-bold text-blue-400">3.</span>
                <span>Certificado de Pago o Exención del Impuesto a las Herencias emitido por el SII.</span>
              </li>
              <li className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 flex items-start gap-2">
                <span className="font-bold text-blue-400">4.</span>
                <span>Comparecencia del 100% de los comuneros/herederos para firmar la venta, o partición judicial previa.</span>
              </li>
            </ul>
          </div>

          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-4 shadow-xl">
            <div className="flex items-center gap-2 text-amber-400">
              <ShieldCheck className="w-5 h-5" />
              <h3 className="font-bold text-base text-white">
                Riesgo 2: Régimen Matrimonial y Bien Familiar
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              El estado civil del vendedor es uno de los mayores causantes de nulidades de escrituras en tribunales:
            </p>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                <strong className="text-amber-300 block mb-0.5">Sociedad Conyugal:</strong>
                El marido administra los bienes sociales, pero requiere la autorización expresa y específica de la mujer mediante comparecencia en la escritura o poder por escritura pública.
              </li>
              <li className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                <strong className="text-amber-300 block mb-0.5">Bien Familiar:</strong>
                Aun cuando estén casados en separación de bienes, si el inmueble sirve de residencia principal a la familia y está declarado como Bien Familiar en el CBR, se requiere la firma de ambos cónyuges.
              </li>
              <li className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                <strong className="text-amber-300 block mb-0.5">Solteros con cambios no inscritos:</strong>
                Verificar que la persona no haya contraído matrimonio posterior a la adquisición sin actualizar su cédula.
              </li>
            </ul>
          </div>

        </div>
      )}

    </div>
  );
};

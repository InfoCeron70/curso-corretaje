import React, { useState } from 'react';
import { 
  Gavel, 
  Scale, 
  AlertTriangle, 
  CheckCircle2, 
  ShieldCheck, 
  FileText, 
  Users, 
  Copy, 
  Check, 
  HelpCircle, 
  Coins, 
  ArrowRight,
  Sparkles,
  Search,
  BookOpen
} from 'lucide-react';

interface AuctionStage {
  id: number;
  name: string;
  category: string;
  summary: string;
  checklist: string[];
  risks: string[];
  legalArticle: string;
}

const AUCTION_STAGES: AuctionStage[] = [
  {
    id: 1,
    name: '1. Auditoría del Expediente & Bases de Remate',
    category: 'Juzgados Civiles',
    summary: 'Revisión minuciosa del expediente judicial en la Oficina Judicial Virtual (OJV) antes de postular con el cliente.',
    checklist: [
      'Verificar Certificado de Hipotecas y Gravámenes de 30 días emitido por el CBR.',
      'Revisar la liquidación del crédito bancario ejecutante y saldo insoluto.',
      'Constatar citación de acreedores hipotecarios de grado preferente o posterior.',
      'Verificar publicaciones obligatorias en el Diario Oficial o diario de circulación local (Art. 489 CPC).'
    ],
    risks: [
      'Inoponibilidad por falta de citación a otros acreedores hipotecarios.',
      'Nulidad procesal del remate por errores en las publicaciones obligatorias.'
    ],
    legalArticle: 'Artículos 488 y siguientes del Código de Procedimiento Civil (CPC)'
  },
  {
    id: 2,
    name: '2. Garantía de Postura (Vale Vista del 10%)',
    category: 'Garantía Financiera',
    summary: 'Estructuración y entrega del vale vista endosable o tomado a nombre del Tribunal para habilitar la postura.',
    checklist: [
      'Tomar Vale Vista bancario por el 10% del mínimo fijado en las bases de remate.',
      'Asegurar que el tomador y beneficiario cumplan las bases del Tribunal (presencial o telemático Zoom).',
      'Registrar poder judicial o mandato si el corredor actúa en representación del postor.'
    ],
    risks: [
      'Pérdida del 10% de garantía si el adjudicatario no consigna el saldo de precio en el plazo legal (generalmente 3 o 5 días).'
    ],
    legalArticle: 'Artículo 494 del Código de Procedimiento Civil'
  },
  {
    id: 3,
    name: '3. Adjudicación, Purga de Hipotecas & Acta de Remate',
    category: 'Efectos Registrales',
    summary: 'La firma del Acta de Remate vale como escritura pública provisional. Consecución de la Purga de Hipotecas (Art. 2428 CC).',
    checklist: [
      'Firmar Acta de Remate ante el Secretario del Tribunal el mismo día.',
      'Consignar el saldo restante del precio en la cuenta corriente del Tribunal.',
      'Solicitar al Juez la dictación de la Escritura Pública Definitiva de Remate.',
      'Requerir el Oficio de Purga y Alzamiento de todas las hipotecas y embargos al Conservador.'
    ],
    risks: [
      'Demoras en la suscripción de la escritura pública por el Juez en representación del ejecutado.',
      'Contribuciones adeudadas o gastos comunes impagos acumulados.'
    ],
    legalArticle: 'Artículo 2428 del Código Civil (Purga de la Hipoteca) y Art. 497 CPC'
  },
  {
    id: 4,
    name: '4. Entrega Material & Lanzamiento con Fuerza Pública',
    category: 'Posesión Material',
    summary: 'Procedimiento judicial para obtener la posesión efectiva del inmueble ocupado por el deudor o terceros.',
    checklist: [
      'Inscribir el dominio de la adjudicación en el Registro de Propiedad del CBR.',
      'Notificar requerimiento de entrega voluntaria con plazo de 10 a 15 días.',
      'Solicitar orden judicial de lanzamiento con auxilio de la fuerza pública en caso de negativa.',
      'Coordinar receptor judicial, cerrajero y personal de mudanza con Carabineros de Chile.'
    ],
    risks: [
      'Ocupantes con contratos de arriendo inscritos en el CBR previos a la hipoteca (oponibles al adjudicatario).',
      'Costos adicionales de receptor y bodegaje de enseres.'
    ],
    legalArticle: 'Artículo 553 del Código de Procedimiento Civil'
  }
];

export const JudicialAuctionsAndHereditaryStudio: React.FC<{ onEarnXP?: (xp: number, action: string) => void }> = ({ onEarnXP }) => {
  const [activeTab, setActiveTab] = useState<'auctions' | 'hereditary_rights'>('auctions');
  const [selectedStageIdx, setSelectedStageIdx] = useState<number>(0);
  const [copied, setCopied] = useState<boolean>(false);

  // Hereditary Rights State (Cesión de Derechos Hereditarios)
  const [estateTotalValueUF, setEstateTotalValueUF] = useState<number>(12000);
  const [numberOfHeirs, setNumberOfHeirs] = useState<number>(4);
  const [heirQuotaPercent, setHeirQuotaPercent] = useState<number>(25); // 25% quota
  const [liquidityDiscountPercent, setLiquidityDiscountPercent] = useState<number>(30); // 30% discount for illiquidity

  // Hereditary calculations
  const heirNominalValueUF = estateTotalValueUF * (heirQuotaPercent / 100);
  const hereditaryRightsPurchasePriceUF = heirNominalValueUF * (1 - (liquidityDiscountPercent / 100));
  const expectedInvestorGainUF = heirNominalValueUF - hereditaryRightsPurchasePriceUF;

  const currentStage = AUCTION_STAGES[selectedStageIdx];

  const handleCopyAuctionProtocol = () => {
    const text = `
=== PROTOCOLO DE REMATES JUDICIALES & PURGA DE HIPOTECAS (CHILE) ===
Fase: ${currentStage.name}
Normativa: ${currentStage.legalArticle}
• Resumen: ${currentStage.summary}
• Requisitos Clave:
${currentStage.checklist.map(c => `  - ${c}`).join('\n')}
• Riesgos a Mitigar:
${currentStage.risks.map(r => `  ! ${r}`).join('\n')}
=====================================================================
    `.trim();

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);

    if (onEarnXP) {
      onEarnXP(75, 'Consultó y exportó el Protocolo de Remates Judiciales Civiles');
    }
  };

  return (
    <div className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-amber-950 to-slate-900 border border-amber-500/30 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-bold uppercase tracking-wider">
              <Gavel className="w-3.5 h-3.5" />
              Derecho Procesal & Oportunidades Especiales
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Remates Judiciales & Cesión de Derechos Hereditarios
            </h1>
            <p className="text-slate-300 text-sm max-w-3xl leading-relaxed">
              Guía procesal para adjudicaciones en Juzgados Civiles, Purga de Hipotecas (Art. 2428 CC), lanzamiento con fuerza pública y estructuración de compras de derechos hereditarios indivisos.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 bg-slate-950/60 border border-amber-500/30 rounded-xl p-3">
            <Scale className="w-8 h-8 text-amber-400 shrink-0" />
            <div>
              <div className="text-[11px] text-slate-400 font-bold uppercase">Código Civil</div>
              <div className="text-sm font-black text-white">Art. 2428 & CPC</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-3">
        <button
          onClick={() => setActiveTab('auctions')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === 'auctions' 
              ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/30 font-black' 
              : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800'
          }`}
        >
          <Gavel className="w-4 h-4" />
          1. Protocolo Procesal de Remates Judiciales Civiles
        </button>

        <button
          onClick={() => setActiveTab('hereditary_rights')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === 'hereditary_rights' 
              ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/30 font-black' 
              : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800'
          }`}
        >
          <Users className="w-4 h-4" />
          2. Cesión de Derechos Hereditarios & Partición
        </button>
      </div>

      {/* TAB 1: JUDICIAL AUCTIONS PROTOCOL */}
      {activeTab === 'auctions' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Stage Selector (4 cols) */}
          <div className="lg:col-span-4 space-y-3">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-2">
              <div className="text-xs font-bold text-amber-400 uppercase tracking-wider pb-1">
                Fases del Juicio Ejecutivo
              </div>

              {AUCTION_STAGES.map((st, idx) => {
                const isSelected = idx === selectedStageIdx;
                return (
                  <button
                    key={st.id}
                    onClick={() => setSelectedStageIdx(idx)}
                    className={`w-full p-3 rounded-xl text-left border transition-all cursor-pointer flex items-center justify-between ${
                      isSelected 
                        ? 'bg-amber-950/70 border-amber-400 text-white shadow-md' 
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-black">{st.name}</div>
                      <div className="text-[10px] text-slate-400">{st.category}</div>
                    </div>
                    {isSelected && <span className="text-amber-400 font-bold text-xs">●</span>}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Detailed Stage Workspace (8 cols) */}
          <div className="lg:col-span-8 space-y-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5 shadow-xl">
              
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <h3 className="text-sm font-black text-white">{currentStage.name}</h3>
                  <p className="text-[11px] text-amber-400 font-mono mt-0.5">{currentStage.legalArticle}</p>
                </div>
                <button
                  onClick={handleCopyAuctionProtocol}
                  className="px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500 hover:text-slate-950 text-amber-300 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? '¡Copiado!' : 'Copiar Protocolo'}
                </button>
              </div>

              <p className="text-xs text-slate-200 leading-relaxed bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                {currentStage.summary}
              </p>

              {/* Checklist */}
              <div className="space-y-2">
                <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  Checklist Obligatorio del Corredor / Asesor:
                </div>
                <div className="space-y-1.5">
                  {currentStage.checklist.map((item, i) => (
                    <div key={i} className="flex items-start gap-2 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800 text-xs text-slate-300">
                      <span className="text-emerald-400 font-bold mt-0.5">✓</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Risks */}
              <div className="space-y-2">
                <div className="text-xs font-bold text-rose-400 uppercase tracking-wider flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4" />
                  Riesgos Críticos & Blindaje Jurídico:
                </div>
                <div className="space-y-1.5">
                  {currentStage.risks.map((risk, i) => (
                    <div key={i} className="flex items-start gap-2 bg-rose-950/20 p-2.5 rounded-lg border border-rose-500/30 text-xs text-rose-200">
                      <span className="text-rose-400 font-bold mt-0.5">⚠️</span>
                      <span>{risk}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>
      )}

      {/* TAB 2: HEREDITARY RIGHTS & PARTITION */}
      {activeTab === 'hereditary_rights' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-xl">
          <div className="flex items-center gap-3 border-b border-slate-800 pb-3">
            <Users className="w-6 h-6 text-amber-400" />
            <div>
              <h3 className="text-sm font-black text-white">Cesión de Derechos Hereditarios (Art. 1909 Código Civil)</h3>
              <p className="text-xs text-slate-400">Estructuración de compraventa de cuotas hereditarias indivisas y negociación de juicio de partición</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs">
            
            {/* Inputs (5 cols) */}
            <div className="lg:col-span-5 space-y-3">
              <div>
                <label className="block text-slate-300 font-bold mb-1">Valor Total Comercial de la Masa Hereditaria (UF):</label>
                <input
                  type="number"
                  value={estateTotalValueUF}
                  onChange={(e) => setEstateTotalValueUF(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono font-bold"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-bold mb-1">% de Cuota Hereditaria a Comprar:</label>
                <input
                  type="number"
                  value={heirQuotaPercent}
                  onChange={(e) => setHeirQuotaPercent(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono font-bold"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-bold mb-1">Descuento por Iliquidez & Juicio Partición (%):</label>
                <input
                  type="number"
                  value={liquidityDiscountPercent}
                  onChange={(e) => setLiquidityDiscountPercent(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-amber-300 font-mono font-bold"
                />
                <span className="text-[10px] text-slate-500">
                  Generalmente entre 25% y 40% por el costo del Juez Árbitro Partidor (Art. 1325 CC).
                </span>
              </div>
            </div>

            {/* Calculations (7 cols) */}
            <div className="lg:col-span-7 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                  <div className="text-[10px] uppercase font-bold text-slate-400">Valor Nominal de la Cuota</div>
                  <div className="text-xl font-black text-white font-mono mt-1">
                    UF {Math.round(heirNominalValueUF).toLocaleString('es-CL')}
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">{heirQuotaPercent}% de la masa hereditaria</div>
                </div>

                <div className="bg-slate-950 p-4 rounded-xl border border-amber-500/40">
                  <div className="text-[10px] uppercase font-bold text-amber-400">Precio Sugerido de Compra</div>
                  <div className="text-xl font-black text-amber-300 font-mono mt-1">
                    UF {Math.round(hereditaryRightsPurchasePriceUF).toLocaleString('es-CL')}
                  </div>
                  <div className="text-[10px] text-emerald-400 mt-0.5">Margen esperado: UF {Math.round(expectedInvestorGainUF).toLocaleString('es-CL')}</div>
                </div>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 text-slate-300 text-[11px] leading-relaxed">
                <div className="font-bold text-amber-400 uppercase text-[10px]">Requisitos de Validez Notarial y Registral:</div>
                <ul className="space-y-1">
                  <li>• <strong>Escritura Pública Obligatoria:</strong> La cesión de derechos hereditarios se debe otorgar solemnemente por escritura pública (Art. 1909 CC).</li>
                  <li>• <strong>Inscripción en el CBR:</strong> Si hay inmuebles en la masa hereditaria, se inscribe en el Registro de Propiedad al margen de la Inscripción Especial de Herencia.</li>
                  <li>• <strong>Legitimación Activa:</strong> El comprador se subroga en todos los derechos del heredero para provocar la partición judicial o adjudicarse el inmueble total.</li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

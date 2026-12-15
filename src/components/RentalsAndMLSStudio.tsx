import React, { useState } from 'react';
import { 
  Building, 
  Users, 
  Percent, 
  ShieldCheck, 
  Calculator, 
  Share2, 
  FileText, 
  Copy, 
  Check, 
  AlertTriangle, 
  TrendingUp, 
  CheckCircle2, 
  DollarSign, 
  Plus, 
  MapPin, 
  FileCheck,
  Send,
  Award
} from 'lucide-react';

interface MLSListing {
  id: string;
  title: string;
  propertyType: string;
  comuna: string;
  priceUF: number;
  commissionSplit: string; // e.g. "50% / 50% (1% cada corredor)"
  brokerName: string;
  brokerCompany: string;
  brokerPhone: string;
  status: 'Disponible' | 'En Canje' | 'Reservado';
  description: string;
}

const INITIAL_MLS_LISTINGS: MLSListing[] = [
  {
    id: 'mls-1',
    title: 'Depto 3D2B Vista Despejada Manquehue',
    propertyType: 'Departamento (92 m²)',
    comuna: 'Las Condes',
    priceUF: 8900,
    commissionSplit: '50% / 50% (1% + IVA cada parte)',
    brokerName: 'Matías Larraín',
    brokerCompany: 'Larraín & Asociados Propiedades',
    brokerPhone: '+56 9 9452 8810',
    status: 'Disponible',
    description: 'Propiedad en exclusiva. Tengo al propietario firmado por 90 días. Se busca corredor con cliente comprador calificado con crédito aprobado.'
  },
  {
    id: 'mls-2',
    title: 'Casa Quinta con Piscina y Quincho',
    propertyType: 'Casa (210 m² en 450 m² terreno)',
    comuna: 'La Reina',
    priceUF: 13500,
    commissionSplit: '50% / 50% (1% + IVA cada parte)',
    brokerName: 'Camila Edwards',
    brokerCompany: 'Edwards Gestión Inmobiliaria',
    brokerPhone: '+56 9 7112 3344',
    status: 'Disponible',
    description: 'Casa totalmente remodelada. Aceptamos canje inmediato. Orden de visita con código compartido.'
  },
  {
    id: 'mls-3',
    title: 'Depto Studio Inversionista Metro Santa Ana',
    propertyType: 'Depto Studio (30 m²)',
    comuna: 'Santiago Centro',
    priceUF: 2100,
    commissionSplit: '50% / 50% (1% + IVA cada parte)',
    brokerName: 'Rodrigo Saavedra',
    brokerCompany: 'Capital Urbano SpA',
    brokerPhone: '+56 9 6344 5522',
    status: 'Disponible',
    description: 'Arrendado actualmente en $340.000 con arrendatario evaluado y al día. Cap Rate 6.2% neto.'
  }
];

interface RentalsAndMLSStudioProps {
  onEarnXP?: (xp: number, action: string) => void;
}

export const RentalsAndMLSStudio: React.FC<RentalsAndMLSStudioProps> = ({ onEarnXP }) => {
  const [activeSubTab, setActiveSubTab] = useState<'scoring' | 'ipc' | 'mls'>('scoring');

  // SubTab 1: Tenant Scoring State
  const [rentPriceCLP, setRentPriceCLP] = useState<number>(650000);
  const [tenantIncomeCLP, setTenantIncomeCLP] = useState<number>(2100000);
  const [dicomScore, setDicomScore] = useState<number>(999);
  const [seniorityMonths, setSeniorityMonths] = useState<number>(24);
  const [hasContinuousAfp, setHasContinuousAfp] = useState<boolean>(true);
  const [hasGuarantorWithProperty, setHasGuarantorWithProperty] = useState<boolean>(true);
  const [hasCleanPoliceRecord, setHasCleanPoliceRecord] = useState<boolean>(true);
  const [copiedScoring, setCopiedScoring] = useState<boolean>(false);

  // SubTab 2: IPC Adjustment Calculator State
  const [ipcCurrentRent, setIpcCurrentRent] = useState<number>(700000);
  const [ipcPeriodMonths, setIpcPeriodMonths] = useState<number>(6); // semestral
  const [ipcRatePct, setIpcRatePct] = useState<number>(2.4); // 2.4% semestral
  const [copiedIpcLetter, setCopiedIpcLetter] = useState<boolean>(false);

  // SubTab 3: MLS Canje State
  const [mlsListings, setMlsListings] = useState<MLSListing[]>(INITIAL_MLS_LISTINGS);
  const [selectedMlsForAgreement, setSelectedMlsForAgreement] = useState<MLSListing | null>(null);
  const [copiedCanjeAgreement, setCopiedCanjeAgreement] = useState<boolean>(false);

  // Tenant Scoring Calculation Math
  const incomeRatio = tenantIncomeCLP / (rentPriceCLP || 1); // e.g. 3.23x
  let scoringPoints = 0;

  // Income Ratio (max 35 pts)
  if (incomeRatio >= 3.5) scoringPoints += 35;
  else if (incomeRatio >= 3.0) scoringPoints += 30;
  else if (incomeRatio >= 2.5) scoringPoints += 20;
  else if (incomeRatio >= 2.0) scoringPoints += 10;

  // Dicom 360 Platinum (max 25 pts)
  if (dicomScore >= 950) scoringPoints += 25;
  else if (dicomScore >= 800) scoringPoints += 18;
  else if (dicomScore >= 600) scoringPoints += 8;

  // Job Seniority (max 15 pts)
  if (seniorityMonths >= 24) scoringPoints += 15;
  else if (seniorityMonths >= 12) scoringPoints += 10;
  else if (seniorityMonths >= 6) scoringPoints += 5;

  // AFP Continuous (max 10 pts)
  if (hasContinuousAfp) scoringPoints += 10;

  // Guarantor with Real Estate (max 10 pts)
  if (hasGuarantorWithProperty) scoringPoints += 10;

  // Police Record (max 5 pts)
  if (hasCleanPoliceRecord) scoringPoints += 5;

  // Verdict
  let riskGrade = 'A+ (Excelente / Riesgo Mínimo)';
  let riskColor = 'text-emerald-400 bg-emerald-950/60 border-emerald-500/40';
  let recommendedAction = 'Aprobado para arriendo. 1 mes de garantía estándar suficiente.';

  if (scoringPoints >= 85) {
    riskGrade = 'A+ (Perfil Óptimo / Riesgo Mínimo)';
    riskColor = 'text-emerald-400 bg-emerald-950/60 border-emerald-500/40';
    recommendedAction = 'Aprobación inmediata. Cumple regla 3x, Dicom impecable y codeudor solvente.';
  } else if (scoringPoints >= 70) {
    riskGrade = 'B (Aprobado con Garantía Reforzada)';
    riskColor = 'text-blue-400 bg-blue-950/60 border-blue-500/40';
    recommendedAction = 'Aprobado. Se sugiere solicitar 1,5 o 2 meses de garantía o aval complementario.';
  } else if (scoringPoints >= 50) {
    riskGrade = 'C (Observado / Riesgo Moderado)';
    riskColor = 'text-amber-400 bg-amber-950/60 border-amber-500/40';
    recommendedAction = 'Observado. Exigir Aval con propiedad raíz libre de hipotecas o Póliza de Seguro de Arriendo.';
  } else {
    riskGrade = 'D (No Recomendado / Alto Riesgo de Mora)';
    riskColor = 'text-red-400 bg-red-950/60 border-red-500/40';
    recommendedAction = 'Rechazo sugerido. Ratio de renta insuficiente o antecedentes comerciales morosos.';
  }

  // IPC Math
  const ipcNewRent = Math.round(ipcCurrentRent * (1 + (ipcRatePct / 100)));
  const ipcDifference = ipcNewRent - ipcCurrentRent;

  const generateIpcLetter = () => {
    return `COMUNICACIÓN FORMAL DE REAJUSTE DE RENTA DE ARRENDAMIENTO (POR IPC)

Santiago de Chile, ${new Date().toLocaleDateString('es-CL')}

Estimado/a Arrendatario/a:

Junto con saludarle cordialmente, en conformidad a lo estipulado en la Cláusula Segunda del Contrato de Arrendamiento que rige sobre el inmueble ubicado en su residencia, cumplimos con informar la actualización del canon de arrendamiento correspondiente al período ${ipcPeriodMonths === 6 ? 'Semestral' : 'Anual'}.

- Renta mensual anterior: $${ipcCurrentRent.toLocaleString('es-CL')} CLP
- Variación IPC acumulada (INE): ${ipcRatePct}%
- Incremento mensual: +$${ipcDifference.toLocaleString('es-CL')} CLP
- NUEVA RENTA MENSUAL A PAGAR: $${ipcNewRent.toLocaleString('es-CL')} CLP

Este nuevo valor entrará en vigencia a contar del próximo pago mensual. Agradecemos realizar la transferencia con el nuevo importe exacto.

Atentamente,
ADMINISTRACIÓN Y CORRETAJE INMOBILIARIO`;
  };

  const generateCanjeAgreementText = (mls: MLSListing) => {
    return `ACUERDO DE CANJE INMOBILIARIO CO-BROKING (50% / 50%)

En Santiago de Chile, comparecen:
1. CORREDOR CAPTADOR: ${mls.brokerName} en representación de ${mls.brokerCompany}.
2. CORREDOR COLABORADOR (CON CLIENTE COMPRADOR): Don/Doña Colega Corredor/a.

Ambas partes convienen celebrar el presente Acuerdo de Colaboración y Canje Profesional respecto del inmueble:
- Propiedad: ${mls.title}
- Ubicación: ${mls.comuna}
- Precio de Venta: UF ${mls.priceUF.toLocaleString('es-CL')}

CLÁUSULAS:
PRIMERA: REPARTO DE HONORARIOS. La comisión total de corretaje generada por la operación será distribuida en partes iguales: CINCUENTA POR CIENTO (50%) para el Corredor Captador y CINCUENTA POR CIENTO (50%) para el Corredor Colaborador.

SEGUNDA: PROTECCIÓN DE CLIENTES. Ambas partes se obligan a la estricta reserva profesional y ética comercial, quedando expresamente prohibido contactar o negociar de forma directa con el cliente presentado por la otra parte sin su comparecencia y conocimiento escrito.

TERCERA: CIERRE NOTARIAL. La firma de la Promesa y Escritura se coordinará conjuntamente, emitiéndose las facturas/boletas de honorarios respectivas por cada oficina en la Notaría designada.`;
  };

  return (
    <div className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 border border-teal-500/30 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/40 text-xs font-bold uppercase tracking-wider">
              <Building className="w-3.5 h-3.5" />
              Gestión de Arriendos & Red de Canje MLS 50/50
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Arriendos, Scoring Financiero & Canje MLS
            </h1>
            <p className="text-slate-300 text-sm max-w-3xl leading-relaxed">
              Herramientas de calificación crediticia de arrendatarios (Dicom 360, AFP, regla 3 a 1), cálculo de reajustes por IPC y bolsa de canje inter-corredores con acuerdos blindados.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0 bg-slate-950/60 border border-teal-500/30 rounded-xl p-3">
            <Users className="w-7 h-7 text-teal-400" />
            <div>
              <div className="text-[10px] text-slate-400 uppercase font-bold">Red Nacional</div>
              <div className="text-xs font-black text-white">Canje 50/50 Activo</div>
            </div>
          </div>
        </div>
      </div>

      {/* Sub-Tab Navigation */}
      <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-3">
        <button
          onClick={() => setActiveSubTab('scoring')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 cursor-pointer transition-all ${
            activeSubTab === 'scoring'
              ? 'bg-teal-600 text-white shadow-lg shadow-teal-600/30'
              : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          1. Scoring & Calificación de Arrendatarios
        </button>

        <button
          onClick={() => setActiveSubTab('ipc')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 cursor-pointer transition-all ${
            activeSubTab === 'ipc'
              ? 'bg-teal-600 text-white shadow-lg shadow-teal-600/30'
              : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          <Calculator className="w-4 h-4" />
          2. Calculadora de Reajuste IPC (INE)
        </button>

        <button
          onClick={() => setActiveSubTab('mls')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 cursor-pointer transition-all ${
            activeSubTab === 'mls'
              ? 'bg-teal-600 text-white shadow-lg shadow-teal-600/30'
              : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          <Share2 className="w-4 h-4" />
          3. Bolsa Nacional de Canje MLS 50/50
        </button>
      </div>

      {/* View 1: Tenant Scoring */}
      {activeSubTab === 'scoring' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Scoring Inputs (6 cols) */}
          <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
            <div className="border-b border-slate-800 pb-3">
              <span className="text-xs font-bold text-teal-400 uppercase tracking-wider">Criterios de Evaluación</span>
              <h3 className="text-base font-black text-white">Parámetros del Arrendatario & Renta</h3>
            </div>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-300 block mb-1">Canon de Arriendo (CLP)</label>
                  <input
                    type="number"
                    step="10000"
                    value={rentPriceCLP}
                    onChange={(e) => setRentPriceCLP(parseFloat(e.target.value) || 0)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-amber-400 font-black outline-none focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-300 block mb-1">Renta Líquida del Postulante</label>
                  <input
                    type="number"
                    step="50000"
                    value={tenantIncomeCLP}
                    onChange={(e) => setTenantIncomeCLP(parseFloat(e.target.value) || 0)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-black outline-none focus:border-teal-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-300 block mb-1">Puntaje Dicom 360 Platinum (0-999)</label>
                  <input
                    type="number"
                    min="0"
                    max="999"
                    value={dicomScore}
                    onChange={(e) => setDicomScore(parseInt(e.target.value) || 0)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono font-bold outline-none focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-300 block mb-1">Antigüedad Laboral (Meses)</label>
                  <input
                    type="number"
                    value={seniorityMonths}
                    onChange={(e) => setSeniorityMonths(parseInt(e.target.value) || 0)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-bold outline-none focus:border-teal-500"
                  />
                </div>
              </div>

              {/* Checkboxes */}
              <div className="space-y-2 pt-2 border-t border-slate-800">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasContinuousAfp}
                    onChange={(e) => setHasContinuousAfp(e.target.checked)}
                    className="rounded accent-teal-500 w-4 h-4"
                  />
                  <span className="text-slate-300">Cotizaciones AFP continuas sin lagunas en los últimos 12 meses (+10 pts)</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasGuarantorWithProperty}
                    onChange={(e) => setHasGuarantorWithProperty(e.target.checked)}
                    className="rounded accent-teal-500 w-4 h-4"
                  />
                  <span className="text-slate-300">Cuenta con Aval / Codeudor Solidario con propiedad raíz propia (+10 pts)</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasCleanPoliceRecord}
                    onChange={(e) => setHasCleanPoliceRecord(e.target.checked)}
                    className="rounded accent-teal-500 w-4 h-4"
                  />
                  <span className="text-slate-300">Certificado de Antecedentes para fines especiales sin anotaciones (+5 pts)</span>
                </label>
              </div>
            </div>
          </div>

          {/* Scoring Output & Evaluation Card (6 cols) */}
          <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs font-bold text-teal-400 uppercase tracking-wider">Resultado del Scoring</span>
                <span className="text-xs font-mono text-slate-400">Escala 100 Puntos</span>
              </div>

              <div className="text-center py-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
                <div className="text-4xl sm:text-5xl font-black text-white font-mono">
                  {scoringPoints} <span className="text-lg text-slate-500 font-sans">/ 100 pts</span>
                </div>
                <div className="text-xs text-slate-400">
                  Ratio Renta / Canon: <strong className="text-white">{incomeRatio.toFixed(2)}x</strong> (Mínimo exigido: 3.0x)
                </div>
              </div>

              <div className={`p-4 rounded-xl border space-y-1.5 ${riskColor}`}>
                <div className="text-xs uppercase font-black tracking-wider">Dictamen Inmobiliario:</div>
                <div className="text-base font-black">{riskGrade}</div>
                <p className="text-xs leading-relaxed opacity-90">{recommendedAction}</p>
              </div>
            </div>

            <button
              onClick={() => {
                setCopiedScoring(true);
                if (onEarnXP) onEarnXP(80, 'Evaluación de Scoring de Arrendatario');
                setTimeout(() => setCopiedScoring(false), 2500);
              }}
              className="w-full py-3 px-4 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-black text-xs flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-teal-600/30 transition-all"
            >
              {copiedScoring ? <Check className="w-4 h-4" /> : <FileCheck className="w-4 h-4" />}
              {copiedScoring ? '¡Ficha de Calificación Copiada!' : 'Copiar Informe de Calificación para el Propietario'}
            </button>
          </div>

        </div>
      )}

      {/* View 2: IPC Adjustment Calculator */}
      {activeSubTab === 'ipc' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
            <div className="border-b border-slate-800 pb-3">
              <span className="text-xs font-bold text-teal-400 uppercase tracking-wider">Parámetros de Reajuste</span>
              <h3 className="text-base font-black text-white">Calculadora de Inflación IPC</h3>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-300 block mb-1">Renta Actual (CLP)</label>
                <input
                  type="number"
                  step="10000"
                  value={ipcCurrentRent}
                  onChange={(e) => setIpcCurrentRent(parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-bold outline-none focus:border-teal-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-slate-300 block mb-1">Período de Reajuste</label>
                  <select
                    value={ipcPeriodMonths}
                    onChange={(e) => setIpcPeriodMonths(parseInt(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white outline-none"
                  >
                    <option value={6}>Semestral (6 meses)</option>
                    <option value={12}>Anual (12 meses)</option>
                    <option value={3}>Trimestral (3 meses)</option>
                  </select>
                </div>
                <div>
                  <label className="font-bold text-slate-300 block mb-1">Variación IPC Acumulada (%)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={ipcRatePct}
                    onChange={(e) => setIpcRatePct(parseFloat(e.target.value) || 0)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-amber-400 font-bold outline-none focus:border-teal-500"
                  />
                </div>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 space-y-2">
                <div className="flex justify-between text-slate-400">
                  <span>Incremento mensual (+):</span>
                  <span className="font-bold text-teal-400">+${ipcDifference.toLocaleString('es-CL')} CLP</span>
                </div>
                <div className="flex justify-between text-white border-t border-slate-800 pt-2 font-black text-sm">
                  <span>NUEVA RENTA A COBRAR:</span>
                  <span className="text-emerald-400">${ipcNewRent.toLocaleString('es-CL')} CLP</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-teal-400" />
                  <span className="text-xs font-black text-white uppercase">Carta Formal de Notificación al Arrendatario</span>
                </div>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(generateIpcLetter());
                    setCopiedIpcLetter(true);
                    if (onEarnXP) onEarnXP(50, 'Notificación de Reajuste IPC generada');
                    setTimeout(() => setCopiedIpcLetter(false), 2500);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all"
                >
                  {copiedIpcLetter ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedIpcLetter ? '¡Copiada!' : 'Copiar Carta'}</span>
                </button>
              </div>

              <pre className="mt-3 p-4 bg-slate-950 rounded-xl border border-slate-800/80 text-slate-300 font-mono text-xs whitespace-pre-wrap leading-relaxed">
                {generateIpcLetter()}
              </pre>
            </div>
          </div>

        </div>
      )}

      {/* View 3: MLS Canje 50/50 */}
      {activeSubTab === 'mls' && (
        <div className="space-y-4">
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div>
              <h3 className="font-black text-white text-sm">Bolsa Nacional de Propiedades en Canje 50/50</h3>
              <p className="text-slate-400">Propiedades captadas con orden de venta exclusiva compartidas para cierre conjunto.</p>
            </div>
            <div className="text-teal-400 font-bold bg-teal-950/60 px-3 py-1.5 rounded-xl border border-teal-500/40">
              {mlsListings.length} Propiedades Disponibles para Canje
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {mlsListings.map((mls) => (
              <div
                key={mls.id}
                className="bg-slate-900 border border-slate-800 hover:border-teal-500/50 rounded-2xl p-5 space-y-3 flex flex-col justify-between shadow-lg"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 border border-teal-500/40">
                      {mls.propertyType}
                    </span>
                    <span className="text-xs font-black text-amber-400">
                      UF {mls.priceUF.toLocaleString('es-CL')}
                    </span>
                  </div>

                  <h4 className="text-sm font-black text-white leading-snug">{mls.title}</h4>
                  
                  <div className="text-xs text-slate-400 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-teal-400" />
                    <span>{mls.comuna}</span>
                  </div>

                  <p className="text-xs text-slate-300 line-clamp-3 bg-slate-950 p-2.5 rounded-xl border border-slate-800/80">
                    "{mls.description}"
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-slate-800">
                  <div className="text-[11px] text-slate-400">
                    <span className="block text-white font-bold">{mls.brokerName}</span>
                    <span>{mls.brokerCompany}</span>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedMlsForAgreement(mls);
                      if (onEarnXP) onEarnXP(60, `Acuerdo de Canje 50/50 iniciado: ${mls.title}`);
                    }}
                    className="w-full py-2 px-3 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-md transition-all"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    Generar Acuerdo de Canje 50/50
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Canje Agreement Modal */}
          {selectedMlsForAgreement && (
            <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full p-6 shadow-2xl space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <Share2 className="w-5 h-5 text-teal-400" />
                    <h3 className="text-base font-black text-white">Acuerdo de Canje Inter-Corredores</h3>
                  </div>
                  <button
                    onClick={() => setSelectedMlsForAgreement(null)}
                    className="text-slate-400 hover:text-white cursor-pointer"
                  >
                    ✕
                  </button>
                </div>

                <pre className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-slate-300 font-mono text-xs whitespace-pre-wrap leading-relaxed max-h-[400px] overflow-y-auto">
                  {generateCanjeAgreementText(selectedMlsForAgreement)}
                </pre>

                <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
                  <button
                    onClick={() => setSelectedMlsForAgreement(null)}
                    className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-bold text-xs cursor-pointer"
                  >
                    Cerrar
                  </button>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(generateCanjeAgreementText(selectedMlsForAgreement));
                      setCopiedCanjeAgreement(true);
                      setTimeout(() => setCopiedCanjeAgreement(false), 2500);
                    }}
                    className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-black text-xs flex items-center gap-1.5 cursor-pointer shadow-lg shadow-teal-600/30"
                  >
                    {copiedCanjeAgreement ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copiedCanjeAgreement ? '¡Acuerdo Copiado!' : 'Copiar Acuerdo'}
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
};

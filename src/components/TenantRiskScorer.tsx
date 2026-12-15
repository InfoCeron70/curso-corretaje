import React, { useState } from 'react';
import { 
  ShieldCheck, 
  AlertTriangle, 
  XCircle, 
  CheckCircle2, 
  DollarSign, 
  Users, 
  FileSpreadsheet, 
  Scale, 
  Printer, 
  HelpCircle, 
  Building2, 
  Briefcase, 
  Award,
  Sparkles,
  Layers,
  ArrowRight
} from 'lucide-react';

export const TenantRiskScorer: React.FC = () => {
  // Arriendo info
  const [rentAmount, setRentAmount] = useState<number>(650000);
  const [propertyAddress, setPropertyAddress] = useState<string>('Av. Providencia 2450, Depto 804, Providencia');
  
  // Applicant info
  const [tenantName, setTenantName] = useState<string>('Carlos Eduardo Méndez Soto');
  const [tenantRut, setTenantRut] = useState<string>('15.432.876-5');
  const [tenantNetIncome, setTenantNetIncome] = useState<number>(2100000);
  const [contractType, setContractType] = useState<'indefinido' | 'plazo_fijo' | 'honorarios'>('indefinido');
  const [seniorityMonths, setSeniorityMonths] = useState<number>(24);
  const [afpContinuity, setAfpContinuity] = useState<'12_consecutivas' | 'algunas_lagunas' | 'sin_cotizaciones'>('12_consecutivas');
  const [dicomStatus, setDicomStatus] = useState<'limpio_999' | 'deuda_bancaria_vigente' | 'morosidad_menor' | 'protestos_graves'>('limpio_999');
  
  // Guarantor (Aval) info
  const [hasGuarantor, setHasGuarantor] = useState<boolean>(true);
  const [guarantorName, setGuarantorName] = useState<string>('Marcela Beatriz Soto Valdés');
  const [guarantorRut, setGuarantorRut] = useState<string>('11.987.654-3');
  const [guarantorIncome, setGuarantorIncome] = useState<number>(2400000);
  const [guarantorDicom, setGuarantorDicom] = useState<'limpio_999' | 'morosidad_menor' | 'protestos_graves'>('limpio_999');
  const [guarantorOwnsProperty, setGuarantorOwnsProperty] = useState<boolean>(true);

  // Math Calculations
  const incomeToRentRatio = rentAmount > 0 ? (tenantNetIncome / rentAmount) : 0;
  const jointIncome = tenantNetIncome + (hasGuarantor ? guarantorIncome : 0);
  const jointIncomeToRentRatio = rentAmount > 0 ? (jointIncome / rentAmount) : 0;
  const financialBurdenPct = tenantNetIncome > 0 ? Math.round((rentAmount / tenantNetIncome) * 100) : 100;

  // Scoring engine (0 to 100 points)
  let score = 0;

  // 1. Income Ratio (Max 30 pts)
  if (incomeToRentRatio >= 3.5) score += 30;
  else if (incomeToRentRatio >= 3.0) score += 25;
  else if (incomeToRentRatio >= 2.5) score += 15;
  else if (incomeToRentRatio >= 2.0) score += 5;
  else score += 0;

  // 2. Job stability & AFP (Max 25 pts)
  if (contractType === 'indefinido' && seniorityMonths >= 12) score += 15;
  else if (contractType === 'indefinido' && seniorityMonths >= 6) score += 10;
  else if (contractType === 'plazo_fijo') score += 5;
  else if (contractType === 'honorarios' && seniorityMonths >= 24) score += 10;

  if (afpContinuity === '12_consecutivas') score += 10;
  else if (afpContinuity === 'algunas_lagunas') score += 4;
  else score += 0;

  // 3. DICOM / Commercial (Max 25 pts)
  if (dicomStatus === 'limpio_999') score += 25;
  else if (dicomStatus === 'deuda_bancaria_vigente') score += 18;
  else if (dicomStatus === 'morosidad_menor') score += 5;
  else if (dicomStatus === 'protestos_graves') score -= 20;

  // 4. Guarantor (Max 20 pts)
  if (hasGuarantor) {
    if (guarantorDicom === 'limpio_999' && guarantorIncome >= rentAmount * 3) {
      score += 15;
      if (guarantorOwnsProperty) score += 5; // Extra bonus for real estate equity
    } else if (guarantorDicom === 'limpio_999') {
      score += 10;
    } else {
      score += 0;
    }
  }

  // Cap score 0 - 100
  score = Math.max(0, Math.min(100, score));

  // Risk Tier classification
  let tier: { grade: 'Tier A' | 'Tier B' | 'Tier C'; label: string; color: string; desc: string; badge: string; isApproved: boolean } = {
    grade: 'Tier A',
    label: 'Riesgo Muy Bajo (Aprobación Inmediata)',
    color: 'text-emerald-400',
    badge: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    desc: 'El postulante cumple holgadamente con la regla de 3x ingresos, cuenta con estabilidad laboral sólida, DICOM Platinum impecable y codeudor calificado.',
    isApproved: true
  };

  if (score < 55 || dicomStatus === 'protestos_graves' || incomeToRentRatio < 2.0) {
    tier = {
      grade: 'Tier C',
      label: 'Riesgo Crítico (Rechazo Recomendado)',
      color: 'text-rose-400',
      badge: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
      desc: 'El perfil presenta morosidades severas, ingresos insuficientes o falta de estabilidad. Alto riesgo de impago y necesidad de juicio monitorio.',
      isApproved: false
    };
  } else if (score < 80) {
    tier = {
      grade: 'Tier B',
      label: 'Riesgo Moderado (Aprobación Condicionada)',
      color: 'text-amber-400',
      badge: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
      desc: 'Cumple requisitos básicos pero requiere resguardo adicional: sugerir 1,5 a 2 meses de garantía, codeudor solidario con acreditación de bienes raíces o pagaré notarial.',
      isApproved: true
    };
  }

  const handlePrint = () => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>Dictamen de Calificación de Arrendatario - ${tenantName}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 30px; color: #0f172a; line-height: 1.5; font-size: 12px; }
            h1 { font-size: 18px; color: #1e3a8a; border-bottom: 2px solid #3b82f6; padding-bottom: 8px; }
            .score-box { background: #f8fafc; border: 2px solid #cbd5e1; padding: 15px; border-radius: 8px; margin: 15px 0; }
            .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
            .badge { display: inline-block; padding: 4px 10px; font-weight: bold; border-radius: 4px; }
            table { width: 100%; border-collapse: collapse; margin-top: 15px; font-size: 11px; }
            th, td { border: 1px solid #cbd5e1; padding: 8px; text-align: left; }
            th { background: #f1f5f9; }
          </style>
        </head>
        <body>
          <h1>INFORME DE EVALUACIÓN DE RIESGO Y SCORING DE ARRENDATARIO</h1>
          <p><strong>Propiedad Evaluada:</strong> ${propertyAddress} | <strong>Canon de Arriendo:</strong> $${rentAmount.toLocaleString('es-CL')}</p>
          
          <div class="score-box">
            <h2 style="margin:0 0 5px 0; font-size: 16px;">RESULTADO: ${tier.grade} - ${tier.label}</h2>
            <p><strong>Puntuación de Riesgo:</strong> ${score}/100 puntos | <strong>Cobertura Renta:</strong> ${incomeToRentRatio.toFixed(2)}x (Carga Financiera: ${financialBurdenPct}%)</p>
            <p>${tier.desc}</p>
          </div>

          <div class="grid">
            <div>
              <h3>1. Postulante Titular</h3>
              <p><strong>Nombre:</strong> ${tenantName}<br/>
              <strong>RUT:</strong> ${tenantRut}<br/>
              <strong>Renta Líquida:</strong> $${tenantNetIncome.toLocaleString('es-CL')}<br/>
              <strong>Contrato:</strong> ${contractType.toUpperCase()} (${seniorityMonths} meses)<br/>
              <strong>Cotizaciones AFP:</strong> ${afpContinuity}<br/>
              <strong>DICOM:</strong> ${dicomStatus}</p>
            </div>

            <div>
              <h3>2. Codeudor Solidario (Aval)</h3>
              ${hasGuarantor ? `
                <p><strong>Nombre:</strong> ${guarantorName}<br/>
                <strong>RUT:</strong> ${guarantorRut}<br/>
                <strong>Renta Líquida:</strong> $${guarantorIncome.toLocaleString('es-CL')}<br/>
                <strong>Bienes Raíces Propios:</strong> ${guarantorOwnsProperty ? 'SÍ' : 'NO'}<br/>
                <strong>DICOM:</strong> ${guarantorDicom}</p>
              ` : '<p><em>No presenta Codeudor Solidario.</em></p>'}
            </div>
          </div>

          <h3 style="margin-top: 20px;">3. Cláusulas Contractuales Preventivas Obligatorias (Ley 21.461)</h3>
          <ul>
            <li><strong>Procedimiento Monitorio Expedito:</strong> Pacto expreso de sujeción al plazo fatal de 10 días de la Ley 21.461 ante mora en rentas o consumos.</li>
            <li><strong>Medida Cautelar de Restitución Provisoria:</strong> Autorización judicial anticipada por deterioro o abandono de la propiedad arrendada.</li>
            <li><strong>Cláusula de Aceleración y Mora:</strong> Interés penal del 1,5% mensual por día de atraso a contar del día 6 del mes.</li>
          </ul>

          <div style="margin-top: 40px; font-size: 10px; color: #64748b; border-top: 1px solid #cbd5e1; padding-top: 8px;">
            Evaluación técnica confidencial elaborada para el propietario y comité de administración de arriendos.
          </div>
          <script>window.print();</script>
        </body>
        </html>
      `);
      printWindow.document.close();
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Top Banner */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-4 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold uppercase">
              <ShieldCheck className="w-3.5 h-3.5" />
              Protocolo de Riesgo & Ley 21.461
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Scoring y Calificación Financiera de Arrendatarios
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Evalúa postulantes en segundos con la regla 3x, continuidad previsional AFP, antecedentes comerciales y codeudor solidario blindado.
            </p>
          </div>

          <button
            onClick={handlePrint}
            className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 transition-all shadow-lg shadow-emerald-600/20 shrink-0 self-start md:self-auto"
          >
            <Printer className="w-4 h-4" />
            <span>Emitir Dictamen de Riesgo</span>
          </button>
        </div>

        {/* Global Property & Rent Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300">Propiedad en Arriendo</label>
            <input
              type="text"
              value={propertyAddress}
              onChange={(e) => setPropertyAddress(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300">Canon de Arriendo Mensual ($ CLP)</label>
            <input
              type="number"
              step="10000"
              value={rentAmount}
              onChange={(e) => setRentAmount(Number(e.target.value))}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 font-bold"
            />
          </div>
        </div>
      </div>

      {/* Main Grid: Data Input (Left) & Risk Diagnostic (Right) */}
      <div className="grid lg:grid-cols-12 gap-6">
        
        {/* LEFT: Applicant & Guarantor Profile (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          
          {/* Section 1: Tenant Applicant Profile */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 space-y-4 shadow-xl">
            <h3 className="font-bold text-sm text-white flex items-center gap-2 border-b border-slate-800 pb-3">
              <Users className="w-4 h-4 text-emerald-400" />
              1. Datos del Postulante Titular
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs text-slate-300 font-medium">Nombre Completo</label>
                <input
                  type="text"
                  value={tenantName}
                  onChange={(e) => setTenantName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-slate-300 font-medium">RUT</label>
                <input
                  type="text"
                  value={tenantRut}
                  onChange={(e) => setTenantRut(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-slate-300 font-medium">Renta Líquida Mensual ($ CLP)</label>
                <input
                  type="number"
                  step="50000"
                  value={tenantNetIncome}
                  onChange={(e) => setTenantNetIncome(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white font-bold focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-slate-300 font-medium">Tipo de Contrato</label>
                <select
                  value={contractType}
                  onChange={(e) => setContractType(e.target.value as any)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="indefinido">Indefinido</option>
                  <option value="plazo_fijo">Plazo Fijo</option>
                  <option value="honorarios">Independiente / Boletas Honorarios</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-slate-300 font-medium">Antigüedad Laboral</label>
                <select
                  value={seniorityMonths}
                  onChange={(e) => setSeniorityMonths(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value={3}>Menos de 6 meses (Riesgoso)</option>
                  <option value={6}>6 a 11 meses</option>
                  <option value={12}>1 a 2 años</option>
                  <option value={24}>Más de 2 años (Estable)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-slate-300 font-medium">Continuidad Cotizaciones AFP</label>
                <select
                  value={afpContinuity}
                  onChange={(e) => setAfpContinuity(e.target.value as any)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="12_consecutivas">12 cotizaciones continuas (Óptimo)</option>
                  <option value="algunas_lagunas">Con lagunas previsionales leves</option>
                  <option value="sin_cotizaciones">Sin cotizaciones / No acredita</option>
                </select>
              </div>

              <div className="space-y-1 sm:col-span-2">
                <label className="text-xs text-slate-300 font-medium">Informe Comercial (DICOM Platinum 360 / CMF)</label>
                <select
                  value={dicomStatus}
                  onChange={(e) => setDicomStatus(e.target.value as any)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="limpio_999">Score 999 - Sin protestos ni morosidades (Excelente)</option>
                  <option value="deuda_bancaria_vigente">Deuda directa al día (Créditos vigentes sin mora)</option>
                  <option value="morosidad_menor">Morosidad comercial menor subsanada</option>
                  <option value="protestos_graves">Protestos / Juicios de cobranza vigentes (Crítico)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 2: Codeudor Solidario (Guarantor) */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-sm text-white flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-emerald-400" />
                2. Codeudor Solidario (Aval)
              </h3>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasGuarantor}
                  onChange={(e) => setHasGuarantor(e.target.checked)}
                  className="rounded border-slate-700 bg-slate-950 text-emerald-500 focus:ring-0"
                />
                <span className="text-xs text-slate-300 font-semibold">Incluye Codeudor Solidario</span>
              </label>
            </div>

            {hasGuarantor ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-slate-300 font-medium">Nombre Aval</label>
                  <input
                    type="text"
                    value={guarantorName}
                    onChange={(e) => setGuarantorName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs text-slate-300 font-medium">RUT Aval</label>
                  <input
                    type="text"
                    value={guarantorRut}
                    onChange={(e) => setGuarantorRut(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs text-slate-300 font-medium">Renta Líquida Aval ($ CLP)</label>
                  <input
                    type="number"
                    step="50000"
                    value={guarantorIncome}
                    onChange={(e) => setGuarantorIncome(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white font-bold focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs text-slate-300 font-medium">DICOM Aval</label>
                  <select
                    value={guarantorDicom}
                    onChange={(e) => setGuarantorDicom(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="limpio_999">Score 999 - Limpio (Sin morosidades)</option>
                    <option value="morosidad_menor">Morosidad menor</option>
                    <option value="protestos_graves">Protestos o cobranzas</option>
                  </select>
                </div>

                <div className="sm:col-span-2 pt-2">
                  <label className="flex items-center gap-2 cursor-pointer p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                    <input
                      type="checkbox"
                      checked={guarantorOwnsProperty}
                      onChange={(e) => setGuarantorOwnsProperty(e.target.checked)}
                      className="rounded border-slate-700 bg-slate-950 text-emerald-500 focus:ring-0"
                    />
                    <span className="text-xs text-slate-200 font-medium">
                      🏛️ El Aval acredita dominio vigente de bienes raíces propios (Inscripción CBR).
                    </span>
                  </label>
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300">
                ⚠️ Sin codeudor solidario, la política de riesgo exige que el titular duplique la garantía o presente póliza de seguro de arriendo.
              </div>
            )}
          </div>

        </div>

        {/* RIGHT: Scoring Dashboard & Preventive Clauses (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          
          {/* Main Score Result Card */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 sm:p-6 space-y-5 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Dictamen Técnico de Scoring:
              </span>
              <span className={`text-xs font-bold px-3 py-1 rounded-full border ${tier.badge}`}>
                {tier.grade}
              </span>
            </div>

            {/* Score Number Display */}
            <div className="flex items-center gap-4 bg-slate-950 border border-slate-800 p-4 rounded-2xl">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-500 to-blue-600 p-0.5 flex items-center justify-center shrink-0">
                <div className="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center text-xl font-extrabold text-white">
                  {score}
                </div>
              </div>
              <div className="space-y-0.5">
                <div className="text-xs text-slate-400 font-semibold">Puntuación Integral de Riesgo</div>
                <div className={`text-sm font-extrabold ${tier.color}`}>
                  {tier.label}
                </div>
                <div className="text-[11px] text-slate-400">
                  Escala de 0 a 100 según normativa chilena
                </div>
              </div>
            </div>

            {/* Key Ratios Indicators */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <span className="text-slate-400 font-semibold block">Cobertura Renta Titular</span>
                <span className={`text-base font-extrabold ${incomeToRentRatio >= 3.0 ? 'text-emerald-400' : 'text-amber-400'}`}>
                  {incomeToRentRatio.toFixed(2)}x arriendo
                </span>
                <span className="text-[10px] text-slate-500 block">Exigencia: mínimo 3.0x</span>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <span className="text-slate-400 font-semibold block">Carga Financiera</span>
                <span className={`text-base font-extrabold ${financialBurdenPct <= 33 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {financialBurdenPct}% del ingreso
                </span>
                <span className="text-[10px] text-slate-500 block">Máximo bancario: 30-33%</span>
              </div>
            </div>

            {/* Description of diagnosis */}
            <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80">
              {tier.desc}
            </p>
          </div>

          {/* Protective Clauses for Ley 21.461 (Devuélveme mi Casa) */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 space-y-4 shadow-xl">
            <h3 className="font-bold text-xs uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
              <Scale className="w-4 h-4 text-amber-400" />
              Cláusulas Preventivas Ley 21.461 Recomendadas:
            </h3>

            <ul className="space-y-2.5 text-xs text-slate-300">
              <li className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <strong className="text-white block font-bold">1. Procedimiento Monitorio (Plazo Fatal 10 Días):</strong>
                <span className="text-slate-400 leading-relaxed block">
                  Estipular en el contrato que ante no pago de la renta al día 5, el arrendador queda facultado para demandar bajo el juicio monitorio expedito con orden de lanzamiento.
                </span>
              </li>

              <li className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <strong className="text-white block font-bold">2. Restitución Provisoria por Daño o Abandono:</strong>
                <span className="text-slate-400 leading-relaxed block">
                  Pacto que autoriza la entrega inmediata de las llaves en sede judicial si el inmueble sufre deterioros graves o cesación de ocupación.
                </span>
              </li>

              <li className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <strong className="text-white block font-bold">3. Renuncia a Notificación por Aviso:</strong>
                <span className="text-slate-400 leading-relaxed block">
                  Fijación de domicilio electrónico y autorización para notificaciones válidas vía correo electrónico para acelerar emplazamientos.
                </span>
              </li>
            </ul>
          </div>

        </div>

      </div>

    </div>
  );
};

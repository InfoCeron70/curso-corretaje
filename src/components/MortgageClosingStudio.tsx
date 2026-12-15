import React, { useState, useEffect } from 'react';
import { DEFAULT_UF_VALUE } from '../services/economicIndicators';
import { 
  Calculator, 
  DollarSign, 
  ShieldCheck, 
  HelpCircle, 
  Printer, 
  CheckCircle2, 
  AlertCircle, 
  Building, 
  TrendingUp,
  FileSpreadsheet,
  Layers,
  Sparkles
} from 'lucide-react';
import { MortgageInput, OperationalCostBreakdown } from '../types';

export const MortgageClosingStudio: React.FC<{
  onEarnXP?: (xp: number, actionName: string) => void;
  liveUfValue?: number;
}> = ({ onEarnXP, liveUfValue = DEFAULT_UF_VALUE }) => {
  const [propertyValueUF, setPropertyValueUF] = useState<number>(3800);
  const [ufValueCLP, setUfValueCLP] = useState<number>(liveUfValue);

  useEffect(() => {
    if (liveUfValue > 0) {
      setUfValueCLP(liveUfValue);
    }
  }, [liveUfValue]);
  const [piePercent, setPiePercent] = useState<number>(20);
  const [termYears, setTermYears] = useState<number>(25);
  const [annualInterestRate, setAnnualInterestRate] = useState<number>(4.8);
  const [rateType, setRateType] = useState<'fija' | 'mixta' | 'variable'>('fija');
  const [hasDFL2, setHasDFL2] = useState<boolean>(true);
  const [hasFOGAES, setHasFOGAES] = useState<boolean>(false);
  const [applicantIncomeCLP, setApplicantIncomeCLP] = useState<number>(2400000);
  const [coBorrowerIncomeCLP, setCoBorrowerIncomeCLP] = useState<number>(0);

  // Calculations
  const propertyValueCLP = propertyValueUF * ufValueCLP;
  const pieUF = (propertyValueUF * piePercent) / 100;
  const pieCLP = pieUF * ufValueCLP;
  const loanAmountUF = propertyValueUF - pieUF;
  const loanAmountCLP = loanAmountUF * ufValueCLP;

  // Monthly Mortgage Payment calculation (Formula de Anualidad en UF)
  const monthlyRate = (annualInterestRate / 100) / 12;
  const totalMonths = termYears * 12;
  const monthlyDividendUF = (loanAmountUF * (monthlyRate * Math.pow(1 + monthlyRate, totalMonths))) / (Math.pow(1 + monthlyRate, totalMonths) - 1);
  
  // Mandatory Insurance (Desgravamen ~0.025% + Incendio/Sismo ~0.020% = ~0.045% mensual del saldo insoluto)
  const insuranceUF = loanAmountUF * 0.00045;
  const totalDividendUF = monthlyDividendUF + insuranceUF;
  const totalDividendCLP = Math.round(totalDividendUF * ufValueCLP);

  // Financial Assessment (RCI)
  const totalHouseholdIncome = applicantIncomeCLP + coBorrowerIncomeCLP;
  const rciRatio = totalHouseholdIncome > 0 ? (totalDividendCLP / totalHouseholdIncome) * 100 : 0;
  const isApproved = rciRatio <= 28;
  const minRequiredIncomeCLP = Math.round(totalDividendCLP / 0.25);

  // Operational Costs Breakdown (Chilean Standards)
  const tasacionUF = 3.0;
  const tasacionCLP = tasacionUF * ufValueCLP;
  const estudioTitulosUF = 6.0;
  const estudioTitulosCLP = estudioTitulosUF * ufValueCLP;
  const borradorEscrituraUF = 4.0;
  const borradorEscrituraCLP = borradorEscrituraUF * ufValueCLP;
  
  // Impuesto Timbres y Estampillas (0.8% general vs 0.2% primer traspaso DFL-2)
  const timbresRate = hasDFL2 ? 0.002 : 0.008;
  const impuestoTimbresUF = loanAmountUF * timbresRate;
  const impuestoTimbresCLP = Math.round(impuestoTimbresUF * ufValueCLP);

  // Conservador de Bienes Raíces (0.2% del valor de propiedad + subinscripciones ~ 1.5 UF)
  const conservadorCBRUF = (propertyValueUF * 0.002) + 1.5;
  const conservadorCBRCLP = Math.round(conservadorCBRUF * ufValueCLP);

  const gastosNotarialesCLP = 120000;
  const totalOperacionalesCLP = Math.round(tasacionCLP + estudioTitulosCLP + borradorEscrituraCLP + impuestoTimbresCLP + conservadorCBRCLP + gastosNotarialesCLP);
  const totalOperacionalesUF = +(totalOperacionalesCLP / ufValueCLP).toFixed(1);

  const totalCashNeededCLP = pieCLP + totalOperacionalesCLP;
  const totalCashNeededUF = +(totalCashNeededCLP / ufValueCLP).toFixed(1);

  const handleSimulate = () => {
    if (onEarnXP) {
      onEarnXP(80, 'Simulación Hipotecaria & Gastos Operacionales Evaluada');
    }
  };

  return (
    <div className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Header */}
      <div className="rounded-3xl bg-gradient-to-r from-emerald-950/60 via-teal-900/30 to-slate-900 border border-emerald-500/30 p-6 sm:p-8 relative overflow-hidden shadow-2xl print:hidden">
        <div className="relative z-10 space-y-3 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase">
            <Calculator className="w-3.5 h-3.5" />
            Simulador Hipotecario & Cierre Financiero (Mortgage Studio)
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Estructuración de Créditos & Gastos Operacionales
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Asesora al comprador como un broker experto. Calcula dividendos en UF y pesos, evalúa la capacidad de endeudamiento (RCI 25%-28%), aplica franquicias tributarias DFL-2 y desglosa al peso los gastos operacionales de banco, notaría y Conservador.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Input Form (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-6 space-y-4 shadow-xl">
            <h3 className="text-sm font-bold text-emerald-400 flex items-center gap-2">
              <Building className="w-4 h-4" />
              Parámetros del Inmueble y Crédito
            </h3>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="text-slate-400 block mb-1">Precio Propiedad (UF):</label>
                <input
                  type="number"
                  value={propertyValueUF}
                  onChange={(e) => setPropertyValueUF(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-bold"
                />
              </div>
              <div>
                <label className="text-slate-400 block mb-1">Valor UF Actual ($):</label>
                <input
                  type="number"
                  value={ufValueCLP}
                  onChange={(e) => setUfValueCLP(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-bold"
                />
              </div>
            </div>

            {/* Pie Slider */}
            <div className="space-y-1.5 text-xs bg-slate-950 p-3.5 rounded-2xl border border-slate-800">
              <div className="flex justify-between font-bold">
                <span className="text-slate-300">Pie Inicial del Comprador:</span>
                <span className="text-emerald-400">{piePercent}% ({pieUF.toLocaleString()} UF / ${pieCLP.toLocaleString('es-CL')})</span>
              </div>
              <input
                type="range"
                min="10"
                max="50"
                step="5"
                value={piePercent}
                onChange={(e) => setPiePercent(Number(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500">
                <span>10% (FOGAES/Min)</span>
                <span>20% (Estándar)</span>
                <span>50%</span>
              </div>
            </div>

            {/* Term & Interest Rate */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="text-slate-400 block mb-1">Plazo Crédito (Años):</label>
                <select
                  value={termYears}
                  onChange={(e) => setTermYears(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-bold cursor-pointer"
                >
                  <option value={15}>15 Años (180 Meses)</option>
                  <option value={20}>20 Años (240 Meses)</option>
                  <option value={25}>25 Años (300 Meses)</option>
                  <option value={30}>30 Años (360 Meses)</option>
                </select>
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Tasa Anual en UF (%):</label>
                <input
                  type="number"
                  step="0.1"
                  value={annualInterestRate}
                  onChange={(e) => setAnnualInterestRate(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-bold"
                />
              </div>
            </div>

            {/* Checkboxes DFL-2 and FOGAES */}
            <div className="space-y-2 pt-2 border-t border-slate-800 text-xs">
              <label className="flex items-center gap-2 cursor-pointer text-slate-300">
                <input
                  type="checkbox"
                  checked={hasDFL2}
                  onChange={(e) => setHasDFL2(e.target.checked)}
                  className="rounded text-emerald-500 focus:ring-0"
                />
                <span>Propiedad DFL-2 (Rebaja Impuesto Timbres de 0,8% a 0,2%)</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-slate-300">
                <input
                  type="checkbox"
                  checked={hasFOGAES}
                  onChange={(e) => {
                    setHasFOGAES(e.target.checked);
                    if (e.target.checked) setPiePercent(10);
                  }}
                  className="rounded text-emerald-500 focus:ring-0"
                />
                <span>Garantía Estatal FOGAES (Permite financiar hasta 90% primera vivienda)</span>
              </label>
            </div>

            {/* Income Inputs for RCI */}
            <div className="space-y-3 pt-3 border-t border-slate-800">
              <span className="text-xs font-bold text-slate-300 block">
                Ingresos Líquidos del Comprador (Evaluación RCI):
              </span>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="text-slate-400 block mb-1">Titular ($ Líquido):</label>
                  <input
                    type="number"
                    step="50000"
                    value={applicantIncomeCLP}
                    onChange={(e) => setApplicantIncomeCLP(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-bold"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">Codeudor / Pareja ($):</label>
                  <input
                    type="number"
                    step="50000"
                    value={coBorrowerIncomeCLP}
                    onChange={(e) => setCoBorrowerIncomeCLP(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-bold"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Right Column: Mortgage Results & Operational Costs (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          
          {/* Main Dividend Result Card */}
          <div className="bg-slate-900 border border-emerald-500/40 rounded-3xl p-6 sm:p-7 space-y-6 shadow-2xl relative overflow-hidden">
            
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-bold text-emerald-400 uppercase">Dividendo Mensual Total</span>
                <div className="flex items-baseline gap-2">
                  <h2 className="text-2xl sm:text-4xl font-black text-white">
                    ${totalDividendCLP.toLocaleString('es-CL')}
                  </h2>
                  <span className="text-xs font-bold text-emerald-300">
                    ({totalDividendUF.toFixed(2)} UF/mes)
                  </span>
                </div>
              </div>

              <div className="text-right">
                <span className="text-xs text-slate-400 block">Monto a Financiar ({(100 - piePercent)}%):</span>
                <span className="text-base font-bold text-amber-400">{loanAmountUF.toLocaleString()} UF</span>
              </div>
            </div>

            {/* RCI Risk & Pre-qualification Gauge */}
            <div className={`p-4 rounded-2xl border text-xs space-y-2 ${
              isApproved 
                ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300' 
                : 'bg-rose-950/40 border-rose-500/40 text-rose-300'
            }`}>
              <div className="flex items-center justify-between font-bold">
                <span className="flex items-center gap-1.5">
                  {isApproved ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                  Carga Financiera RCI: {rciRatio.toFixed(1)}% (Máximo sugerido: 28%)
                </span>
                <span className="uppercase text-[10px] px-2 py-0.5 rounded-full bg-slate-950 font-black">
                  {isApproved ? 'Califica Bancariamente ✓' : 'Riesgo de Rechazo ⚠️'}
                </span>
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                Ingreso mínimo consolidado requerido para esta cuota: <strong>${minRequiredIncomeCLP.toLocaleString('es-CL')} líquido</strong>.
                {!isApproved && ' Se sugiere complementar renta con un codeudor solidario o aumentar el pie.'}
              </p>
            </div>

            {/* Detailed Operational Costs Table */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-slate-300">
                <span className="flex items-center gap-1.5">
                  <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
                  Desglose de Gastos Operacionales de Cierre (Chile):
                </span>
                <span className="text-amber-400">Total: ${totalOperacionalesCLP.toLocaleString('es-CL')} ({totalOperacionalesUF} UF)</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex justify-between">
                  <span className="text-slate-400">Tasación Bancaria:</span>
                  <span className="font-bold text-white">${tasacionCLP.toLocaleString('es-CL')} (3 UF)</span>
                </div>

                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex justify-between">
                  <span className="text-slate-400">Estudio de Títulos Banco:</span>
                  <span className="font-bold text-white">${estudioTitulosCLP.toLocaleString('es-CL')} (6 UF)</span>
                </div>

                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex justify-between">
                  <span className="text-slate-400">Borrador Escritura:</span>
                  <span className="font-bold text-white">${borradorEscrituraCLP.toLocaleString('es-CL')} (4 UF)</span>
                </div>

                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex justify-between">
                  <span className="text-slate-400">Imp. Timbres ({hasDFL2 ? '0,2% DFL-2' : '0,8% General'}):</span>
                  <span className="font-bold text-amber-300">${impuestoTimbresCLP.toLocaleString('es-CL')}</span>
                </div>

                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex justify-between">
                  <span className="text-slate-400">Inscripción CBR:</span>
                  <span className="font-bold text-white">${conservadorCBRCLP.toLocaleString('es-CL')}</span>
                </div>

                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex justify-between">
                  <span className="text-slate-400">Gastos Notaría:</span>
                  <span className="font-bold text-white">${gastosNotarialesCLP.toLocaleString('es-CL')}</span>
                </div>
              </div>
            </div>

            {/* Total Cash Required on Closing Day */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950/80 to-slate-950 border border-emerald-500/50 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase text-emerald-400 block">
                  Total de Bolsillo Requerido para Comprar (Pie + Gastos):
                </span>
                <span className="text-xs text-slate-300">
                  Pie ({piePercent}%): ${pieCLP.toLocaleString('es-CL')} + Gastos: ${totalOperacionalesCLP.toLocaleString('es-CL')}
                </span>
              </div>
              <div className="text-right">
                <span className="text-2xl font-black text-white block">
                  ${totalCashNeededCLP.toLocaleString('es-CL')}
                </span>
                <span className="text-xs text-emerald-300 font-bold">({totalCashNeededUF} UF)</span>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

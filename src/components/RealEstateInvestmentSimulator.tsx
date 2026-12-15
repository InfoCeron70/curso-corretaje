import React, { useState, useEffect } from 'react';
import { DEFAULT_UF_VALUE } from '../services/economicIndicators';
import { 
  Building2, 
  DollarSign, 
  Percent, 
  TrendingUp, 
  Calendar, 
  CheckCircle2, 
  AlertTriangle, 
  FileText, 
  Printer, 
  Sparkles, 
  Layers, 
  ShieldCheck, 
  Copy, 
  Check, 
  Zap, 
  Clock, 
  ArrowRight,
  PieChart,
  Landmark
} from 'lucide-react';

export interface InvestmentScenario {
  // Purchase & Financing
  purchasePriceUF: number;
  downPaymentPct: number; // Pie % (e.g. 10%, 20%)
  mortgageTermYears: number; // 20, 25, 30 años
  mortgageAnnualRatePct: number; // e.g. 4.5% + UF
  operationalExpensesUF: number; // Notaría, CBRS, tasación, corretaje compra
  
  // Strategy: Long term rental vs Airbnb
  strategy: 'long_term' | 'short_term_airbnb';

  // Long term parameters
  monthlyRentCLP: number;
  vacancyMonthsPerYear: number;
  maintenanceReservePct: number;
  propertyManagementFeePct: number; // e.g. 7% + IVA administración
  annualContributionsCLP: number; // Contribuciones anuales

  // Short term / Airbnb parameters
  airbnbNightlyRateCLP: number;
  airbnbOccupancyPct: number; // e.g. 70% ocupación
  airbnbCleaningFeeCLP: number;
  airbnbPlatformFeePct: number; // e.g. 15% comisión plataforma + IVA
  airbnbMonthlyUtilitiesCLP: number; // Wifi, luz, agua, gas, streaming pagado por anfitrión
  airbnbFurnishingCostUF: number; // Costo amoblado inicial

  // Capital appreciation
  annualCapitalGainPct: number; // Plusvalía anual estimada (e.g. 4%)
  holdingPeriodYears: number; // Horizonte de salida (e.g. 5 o 10 años)
}

const INITIAL_INVESTMENT: InvestmentScenario = {
  purchasePriceUF: 3200,
  downPaymentPct: 20,
  mortgageTermYears: 25,
  mortgageAnnualRatePct: 4.8,
  operationalExpensesUF: 45,
  strategy: 'long_term',
  monthlyRentCLP: 450000,
  vacancyMonthsPerYear: 0.5,
  maintenanceReservePct: 5,
  propertyManagementFeePct: 7,
  annualContributionsCLP: 180000,
  airbnbNightlyRateCLP: 42000,
  airbnbOccupancyPct: 68,
  airbnbCleaningFeeCLP: 25000,
  airbnbPlatformFeePct: 15,
  airbnbMonthlyUtilitiesCLP: 85000,
  airbnbFurnishingCostUF: 120,
  annualCapitalGainPct: 4.5,
  holdingPeriodYears: 5
};

export const RealEstateInvestmentSimulator: React.FC<{ initialUfValue?: number }> = ({
  initialUfValue = DEFAULT_UF_VALUE
}) => {
  const [inv, setInv] = useState<InvestmentScenario>(INITIAL_INVESTMENT);
  const [ufRateCLP, setUfRateCLP] = useState<number>(initialUfValue);
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    if (initialUfValue > 0) {
      setUfRateCLP(initialUfValue);
    }
  }, [initialUfValue]);

  // Financial Calculations
  const downPaymentUF = inv.purchasePriceUF * (inv.downPaymentPct / 100);
  const downPaymentCLP = downPaymentUF * ufRateCLP;
  const loanAmountUF = inv.purchasePriceUF - downPaymentUF;
  
  // Total Initial Equity Invested (Pie + Gastos Operacionales + Amoblado si Airbnb)
  const initialFurnishingUF = inv.strategy === 'short_term_airbnb' ? inv.airbnbFurnishingCostUF : 0;
  const totalInitialEquityUF = downPaymentUF + inv.operationalExpensesUF + initialFurnishingUF;
  const totalInitialEquityCLP = totalInitialEquityUF * ufRateCLP;

  // Monthly Mortgage Payment Calculation (French Amortization in UF)
  const monthlyRate = (inv.mortgageAnnualRatePct / 100) / 12;
  const totalMonths = inv.mortgageTermYears * 12;
  const monthlyMortgageUF = (loanAmountUF * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / (Math.pow(1 + monthlyRate, totalMonths) - 1);
  const monthlyMortgageCLP = monthlyMortgageUF * ufRateCLP;

  // Income & Expenses Calculation: Long Term (12 meses)
  const effectiveOccupancyFactorLT = (12 - inv.vacancyMonthsPerYear) / 12;
  const grossAnnualRentCLP_LT = (inv.monthlyRentCLP * 12) * effectiveOccupancyFactorLT;
  const mgmtFeeAnnualCLP_LT = grossAnnualRentCLP_LT * (inv.propertyManagementFeePct / 100);
  const maintenanceAnnualCLP_LT = grossAnnualRentCLP_LT * (inv.maintenanceReservePct / 100);
  const totalAnnualOpExCLP_LT = mgmtFeeAnnualCLP_LT + maintenanceAnnualCLP_LT + inv.annualContributionsCLP;
  const netOperatingIncomeAnnualCLP_LT = grossAnnualRentCLP_LT - totalAnnualOpExCLP_LT;
  const annualDebtServiceCLP_LT = monthlyMortgageCLP * 12;
  const annualCashFlowCLP_LT = netOperatingIncomeAnnualCLP_LT - annualDebtServiceCLP_LT;
  const monthlyCashFlowCLP_LT = annualCashFlowCLP_LT / 12;

  // Income & Expenses Calculation: Short Term (Airbnb)
  const nightsBookedAnnual = 365 * (inv.airbnbOccupancyPct / 100);
  const grossAnnualRentCLP_ST = nightsBookedAnnual * inv.airbnbNightlyRateCLP;
  const platformFeeAnnualCLP_ST = grossAnnualRentCLP_ST * (inv.airbnbPlatformFeePct / 100);
  const utilitiesAnnualCLP_ST = inv.airbnbMonthlyUtilitiesCLP * 12;
  const totalAnnualOpExCLP_ST = platformFeeAnnualCLP_ST + utilitiesAnnualCLP_ST + inv.annualContributionsCLP + (grossAnnualRentCLP_ST * 0.05); // 5% mantención rotativa
  const netOperatingIncomeAnnualCLP_ST = grossAnnualRentCLP_ST - totalAnnualOpExCLP_ST;
  const annualCashFlowCLP_ST = netOperatingIncomeAnnualCLP_ST - annualDebtServiceCLP_LT;
  const monthlyCashFlowCLP_ST = annualCashFlowCLP_ST / 12;

  // Active Strategy Metrics
  const activeGrossAnnualCLP = inv.strategy === 'long_term' ? grossAnnualRentCLP_LT : grossAnnualRentCLP_ST;
  const activeNetOperatingIncomeCLP = inv.strategy === 'long_term' ? netOperatingIncomeAnnualCLP_LT : netOperatingIncomeAnnualCLP_ST;
  const activeAnnualCashFlowCLP = inv.strategy === 'long_term' ? annualCashFlowCLP_LT : annualCashFlowCLP_ST;
  const activeMonthlyCashFlowCLP = inv.strategy === 'long_term' ? monthlyCashFlowCLP_LT : monthlyCashFlowCLP_ST;

  // Returns
  const propertyTotalCostCLP = inv.purchasePriceUF * ufRateCLP;
  const grossCapRatePct = (activeGrossAnnualCLP / propertyTotalCostCLP) * 100;
  const netCapRatePct = (activeNetOperatingIncomeCLP / propertyTotalCostCLP) * 100;
  const cashOnCashReturnPct = (activeAnnualCashFlowCLP / totalInitialEquityCLP) * 100;

  // Projected Value at Exit
  const projectedFutureValueUF = inv.purchasePriceUF * Math.pow(1 + (inv.annualCapitalGainPct / 100), inv.holdingPeriodYears);
  const projectedAppreciationUF = projectedFutureValueUF - inv.purchasePriceUF;

  const handleCopyReport = () => {
    let t = `========================================================\n`;
    t += `EVALUACIÓN FINANCIERA DE INVERSIÓN INMOBILIARIA\n`;
    t += `========================================================\n\n`;
    t += `1. DATOS DE COMPRA & APALANCAMIENTO:\n`;
    t += `- Precio Compra: ${inv.purchasePriceUF.toLocaleString('es-CL')} UF ($${Math.round(propertyTotalCostCLP).toLocaleString('es-CL')} CLP)\n`;
    t += `- Pie (${inv.downPaymentPct}%): ${downPaymentUF.toLocaleString('es-CL')} UF | Crédito (${100 - inv.downPaymentPct}%): ${loanAmountUF.toLocaleString('es-CL')} UF\n`;
    t += `- Dividendo Estimado: ${monthlyMortgageUF.toFixed(2)} UF/mes ($${Math.round(monthlyMortgageCLP).toLocaleString('es-CL')} CLP/mes)\n`;
    t += `- Capital Inicial Total (Pie + Gastos): ${totalInitialEquityUF.toLocaleString('es-CL')} UF\n\n`;
    t += `2. ESTRATEGIA SELECCIONADA: ${inv.strategy === 'long_term' ? 'Arriendo Tradicional Anual' : 'Arriendo Temporal Airbnb'}\n`;
    t += `- Cap Rate Bruto: ${grossCapRatePct.toFixed(2)}% anual\n`;
    t += `- Cap Rate Neto (NOI): ${netCapRatePct.toFixed(2)}% anual\n`;
    t += `- Cash on Cash Return (Rentabilidad sobre Pie): ${cashOnCashReturnPct.toFixed(2)}% anual\n`;
    t += `- Flujo de Caja Libre (Bolsillo): $${Math.round(activeMonthlyCashFlowCLP).toLocaleString('es-CL')} CLP/mes ($${Math.round(activeAnnualCashFlowCLP).toLocaleString('es-CL')} CLP/año)\n\n`;
    t += `3. PROYECCIÓN DE PLUSVALÍA A ${inv.holdingPeriodYears} AÑOS:\n`;
    t += `- Valor Futuro Estimado: ${Math.round(projectedFutureValueUF).toLocaleString('es-CL')} UF (+${Math.round(projectedAppreciationUF).toLocaleString('es-CL')} UF de plusvalía)\n`;
    
    navigator.clipboard.writeText(t);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-violet-950/40 via-slate-900 to-indigo-950/40 border border-violet-500/30 shadow-2xl relative overflow-hidden">
        <div className="max-w-3xl space-y-2 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-400 text-xs font-bold uppercase">
            <TrendingUp className="w-3.5 h-3.5" />
            Inversiones & Rentabilidad Inmobiliaria
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white">
            Simulador de Rentabilidad, Cap Rate & Cash-on-Cash (Tradicional vs. Airbnb)
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Evalúa proyectos de inversión residencial con cálculo de dividendo hipotecario francés, NOI (Net Operating Income), Cap Rate real, flujo de caja mensual y comparativa directa entre arriendo a 12 meses y modelo vacacional / días.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        
        {/* Left Column: Input Form (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          
          {/* Purchase & Mortgage */}
          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-slate-300 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Landmark className="w-4 h-4 text-violet-600 dark:text-violet-400" />
              <span>1. Adquisición y Financiamiento Hipotecario</span>
            </h3>

            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700 dark:text-slate-300">Precio de Compra (UF)</label>
                <input
                  type="number"
                  value={inv.purchasePriceUF}
                  onChange={(e) => setInv({ ...inv, purchasePriceUF: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-bold"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 dark:text-slate-300">Pie Inicial (%)</label>
                <div className="flex gap-1.5">
                  {[10, 15, 20, 30].map(pct => (
                    <button
                      key={pct}
                      type="button"
                      onClick={() => setInv({ ...inv, downPaymentPct: pct })}
                      className={`flex-1 py-2 rounded-xl font-bold text-xs cursor-pointer transition-all ${
                        inv.downPaymentPct === pct
                          ? 'bg-violet-600 text-white shadow-sm'
                          : 'bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {pct}%
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 dark:text-slate-300">Plazo Crédito (Años)</label>
                <select
                  value={inv.mortgageTermYears}
                  onChange={(e) => setInv({ ...inv, mortgageTermYears: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-bold"
                >
                  <option value={15}>15 años</option>
                  <option value={20}>20 años</option>
                  <option value={25}>25 años</option>
                  <option value={30}>30 años</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 dark:text-slate-300">Tasa Interés Anual (UF + %)</label>
                <input
                  type="number"
                  step="0.1"
                  value={inv.mortgageAnnualRatePct}
                  onChange={(e) => setInv({ ...inv, mortgageAnnualRatePct: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-bold"
                />
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-violet-500/10 border border-violet-500/20 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-violet-950 dark:text-violet-300 font-bold">Dividendo Mensual Proyectado:</span>
              <span className="font-mono font-black text-violet-600 dark:text-violet-400 text-sm">
                {monthlyMortgageUF.toFixed(2)} UF/mes (${Math.round(monthlyMortgageCLP).toLocaleString('es-CL')} CLP)
              </span>
            </div>
          </div>

          {/* Strategy Selection & Rental Parameters */}
          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-slate-300 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>2. Estrategia de Explotación del Inmueble</span>
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setInv({ ...inv, strategy: 'long_term' })}
                className={`p-3 rounded-2xl border text-left cursor-pointer transition-all ${
                  inv.strategy === 'long_term'
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-950 dark:text-emerald-200 ring-1 ring-emerald-400'
                    : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                <div className="font-bold text-xs">🏢 Arriendo Tradicional (12 Meses)</div>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                  Estabilidad de flujo, menor rotación y menor costo operacional.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setInv({ ...inv, strategy: 'short_term_airbnb' })}
                className={`p-3 rounded-2xl border text-left cursor-pointer transition-all ${
                  inv.strategy === 'short_term_airbnb'
                    ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-500 text-amber-950 dark:text-amber-200 ring-1 ring-amber-400'
                    : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                <div className="font-bold text-xs">🏖️ Rentas Cortas (Airbnb / Días)</div>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                  Mayor potencial de ingreso, sensible a tasa de ocupación.
                </p>
              </button>
            </div>

            {/* Inputs based on strategy */}
            {inv.strategy === 'long_term' ? (
              <div className="grid sm:grid-cols-3 gap-3 text-xs pt-2">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 dark:text-slate-300">Arriendo Mensual (CLP)</label>
                  <input
                    type="number"
                    value={inv.monthlyRentCLP}
                    onChange={(e) => setInv({ ...inv, monthlyRentCLP: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-bold text-emerald-600 dark:text-emerald-400"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 dark:text-slate-300">Vacancia Estimada</label>
                  <select
                    value={inv.vacancyMonthsPerYear}
                    onChange={(e) => setInv({ ...inv, vacancyMonthsPerYear: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
                  >
                    <option value={0}>0 meses (100% ocupado)</option>
                    <option value={0.5}>15 días al año</option>
                    <option value={1}>1 mes al año</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 dark:text-slate-300">Comisión Administración</label>
                  <input
                    type="number"
                    value={inv.propertyManagementFeePct}
                    onChange={(e) => setInv({ ...inv, propertyManagementFeePct: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
                  />
                </div>
              </div>
            ) : (
              <div className="grid sm:grid-cols-3 gap-3 text-xs pt-2">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 dark:text-slate-300">Tarifa Promedio Noche (CLP)</label>
                  <input
                    type="number"
                    value={inv.airbnbNightlyRateCLP}
                    onChange={(e) => setInv({ ...inv, airbnbNightlyRateCLP: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-bold text-amber-600 dark:text-amber-400"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 dark:text-slate-300">Ocupación Anual (%)</label>
                  <input
                    type="number"
                    value={inv.airbnbOccupancyPct}
                    onChange={(e) => setInv({ ...inv, airbnbOccupancyPct: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-bold"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 dark:text-slate-300">Gasto Servicios Mensual (CLP)</label>
                  <input
                    type="number"
                    value={inv.airbnbMonthlyUtilitiesCLP}
                    onChange={(e) => setInv({ ...inv, airbnbMonthlyUtilitiesCLP: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
                  />
                </div>
              </div>
            )}
          </div>

        </div>

        {/* Right Column: Executive Dashboard & Returns (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 text-white space-y-5 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <span className="text-[10px] font-bold text-violet-400 uppercase tracking-wider block">
                  Métricas de Rentabilidad
                </span>
                <h4 className="text-base font-extrabold text-white">Retorno sobre la Inversión</h4>
              </div>
              <PieChart className="w-5 h-5 text-violet-400" />
            </div>

            <div className="space-y-3">
              {/* Cap Rates */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 space-y-0.5">
                  <span className="text-[10px] text-slate-400 font-bold block">Cap Rate Bruto:</span>
                  <span className="font-mono font-black text-lg text-emerald-400">
                    {grossCapRatePct.toFixed(2)}%
                  </span>
                </div>
                <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 space-y-0.5">
                  <span className="text-[10px] text-slate-400 font-bold block">Cap Rate Neto (NOI):</span>
                  <span className="font-mono font-black text-lg text-violet-400">
                    {netCapRatePct.toFixed(2)}%
                  </span>
                </div>
              </div>

              {/* Cash on Cash */}
              <div className="p-4 rounded-2xl bg-violet-950/60 border border-violet-500/40 space-y-1">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-violet-200">Cash on Cash Return (Rendimiento sobre Pie):</span>
                  <span className="font-mono font-black text-violet-300 text-lg">
                    {cashOnCashReturnPct.toFixed(2)}%
                  </span>
                </div>
                <p className="text-[10px] text-violet-300/80">
                  Retorno anual neto de bolsillo sobre el capital efectivamente desembolsado ({totalInitialEquityUF.toLocaleString('es-CL')} UF).
                </p>
              </div>

              {/* Monthly Cashflow */}
              <div className={`p-4 rounded-2xl border space-y-1 ${
                activeMonthlyCashFlowCLP >= 0 
                  ? 'bg-emerald-950/50 border-emerald-500/40 text-emerald-200' 
                  : 'bg-rose-950/50 border-rose-500/40 text-rose-200'
              }`}>
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold">Flujo de Caja Libre Mensual:</span>
                  <span className="font-mono font-black text-base">
                    ${Math.round(activeMonthlyCashFlowCLP).toLocaleString('es-CL')} CLP
                  </span>
                </div>
                <div className="flex justify-between text-[11px] opacity-80">
                  <span>Flujo anual neto:</span>
                  <span className="font-mono font-bold">${Math.round(activeAnnualCashFlowCLP).toLocaleString('es-CL')} CLP</span>
                </div>
              </div>

              {/* Capital Appreciation Exit */}
              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1 text-xs text-slate-300">
                <div className="flex justify-between">
                  <span>Plusvalía Proyectada ({inv.holdingPeriodYears} años):</span>
                  <span className="font-mono font-bold text-amber-300">+{Math.round(projectedAppreciationUF).toLocaleString('es-CL')} UF</span>
                </div>
                <div className="flex justify-between text-[11px] text-slate-400">
                  <span>Valor Futuro Estimado:</span>
                  <span className="font-mono">{Math.round(projectedFutureValueUF).toLocaleString('es-CL')} UF</span>
                </div>
              </div>

              <button
                onClick={handleCopyReport}
                className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-violet-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Evaluación Copiada' : 'Copiar Dictamen de Inversión'}</span>
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

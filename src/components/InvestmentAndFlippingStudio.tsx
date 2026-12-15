import React, { useState, useEffect } from 'react';
import { DEFAULT_UF_VALUE } from '../services/economicIndicators';
import { 
  TrendingUp, 
  DollarSign, 
  Layers, 
  Percent, 
  ArrowRightLeft, 
  FileSignature, 
  Building, 
  Sparkles, 
  Copy, 
  Check, 
  ShieldAlert, 
  Calendar, 
  Calculator,
  PieChart
} from 'lucide-react';

export const InvestmentAndFlippingStudio: React.FC<{
  onEarnXP?: (xp: number, action: string) => void;
  liveUfValue?: number;
}> = ({ onEarnXP, liveUfValue = DEFAULT_UF_VALUE }) => {
  const [activeTab, setActiveTab] = useState<'cap_rate' | 'flipping_cession' | 'en_verde_vs_inmediata'>('cap_rate');
  const [copied, setCopied] = useState<boolean>(false);

  // 1. Cap Rate & Cash on Cash State
  const [purchasePriceUF, setPurchasePriceUF] = useState<number>(3500);
  const [monthlyRentCLP, setMonthlyRentCLP] = useState<number>(550000);
  const [ufValue, setUfValue] = useState<number>(liveUfValue);

  useEffect(() => {
    if (liveUfValue > 0) {
      setUfValue(liveUfValue);
    }
  }, [liveUfValue]);
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(20);
  const [annualVacancyMonths, setAnnualVacancyMonths] = useState<number>(0.5);
  const [monthlyMgmtFeePercent, setMonthlyMgmtFeePercent] = useState<number>(8); // 8% fee
  const [annualContribCLP, setAnnualContribCLP] = useState<number>(240000);
  const [monthlyCommonExpensesOwnerCLP, setMonthlyCommonExpensesOwnerCLP] = useState<number>(0);
  const [monthlyMortgageDividendCLP, setMonthlyMortgageDividendCLP] = useState<number>(380000);

  // Calculations for Cap Rate
  const annualGrossRentCLP = monthlyRentCLP * (12 - annualVacancyMonths);
  const annualMgmtFeeCLP = (monthlyRentCLP * 12) * (monthlyMgmtFeePercent / 100);
  const annualCommonExpensesOwnerCLP = monthlyCommonExpensesOwnerCLP * 12;
  const totalAnnualOperatingExpensesCLP = annualMgmtFeeCLP + annualContribCLP + annualCommonExpensesOwnerCLP;
  
  const annualNOICLP = Math.max(0, annualGrossRentCLP - totalAnnualOperatingExpensesCLP);
  const propertyPriceCLP = purchasePriceUF * ufValue;
  const capRateGrossPercent = (propertyPriceCLP > 0) ? ((monthlyRentCLP * 12) / propertyPriceCLP) * 100 : 0;
  const capRateNetPercent = (propertyPriceCLP > 0) ? (annualNOICLP / propertyPriceCLP) * 100 : 0;

  // Cash on Cash Return
  const annualMortgagePaymentCLP = monthlyMortgageDividendCLP * 12;
  const annualNetCashflowCLP = annualNOICLP - annualMortgagePaymentCLP;
  const initialEquityInvestedCLP = (purchasePriceUF * (downPaymentPercent / 100)) * ufValue + (purchasePriceUF * 0.02 * ufValue); // down payment + 2% closing costs
  const cashOnCashPercent = (initialEquityInvestedCLP > 0) ? (annualNetCashflowCLP / initialEquityInvestedCLP) * 100 : 0;

  // 2. Flipping & Promissory Assignment State (Cesión de Promesas)
  const [promissoryPriceUF, setPromissoryPriceUF] = useState<number>(2800);
  const [currentMarketPriceUF, setCurrentMarketPriceUF] = useState<number>(3600);
  const [paidDownPaymentUF, setPaidDownPaymentUF] = useState<number>(420); // 15% paid in installments
  const [developerTransferFeeUF, setDeveloperTransferFeeUF] = useState<number>(50); // Inmobiliaria fee for assignment
  const [brokerCessionCommissionPercent, setBrokerCessionCommissionPercent] = useState<number>(2.5); // Broker fee on total value

  // Calculations for Cession
  const capitalGainUF = currentMarketPriceUF - promissoryPriceUF;
  const cessionPriceForBuyerUF = paidDownPaymentUF + capitalGainUF; // What the new buyer pays to the assignor
  const brokerCommissionUF = currentMarketPriceUF * (brokerCessionCommissionPercent / 100);
  const netProfitAssignorUF = capitalGainUF - developerTransferFeeUF - brokerCommissionUF;
  const roiOnCapitalInvestedPercent = (paidDownPaymentUF > 0) ? (netProfitAssignorUF / paidDownPaymentUF) * 100 : 0;

  const handleCopyReport = () => {
    const text = `
=== INFORME DE INVERSIÓN INMOBILIARIA & RENTABILIDAD ===
Propiedad: Valor UF ${purchasePriceUF.toLocaleString('es-CL')} ($${Math.round(propertyPriceCLP).toLocaleString('es-CL')})
• Arriendo Mensual Estimado: $${monthlyRentCLP.toLocaleString('es-CL')}
• Cap Rate Bruto: ${capRateGrossPercent.toFixed(2)}% anual
• Cap Rate Neto (NOI real): ${capRateNetPercent.toFixed(2)}% anual
• Ingreso Operativo Neto (NOI Anual): $${Math.round(annualNOICLP).toLocaleString('es-CL')}
• Flujo de Caja Neto (Cashflow Anual): $${Math.round(annualNetCashflowCLP).toLocaleString('es-CL')}
• Rentabilidad Cash-on-Cash: ${cashOnCashPercent.toFixed(2)}% anual sobre el capital aportado
=========================================================
    `.trim();

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);

    if (onEarnXP) {
      onEarnXP(70, 'Calculó y exportó una Evaluación de Inversión y Cap Rate');
    }
  };

  return (
    <div className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 border border-emerald-500/30 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold uppercase tracking-wider">
              <TrendingUp className="w-3.5 h-3.5" />
              Inversión Inmobiliaria & Yield Management
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Simulador de Rentabilidad, Cap Rate & Cesión de Promesas
            </h1>
            <p className="text-slate-300 text-sm max-w-3xl leading-relaxed">
              Asesora a inversionistas con métricas financieras reales (Cap Rate Neto, Cash-on-Cash, Flujo de Caja) y estructura operaciones de Cesión de Promesas (Flipping inmobiliario) con cláusulas autorizadas.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 bg-slate-950/60 border border-emerald-500/30 rounded-xl p-3">
            <Percent className="w-8 h-8 text-emerald-400 shrink-0" />
            <div>
              <div className="text-[11px] text-slate-400 font-bold uppercase">Métrica Clave</div>
              <div className="text-sm font-black text-white">Cap Rate Neto + Cashflow</div>
            </div>
          </div>
        </div>
      </div>

      {/* Sub Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-3">
        {[
          { id: 'cap_rate', label: '1. Calculador de Cap Rate & Cash on Cash', icon: Calculator },
          { id: 'flipping_cession', label: '2. Cesión de Promesas (Flipping Inmobiliario)', icon: ArrowRightLeft },
          { id: 'en_verde_vs_inmediata', label: '3. En Blanco / En Verde vs. Entrega Inmediata', icon: Layers }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all cursor-pointer ${
                isActive 
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30' 
                  : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: CAP RATE & CASH ON CASH */}
      {activeTab === 'cap_rate' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Inputs (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3 shadow-xl text-xs">
              <h3 className="font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-2">
                <Building className="w-4 h-4" />
                Variables de Adquisición y Arriendo
              </h3>

              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-300 font-bold mb-1">Precio Compra (UF):</label>
                    <input
                      type="number"
                      value={purchasePriceUF}
                      onChange={(e) => setPurchasePriceUF(Number(e.target.value))}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 font-bold mb-1">Arriendo Mensual ($):</label>
                    <input
                      type="number"
                      value={monthlyRentCLP}
                      onChange={(e) => setMonthlyRentCLP(Number(e.target.value))}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-emerald-300 font-mono font-bold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-300 font-bold mb-1">Dividendo Mensual ($):</label>
                    <input
                      type="number"
                      value={monthlyMortgageDividendCLP}
                      onChange={(e) => setMonthlyMortgageDividendCLP(Number(e.target.value))}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 font-bold mb-1">% Pie Aportado:</label>
                    <input
                      type="number"
                      value={downPaymentPercent}
                      onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono font-bold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-300 font-bold mb-1">Vacancia Anual (Meses):</label>
                    <input
                      type="number"
                      step="0.5"
                      value={annualVacancyMonths}
                      onChange={(e) => setAnnualVacancyMonths(Number(e.target.value))}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 font-bold mb-1">Administración (%):</label>
                    <input
                      type="number"
                      value={monthlyMgmtFeePercent}
                      onChange={(e) => setMonthlyMgmtFeePercent(Number(e.target.value))}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono font-bold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-300 font-bold mb-1">Contribuciones Anuales del Propietario ($):</label>
                  <input
                    type="number"
                    value={annualContribCLP}
                    onChange={(e) => setAnnualContribCLP(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono font-bold"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Results Display (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5 shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-sm font-black text-white flex items-center gap-2">
                  <PieChart className="w-5 h-5 text-emerald-400" />
                  Métricas de Rentabilidad Inmobiliaria
                </h3>
                <button
                  onClick={handleCopyReport}
                  className="px-3 py-1.5 rounded-lg bg-emerald-600/30 hover:bg-emerald-600 text-emerald-200 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? '¡Copiado!' : 'Copiar Informe'}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                  <div className="text-[10px] uppercase font-bold text-slate-400">Cap Rate Bruto</div>
                  <div className="text-2xl font-black text-slate-200 font-mono mt-1">
                    {capRateGrossPercent.toFixed(2)}%
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">Sin gastos ni vacancia</div>
                </div>

                <div className="bg-slate-950 p-4 rounded-xl border border-emerald-500/40">
                  <div className="text-[10px] uppercase font-bold text-emerald-400">Cap Rate Neto (NOI)</div>
                  <div className="text-2xl font-black text-emerald-300 font-mono mt-1">
                    {capRateNetPercent.toFixed(2)}%
                  </div>
                  <div className="text-[10px] text-emerald-500 mt-0.5">Rentabilidad Real del Inmueble</div>
                </div>

                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                  <div className="text-[10px] uppercase font-bold text-amber-400">Cash on Cash (CoC)</div>
                  <div className="text-2xl font-black text-amber-300 font-mono mt-1">
                    {cashOnCashPercent.toFixed(2)}%
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">Retorno sobre el Pie Invertido</div>
                </div>
              </div>

              {/* Monthly Cashflow Breakdown */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 text-xs">
                <div className="font-bold text-white flex justify-between">
                  <span>Flujo de Caja Mensual (Bolsillo Inversionista):</span>
                  <span className={`font-mono text-sm ${monthlyRentCLP - monthlyMortgageDividendCLP >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                    ${(monthlyRentCLP - monthlyMortgageDividendCLP).toLocaleString('es-CL')} / mes
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 leading-relaxed">
                  {monthlyRentCLP - monthlyMortgageDividendCLP >= 0 
                    ? '🟢 Propiedad auto-sustentable: El canon de arriendo cubre el dividendo hipotecario y genera excedente positivo.' 
                    : '🟡 Flujo deficitario: El inversionista debe aportar una diferencia mensual de su bolsillo para pagar el dividendo.'}
                </div>
              </div>

              <div className="bg-emerald-950/30 p-4 rounded-xl border border-emerald-500/30 text-xs text-emerald-200 space-y-1">
                <div className="font-bold text-white">Interpretación para tu Cliente Inversionista:</div>
                <p className="text-slate-300 leading-relaxed">
                  Un Cap Rate Neto entre <strong>4.5% y 6.5%</strong> se considera el estándar saludable en el mercado residencial de la Región Metropolitana. Adicionalmente, el inversionista percibe la <strong>amortización de capital</strong> del dividendo y la <strong>plusvalía histórica</strong> del sector (3% a 5% anual UF).
                </p>
              </div>

            </div>
          </div>

        </div>
      )}

      {/* TAB 2: FLIPPING & PROMISSORY ASSIGNMENT */}
      {activeTab === 'flipping_cession' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-xl">
          <div className="flex items-center gap-3 border-b border-slate-800 pb-3">
            <ArrowRightLeft className="w-6 h-6 text-emerald-400" />
            <div>
              <h3 className="text-sm font-black text-white">Estructuración Financiera de Cesión de Promesa (Flipping)</h3>
              <p className="text-xs text-slate-400">Monetiza la plusvalía ganada durante la fase "En Verde" antes de la firma de la escritura definitiva</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            <div className="lg:col-span-5 space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-bold mb-1">Precio Promesado Original "En Blanco/Verde" (UF):</label>
                <input
                  type="number"
                  value={promissoryPriceUF}
                  onChange={(e) => setPromissoryPriceUF(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono font-bold"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-bold mb-1">Precio Actual de Mercado al Entregar (UF):</label>
                <input
                  type="number"
                  value={currentMarketPriceUF}
                  onChange={(e) => setCurrentMarketPriceUF(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-emerald-300 font-mono font-bold"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-bold mb-1">Pie Efectivamente Pagado en Cuotas (UF):</label>
                <input
                  type="number"
                  value={paidDownPaymentUF}
                  onChange={(e) => setPaidDownPaymentUF(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-bold mb-1">Cobro Inmobiliaria por Cesión (UF):</label>
                  <input
                    type="number"
                    value={developerTransferFeeUF}
                    onChange={(e) => setDeveloperTransferFeeUF(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-bold mb-1">Comisión Corredor Cesión (%):</label>
                  <input
                    type="number"
                    value={brokerCessionCommissionPercent}
                    onChange={(e) => setBrokerCessionCommissionPercent(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-amber-300 font-mono font-bold"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                  <div className="text-[10px] uppercase font-bold text-slate-400">Plusvalía Generada (Spread)</div>
                  <div className="text-xl font-black text-white font-mono mt-1">
                    UF {capitalGainUF.toLocaleString('es-CL')}
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">Diferencia entre compra y mercado</div>
                </div>

                <div className="bg-slate-950 p-4 rounded-xl border border-emerald-500/40">
                  <div className="text-[10px] uppercase font-bold text-emerald-400">Ganancia Neta del Cedente</div>
                  <div className="text-xl font-black text-emerald-300 font-mono mt-1">
                    UF {netProfitAssignorUF.toLocaleString('es-CL')}
                  </div>
                  <div className="text-[10px] text-emerald-500 mt-0.5">ROI: {roiOnCapitalInvestedPercent.toFixed(1)}% sobre capital invertido</div>
                </div>
              </div>

              {/* Step by step flow */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs space-y-2">
                <div className="font-bold text-amber-400 uppercase text-[10px]">Estructura de Cobro al Nuevo Comprador (Cesionario):</div>
                <div className="space-y-1 text-slate-300">
                  <div className="flex justify-between border-b border-slate-800/60 pb-1">
                    <span>1. Restitución del Pie ya pagado a la Inmobiliaria:</span>
                    <span className="font-bold text-white font-mono">UF {paidDownPaymentUF}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-800/60 pb-1">
                    <span>2. Pago por Cesión de Derechos (Ganancia acordada):</span>
                    <span className="font-bold text-white font-mono">UF {capitalGainUF}</span>
                  </div>
                  <div className="flex justify-between font-bold text-emerald-400 pt-1">
                    <span>Total que el nuevo comprador le paga al cedente en Notaría:</span>
                    <span className="font-mono">UF {cessionPriceForBuyerUF}</span>
                  </div>
                </div>
              </div>

              <div className="bg-amber-950/40 border border-amber-500/30 p-3 rounded-xl text-xs text-amber-200 flex items-start gap-2">
                <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Requisito Jurídico Ineludible:</strong> La Promesa original debe contener expresamente la cláusula: <em>"El promitente comprador queda facultado para ceder sus derechos a un tercero, sin más trámite ni penalización que la comunicación formal a la Inmobiliaria"</em>.
                </span>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* TAB 3: BLANCO / VERDE VS ENTREGA INMEDIATA */}
      {activeTab === 'en_verde_vs_inmediata' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5 shadow-xl">
          <h3 className="text-sm font-black text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-emerald-400" />
            Matriz Comparativa de Fases de Compra Inmobiliaria en Chile
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            
            <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
              <div className="text-xs font-black text-indigo-400 uppercase">1. En Blanco (Sin Excavación)</div>
              <ul className="space-y-1.5 text-slate-300 text-[11px]">
                <li>• <strong>Descuento:</strong> 15% al 25% bajo precio final.</li>
                <li>• <strong>Plazo de Entrega:</strong> 24 a 36 meses.</li>
                <li>• <strong>Pago del Pie:</strong> 24 a 36 cuotas sin interés.</li>
                <li>• <strong>Póliza de Garantía:</strong> Exigir Póliza de Seguro de Venta en Blanco (Art. 138 bis LGUC).</li>
                <li>• <strong>Perfil:</strong> Inversionista puro que busca máxima plusvalía.</li>
              </ul>
            </div>

            <div className="bg-slate-950 p-5 rounded-2xl border border-emerald-500/40 space-y-3 shadow-lg shadow-emerald-950/20">
              <div className="text-xs font-black text-emerald-400 uppercase">2. En Verde (Obra Gruesa)</div>
              <ul className="space-y-1.5 text-slate-300 text-[11px]">
                <li>• <strong>Descuento:</strong> 8% al 15% bajo precio final.</li>
                <li>• <strong>Plazo de Entrega:</strong> 12 a 24 meses.</li>
                <li>• <strong>Pago del Pie:</strong> 12 a 24 cuotas con tarjeta o cheque.</li>
                <li>• <strong>Seguridad:</strong> Proyecto en edificación avanzada visible.</li>
                <li>• <strong>Perfil:</strong> Equilibrio ideal entre plusvalía y certidumbre.</li>
              </ul>
            </div>

            <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
              <div className="text-xs font-black text-amber-400 uppercase">3. Entrega Inmediata (Con Recepción DOM)</div>
              <ul className="space-y-1.5 text-slate-300 text-[11px]">
                <li>• <strong>Descuento:</strong> 0% a 5% (promociones de stock).</li>
                <li>• <strong>Plazo de Entrega:</strong> 30 a 60 días (escrituración).</li>
                <li>• <strong>Pago del Pie:</strong> Contado o "Bono Pie" del 10%.</li>
                <li>• <strong>Renta Instantánea:</strong> Se puede arrendar de inmediato.</li>
                <li>• <strong>Perfil:</strong> Comprador que necesita habitar o rentar ya.</li>
              </ul>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

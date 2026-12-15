import React, { useState, useEffect } from 'react';
import { DEFAULT_UF_VALUE } from '../services/economicIndicators';
import { 
  Calculator, 
  DollarSign, 
  TrendingUp, 
  Receipt, 
  Home, 
  Layers,
  Sparkles,
  CheckCircle2,
  FileSpreadsheet,
  BarChart3,
  Scale
} from 'lucide-react';
import { UrbanCabidaSimulator } from './UrbanCabidaSimulator';
import { AcmMarketAnalysis } from './AcmMarketAnalysis';
import { CapitalGainsTaxSimulator } from './CapitalGainsTaxSimulator';
import { RealEstateInvestmentSimulator } from './RealEstateInvestmentSimulator';

interface CalculatorsHubProps {
  liveUfValue?: number;
}

export const CalculatorsHub: React.FC<CalculatorsHubProps> = ({ liveUfValue = DEFAULT_UF_VALUE }) => {
  const [activeCalc, setActiveCalc] = useState<'commission' | 'acm' | 'investment' | 'tax' | 'cabida' | 'caprate' | 'closing' | 'mortgage'>('commission');

  // --- 1. Commission Calc State ---
  const [commType, setCommType] = useState<'sale' | 'rent'>('sale');
  const [propertyPrice, setPropertyPrice] = useState<number>(141500000); // Base slide 65
  const [sellerRate, setSellerRate] = useState<number>(2.0);
  const [buyerRate, setBuyerRate] = useState<number>(2.0);
  const [rentPrice, setRentPrice] = useState<number>(600000);
  const [includeIva, setIncludeIva] = useState<boolean>(true);

  let sellerCommNet = 0;
  let buyerCommNet = 0;

  if (commType === 'sale') {
    sellerCommNet = (propertyPrice * sellerRate) / 100;
    buyerCommNet = (propertyPrice * buyerRate) / 100;
  } else {
    sellerCommNet = (rentPrice * 50) / 100; // 50% first month
    buyerCommNet = (rentPrice * 50) / 100;
  }

  const totalCommNet = sellerCommNet + buyerCommNet;
  const ivaAmount = includeIva ? totalCommNet * 0.19 : 0;
  const totalCommGross = totalCommNet + ivaAmount;

  // --- 2. Cap Rate State (Slide 65) ---
  const [assetValue, setAssetValue] = useState<number>(141500000); // Slide 65: $141.500.000
  const [monthlyRent, setMonthlyRent] = useState<number>(593000); // Slide 65: $593.000/mes -> $7.116.000 anual (5.03% Cap Rate)
  const [annualTaxes, setAnnualTaxes] = useState<number>(450000); // Contribuciones
  const [annualMaintenance, setAnnualMaintenance] = useState<number>(300000);
  const [vacancyPct, setVacancyPct] = useState<number>(5); // 5%

  const grossAnnualRent = monthlyRent * 12;
  const vacancyCost = (grossAnnualRent * vacancyPct) / 100;
  const totalAnnualExpenses = annualTaxes + annualMaintenance + vacancyCost;
  const netOperatingIncome = grossAnnualRent - totalAnnualExpenses;

  const grossYield = (grossAnnualRent / assetValue) * 100;
  const netCapRate = (netOperatingIncome / assetValue) * 100;
  const paybackYears = netOperatingIncome > 0 ? (assetValue / netOperatingIncome).toFixed(1) : 'N/A';

  // --- 3. Closing Costs State (Slides 19 & 72) ---
  const [closingPrice, setClosingPrice] = useState<number>(141500000);
  const [ufValue, setUfValue] = useState<number>(liveUfValue);
  const [isDfl2, setIsDfl2] = useState<boolean>(true);

  useEffect(() => {
    if (liveUfValue > 0) {
      setUfValue(liveUfValue);
    }
  }, [liveUfValue]);

  // Aranceles oficiales del manual:
  const tasacionBancaria = 2.5 * ufValue; // 2.5 UF
  const estudioTitulos = 3.5 * ufValue; // 3.5 UF
  const redaccionEscritura = 2.5 * ufValue; // 2.5 UF
  const notariaEscritura = 100000;
  const notariaInstruccion = 70000;
  const totalNotaria = notariaEscritura + notariaInstruccion;
  // Impuesto Timbres y Estampillas DL 3.475 (0.8% normal o 0.2% DFL2 sobre 80% crédito)
  const mortgageCredit = closingPrice * 0.8;
  const timbresRate = isDfl2 ? 0.002 : 0.008;
  const timbresCost = mortgageCredit * timbresRate;
  // CBRS: 0.2% del precio con tope legal de $262.200 (incluye copia)
  const cbrInscripcion = Math.min(closingPrice * 0.002, 262200);
  const cbrGP = 6600; // Certificado Hipotecas y Gravámenes
  const cbrVigencia = 4600; // Copia con Vigencia
  const totalCbr = cbrInscripcion + cbrGP + cbrVigencia;

  const totalGastosOperacionales = tasacionBancaria + estudioTitulos + redaccionEscritura + totalNotaria + timbresCost + totalCbr;

  // --- 4. Mortgage Calc State (Slide 71) ---
  const [loanAmount, setLoanAmount] = useState<number>(113200000); // 80% de $141.500.000
  const [annualRate, setAnnualRate] = useState<number>(4.8);
  const [loanYears, setLoanYears] = useState<number>(25);

  const monthlyRate = annualRate / 100 / 12;
  const totalMonths = loanYears * 12;
  const monthlyPayment = monthlyRate > 0 
    ? (loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, totalMonths))) / (Math.pow(1 + monthlyRate, totalMonths) - 1)
    : loanAmount / totalMonths;
  const requiredIncome25 = monthlyPayment / 0.25; // 25% debt-to-income ratio (Slide 71)
  const requiredIncome30 = monthlyPayment / 0.30; // 30% debt-to-income ratio

  // --- 5. Estudio de Cabida Simplificado (Slide 53-54) ---
  const [lotArea, setLotArea] = useState<number>(1250); // m² terreno (Ejemplo diapositiva 54)
  const [lotFront, setLotFront] = useState<number>(25); // m frente
  const [lotDepth, setLotDepth] = useState<number>(50); // m fondo
  const [coefConstructibilidad, setCoefConstructibilidad] = useState<number>(4.0); // Coef. 4.0
  const [coefOcupacion, setCoefOcupacion] = useState<number>(0.5); // Coef. 0.5
  const [antejardinDist, setAntejardinDist] = useState<number>(5); // 5m
  const [medianeroDist, setMedianeroDist] = useState<number>(5); // 5m
  const [maxHeightMeters, setMaxHeightMeters] = useState<number>(21); // Altura en metros o pisos

  const maxBuildableArea = lotArea * coefConstructibilidad; // m² totales construibles
  const maxGroundFootprint = lotArea * coefOcupacion; // m² huella primer piso
  const landPricePerM2 = closingPrice / lotArea;
  const landCostPerBuildableM2 = closingPrice / maxBuildableArea;

  const formatCLP = (val: number) => {
    return new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 }).format(val);
  };

  return (
    <div className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      
      {/* Header */}
      <div className="rounded-3xl bg-gradient-to-r from-purple-950/50 via-purple-900/30 to-slate-900 dark:from-purple-950/50 dark:via-slate-900 dark:to-slate-900 border border-purple-500/30 p-6 sm:p-8 relative overflow-hidden shadow-2xl">
        <div className="relative z-10 max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-700 dark:text-purple-400 text-xs font-bold uppercase">
            <Calculator className="w-3.5 h-3.5" />
            Set de Herramientas y Cálculos Oficiales
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Calculadoras Financieras, Urbanísticas y de Honorarios
          </h1>
          <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm leading-relaxed">
            Métricas ajustadas al manual: honorarios de corretaje (2% compraventa / 50% arriendo + IVA), tasa de capitalización de renta (Cap Rate), gastos operacionales hipotecarios y aranceles CBRS ($262.200 tope), capacidad de dividendo y estudio de cabida simplificado (OGUC / PRC).
          </p>
        </div>
      </div>

      {/* Navigation Tabs (8 Responsive Calculator Cards) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-2.5">
        <button
          onClick={() => setActiveCalc('acm')}
          className={`p-3 rounded-2xl border text-left transition-all ${
            activeCalc === 'acm'
              ? 'bg-purple-600 text-white border-purple-500 shadow-lg shadow-purple-500/20 ring-1 ring-purple-400'
              : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
          }`}
        >
          <BarChart3 className="w-4 h-4 mb-1 text-indigo-400" />
          <span className="font-bold text-xs block">ACM de Mercado</span>
          <span className="text-[10px] text-purple-200">Tasación Homog.</span>
        </button>

        <button
          onClick={() => setActiveCalc('investment')}
          className={`p-3 rounded-2xl border text-left transition-all ${
            activeCalc === 'investment'
              ? 'bg-purple-600 text-white border-purple-500 shadow-lg shadow-purple-500/20 ring-1 ring-purple-400'
              : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
          }`}
        >
          <TrendingUp className="w-4 h-4 mb-1 text-violet-400" />
          <span className="font-bold text-xs block">Inversión & Airbnb</span>
          <span className="text-[10px] text-purple-200">Cap Rate & CoC</span>
        </button>

        <button
          onClick={() => setActiveCalc('tax')}
          className={`p-3 rounded-2xl border text-left transition-all ${
            activeCalc === 'tax'
              ? 'bg-purple-600 text-white border-purple-500 shadow-lg shadow-purple-500/20 ring-1 ring-purple-400'
              : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
          }`}
        >
          <Scale className="w-4 h-4 mb-1 text-emerald-400" />
          <span className="font-bold text-xs block">Tributación & 8000 UF</span>
          <span className="text-[10px] text-purple-200">Art. 17 N°8 LIR</span>
        </button>

        <button
          onClick={() => setActiveCalc('commission')}
          className={`p-3 rounded-2xl border text-left transition-all ${
            activeCalc === 'commission'
              ? 'bg-purple-600 text-white border-purple-500 shadow-lg shadow-purple-500/20 ring-1 ring-purple-400'
              : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
          }`}
        >
          <DollarSign className="w-4 h-4 mb-1 text-amber-400" />
          <span className="font-bold text-xs block">Honorarios & Comisión</span>
          <span className="text-[10px] text-purple-200">2% + IVA / 50%</span>
        </button>

        <button
          onClick={() => setActiveCalc('cabida')}
          className={`p-3 rounded-2xl border text-left transition-all ${
            activeCalc === 'cabida'
              ? 'bg-purple-600 text-white border-purple-500 shadow-lg shadow-purple-500/20 ring-1 ring-purple-400'
              : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
          }`}
        >
          <Layers className="w-4 h-4 mb-1 text-teal-400" />
          <span className="font-bold text-xs block">Estudio de Cabida</span>
          <span className="text-[10px] text-purple-200">CIP, OGUC & Suelo</span>
        </button>

        <button
          onClick={() => setActiveCalc('caprate')}
          className={`p-3 rounded-2xl border text-left transition-all ${
            activeCalc === 'caprate'
              ? 'bg-purple-600 text-white border-purple-500 shadow-lg shadow-purple-500/20 ring-1 ring-purple-400'
              : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
          }`}
        >
          <TrendingUp className="w-4 h-4 mb-1 text-emerald-400" />
          <span className="font-bold text-xs block">Cap Rate (Slide 65)</span>
          <span className="text-[10px] text-purple-200">Capitaliz. Renta</span>
        </button>

        <button
          onClick={() => setActiveCalc('closing')}
          className={`p-3 rounded-2xl border text-left transition-all ${
            activeCalc === 'closing'
              ? 'bg-purple-600 text-white border-purple-500 shadow-lg shadow-purple-500/20 ring-1 ring-purple-400'
              : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
          }`}
        >
          <Receipt className="w-4 h-4 mb-1 text-blue-400" />
          <span className="font-bold text-xs block">Gastos Op. & CBR</span>
          <span className="text-[10px] text-purple-200">Notaría & CBR</span>
        </button>

        <button
          onClick={() => setActiveCalc('mortgage')}
          className={`p-3 rounded-2xl border text-left transition-all ${
            activeCalc === 'mortgage'
              ? 'bg-purple-600 text-white border-purple-500 shadow-lg shadow-purple-500/20 ring-1 ring-purple-400'
              : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
          }`}
        >
          <Home className="w-4 h-4 mb-1 text-pink-400" />
          <span className="font-bold text-xs block">Dividendo & Renta</span>
          <span className="text-[10px] text-purple-200">25%-30% Líquido</span>
        </button>
      </div>

      {/* 0. ACM (ANÁLISIS COMPARATIVO DE MERCADO) */}
      {activeCalc === 'acm' && (
        <AcmMarketAnalysis initialUfValue={liveUfValue} />
      )}

      {/* 0.2 INVERSIÓN & AIRBNB VS TRADICIONAL */}
      {activeCalc === 'investment' && (
        <RealEstateInvestmentSimulator initialUfValue={liveUfValue} />
      )}

      {/* 0.5 TRIBUTACIÓN & 8.000 UF */}
      {activeCalc === 'tax' && (
        <CapitalGainsTaxSimulator initialUfValue={liveUfValue} />
      )}

      {/* 1. COMMISSION CALCULATOR */}
      {activeCalc === 'commission' && (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-4 shadow-xl">
            <h3 className="font-bold text-sm text-white border-b border-slate-800 pb-3">
              Parámetros de la Operación
            </h3>

            <div className="flex gap-2">
              <button
                onClick={() => setCommType('sale')}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                  commType === 'sale' ? 'bg-amber-500 text-slate-950' : 'bg-slate-950 text-slate-400 border border-slate-800'
                }`}
              >
                Compraventa (2% + 2%)
              </button>
              <button
                onClick={() => setCommType('rent')}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                  commType === 'rent' ? 'bg-amber-500 text-slate-950' : 'bg-slate-950 text-slate-400 border border-slate-800'
                }`}
              >
                Arrendamiento (50% + 50%)
              </button>
            </div>

            {commType === 'sale' ? (
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Precio de Venta ($ CLP)</label>
                  <input
                    type="number"
                    value={propertyPrice}
                    onChange={(e) => setPropertyPrice(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono text-sm"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">% Vendedor</label>
                    <input
                      type="number"
                      step="0.1"
                      value={sellerRate}
                      onChange={(e) => setSellerRate(Number(e.target.value))}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2 text-white font-mono text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">% Comprador</label>
                    <input
                      type="number"
                      step="0.1"
                      value={buyerRate}
                      onChange={(e) => setBuyerRate(Number(e.target.value))}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2 text-white font-mono text-sm"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <label className="text-xs text-slate-400 block mb-1">Canon de Arriendo Mensual ($ CLP)</label>
                <input
                  type="number"
                  value={rentPrice}
                  onChange={(e) => setRentPrice(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono text-sm"
                />
              </div>
            )}

            <div className="flex items-center justify-between pt-2">
              <span className="text-xs text-slate-300">Incluir IVA (19% Factura / Retención Boleta)</span>
              <input
                type="checkbox"
                checked={includeIva}
                onChange={(e) => setIncludeIva(e.target.checked)}
                className="w-4 h-4 text-amber-500 rounded border-slate-700 focus:ring-amber-500"
              />
            </div>
          </div>

          <div className="lg:col-span-6 bg-gradient-to-br from-slate-900 to-purple-950/40 rounded-2xl border border-purple-500/30 p-6 space-y-4 shadow-xl">
            <h3 className="font-bold text-sm text-purple-300 border-b border-purple-500/20 pb-3">
              Liquidación Estimada de Honorarios
            </h3>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between py-1.5 border-b border-slate-800">
                <span className="text-slate-400">Honorario Parte Vendedora (Neto):</span>
                <span className="font-mono font-bold text-white">{formatCLP(sellerCommNet)}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-800">
                <span className="text-slate-400">Honorario Parte Compradora (Neto):</span>
                <span className="font-mono font-bold text-white">{formatCLP(buyerCommNet)}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-800">
                <span className="text-slate-400">Subtotal Comisión Neta:</span>
                <span className="font-mono font-bold text-amber-400">{formatCLP(totalCommNet)}</span>
              </div>
              {includeIva && (
                <div className="flex justify-between py-1.5 border-b border-slate-800">
                  <span className="text-slate-400">IVA (19%):</span>
                  <span className="font-mono text-slate-300">{formatCLP(ivaAmount)}</span>
                </div>
              )}
              <div className="flex justify-between py-3 text-sm">
                <span className="font-bold text-white">Honorarios Totales a Recibir:</span>
                <span className="font-mono font-extrabold text-emerald-400 text-base">{formatCLP(totalCommGross)}</span>
              </div>
            </div>

            <div className="bg-slate-950/60 rounded-xl p-3.5 border border-slate-800 text-[11px] text-slate-400 space-y-1">
              <p className="font-semibold text-slate-200">Distribución en Acuerdo de Canje (50% / 50%):</p>
              <p>• Corredor Captador: <strong className="text-amber-400">{formatCLP(totalCommGross / 2)}</strong></p>
              <p>• Corredor Colocador: <strong className="text-blue-400">{formatCLP(totalCommGross / 2)}</strong></p>
            </div>
          </div>
        </div>
      )}

      {/* 2. ESTUDIO DE CABIDA Y FACTIBILIDAD DOM / CIP */}
      {activeCalc === 'cabida' && (
        <UrbanCabidaSimulator initialUfValue={liveUfValue} />
      )}

      {/* 3. CAP RATE CALCULATOR (Slide 65) */}
      {activeCalc === 'caprate' && (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-4 shadow-xl">
            <h3 className="font-bold text-sm text-white border-b border-slate-800 pb-3">
              Datos del Activo Inmobiliario (Ejemplo Diapositiva 65)
            </h3>

            <div>
              <label className="text-xs text-slate-400 block mb-1">Valor Comercial del Inmueble ($ CLP)</label>
              <input
                type="number"
                value={assetValue}
                onChange={(e) => setAssetValue(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono text-sm"
              />
              <span className="text-[10px] text-slate-500">Ejemplo del curso: $141.500.000 (Depto Agustinas)</span>
            </div>

            <div>
              <label className="text-xs text-slate-400 block mb-1">Arriendo Mensual Estimado ($ CLP)</label>
              <input
                type="number"
                value={monthlyRent}
                onChange={(e) => setMonthlyRent(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono text-sm"
              />
              <span className="text-[10px] text-slate-500">Slide 65: $593.000/mes ($7.116.000 anual = 5.03%)</span>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-2">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Contribuciones / Año</label>
                <input
                  type="number"
                  value={annualTaxes}
                  onChange={(e) => setAnnualTaxes(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono text-xs"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">Mantención / Año</label>
                <input
                  type="number"
                  value={annualMaintenance}
                  onChange={(e) => setAnnualMaintenance(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono text-xs"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">% Vacancia (Meses)</label>
                <input
                  type="number"
                  value={vacancyPct}
                  onChange={(e) => setVacancyPct(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono text-xs"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-gradient-to-br from-slate-900 to-emerald-950/40 rounded-2xl border border-emerald-500/30 p-6 space-y-4 shadow-xl">
            <h3 className="font-bold text-sm text-emerald-300 border-b border-emerald-500/20 pb-3">
              Métricas de Rentabilidad Inmobiliaria
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800">
                <span className="text-xs text-slate-400 block">Cap Rate Bruto Anual</span>
                <span className="text-2xl font-black text-amber-400 font-mono">{grossYield.toFixed(2)}%</span>
                <span className="text-[10px] text-slate-500 block mt-1">{formatCLP(grossAnnualRent)} / año</span>
              </div>
              <div className="bg-slate-950/80 p-4 rounded-xl border border-emerald-500/30">
                <span className="text-xs text-emerald-300 block">Cap Rate Neto (NOI)</span>
                <span className="text-2xl font-black text-emerald-400 font-mono">{netCapRate.toFixed(2)}%</span>
                <span className="text-[10px] text-slate-500 block mt-1">{formatCLP(netOperatingIncome)} neto</span>
              </div>
            </div>

            <div className="space-y-2 text-xs pt-2">
              <div className="flex justify-between py-1.5 border-b border-slate-800">
                <span className="text-slate-400">Gasto Operacional Anual (Vacancia + Impuestos):</span>
                <span className="font-mono text-rose-300">-{formatCLP(totalAnnualExpenses)}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-800">
                <span className="text-slate-400">Años de Recuperación de Capital (Payback):</span>
                <span className="font-mono font-bold text-white">{paybackYears} años</span>
              </div>
            </div>

            <p className="text-[11px] text-slate-400 italic">
              * Conforme al Módulo 3 (Tasación por Capitalización de Rentas), el valor de mercado equivale a la Renta Neta Anual dividida por la tasa de rentabilidad exigida del sector.
            </p>
          </div>
        </div>
      )}

      {/* 4. CLOSING COSTS & CBR (Slides 19 & 72) */}
      {activeCalc === 'closing' && (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-4 shadow-xl">
            <h3 className="font-bold text-sm text-white border-b border-slate-800 pb-3">
              Parámetros de Escrituración e Impuestos
            </h3>

            <div>
              <label className="text-xs text-slate-400 block mb-1">Precio de Compraventa ($ CLP)</label>
              <input
                type="number"
                value={closingPrice}
                onChange={(e) => setClosingPrice(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Valor UF de Referencia ($)</label>
                <input
                  type="number"
                  value={ufValue}
                  onChange={(e) => setUfValue(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2 text-white font-mono text-sm"
                />
              </div>
              <div className="flex items-end pb-2">
                <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isDfl2}
                    onChange={(e) => setIsDfl2(e.target.checked)}
                    className="w-4 h-4 text-blue-500 rounded border-slate-700"
                  />
                  <span>Vivienda DFL2 (0,2% Timbres)</span>
                </label>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-gradient-to-br from-slate-900 to-blue-950/40 rounded-2xl border border-blue-500/30 p-6 space-y-4 shadow-xl">
            <h3 className="font-bold text-sm text-blue-300 border-b border-blue-500/20 pb-3">
              Desglose de Gastos Operacionales (Diapositivas 19 y 72)
            </h3>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-slate-400">1. Tasación Bancaria (2.5 UF):</span>
                <span className="font-mono text-white">{formatCLP(tasacionBancaria)}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-slate-400">2. Estudio de Títulos (3.5 UF):</span>
                <span className="font-mono text-white">{formatCLP(estudioTitulos)}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-slate-400">3. Redacción de Escritura (2.5 UF):</span>
                <span className="font-mono text-white">{formatCLP(redaccionEscritura)}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-slate-400">4. Gastos Notaría (Escritura + Instrucción):</span>
                <span className="font-mono text-white">{formatCLP(totalNotaria)}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-slate-400">5. Impuesto Timbres y Estampillas (DL 3.475):</span>
                <span className="font-mono text-white">{formatCLP(timbresCost)}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-slate-400">6. Derechos CBR (0,2% tope $262.200 + GP + Vig):</span>
                <span className="font-mono text-amber-400 font-bold">{formatCLP(totalCbr)}</span>
              </div>
              <div className="flex justify-between py-3 text-sm font-bold border-t border-slate-700">
                <span className="text-white">Total Gastos Operacionales:</span>
                <span className="font-mono text-emerald-400 text-base">{formatCLP(totalGastosOperacionales)}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. MORTGAGE CALCULATOR (Slide 71) */}
      {activeCalc === 'mortgage' && (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-4 shadow-xl">
            <h3 className="font-bold text-sm text-white border-b border-slate-800 pb-3">
              Condiciones del Crédito Hipotecario
            </h3>

            <div>
              <label className="text-xs text-slate-400 block mb-1">Monto a Financiar ($ CLP - 80%)</label>
              <input
                type="number"
                value={loanAmount}
                onChange={(e) => setLoanAmount(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Tasa de Interés Anual (%)</label>
                <input
                  type="number"
                  step="0.1"
                  value={annualRate}
                  onChange={(e) => setAnnualRate(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2 text-white font-mono text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">Plazo del Crédito (Años)</label>
                <input
                  type="number"
                  value={loanYears}
                  onChange={(e) => setLoanYears(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2 text-white font-mono text-sm"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-gradient-to-br from-slate-900 to-pink-950/40 rounded-2xl border border-pink-500/30 p-6 space-y-4 shadow-xl">
            <h3 className="font-bold text-sm text-pink-300 border-b border-pink-500/20 pb-3">
              Dividendo Estimado y Renta Exigida (Diapositiva 71)
            </h3>

            <div className="bg-slate-950/80 p-4 rounded-xl border border-pink-500/30 space-y-1">
              <span className="text-xs text-slate-400 block">Dividendo Mensual Referencial:</span>
              <span className="text-3xl font-black text-pink-400 font-mono">{formatCLP(monthlyPayment)}</span>
              <span className="text-[10px] text-slate-500 block mt-1">+ Seguros de desgravamen e incendio/sismo obligatorios</span>
            </div>

            <div className="space-y-2 text-xs pt-2">
              <div className="flex justify-between py-2 border-b border-slate-800">
                <span className="text-slate-300">Renta Líquida Requerida (Carga al 25%):</span>
                <span className="font-mono font-bold text-amber-400 text-sm">{formatCLP(requiredIncome25)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-800">
                <span className="text-slate-300">Renta Líquida Requerida (Carga al 30% máx):</span>
                <span className="font-mono font-bold text-white text-sm">{formatCLP(requiredIncome30)}</span>
              </div>
            </div>

            <p className="text-[11px] text-slate-400">
              * Si el solicitante no alcanza la renta líquida individual, puede complementar renta con codeudor solidario (cónyuge, padres o conviviente civil).
            </p>
          </div>
        </div>
      )}

    </div>
  );
};

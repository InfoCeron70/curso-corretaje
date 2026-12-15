import React, { useState } from 'react';
import { DEFAULT_UF_VALUE } from '../services/economicIndicators';
import { 
  DollarSign, 
  Percent, 
  TrendingUp, 
  Building, 
  CheckCircle2, 
  AlertTriangle, 
  FileText, 
  Printer, 
  Sparkles, 
  Info, 
  Scale, 
  Briefcase, 
  ShieldAlert, 
  HelpCircle,
  Clock,
  Landmark,
  Calculator,
  ArrowRight
} from 'lucide-react';

export interface TaxSimulationState {
  // Property Info
  propertyType: 'habitacional' | 'comercial' | 'terreno' | 'dfl2';
  acquisitionYear: number;
  saleYear: number;
  
  // Amounts
  purchasePriceUF: number;
  salePriceUF: number;
  declaredImprovementsUF: number;
  brokerFeePaidUF: number;
  legalAndCbrCostsUF: number;

  // Seller profile
  isHabitualSeller: boolean; // Habitualidad tributaria
  lifetimeExemptionUsedUF: number; // 8.000 UF lifetime limit (Art 17 N°8 LIR)
  sellerTaxBracketPct: number; // Tramo Impuesto Global Complementario (0% - 40%)
  taxRegimeChoice: '10_percent_single' | 'global_complementario'; // Tasa fija 10% o Global Complementario
}

const INITIAL_TAX_STATE: TaxSimulationState = {
  propertyType: 'habitacional',
  acquisitionYear: 2018,
  saleYear: 2026,
  purchasePriceUF: 4500,
  salePriceUF: 7200,
  declaredImprovementsUF: 300,
  brokerFeePaidUF: 144,
  legalAndCbrCostsUF: 25,
  isHabitualSeller: false,
  lifetimeExemptionUsedUF: 1500,
  sellerTaxBracketPct: 23,
  taxRegimeChoice: '10_percent_single'
};

interface CapitalGainsTaxSimulatorProps {
  initialUfValue?: number;
}

export const CapitalGainsTaxSimulator: React.FC<CapitalGainsTaxSimulatorProps> = ({ initialUfValue = DEFAULT_UF_VALUE }) => {
  const [taxData, setTaxData] = useState<TaxSimulationState>(INITIAL_TAX_STATE);
  const [showExplanationModal, setShowExplanationModal] = useState<boolean>(false);

  // Constants
  const LIFETIME_CAP_UF = 8000;
  const currentUFRateCLP = initialUfValue;

  // Calculation Logic (Reforma Tributaria Ley 20.780 / Art 17 N°8 Ley de la Renta)
  const isAcquiredBefore2004 = taxData.acquisitionYear < 2004;
  const holdingPeriodYears = taxData.saleYear - taxData.acquisitionYear;

  // 1. Adjusted Cost Basis (Costo Tributario Corregido)
  const totalAdjustedCostUF = taxData.purchasePriceUF + taxData.declaredImprovementsUF + taxData.brokerFeePaidUF + taxData.legalAndCbrCostsUF;

  // 2. Gross Capital Gain (Mayor Valor Bruto)
  const grossCapitalGainUF = Math.max(0, taxData.salePriceUF - totalAdjustedCostUF);

  // 3. Lifetime Exemption Remaining (Franquicia de las 8.000 UF)
  const availableExemptionUF = Math.max(0, LIFETIME_CAP_UF - taxData.lifetimeExemptionUsedUF);

  // 4. Taxable Capital Gain (Mayor Valor Imponible)
  let taxableCapitalGainUF = 0;
  let exemptionAppliedUF = 0;

  if (isAcquiredBefore2004) {
    // Adquiridos antes del 1 de enero de 2004 son Ingreso No Renta (100% Exento) si no hay habitualidad
    taxableCapitalGainUF = 0;
    exemptionAppliedUF = grossCapitalGainUF;
  } else if (taxData.isHabitualSeller) {
    // Si hay habitualidad, no aplica franquicia de las 8.000 UF y tributa en Global Complementario / Primera Categoría
    taxableCapitalGainUF = grossCapitalGainUF;
    exemptionAppliedUF = 0;
  } else {
    // Aplica franquicia de las 8.000 UF acumuladas en la vida del contribuyente
    exemptionAppliedUF = Math.min(grossCapitalGainUF, availableExemptionUF);
    taxableCapitalGainUF = Math.max(0, grossCapitalGainUF - exemptionAppliedUF);
  }

  // 5. Final Tax Payable Calculation
  let estimatedTaxUF = 0;
  let appliedTaxRatePct = 0;

  if (taxableCapitalGainUF > 0) {
    if (taxData.isHabitualSeller) {
      appliedTaxRatePct = 27; // Primera Categoría o tramo Global Complementario
      estimatedTaxUF = taxableCapitalGainUF * 0.27;
    } else {
      if (taxData.taxRegimeChoice === '10_percent_single') {
        appliedTaxRatePct = 10;
        estimatedTaxUF = taxableCapitalGainUF * 0.10;
      } else {
        appliedTaxRatePct = taxData.sellerTaxBracketPct;
        estimatedTaxUF = taxableCapitalGainUF * (taxData.sellerTaxBracketPct / 100);
      }
    }
  }

  const estimatedTaxCLP = estimatedTaxUF * currentUFRateCLP;
  const netSellerProceedsUF = taxData.salePriceUF - (taxData.brokerFeePaidUF + taxData.legalAndCbrCostsUF) - estimatedTaxUF;
  const netSellerProceedsCLP = netSellerProceedsUF * currentUFRateCLP;

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-amber-950/40 via-slate-900 to-indigo-950/40 border border-amber-500/30 shadow-2xl relative overflow-hidden">
        <div className="max-w-3xl space-y-2 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase">
            <Landmark className="w-3.5 h-3.5" />
            Tributación Inmobiliaria & Mayor Valor (Art. 17 N°8 LIR)
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white">
            Simulador de Impuesto a la Ganancia de Capital & Franquicia 8.000 UF
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Calcula con precisión forense el impacto del Impuesto al Mayor Valor en la enajenación de bienes raíces bajo la Ley 20.780, determinando el costo tributario deducible, exención vitalicia de 8.000 UF y tasa sustitutiva del 10%.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        
        {/* Left Column: Form Parameters (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          
          {/* Purchase & Sale Dates & Valuation */}
          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-slate-300 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Building className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <span>1. Valores de Compra, Venta y Antigüedad</span>
            </h3>

            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700 dark:text-slate-300">Año de Adquisición (Inscripción CBR)</label>
                <input
                  type="number"
                  value={taxData.acquisitionYear}
                  onChange={(e) => setTaxData({ ...taxData, acquisitionYear: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-bold"
                />
                {isAcquiredBefore2004 && (
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold block">
                    ✨ Régimen Histórico: Adquirido antes de 2004 (100% No Renta si no hay habitualidad)
                  </span>
                )}
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 dark:text-slate-300">Año de Enajenación / Venta</label>
                <input
                  type="number"
                  value={taxData.saleYear}
                  onChange={(e) => setTaxData({ ...taxData, saleYear: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-bold"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 dark:text-slate-300">Precio de Compra Original (UF)</label>
                <input
                  type="number"
                  value={taxData.purchasePriceUF}
                  onChange={(e) => setTaxData({ ...taxData, purchasePriceUF: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-bold"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-amber-600 dark:text-amber-400">Precio de Venta Pactado (UF)</label>
                <input
                  type="number"
                  value={taxData.salePriceUF}
                  onChange={(e) => setTaxData({ ...taxData, salePriceUF: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl border-2 border-amber-500 bg-amber-500/10 text-amber-950 dark:text-amber-200 font-extrabold"
                />
              </div>
            </div>
          </div>

          {/* Deductible Costs (Costo Tributario Ampliado) */}
          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-slate-300 flex items-center gap-2">
                <Calculator className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>2. Deducciones Legales y Costos Acreditables</span>
              </h3>
              <span className="text-[10px] text-slate-500 dark:text-slate-400">
                Reducen directamente el Mayor Valor Imponible
              </span>
            </div>

            <div className="grid sm:grid-cols-3 gap-3 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700 dark:text-slate-300">Mejoras Declaradas DOM (UF)</label>
                <input
                  type="number"
                  value={taxData.declaredImprovementsUF}
                  onChange={(e) => setTaxData({ ...taxData, declaredImprovementsUF: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                />
                <span className="text-[9px] text-slate-500 block">Recepción final DOM acreditada</span>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 dark:text-slate-300">Comisión Corretaje Pagada (UF)</label>
                <input
                  type="number"
                  value={taxData.brokerFeePaidUF}
                  onChange={(e) => setTaxData({ ...taxData, brokerFeePaidUF: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-medium"
                />
                <span className="text-[9px] text-slate-500 block">Con Factura con IVA</span>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 dark:text-slate-300">Gastos Notaría y CBR (UF)</label>
                <input
                  type="number"
                  value={taxData.legalAndCbrCostsUF}
                  onChange={(e) => setTaxData({ ...taxData, legalAndCbrCostsUF: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-medium"
                />
                <span className="text-[9px] text-slate-500 block">Aranceles y copias</span>
              </div>
            </div>
          </div>

          {/* Seller Tax Profile & Franquicia 8.000 UF */}
          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-slate-300 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Scale className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>3. Perfil Tributario & Franquicia Vitalicia de 8.000 UF</span>
            </h3>

            <div className="grid sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-2">
                <label className="font-bold text-slate-700 dark:text-slate-300 block">
                  ¿Existe Habitualidad Tributaria?
                </label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setTaxData({ ...taxData, isHabitualSeller: false })}
                    className={`flex-1 py-2 px-3 rounded-xl border font-bold text-xs cursor-pointer transition-all ${
                      !taxData.isHabitualSeller
                        ? 'bg-emerald-600 text-white border-emerald-500 shadow-sm'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    No (Persona Natural)
                  </button>
                  <button
                    type="button"
                    onClick={() => setTaxData({ ...taxData, isHabitualSeller: true })}
                    className={`flex-1 py-2 px-3 rounded-xl border font-bold text-xs cursor-pointer transition-all ${
                      taxData.isHabitualSeller
                        ? 'bg-rose-600 text-white border-rose-500 shadow-sm'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    Sí (Habitual / Empresa)
                  </button>
                </div>
                {taxData.isHabitualSeller && (
                  <p className="text-[10px] text-rose-600 dark:text-rose-400 font-medium">
                    ⚠️ La habitualidad anula la exención de 8.000 UF; tributa con tasa de Primera Categoría (27%).
                  </p>
                )}
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 dark:text-slate-300">
                  Franquicia 8.000 UF ya Utilizada Previamente
                </label>
                <div className="relative">
                  <input
                    type="number"
                    max={8000}
                    value={taxData.lifetimeExemptionUsedUF}
                    onChange={(e) => setTaxData({ ...taxData, lifetimeExemptionUsedUF: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-bold"
                  />
                  <span className="absolute right-3 top-2 text-[10px] font-bold text-slate-400">UF</span>
                </div>
                <span className="text-[10px] text-slate-500">
                  Disponible actual: <strong>{availableExemptionUF.toLocaleString('es-CL')} UF</strong> de 8.000 UF
                </span>
              </div>
            </div>

            {!taxData.isHabitualSeller && (
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
                <label className="font-bold text-xs text-slate-700 dark:text-slate-300 block">
                  Elección de Régimen Tributario sobre el Excedente Imponible:
                </label>
                <div className="grid sm:grid-cols-2 gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setTaxData({ ...taxData, taxRegimeChoice: '10_percent_single' })}
                    className={`p-3 rounded-2xl border text-left cursor-pointer transition-all ${
                      taxData.taxRegimeChoice === '10_percent_single'
                        ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-500 text-amber-950 dark:text-amber-200 ring-1 ring-amber-400'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <div className="font-bold">Impuesto Único y Sustitutivo del 10%</div>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                      Tasa fija preferencial independiente del nivel de renta anual del vendedor.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setTaxData({ ...taxData, taxRegimeChoice: 'global_complementario' })}
                    className={`p-3 rounded-2xl border text-left cursor-pointer transition-all ${
                      taxData.taxRegimeChoice === 'global_complementario'
                        ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-500 text-indigo-950 dark:text-indigo-200 ring-1 ring-indigo-400'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <div className="font-bold">Reliquidación Global Complementario ({taxData.sellerTaxBracketPct}%)</div>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                      Se devenga en los años de tenencia según el tramo de IGC del contribuyente.
                    </p>
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>

        {/* Right Column: Liquidación Tributaria & Dictamen Fiscal (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Main Tax Result Box */}
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 text-white space-y-5 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider block">
                  Liquidación Tributaria SII
                </span>
                <h4 className="text-base font-extrabold text-white">Dictamen de Mayor Valor</h4>
              </div>
              <Landmark className="w-5 h-5 text-amber-400" />
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between text-slate-300">
                <span>Precio de Venta Efectivo:</span>
                <span className="font-mono font-bold text-white">{taxData.salePriceUF.toLocaleString('es-CL')} UF</span>
              </div>

              <div className="flex justify-between text-slate-300">
                <span>(-) Costo Tributario Total Ajustado:</span>
                <span className="font-mono font-bold text-slate-400">-{totalAdjustedCostUF.toLocaleString('es-CL')} UF</span>
              </div>

              <div className="flex justify-between text-slate-300 pt-1.5 border-t border-slate-800">
                <span className="font-bold text-slate-200">Mayor Valor Bruto Generado:</span>
                <span className="font-mono font-bold text-amber-300">{grossCapitalGainUF.toLocaleString('es-CL')} UF</span>
              </div>

              <div className="flex justify-between text-emerald-400">
                <span>(-) Franquicia 8.000 UF Aplicada:</span>
                <span className="font-mono font-bold">-{exemptionAppliedUF.toLocaleString('es-CL')} UF</span>
              </div>

              <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 flex justify-between items-center text-xs">
                <span className="font-bold text-slate-300">Base Imponible Afecta:</span>
                <span className={`font-mono font-extrabold text-sm ${
                  taxableCapitalGainUF > 0 ? 'text-rose-400' : 'text-emerald-400'
                }`}>
                  {taxableCapitalGainUF.toLocaleString('es-CL')} UF
                </span>
              </div>

              {/* Final Tax to Pay */}
              <div className="p-4 rounded-2xl bg-amber-950/50 border border-amber-500/40 space-y-1">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-amber-200">Impuesto Final a Pagar ({appliedTaxRatePct}%):</span>
                  <span className="font-mono font-black text-amber-300 text-base">
                    {estimatedTaxUF.toLocaleString('es-CL')} UF
                  </span>
                </div>
                <div className="flex justify-between text-[11px] text-amber-300/80">
                  <span>Equivalente aproximado CLP:</span>
                  <span className="font-mono font-bold">${Math.round(estimatedTaxCLP).toLocaleString('es-CL')} CLP</span>
                </div>
              </div>

              {/* Net Liquidity to Seller */}
              <div className="p-4 rounded-2xl bg-emerald-950/50 border border-emerald-500/40 space-y-1">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-emerald-200">Líquido a Recibir por el Vendedor:</span>
                  <span className="font-mono font-black text-emerald-300 text-base">
                    {netSellerProceedsUF.toLocaleString('es-CL')} UF
                  </span>
                </div>
                <div className="flex justify-between text-[11px] text-emerald-300/80">
                  <span>En pesos chilenos:</span>
                  <span className="font-mono font-bold">${Math.round(netSellerProceedsCLP).toLocaleString('es-CL')} CLP</span>
                </div>
              </div>
            </div>

            {/* Legal Status Stamp */}
            <div className={`p-3 rounded-xl border text-xs flex items-center gap-2 ${
              taxableCapitalGainUF === 0
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                : 'bg-amber-500/10 border-amber-500/30 text-amber-300'
            }`}>
              {taxableCapitalGainUF === 0 ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span><strong>Operación 100% Exenta:</strong> El mayor valor queda completamente cubierto por la franquicia legal.</span>
                </>
              ) : (
                <>
                  <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                  <span><strong>Operación con Pago Tributario:</strong> El excedente tributa en el F22 del año tributario siguiente.</span>
                </>
              )}
            </div>

            <button
              onClick={() => window.print()}
              className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              <Printer className="w-3.5 h-3.5 text-amber-400" />
              <span>Imprimir Certificado de Simulación Tributaria</span>
            </button>
          </div>

          {/* Key Tax Tips Box */}
          <div className="p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2 text-xs">
            <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              Consejos de Blindaje para Corredores:
            </span>
            <ul className="text-slate-600 dark:text-slate-400 space-y-1.5 text-[11px] list-disc list-inside leading-relaxed">
              <li>Exige al vendedor su factura de comisión con IVA para que el SII se la acepte como gasto deducible.</li>
              <li>Las mejoras solo son deducibles si cuentan con certificado de recepción final de la DOM previo a la venta.</li>
              <li>Revisa en la carpeta tributaria del SII cuánto saldo de las 8.000 UF le queda al cliente antes de fijar el precio.</li>
            </ul>
          </div>

        </div>

      </div>

    </div>
  );
};

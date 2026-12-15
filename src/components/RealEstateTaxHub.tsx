import React, { useState, useEffect } from 'react';
import { DEFAULT_UF_VALUE } from '../services/economicIndicators';
import { 
  Receipt, 
  HelpCircle, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  Copy, 
  Check, 
  Coins, 
  Building2, 
  Scale, 
  FileText, 
  ShieldCheck,
  TrendingDown,
  Info
} from 'lucide-react';

export const RealEstateTaxHub: React.FC<{
  onEarnXP?: (xp: number, action: string) => void;
  liveUfValue?: number;
}> = ({ onEarnXP, liveUfValue = DEFAULT_UF_VALUE }) => {
  const [activeSubTab, setActiveSubTab] = useState<'capital_gains' | 'dfl2' | 'stamp_tax' | 'broker_taxes'>('capital_gains');
  const [copied, setCopied] = useState<boolean>(false);

  // Capital Gains Calculator State (Art. 17 N° 8 LIR)
  const [acquisitionYear, setAcquisitionYear] = useState<number>(2016);
  const [costMethod, setCostMethod] = useState<'revalued_cost' | 'tax_value_2014' | 'commercial_value_2014'>('revalued_cost');
  const [acquisitionPriceUF, setAcquisitionPriceUF] = useState<number>(3200);
  const [improvementsUF, setImprovementsUF] = useState<number>(300);
  const [sellingPriceUF, setSellingPriceUF] = useState<number>(5800);
  const [accumulatedExemptionUF, setAccumulatedExemptionUF] = useState<number>(1500); // Out of 8,000 UF lifetime
  const [sellerType, setSellerType] = useState<'natural' | 'juridica'>('natural');

  // DFL-2 State
  const [dfl2M2, setDfl2M2] = useState<number>(110);
  const [dfl2HousingUnitsCount, setDfl2HousingUnitsCount] = useState<number>(2);
  const [dfl2PurchaseType, setDfl2PurchaseType] = useState<'new_first_transfer' | 'used'>('new_first_transfer');

  // Stamp Tax State (Impuesto de Timbres y Estampillas)
  const [mortgageAmountUF, setMortgageAmountUF] = useState<number>(4000);
  const [isDfl2Housing, setIsDfl2Housing] = useState<boolean>(true);
  const [ufValue, setUfValue] = useState<number>(liveUfValue);

  useEffect(() => {
    if (liveUfValue > 0) {
      setUfValue(liveUfValue);
    }
  }, [liveUfValue]);

  // Calculation for Capital Gains (Art. 17 N° 8 LIR)
  const totalCostUF = acquisitionPriceUF + improvementsUF;
  const grossCapitalGainUF = Math.max(0, sellingPriceUF - totalCostUF);
  
  // Rules based on year:
  // Before 2004: Inafecto / No tributa (Ingreso no constitutivo de renta sin tope de 8.000 UF)
  // 2004 - 2014 / After 2014: Subject to 8,000 UF lifetime exemption for personas naturales
  const isPre2004 = acquisitionYear < 2004;
  const availableLifetimeExemptionUF = Math.max(0, 8000 - accumulatedExemptionUF);
  
  let taxableGainUF = 0;
  let usedExemptionThisSaleUF = 0;
  let taxNote = '';

  if (sellerType === 'juridica') {
    taxableGainUF = grossCapitalGainUF;
    taxNote = 'Las personas jurídicas tributan en Primera Categoría (27%) sobre la ganancia total, sin derecho al beneficio de 8.000 UF exentas.';
  } else if (isPre2004) {
    taxableGainUF = 0;
    usedExemptionThisSaleUF = 0;
    taxNote = 'Propiedad adquirida antes del 01/01/2004: La totalidad de la ganancia es Ingreso No Constitutivo de Renta (INR), sin consumir las 8.000 UF.';
  } else {
    usedExemptionThisSaleUF = Math.min(grossCapitalGainUF, availableLifetimeExemptionUF);
    taxableGainUF = Math.max(0, grossCapitalGainUF - usedExemptionThisSaleUF);
    taxNote = `Aplica franquicia de 8.000 UF de por vida (Ley 20.780). Se usaron ${usedExemptionThisSaleUF.toLocaleString('es-CL')} UF en esta operación.`;
  }

  // Stamp Tax Calculation
  const stampRate = isDfl2Housing ? 0.002 : 0.008; // 0.2% vs 0.8%
  const stampTaxUF = mortgageAmountUF * stampRate;
  const stampTaxCLP = stampTaxUF * ufValue;

  const handleCopySummary = () => {
    const text = `
=== DICTAMEN TRIBUTARIO INMOBILIARIO (SII CHILE) ===
Operación: Enajenación de Inmueble (Art. 17 N° 8 LIR)
• Año de Adquisición: ${acquisitionYear}
• Precio de Venta: UF ${sellingPriceUF.toLocaleString('es-CL')} ($${(sellingPriceUF * ufValue).toLocaleString('es-CL')})
• Costo Tributario + Mejoras: UF ${totalCostUF.toLocaleString('es-CL')}
• Mayor Valor Bruto: UF ${grossCapitalGainUF.toLocaleString('es-CL')}
• Franquicia 8.000 UF Utilizada: UF ${usedExemptionThisSaleUF.toLocaleString('es-CL')}
• Mayor Valor Afecto a Impuesto: UF ${taxableGainUF.toLocaleString('es-CL')}
• Régimen Aplicable: ${taxNote}
=====================================================
    `.trim();

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);

    if (onEarnXP) {
      onEarnXP(60, 'Generó un Dictamen Tributario Inmobiliario Oficial SII');
    }
  };

  return (
    <div className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-500/30 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 text-xs font-bold uppercase tracking-wider">
              <Receipt className="w-3.5 h-3.5" />
              Tributación Inmobiliaria & Normativa SII Chile
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Calculadora Tributaria Inmobiliaria & Franquicias DFL-2
            </h1>
            <p className="text-slate-300 text-sm max-w-3xl leading-relaxed">
              Domina la tributación en compraventas (Art. 17 N° 8 LIR, 8.000 UF exentas), exenciones DFL-2, Impuesto de Timbres y Estampillas y la tributación fiscal de honorarios del corredor.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 bg-slate-950/60 border border-indigo-500/30 rounded-xl p-3">
            <Coins className="w-8 h-8 text-indigo-400 shrink-0" />
            <div>
              <div className="text-[11px] text-slate-400 font-bold uppercase">Tope Vitalicio SII</div>
              <div className="text-sm font-black text-white">8.000 UF Exentas</div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtabs Selector */}
      <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-3">
        {[
          { id: 'capital_gains', label: '1. Ganancia de Capital (8.000 UF)', icon: Coins },
          { id: 'dfl2', label: '2. Beneficios y Límites DFL-2', icon: Building2 },
          { id: 'stamp_tax', label: '3. Timbres y Estampillas (0,2% vs 0,8%)', icon: Receipt },
          { id: 'broker_taxes', label: '4. Tributación de la Comisión (13,75% vs IVA)', icon: Scale }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all cursor-pointer ${
                isActive 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' 
                  : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: CAPITAL GAINS (Art. 17 N° 8 LIR) */}
      {activeSubTab === 'capital_gains' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Inputs (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl">
              <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-wider flex items-center gap-2">
                <Coins className="w-4 h-4" />
                Parámetros de la Enajenación (SII)
              </h3>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-slate-300 font-bold mb-1">Tipo de Vendedor:</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setSellerType('natural')}
                      className={`p-2 rounded-lg font-bold border ${sellerType === 'natural' ? 'bg-indigo-600 border-indigo-400 text-white' : 'bg-slate-950 border-slate-800 text-slate-400'}`}
                    >
                      Persona Natural (8.000 UF)
                    </button>
                    <button
                      type="button"
                      onClick={() => setSellerType('juridica')}
                      className={`p-2 rounded-lg font-bold border ${sellerType === 'juridica' ? 'bg-indigo-600 border-indigo-400 text-white' : 'bg-slate-950 border-slate-800 text-slate-400'}`}
                    >
                      Persona Jurídica / SpA (27%)
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-300 font-bold mb-1">Año de Adquisición:</label>
                  <input
                    type="number"
                    value={acquisitionYear}
                    onChange={(e) => setAcquisitionYear(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono font-bold"
                  />
                  <span className="text-[10px] text-slate-500">
                    {acquisitionYear < 2004 ? '🟢 Adquirido antes de 2004: Inafecto a impuestos.' : '🟡 Adquirido post 2004: Sujeto al tope de 8.000 UF.'}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-300 font-bold mb-1">Precio Compra (UF):</label>
                    <input
                      type="number"
                      value={acquisitionPriceUF}
                      onChange={(e) => setAcquisitionPriceUF(Number(e.target.value))}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 font-bold mb-1">Mejoras Declaradas (UF):</label>
                    <input
                      type="number"
                      value={improvementsUF}
                      onChange={(e) => setImprovementsUF(Number(e.target.value))}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono font-bold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-300 font-bold mb-1">Precio de Venta Actual (UF):</label>
                  <input
                    type="number"
                    value={sellingPriceUF}
                    onChange={(e) => setSellingPriceUF(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-amber-300 font-mono font-black text-base"
                  />
                </div>

                {sellerType === 'natural' && (
                  <div>
                    <label className="block text-slate-300 font-bold mb-1">Franquicia 8.000 UF ya consumida previamente:</label>
                    <input
                      type="number"
                      value={accumulatedExemptionUF}
                      onChange={(e) => setAccumulatedExemptionUF(Number(e.target.value))}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono font-bold"
                    />
                    <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                      <span>Saldo disponible:</span>
                      <span className="font-bold text-emerald-400">{(8000 - accumulatedExemptionUF).toLocaleString('es-CL')} UF</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Results & Visual Explanation (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5 shadow-xl">
              
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-sm font-black text-white flex items-center gap-2">
                  <Receipt className="w-5 h-5 text-indigo-400" />
                  Liquidación de Impuesto al Mayor Valor (Ganancia de Capital)
                </h3>
                <button
                  onClick={handleCopySummary}
                  className="px-3 py-1.5 rounded-lg bg-indigo-600/30 hover:bg-indigo-600 text-indigo-200 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? '¡Copiado!' : 'Copiar Dictamen'}
                </button>
              </div>

              {/* Highlight Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                  <div className="text-[10px] uppercase font-bold text-slate-400">Mayor Valor Bruto</div>
                  <div className="text-xl font-black text-white font-mono mt-1">
                    UF {grossCapitalGainUF.toLocaleString('es-CL')}
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">
                    ${(grossCapitalGainUF * ufValue).toLocaleString('es-CL')} CLP
                  </div>
                </div>

                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                  <div className="text-[10px] uppercase font-bold text-emerald-400">Franquicia Exenta (8.000 UF)</div>
                  <div className="text-xl font-black text-emerald-300 font-mono mt-1">
                    UF {usedExemptionThisSaleUF.toLocaleString('es-CL')}
                  </div>
                  <div className="text-[10px] text-emerald-500 mt-0.5">0% Impuesto (INR)</div>
                </div>

                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                  <div className="text-[10px] uppercase font-bold text-amber-400">Mayor Valor Afecto a Impuesto</div>
                  <div className="text-xl font-black text-amber-300 font-mono mt-1">
                    UF {taxableGainUF.toLocaleString('es-CL')}
                  </div>
                  <div className="text-[10px] text-amber-500 mt-0.5">
                    {taxableGainUF > 0 ? 'Tasa fija 10% o Global Compl.' : 'Exento 100%'}
                  </div>
                </div>
              </div>

              {/* Legal Explanation Card */}
              <div className="bg-indigo-950/40 border border-indigo-500/30 rounded-xl p-4 text-xs text-indigo-200 space-y-2">
                <div className="font-bold flex items-center gap-1.5 text-indigo-300">
                  <Info className="w-4 h-4 shrink-0" />
                  Fundamento Jurídico & Criterio del SII:
                </div>
                <p className="leading-relaxed text-slate-300">
                  {taxNote}
                </p>
                {taxableGainUF > 0 && sellerType === 'natural' && (
                  <p className="text-[11px] text-amber-300 font-medium">
                    ⚠️ <strong>Opción de Tributación:</strong> Sobre el excedente de {taxableGainUF.toLocaleString('es-CL')} UF, el contribuyente puede optar entre:
                    (A) Tasa Única Sustitutiva del 10% en el F22 del año siguiente, o (B) Reliquidar en el Impuesto Global Complementario según los años de posesión.
                  </p>
                )}
              </div>

              {/* Quick Cheat-Sheet for Brokers */}
              <div className="space-y-2 pt-2">
                <div className="text-xs font-black text-slate-300 uppercase tracking-wider">
                  Reglas de Oro que el Corredor debe saber:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-slate-300">
                  <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                    <span className="font-bold text-indigo-400 block">1. Propiedades Pre-2004:</span>
                    Inmuebles adquiridos antes del 1 de enero de 2004 no pagan impuesto alguno y no consumen las 8.000 UF.
                  </div>
                  <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                    <span className="font-bold text-indigo-400 block">2. Acumulación Vitalicia:</span>
                    El tope de 8.000 UF es por persona natural y vitalicio (se puede ocupar en varias ventas sucesivas).
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      )}

      {/* TAB 2: DFL-2 BENEFITS */}
      {activeSubTab === 'dfl2' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-xl">
          <div className="flex items-center gap-3 border-b border-slate-800 pb-3">
            <Building2 className="w-6 h-6 text-indigo-400" />
            <div>
              <h3 className="text-sm font-black text-white">Estatuto de Vivienda Económica DFL-2 (DFL N° 2 de 1959)</h3>
              <p className="text-xs text-slate-400">Requisitos indispensables y beneficios tributarios vigentes tras las reformas</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
              <div className="text-amber-400 font-bold uppercase text-[10px]">Requisito de Superficie</div>
              <div className="text-lg font-black text-white">Máximo 140 m² útiles</div>
              <p className="text-slate-400 text-[11px] leading-relaxed">
                Superficie edificada habitable exclusiva (no incluye terrazas abiertas o estacionamientos no construidos).
              </p>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
              <div className="text-emerald-400 font-bold uppercase text-[10px]">Límite de Tenencia (DFL-2)</div>
              <div className="text-lg font-black text-white">Máx. 2 Viviendas por Persona</div>
              <p className="text-slate-400 text-[11px] leading-relaxed">
                Desde el DFL N° 2 modificado en 2010, solo las primeras 2 viviendas DFL-2 adquiridas por una persona natural gozan de beneficios fiscales.
              </p>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
              <div className="text-indigo-400 font-bold uppercase text-[10px]">Exención de Contribuciones</div>
              <div className="text-lg font-black text-white">50% de Descuento</div>
              <p className="text-slate-400 text-[11px] leading-relaxed">
                Hasta 70 m²: 20 años al 50%. De 71 a 100 m²: 15 años al 50%. De 101 a 140 m²: 10 años al 50%.
              </p>
            </div>
          </div>

          {/* DFL-2 Benefits Breakdown List */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-indigo-300 uppercase tracking-wider">
              Cuadro de Beneficios DFL-2 para Clientes Compradores e Inversionistas:
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white">Arriendos Libres de Impuesto a la Renta</div>
                  <p className="text-slate-400 text-[11px] mt-0.5">
                    Las rentas de arrendamiento provenientes de hasta 2 viviendas DFL-2 están 100% exentas de Impuesto Global Complementario.
                  </p>
                </div>
              </div>

              <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white">Rebaja en Impuesto de Timbres y Estampillas</div>
                  <p className="text-slate-400 text-[11px] mt-0.5">
                    Tasa preferencial del <strong>0,2%</strong> (en lugar del 0,8%) en mutuos hipotecarios para la compra de la primera vivienda DFL-2 nueva.
                  </p>
                </div>
              </div>

              <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white">Exención Impuesto a la Herencia (Primera Venta)</div>
                  <p className="text-slate-400 text-[11px] mt-0.5">
                    Si el causante adquirió la vivienda DFL-2 nueva por primera transferencia y sobrevive al menos 6 meses, la propiedad queda exenta de Impuesto a las Asignaciones Hereditarias.
                  </p>
                </div>
              </div>

              <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white">50% Descuento en Aranceles Notariales y CBR</div>
                  <p className="text-slate-400 text-[11px] mt-0.5">
                    Los aranceles de escrituración notarial y de inscripción de dominio e hipotecas en el CBR se reducen en un 50% legalmente.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: STAMP TAX (Timbres y Estampillas) */}
      {activeSubTab === 'stamp_tax' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
            <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-wider flex items-center gap-2">
              <Receipt className="w-4 h-4" />
              Calculador de Impuesto de Timbres (Ley 16.271)
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-bold mb-1">Monto del Crédito Hipotecario (UF):</label>
                <input
                  type="number"
                  value={mortgageAmountUF}
                  onChange={(e) => setMortgageAmountUF(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono font-bold"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-bold mb-1">Valor de la UF de referencia ($):</label>
                <input
                  type="number"
                  value={ufValue}
                  onChange={(e) => setUfValue(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono font-bold"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-bold mb-1">Tipo de Propiedad:</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setIsDfl2Housing(true)}
                    className={`p-2 rounded-lg font-bold border ${isDfl2Housing ? 'bg-indigo-600 border-indigo-400 text-white' : 'bg-slate-950 border-slate-800 text-slate-400'}`}
                  >
                    Vivienda DFL-2 (0,2%)
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsDfl2Housing(false)}
                    className={`p-2 rounded-lg font-bold border {!isDfl2Housing ? 'bg-indigo-600 border-indigo-400 text-white' : 'bg-slate-950 border-slate-800 text-slate-400'}`}
                  >
                    General / No DFL-2 (0,8%)
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-black text-white">Impacto en los Gastos Operacionales del Comprador</h3>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                <div className="text-[10px] uppercase font-bold text-slate-400">Tasa de Impuesto Aplicada</div>
                <div className="text-2xl font-black text-indigo-400 font-mono mt-1">
                  {(stampRate * 100).toFixed(1)}%
                </div>
                <div className="text-[10px] text-slate-500 mt-0.5">
                  {isDfl2Housing ? 'Tasa Preferencial DFL-2' : 'Tasa General Máxima'}
                </div>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                <div className="text-[10px] uppercase font-bold text-amber-400">Monto del Impuesto a Pagar</div>
                <div className="text-2xl font-black text-amber-300 font-mono mt-1">
                  ${Math.round(stampTaxCLP).toLocaleString('es-CL')}
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5">
                  UF {stampTaxUF.toFixed(2)}
                </div>
              </div>
            </div>

            <div className="bg-indigo-950/40 p-4 rounded-xl border border-indigo-500/30 text-xs text-indigo-200 leading-relaxed">
              💡 <strong>Ahorro para el Comprador:</strong> Por calificar como vivienda DFL-2, el comprador se ahorra el 75% del impuesto, lo que representa un ahorro directo de <strong>${Math.round((mortgageAmountUF * 0.006) * ufValue).toLocaleString('es-CL')} CLP</strong> en sus gastos operacionales de escrituración.
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: BROKER COMMISSION TAXES (Honorarios vs SpA) */}
      {activeSubTab === 'broker_taxes' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-xl">
          <div className="flex items-center gap-3 border-b border-slate-800 pb-3">
            <Scale className="w-6 h-6 text-indigo-400" />
            <div>
              <h3 className="text-sm font-black text-white">Régimen Tributario del Corredor de Propiedades</h3>
              <p className="text-xs text-slate-400">Comparativa práctica: Boleta de Honorarios de Segunda Categoría vs. Facturación Electrónica en SpA</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
            
            {/* Persona Natural */}
            <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Opción 1: Persona Natural</span>
                <span className="px-2.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-bold">Segunda Categoría</span>
              </div>

              <div className="space-y-2 text-slate-300">
                <div className="flex justify-between border-b border-slate-800/80 pb-1">
                  <span>Documento Emitido:</span>
                  <span className="font-bold text-white">Boleta de Honorarios Electrónica</span>
                </div>
                <div className="flex justify-between border-b border-slate-800/80 pb-1">
                  <span>Retención Legal SII (2026):</span>
                  <span className="font-bold text-amber-400">14.5%</span>
                </div>
                <div className="flex justify-between border-b border-slate-800/80 pb-1">
                  <span>Afecto a IVA:</span>
                  <span className="font-bold text-emerald-400">Exento de IVA</span>
                </div>
                <div className="flex justify-between border-b border-slate-800/80 pb-1">
                  <span>Gastos Deducibles:</span>
                  <span className="font-bold text-slate-400">30% Presunto (hasta 15 UTA)</span>
                </div>
              </div>

              <p className="text-[11px] text-slate-400 leading-relaxed">
                Ideal para corredores que inician. No requiere llevar contabilidad completa ni pagar patente municipal comercial de empresa.
              </p>
            </div>

            {/* Persona Juridica SpA */}
            <div className="bg-slate-950 p-5 rounded-2xl border border-indigo-500/30 space-y-4 shadow-lg shadow-indigo-950/40">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Opción 2: SpA / Empresa de Corretaje</span>
                <span className="px-2.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 text-[10px] font-bold">Primera Categoría (ProPyme)</span>
              </div>

              <div className="space-y-2 text-slate-300">
                <div className="flex justify-between border-b border-slate-800/80 pb-1">
                  <span>Documento Emitido:</span>
                  <span className="font-bold text-white">Factura Electrónica Afecta a IVA</span>
                </div>
                <div className="flex justify-between border-b border-slate-800/80 pb-1">
                  <span>Tasa de IVA (Ley 21.420):</span>
                  <span className="font-bold text-indigo-400">19% de IVA (Recargado al cliente)</span>
                </div>
                <div className="flex justify-between border-b border-slate-800/80 pb-1">
                  <span>Impuesto de Primera Cat.:</span>
                  <span className="font-bold text-emerald-400">12.5% o 25% (Régimen ProPyme)</span>
                </div>
                <div className="flex justify-between border-b border-slate-800/80 pb-1">
                  <span>Gastos Deducibles:</span>
                  <span className="font-bold text-emerald-400">100% Gastos Reales (Marketing, Bencina, Arriendos)</span>
                </div>
              </div>

              <p className="text-[11px] text-slate-400 leading-relaxed">
                Recomendada para corredores consolidados con comisiones mayores a $30M anuales. Permite descontar IVA de compras (cámaras, publicidad de portales, bencina) y blindar el patrimonio personal.
              </p>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

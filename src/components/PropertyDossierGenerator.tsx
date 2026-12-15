import React, { useState, useEffect } from 'react';
import { DEFAULT_UF_VALUE } from '../services/economicIndicators';
import { 
  FileText, 
  Printer, 
  Share2, 
  Download, 
  Copy, 
  Check, 
  Building2, 
  TrendingUp, 
  DollarSign, 
  Calendar, 
  UserCheck, 
  Sparkles,
  Home,
  CheckCircle2,
  Receipt,
  Layers,
  MapPin,
  Compass,
  Phone,
  Mail,
  ShieldCheck,
  Zap
} from 'lucide-react';

export const PropertyDossierGenerator: React.FC<{ liveUfValue?: number }> = ({
  liveUfValue = DEFAULT_UF_VALUE
}) => {
  // 1. Datos del Corredor / Agencia (Slide 39 y 40)
  const [agentName, setAgentName] = useState<string>('Félix San Martín Rebolledo');
  const [agencyName, setAgencyName] = useState<string>('San Martín & Reinike Gestión Inmobiliaria');
  const [agentRut, setAgentRut] = useState<string>('14.533.535-3');
  const [agentPhone, setAgentPhone] = useState<string>('+56 9 9359 3391');
  const [agentEmail, setAgentEmail] = useState<string>('contacto@redcorredoresdepropiedades.cl');
  const [agentWebsite, setAgentWebsite] = useState<string>('www.redcorredoresdepropiedades.cl');

  // 2. Ficha de Especificaciones (Slide 43)
  const [propertyTitle, setPropertyTitle] = useState<string>('Exclusivo Departamento con Vista Despejada y Terraza');
  const [address, setAddress] = useState<string>('Av. Providencia 2150, Depto 804');
  const [commune, setCommune] = useState<string>('Providencia, Región Metropolitana');
  const [propertyType, setPropertyType] = useState<string>('Departamento');
  const [rolSii, setRolSii] = useState<string>('1019-3');
  const [builtYear, setBuiltYear] = useState<string>('2018');
  const [orientation, setOrientation] = useState<string>('Nor-Oriente');
  
  const [usefulAreaM2, setUsefulAreaM2] = useState<number>(85);
  const [terraceAreaM2, setTerraceAreaM2] = useState<number>(14);
  const [bedrooms, setBedrooms] = useState<number>(3);
  const [bathrooms, setBathrooms] = useState<number>(2);
  const [parkings, setParkings] = useState<number>(1);
  const [storageRooms, setStorageRooms] = useState<number>(1);

  // 3. Costos Operacionales y Precios (Slide 43 y 65)
  const [priceUf, setPriceUf] = useState<number>(5950);
  const [ufValue, setUfValue] = useState<number>(liveUfValue);
  const [commonExpensesClp, setCommonExpensesClp] = useState<number>(135000);

  useEffect(() => {
    if (liveUfValue > 0) {
      setUfValue(liveUfValue);
    }
  }, [liveUfValue]);
  const [quarterlyTaxesClp, setQuarterlyTaxesClp] = useState<number>(95000);
  
  // 4. Métricas de Inversión y Arriendo (Slide 65: Cap Rate)
  const [estimatedRentClp, setEstimatedRentClp] = useState<number>(750000);
  const [mortgageFinancingPct, setMortgageFinancingPct] = useState<number>(80); // 80% crédito
  const [mortgageInterestRate, setMortgageInterestRate] = useState<number>(4.5); // 4.5% anual
  const [mortgageYears, setMortgageYears] = useState<number>(25);

  // 5. Checklist de servicios & estado de cuentas (Slide 45)
  const [waterMeter, setWaterMeter] = useState<string>('Al día (Medidor: 49201)');
  const [electricMeter, setElectricMeter] = useState<string>('Al día (Enel: 881903)');
  const [gasMeter, setGasMeter] = useState<string>('Al día (Metrogas: 33912)');

  // 6. Configuración de visualización
  const [activeSection, setActiveSection] = useState<'dossier' | 'presentation_letter' | 'accounts_control'>('dossier');
  const [copiedSuccess, setCopiedSuccess] = useState<boolean>(false);

  // Cálculos matemáticos y métricas de inversión
  const totalPriceClp = priceUf * ufValue;
  const equivalentAreaM2 = usefulAreaM2 + (terraceAreaM2 * 0.5); // Homogeneización ACM
  const ufPerUsefulM2 = usefulAreaM2 > 0 ? (priceUf / usefulAreaM2).toFixed(1) : '0';
  const ufPerEquivalentM2 = equivalentAreaM2 > 0 ? (priceUf / equivalentAreaM2).toFixed(1) : '0';

  // Cap Rate
  const annualGrossRent = estimatedRentClp * 12;
  const grossCapRate = totalPriceClp > 0 ? ((annualGrossRent / totalPriceClp) * 100).toFixed(2) : '0';
  const annualExpenses = (commonExpensesClp * 0) + (quarterlyTaxesClp * 4) + (annualGrossRent * 0.05); // contribuciones + 5% mantención/vacancia
  const netOperatingIncome = annualGrossRent - annualExpenses;
  const netCapRate = totalPriceClp > 0 ? ((netOperatingIncome / totalPriceClp) * 100).toFixed(2) : '0';

  // Dividendo estimado (Fórmula de amortización francesa mensual)
  const loanAmountClp = (totalPriceClp * mortgageFinancingPct) / 100;
  const monthlyRate = (mortgageInterestRate / 100) / 12;
  const totalMonths = mortgageYears * 12;
  const estimatedMonthlyDividend = monthlyRate > 0
    ? Math.round(loanAmountClp * ((monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / (Math.pow(1 + monthlyRate, totalMonths) - 1)))
    : Math.round(loanAmountClp / totalMonths);

  const monthlyCashflow = estimatedRentClp - estimatedMonthlyDividend;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyWhatsApp = () => {
    const text = `🏢 *FICHA EJECUTIVA DE PROPIEDAD* 🏢
📍 *Ubicación:* ${address}, ${commune}
📐 *Superficie:* ${usefulAreaM2} m² útiles + ${terraceAreaM2} m² terraza (${equivalentAreaM2.toFixed(1)} m² eq.)
🛏️ *Distribución:* ${bedrooms}D | 🚿 ${bathrooms}B | 🚗 ${parkings}E | 📦 ${storageRooms}B
🧭 *Orientación:* ${orientation} | Año: ${builtYear}
🔖 *Rol SII:* ${rolSii}

💰 *VALOR:* ${priceUf.toLocaleString('es-CL')} UF (~$${totalPriceClp.toLocaleString('es-CL')})
💵 *Gastos Comunes:* $${commonExpensesClp.toLocaleString('es-CL')} | *Contribuciones:* $${quarterlyTaxesClp.toLocaleString('es-CL')}

📊 *MÉTRICAS INVERSIONISTA:*
• Arriendo estimado: $${estimatedRentClp.toLocaleString('es-CL')}/mes
• Cap Rate Neto: ${netCapRate}% anual
• Dividendo ref (${mortgageFinancingPct}% a ${mortgageYears} años): ~$${estimatedMonthlyDividend.toLocaleString('es-CL')}/mes

👤 *Gestión:* ${agentName} (${agencyName})
📲 *WhatsApp:* ${agentPhone} | ✉️ ${agentEmail}`;

    navigator.clipboard.writeText(text);
    setCopiedSuccess(true);
    setTimeout(() => setCopiedSuccess(false), 2000);
  };

  return (
    <div className="space-y-6">
      
      {/* Action Header & Section Selector */}
      <div className="bg-slate-900 rounded-3xl border border-slate-800 p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            Set de Presentación Profesional (Diapositivas 39 a 45)
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white">
            Generador de Dossier Ejecutivo & Ficha Inversionista
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Genera la ficha técnica oficial con métricas de rentabilidad (Cap Rate, Dividendo, m² equivalentes) lista para imprimir en PDF o enviar por WhatsApp.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleCopyWhatsApp}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex items-center gap-2 border border-slate-700 transition-colors"
          >
            {copiedSuccess ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            <span>{copiedSuccess ? '¡Copiado!' : 'Copiar para WhatsApp'}</span>
          </button>

          <button
            onClick={handlePrint}
            className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-emerald-600/20 transition-all hover:scale-105"
          >
            <Printer className="w-4 h-4" />
            <span>Imprimir / Exportar PDF</span>
          </button>
        </div>
      </div>

      {/* Sub Tabs */}
      <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-slate-900 border border-slate-800 overflow-x-auto">
        <button
          onClick={() => setActiveSection('dossier')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
            activeSection === 'dossier'
              ? 'bg-emerald-600 text-white shadow-md'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>1. Dossier Ejecutivo & Inversión</span>
        </button>

        <button
          onClick={() => setActiveSection('presentation_letter')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
            activeSection === 'presentation_letter'
              ? 'bg-emerald-600 text-white shadow-md'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <UserCheck className="w-4 h-4" />
          <span>2. Carta de Presentación & Servicios Corredor</span>
        </button>

        <button
          onClick={() => setActiveSection('accounts_control')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
            activeSection === 'accounts_control'
              ? 'bg-emerald-600 text-white shadow-md'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Receipt className="w-4 h-4" />
          <span>3. Formulario Control de Cuentas (Slide 45)</span>
        </button>
      </div>

      {/* Main Grid: Form Controls (Left) vs Live Print Preview (Right) */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT COLUMN: EDITABLE PARAMETERS */}
        <div className="lg:col-span-4 bg-slate-900 rounded-3xl border border-slate-800 p-5 space-y-4 shadow-xl print:hidden">
          
          <div className="border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Building2 className="w-4 h-4 text-emerald-400" />
              <span>Personalizar Datos de la Ficha</span>
            </h3>
          </div>

          {/* Section A: Datos del Corredor */}
          <div className="space-y-2.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
              1. Membrete Profesional (Slide 39)
            </span>
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Nombre Corredor</label>
              <input
                type="text"
                value={agentName}
                onChange={(e) => setAgentName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">RUT</label>
                <input
                  type="text"
                  value={agentRut}
                  onChange={(e) => setAgentRut(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white"
                />
              </div>
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">WhatsApp</label>
                <input
                  type="text"
                  value={agentPhone}
                  onChange={(e) => setAgentPhone(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white"
                />
              </div>
            </div>
          </div>

          {/* Section B: Datos del Inmueble */}
          <div className="space-y-2.5 pt-2 border-t border-slate-800">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
              2. Ficha Técnica (Slide 43)
            </span>
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Dirección Exacta</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Comuna / Ciudad</label>
              <input
                type="text"
                value={commune}
                onChange={(e) => setCommune(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">Rol SII</label>
                <input
                  type="text"
                  value={rolSii}
                  onChange={(e) => setRolSii(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white"
                />
              </div>
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">Orientación</label>
                <input
                  type="text"
                  value={orientation}
                  onChange={(e) => setOrientation(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">M² Útiles</label>
                <input
                  type="number"
                  value={usefulAreaM2}
                  onChange={(e) => setUsefulAreaM2(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white"
                />
              </div>
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">M² Terraza (Factor 0.5)</label>
                <input
                  type="number"
                  value={terraceAreaM2}
                  onChange={(e) => setTerraceAreaM2(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white"
                />
              </div>
            </div>
            <div className="grid grid-cols-4 gap-1.5 text-center">
              <div>
                <label className="text-[10px] text-slate-400 block">Dorm</label>
                <input
                  type="number"
                  value={bedrooms}
                  onChange={(e) => setBedrooms(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-1.5 py-1 text-xs text-white text-center"
                />
              </div>
              <div>
                <label className="text-[10px] text-slate-400 block">Baños</label>
                <input
                  type="number"
                  value={bathrooms}
                  onChange={(e) => setBathrooms(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-1.5 py-1 text-xs text-white text-center"
                />
              </div>
              <div>
                <label className="text-[10px] text-slate-400 block">Estac.</label>
                <input
                  type="number"
                  value={parkings}
                  onChange={(e) => setParkings(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-1.5 py-1 text-xs text-white text-center"
                />
              </div>
              <div>
                <label className="text-[10px] text-slate-400 block">Bodega</label>
                <input
                  type="number"
                  value={storageRooms}
                  onChange={(e) => setStorageRooms(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-1.5 py-1 text-xs text-white text-center"
                />
              </div>
            </div>
          </div>

          {/* Section C: Valores Financieros e Inversión */}
          <div className="space-y-2.5 pt-2 border-t border-slate-800">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
              3. Métricas Inmobiliarias (Slide 65)
            </span>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">Precio Venta (UF)</label>
                <input
                  type="number"
                  value={priceUf}
                  onChange={(e) => setPriceUf(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white font-bold text-amber-400"
                />
              </div>
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">Arriendo Estimado ($)</label>
                <input
                  type="number"
                  value={estimatedRentClp}
                  onChange={(e) => setEstimatedRentClp(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white font-bold text-emerald-400"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">Gastos Comunes ($)</label>
                <input
                  type="number"
                  value={commonExpensesClp}
                  onChange={(e) => setCommonExpensesClp(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white"
                />
              </div>
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">Contribuciones / Trimestre</label>
                <input
                  type="number"
                  value={quarterlyTaxesClp}
                  onChange={(e) => setQuarterlyTaxesClp(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white"
                />
              </div>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: DOCUMENT PREVIEW (HIGH-END PAPER VIEW FOR PRINT / PDF) */}
        <div className="lg:col-span-8 bg-white text-slate-900 rounded-3xl p-6 sm:p-10 shadow-2xl border border-slate-200 min-h-[850px] space-y-6 print:p-0 print:border-none print:shadow-none print:m-0">
          
          {/* 1. DOCUMENT HEADER WITH PROFESSIONAL LETTERHEAD */}
          <div className="border-b-2 border-slate-900 pb-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Building2 className="w-6 h-6 text-emerald-700 shrink-0" />
                <h1 className="text-xl font-black tracking-tight text-slate-900 uppercase">
                  {agencyName}
                </h1>
              </div>
              <p className="text-xs text-slate-600 font-semibold">
                Corretaje de Propiedades • Tasaciones Urbanas • Gestión Notarial & CBR
              </p>
            </div>

            <div className="text-left sm:text-right text-xs text-slate-600 space-y-0.5 border-l sm:border-l-0 sm:border-r-0 pl-3 sm:pl-0 border-slate-300">
              <p className="font-bold text-slate-900">{agentName}</p>
              <p>RUT: {agentRut}</p>
              <p className="flex items-center sm:justify-end gap-1 text-slate-700">
                <Phone className="w-3 h-3 text-emerald-600" />
                <span>{agentPhone}</span>
              </p>
              <p className="flex items-center sm:justify-end gap-1 text-slate-700">
                <Mail className="w-3 h-3 text-slate-500" />
                <span>{agentEmail}</span>
              </p>
            </div>
          </div>

          {/* VIEW 1: DOSSIER EJECUTIVO */}
          {activeSection === 'dossier' && (
            <div className="space-y-6">
              
              {/* Title & Badge */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <div>
                  <span className="px-2.5 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase tracking-wider">
                    {propertyType} en Venta
                  </span>
                  <h2 className="text-base sm:text-lg font-extrabold text-slate-900 mt-1">
                    {address}
                  </h2>
                  <p className="text-xs text-slate-600 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span>{commune} • Rol SII: {rolSii}</span>
                  </p>
                </div>

                <div className="text-left sm:text-right bg-white p-3 rounded-xl border border-slate-200 shadow-sm shrink-0">
                  <span className="text-[10px] font-bold text-slate-500 uppercase block">Valor de Venta</span>
                  <span className="text-xl font-black text-slate-900 block">{priceUf.toLocaleString('es-CL')} UF</span>
                  <span className="text-xs font-semibold text-emerald-700">~${totalPriceClp.toLocaleString('es-CL')}</span>
                </div>
              </div>

              {/* Specs Bento Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">Superficie Útil</span>
                  <span className="text-lg font-black text-slate-900">{usefulAreaM2} m²</span>
                  <span className="text-[10px] text-slate-500 block">+ {terraceAreaM2} m² Terraza</span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">M² Equivalentes</span>
                  <span className="text-lg font-black text-emerald-700">{equivalentAreaM2.toFixed(1)} m²</span>
                  <span className="text-[10px] text-slate-500 block">(Factor Terraza 0.5)</span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">Distribución</span>
                  <span className="text-base font-black text-slate-900">{bedrooms}D • {bathrooms}B</span>
                  <span className="text-[10px] text-slate-500 block">{parkings} Estac • {storageRooms} Bod</span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">Orientación / Año</span>
                  <span className="text-base font-black text-slate-900">{orientation}</span>
                  <span className="text-[10px] text-slate-500 block">Construcción {builtYear}</span>
                </div>
              </div>

              {/* Financial Breakdown for Buyers and Investors (Slide 65) */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 text-white space-y-4">
                <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-emerald-400" />
                    <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-wide">
                      Métricas de Rentabilidad Inmobiliaria & Flujo
                    </h3>
                  </div>
                  <span className="text-[10px] text-slate-300 bg-slate-800 px-2.5 py-1 rounded-full">
                    Análisis Inversionista
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-700 text-center">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Arriendo Estimado</span>
                    <span className="text-base font-black text-emerald-400">${estimatedRentClp.toLocaleString('es-CL')}</span>
                    <span className="text-[10px] text-slate-400 block">Mensual</span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-700 text-center">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Cap Rate Neto</span>
                    <span className="text-base font-black text-amber-400">{netCapRate}%</span>
                    <span className="text-[10px] text-slate-400 block">Anual (NOI)</span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-700 text-center">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Dividendo Ref (80%)</span>
                    <span className="text-base font-black text-white">~${estimatedMonthlyDividend.toLocaleString('es-CL')}</span>
                    <span className="text-[10px] text-slate-400 block">{mortgageYears} Años @ {mortgageInterestRate}%</span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-700 text-center">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Cash Flow Mensual</span>
                    <span className={`text-base font-black ${monthlyCashflow >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {monthlyCashflow >= 0 ? `+$${monthlyCashflow.toLocaleString('es-CL')}` : `-$${Math.abs(monthlyCashflow).toLocaleString('es-CL')}`}
                    </span>
                    <span className="text-[10px] text-slate-400 block">Arriendo - Dividendo</span>
                  </div>
                </div>

                <div className="text-[11px] text-slate-300 leading-relaxed bg-slate-950/40 p-3 rounded-xl border border-slate-700/60">
                  💡 <strong>Diagnóstico de Inversión:</strong> La propiedad exhibe un valor unitario de <strong>{ufPerUsefulM2} UF/m² útil</strong> ({ufPerEquivalentM2} UF/m² equiv.), lo cual se posiciona en rango competitivo para el sector. Las contribuciones trimestrales son de ${quarterlyTaxesClp.toLocaleString('es-CL')} y los gastos comunes de $${commonExpensesClp.toLocaleString('es-CL')}/mes.
                </div>
              </div>

              {/* Guarantee & Broker Protection Stamp */}
              <div className="border-t border-slate-200 pt-4 flex items-center justify-between text-xs text-slate-500">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Carpeta Legal Auditada: Títulos 10 Años, Dominio Vigente y GP sin gravámenes impeditivos.</span>
                </div>
                <span className="font-mono text-[10px]">Doc Ref: DOSSIER-2026-CL</span>
              </div>

            </div>
          )}

          {/* VIEW 2: CARTA DE PRESENTACIÓN & SERVICIOS (Diapositivas 40 y 41) */}
          {activeSection === 'presentation_letter' && (
            <div className="space-y-5 text-xs text-slate-700 leading-relaxed">
              
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
                <h2 className="text-sm font-black text-slate-900 uppercase">
                  Carta de Presentación & Propuesta de Servicios Inmobiliarios (Slide 40)
                </h2>
                <p>
                  Estimado Propietario / Inversionista:
                </p>
                <p>
                  <strong>{agencyName}</strong> es una empresa especializada en gestión inmobiliaria integral, orientada a brindar un servicio de máxima seguridad jurídica, velocidad comercial y asesoría tributaria tanto a vendedores como a compradores.
                </p>
                <p>
                  Para hacer frente a estos desafíos contamos con un <strong>equipo multidisciplinario de profesionales</strong> (tasadores, abogados especialistas en títulos y corredores certificados) que atienden cada caso en forma directa y eficiente.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-black uppercase text-slate-900 border-b border-slate-200 pb-1.5">
                  Nuestros Servicios Contemplan las Siguientes Gestiones (Slide 41):
                </h3>

                <div className="grid sm:grid-cols-2 gap-2 text-[11px]">
                  {[
                    'Preparación y revisión de Carpeta Legal completa (21 documentos CBR, DOM, SII y Tesorería).',
                    'Estudio de títulos preventivo de 10 años por abogados especialistas antes de firmar promesa.',
                    'Red de alianzas con más de 300 corredores formalizados mediante sistema de canje (CanjeInmobiliario.cl).',
                    'Tasación y valorización con métodos homogéneos (ACM, Costo de Reposición y Cap Rate).',
                    'Coordinación de visitas guiadas exclusivamente con prospectos calificados y filtro financiero previo.',
                    'Asesoría integral al comprador para la obtención de crédito hipotecario en mejores condiciones CMF.',
                    'Plan de Marketing Digital 360° con difusión en más de 20 portales inmobiliarios y redes sociales.',
                    'Redacción notarial de Promesa de Compraventa e Instrucciones Notariales para custodia de fondos.',
                    'Comisión estándar de mercado: 2% + IVA por cada parte interviniente.',
                    'Exclusividad de venta por 90 días con reportes quincenales de gestión y visitas.'
                  ].map((srv, sIdx) => (
                    <div key={sIdx} className="flex items-start gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{srv}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* VIEW 3: FORMULARIO CONTROL DE CUENTAS (Slide 45) */}
          {activeSection === 'accounts_control' && (
            <div className="space-y-5 text-xs text-slate-700">
              
              <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-black text-slate-900 uppercase">
                    Formulario de Control de Cuentas y Servicios Básicos (Slide 45)
                  </h2>
                  <p className="text-xs text-slate-500">
                    Registro de entrega material y lecturas de medidores para la firma de escritura y acta de entrega.
                  </p>
                </div>
                <span className="px-3 py-1 rounded-lg bg-slate-100 border border-slate-300 font-mono text-[10px] font-bold">
                  Propiedad: {address}
                </span>
              </div>

              <table className="w-full border-collapse text-[11px] border border-slate-300">
                <thead>
                  <tr className="bg-slate-100 text-slate-900 text-left">
                    <th className="p-2 border border-slate-300 font-bold">Servicio Básico</th>
                    <th className="p-2 border border-slate-300 font-bold">N° Medidor / Boleta</th>
                    <th className="p-2 border border-slate-300 font-bold">Lectura de Control</th>
                    <th className="p-2 border border-slate-300 font-bold">Estado de Deuda</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-2 border border-slate-300 font-semibold">Agua Potable (Aguas Andinas)</td>
                    <td className="p-2 border border-slate-300">Medidor 49201</td>
                    <td className="p-2 border border-slate-300">1.450 m³</td>
                    <td className="p-2 border border-slate-300 text-emerald-700 font-bold">Al día ($0 pendiente)</td>
                  </tr>
                  <tr>
                    <td className="p-2 border border-slate-300 font-semibold">Electricidad (Enel / CGE)</td>
                    <td className="p-2 border border-slate-300">Cliente 881903-2</td>
                    <td className="p-2 border border-slate-300">23.890 kWh</td>
                    <td className="p-2 border border-slate-300 text-emerald-700 font-bold">Al día ($0 pendiente)</td>
                  </tr>
                  <tr>
                    <td className="p-2 border border-slate-300 font-semibold">Gas de Cañería / Balón</td>
                    <td className="p-2 border border-slate-300">Medidor 33912</td>
                    <td className="p-2 border border-slate-300">312 m³</td>
                    <td className="p-2 border border-slate-300 text-emerald-700 font-bold">Al día ($0 pendiente)</td>
                  </tr>
                  <tr>
                    <td className="p-2 border border-slate-300 font-semibold">Gastos Comunes Edificio</td>
                    <td className="p-2 border border-slate-300">Depto 804</td>
                    <td className="p-2 border border-slate-300">Certificado Administración</td>
                    <td className="p-2 border border-slate-300 text-emerald-700 font-bold">Al día (Mes pagado)</td>
                  </tr>
                  <tr>
                    <td className="p-2 border border-slate-300 font-semibold">Derechos de Aseo Municipal</td>
                    <td className="p-2 border border-slate-300">Rol {rolSii}</td>
                    <td className="p-2 border border-slate-300">TGR / Municipalidad</td>
                    <td className="p-2 border border-slate-300 text-emerald-700 font-bold">Exento / Pagado</td>
                  </tr>
                </tbody>
              </table>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-[11px] space-y-1">
                <p><strong>Observaciones:</strong> Se entrega con todas las llaves originales (acceso principal, dormitorios, terraza, bodega y control remoto de portón vehicular).</p>
                <div className="pt-6 grid grid-cols-2 gap-8 text-center">
                  <div className="border-t border-slate-400 pt-1">
                    <p className="font-bold text-slate-800">Firma Propietario / Vendedor</p>
                    <p className="text-[10px] text-slate-500">RUT: ____________________</p>
                  </div>
                  <div className="border-t border-slate-400 pt-1">
                    <p className="font-bold text-slate-800">Firma Comprador / Arrendatario</p>
                    <p className="text-[10px] text-slate-500">RUT: ____________________</p>
                  </div>
                </div>
              </div>

            </div>
          )}

        </div>

      </div>

    </div>
  );
};

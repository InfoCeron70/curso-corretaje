import React, { useState } from 'react';
import { 
  Handshake, 
  DollarSign, 
  FileText, 
  Download, 
  Printer, 
  CheckCircle2, 
  AlertTriangle, 
  Send, 
  Building2, 
  User, 
  Mail, 
  Phone, 
  Calendar, 
  Clock, 
  ShieldCheck, 
  Percent, 
  Scale, 
  Sparkles, 
  Copy, 
  Check, 
  Layers, 
  HelpCircle,
  Briefcase
} from 'lucide-react';

export interface OfferFormState {
  propertyAddress: string;
  commune: string;
  rolSII: string;
  propertyType: string;
  listPriceUF: number;
  offeredPriceUF: number;
  paymentMethod: 'contado' | 'credito_hipotecario' | 'mixto';
  downPaymentUF: number;
  mortgageAmountUF: number;
  mortgageBank: string;
  earnestMoneyType: 'arras_penitenciales' | 'cheque_garantia_notarial' | 'vale_vista_custodia';
  earnestMoneyAmountCLP: number;
  validityDays: number;
  closingDeadlineDays: number;
  buyerName: string;
  buyerRut: string;
  buyerEmail: string;
  buyerPhone: string;
  sellerName: string;
  sellerRut: string;
  brokerFeeBuyerPct: number;
  brokerFeeSellerPct: number;
  includedItems: string;
  suspensiveConditions: string[];
}

const INITIAL_OFFER_STATE: OfferFormState = {
  propertyAddress: 'Av. Pocuro 2150, Depto 402',
  commune: 'Providencia, Región Metropolitana',
  rolSII: '2194-48',
  propertyType: 'Departamento DFL 2',
  listPriceUF: 7500,
  offeredPriceUF: 7150,
  paymentMethod: 'credito_hipotecario',
  downPaymentUF: 1430,
  mortgageAmountUF: 5720,
  mortgageBank: 'Banco de Chile',
  earnestMoneyType: 'cheque_garantia_notarial',
  earnestMoneyAmountCLP: 5000000,
  validityDays: 5,
  closingDeadlineDays: 45,
  buyerName: 'Rodrigo Andrés Valenzuela Soto',
  buyerRut: '16.482.910-K',
  buyerEmail: 'rodrigo.valenzuela@email.com',
  buyerPhone: '+56 9 8765 4321',
  sellerName: 'Inmobiliaria & Rentas Los Olivos SpA / Don Fernando Silva',
  sellerRut: '76.892.110-3',
  brokerFeeBuyerPct: 2.0,
  brokerFeeSellerPct: 2.0,
  includedItems: 'Cocina encimera empotrada, horno eléctrico, luminarias LED de techo completas, cortinas roller a medida y 1 control remoto portón.',
  suspensiveConditions: [
    'Aprobación definitiva de títulos por el banco o abogado del comprador (Art. 1554 Código Civil)',
    'Tasación bancaria igual o superior al precio de venta pactado',
    'Entrega material de la propiedad desocupada y al día en gastos comunes y servicios'
  ]
};

const TYPICAL_CONDITIONS_LIST = [
  'Aprobación definitiva de títulos por el banco o abogado del comprador (Art. 1554 Código Civil)',
  'Tasación bancaria igual o superior al precio de venta pactado',
  'Entrega material de la propiedad desocupada y al día en gastos comunes y servicios',
  'Obtención de Certificado de Recepción Final por m² ampliados en la DOM',
  'Alzamiento formal de hipoteca previa mediante minuta bancaria al momento del cierre'
];

export const OfferClosingNegotiator: React.FC = () => {
  const [formData, setFormData] = useState<OfferFormState>(INITIAL_OFFER_STATE);
  const [activeSubTab, setActiveSubTab] = useState<'form' | 'letter_preview' | 'counter_simulator' | 'calculator'>('form');
  const [copied, setCopied] = useState<boolean>(false);

  // Counter-offer state
  const [counterPriceUF, setCounterPriceUF] = useState<number>(7300);
  const [counterDays, setCounterDays] = useState<number>(30);
  const [sellerResponseStatus, setSellerResponseStatus] = useState<'pending' | 'accepted' | 'countered' | 'rejected'>('countered');

  // Calculations
  const ufDiscount = formData.listPriceUF - formData.offeredPriceUF;
  const discountPct = formData.listPriceUF > 0 ? (ufDiscount / formData.listPriceUF) * 100 : 0;
  
  const estimatedUFtoCLP = 37800; // Reference UF rate
  const offeredPriceCLP = formData.offeredPriceUF * estimatedUFtoCLP;
  
  const buyerFeeUF = (formData.offeredPriceUF * formData.brokerFeeBuyerPct) / 100;
  const buyerFeeCLP = buyerFeeUF * estimatedUFtoCLP;
  const buyerFeeIVA = buyerFeeCLP * 0.19;
  const totalBuyerFeeCLP = buyerFeeCLP + buyerFeeIVA;

  const sellerFeeUF = (formData.offeredPriceUF * formData.brokerFeeSellerPct) / 100;
  const sellerFeeCLP = sellerFeeUF * estimatedUFtoCLP;
  const sellerFeeIVA = sellerFeeCLP * 0.19;
  const totalSellerFeeCLP = sellerFeeCLP + sellerFeeIVA;

  const totalBrokerageCommissionCLP = totalBuyerFeeCLP + totalSellerFeeCLP;

  const handleToggleCondition = (conditionText: string) => {
    setFormData(prev => {
      const exists = prev.suspensiveConditions.includes(conditionText);
      return {
        ...prev,
        suspensiveConditions: exists 
          ? prev.suspensiveConditions.filter(c => c !== conditionText)
          : [...prev.suspensiveConditions, conditionText]
      };
    });
  };

  const handleCopyText = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formattedOfferLetter = `CARTA FORMAL DE OFERTA DE COMPRAVENTA INMOBILIARIA Y CIERRE DE NEGOCIOS

Santiago de Chile, ${new Date().toLocaleDateString('es-CL', { year: 'numeric', month: 'long', day: 'numeric' })}

Señor(a): ${formData.sellerName}
RUT: ${formData.sellerRut}
Presente.

De mi consideración:

Por medio de la presente, don(ña) ${formData.buyerName}, Cédula Nacional de Identidad N° ${formData.buyerRut}, con domicilio para estos efectos en ${formData.buyerEmail}, fono ${formData.buyerPhone}, viene en formular a usted OFERTA FORMAL E IRREVOCABLE DE COMPRAVENTA respecto del inmueble de su propiedad, individualizado en los siguientes términos:

1. INDIVIDUALIZACIÓN DEL INMUEBLE:
- Dirección: ${formData.propertyAddress}, Comuna de ${formData.commune}.
- Rol de Avalúo Fiscal SII: ${formData.rolSII}.
- Tipo de Inmueble: ${formData.propertyType}.

2. PRECIO Y FORMA DE PAGO OFRECIDA:
- Precio de Oferta: ${formData.offeredPriceUF.toLocaleString('es-CL')} UF (Unidades de Fomento).
- Modalidad de Pago: ${formData.paymentMethod === 'contado' ? '100% Pago al Contado contra firma de escritura de compraventa e inscripción en el CBR.' : formData.paymentMethod === 'credito_hipotecario' ? `Crédito Hipotecario con ${formData.mortgageBank}. Pie de ${formData.downPaymentUF.toLocaleString('es-CL')} UF y Crédito Hipotecario por ${formData.mortgageAmountUF.toLocaleString('es-CL')} UF.` : 'Modalidad Mixta (Fondos Propios + Financiamiento Bancario).'}

3. GARANTÍA DE SERIEDAD DE LA OFERTA (ARRAS / CUSTODIA):
- Modalidad de Garantía: ${formData.earnestMoneyType === 'arras_penitenciales' ? 'Arras Penitenciales (Art. 1803 y 1805 del Código Civil)' : formData.earnestMoneyType === 'cheque_garantia_notarial' ? 'Cheque o Vale Vista en Garantía bajo Instrucciones Notariales' : 'Vale Vista en Custodia del Corredor de Propiedades'}.
- Monto de Garantía: $${formData.earnestMoneyAmountCLP.toLocaleString('es-CL')} CLP, que se dejará en custodia notarial al suscribir la Promesa de Compraventa.

4. CONDICIONES SUSPENSIVAS ESENCIALES:
La presente oferta y posterior contrato de compraventa quedan expresamente condicionados al cumplimiento de las siguientes condiciones:
${formData.suspensiveConditions.map((c, i) => `   ${i + 1}. ${c}`).join('\n')}

5. BIENES MUEBLES E INSTALACIONES INCLUIDAS:
${formData.includedItems || 'Ninguno especificado.'}

6. PLAZOS DE VALIDEZ Y SUSCRIPCIÓN:
- Plazo de Validez de la Oferta: ${formData.validityDays} días hábiles a contar de esta fecha.
- Plazo para Firma de Promesa / Escritura: Máximo ${formData.closingDeadlineDays} días corridos desde la aceptación.

7. RECONOCIMIENTO DE HONORARIOS DE CORRETAJE:
Las partes reconocen expresamente la intermediación profesional de la oficina de corretaje inmobiliario, obligándose:
- La parte Compradora al pago de una comisión equivalente al ${formData.brokerFeeBuyerPct}% + IVA del precio final de venta.
- La parte Vendedora al pago de una comisión equivalente al ${formData.brokerFeeSellerPct}% + IVA del precio final de venta.
Dichos honorarios se devengarán y pagarán en el acto de firma de la respectiva escritura definitiva o suscripción de promesa de compraventa según orden de visita respectiva.


________________________________________
FIRMA DEL OFERENTE (COMPRADOR)
Nombre: ${formData.buyerName}
RUT: ${formData.buyerRut}


ACEPTACIÓN DE LA OFERTA POR LA PARTE VENDEDORA:
Con fecha ____ de ______________ de 2026, el propietario declara que:
(  ) ACEPTA ÍNTEGRAMENTE la presente oferta en todas sus cláusulas.
(  ) RECHAZA la presente oferta.
(  ) FORMULA CONTRAOFERTA en los términos que se indican por separado.


________________________________________
FIRMA DEL PROPIETARIO (VENDEDOR)
Nombre: ${formData.sellerName}
RUT: ${formData.sellerRut}`;

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-emerald-950/40 via-slate-900 to-indigo-950/40 border border-emerald-500/30 shadow-2xl relative overflow-hidden">
        <div className="max-w-3xl space-y-2 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase">
            <Handshake className="w-3.5 h-3.5" />
            Módulo de Cierre & Negociación Inmobiliaria
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white">
            Generador de Cartas de Oferta, Arras & Simulador de Contraofertas
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Estructura ofertas formales blindadas bajo el Código Civil chileno (Arts. 1803 y 1805 sobre Arras), calcula comisiones netas con IVA, y gestiona el embudo de contraofertas entre comprador y propietario.
          </p>
        </div>
      </div>

      {/* Sub Navigation Bar */}
      <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-x-auto">
        <button
          onClick={() => setActiveSubTab('form')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all cursor-pointer ${
            activeSubTab === 'form'
              ? 'bg-emerald-600 text-white shadow-md shadow-emerald-500/20'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>1. Datos de la Oferta & Inmueble</span>
        </button>

        <button
          onClick={() => setActiveSubTab('letter_preview')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all cursor-pointer ${
            activeSubTab === 'letter_preview'
              ? 'bg-emerald-600 text-white shadow-md shadow-emerald-500/20'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>2. Carta Formal & Minuta Legal</span>
        </button>

        <button
          onClick={() => setActiveSubTab('counter_simulator')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all cursor-pointer ${
            activeSubTab === 'counter_simulator'
              ? 'bg-emerald-600 text-white shadow-md shadow-emerald-500/20'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Scale className="w-4 h-4" />
          <span>3. Simulador de Contraofertas</span>
        </button>

        <button
          onClick={() => setActiveSubTab('calculator')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all cursor-pointer ${
            activeSubTab === 'calculator'
              ? 'bg-emerald-600 text-white shadow-md shadow-emerald-500/20'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <DollarSign className="w-4 h-4" />
          <span>4. Liquidación de Honorarios & IVA</span>
        </button>
      </div>

      {/* TAB 1: FORM CONFIGURATION */}
      {activeSubTab === 'form' && (
        <div className="grid lg:grid-cols-12 gap-6">
          
          {/* Left Column: Form Controls (8 cols) */}
          <div className="lg:col-span-8 space-y-5">
            
            {/* Property and Parties Card */}
            <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-slate-300 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                <Building2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Individualización del Inmueble & Partes</span>
              </h3>

              <div className="grid sm:grid-cols-2 gap-3 text-xs">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 dark:text-slate-300">Dirección Completa</label>
                  <input
                    type="text"
                    value={formData.propertyAddress}
                    onChange={(e) => setFormData({ ...formData, propertyAddress: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-medium"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700 dark:text-slate-300">Comuna y Ciudad</label>
                  <input
                    type="text"
                    value={formData.commune}
                    onChange={(e) => setFormData({ ...formData, commune: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-medium"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700 dark:text-slate-300">Rol de Avalúo SII</label>
                  <input
                    type="text"
                    value={formData.rolSII}
                    onChange={(e) => setFormData({ ...formData, rolSII: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-mono font-bold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700 dark:text-slate-300">Tipo de Inmueble</label>
                  <select
                    value={formData.propertyType}
                    onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-medium"
                  >
                    <option value="Departamento DFL 2">Departamento DFL 2</option>
                    <option value="Casa Habitacional">Casa Habitacional</option>
                    <option value="Casa en Condominio">Casa en Condominio</option>
                    <option value="Oficina Comercial">Oficina Comercial</option>
                    <option value="Parcela de Agrado (DL 3.516)">Parcela de Agrado (DL 3.516)</option>
                    <option value="Sitio / Terreno Urbano">Sitio / Terreno Urbano</option>
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3 text-xs pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 dark:text-slate-300">Comprador (Oferente)</label>
                  <input
                    type="text"
                    value={formData.buyerName}
                    onChange={(e) => setFormData({ ...formData, buyerName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 dark:text-slate-300">RUT Comprador</label>
                  <input
                    type="text"
                    value={formData.buyerRut}
                    onChange={(e) => setFormData({ ...formData, buyerRut: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-mono"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 dark:text-slate-300">Propietario (Vendedor)</label>
                  <input
                    type="text"
                    value={formData.sellerName}
                    onChange={(e) => setFormData({ ...formData, sellerName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 dark:text-slate-300">RUT Vendedor</label>
                  <input
                    type="text"
                    value={formData.sellerRut}
                    onChange={(e) => setFormData({ ...formData, sellerRut: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-mono"
                  />
                </div>
              </div>
            </div>

            {/* Financial and Payment Structure */}
            <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-slate-300 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                <DollarSign className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Estructura Financiera de la Oferta</span>
              </h3>

              <div className="grid sm:grid-cols-3 gap-3 text-xs">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 dark:text-slate-300">Precio de Lista (Publicado)</label>
                  <div className="relative">
                    <input
                      type="number"
                      value={formData.listPriceUF}
                      onChange={(e) => setFormData({ ...formData, listPriceUF: Number(e.target.value) })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-bold"
                    />
                    <span className="absolute right-3 top-2.5 text-[10px] font-bold text-slate-400">UF</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-emerald-700 dark:text-emerald-400">Precio Ofrecido</label>
                  <div className="relative">
                    <input
                      type="number"
                      value={formData.offeredPriceUF}
                      onChange={(e) => setFormData({ ...formData, offeredPriceUF: Number(e.target.value) })}
                      className="w-full px-3 py-2 rounded-xl border-2 border-emerald-500 bg-emerald-500/10 text-emerald-950 dark:text-emerald-200 font-extrabold"
                    />
                    <span className="absolute right-3 top-2.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-300">UF</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700 dark:text-slate-300">Modalidad de Pago</label>
                  <select
                    value={formData.paymentMethod}
                    onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-medium"
                  >
                    <option value="credito_hipotecario">Crédito Hipotecario</option>
                    <option value="contado">100% Contado (Vale Vista)</option>
                    <option value="mixto">Mixto (Pie + Crédito)</option>
                  </select>
                </div>
              </div>

              {formData.paymentMethod !== 'contado' && (
                <div className="grid sm:grid-cols-3 gap-3 text-xs pt-2">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-700 dark:text-slate-300">Monto Pie / Fondos Propios</label>
                    <input
                      type="number"
                      value={formData.downPaymentUF}
                      onChange={(e) => setFormData({ ...formData, downPaymentUF: Number(e.target.value) })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-medium"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-slate-700 dark:text-slate-300">Monto Crédito Hipotecario</label>
                    <input
                      type="number"
                      value={formData.mortgageAmountUF}
                      onChange={(e) => setFormData({ ...formData, mortgageAmountUF: Number(e.target.value) })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-medium"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-slate-700 dark:text-slate-300">Banco Otorgante</label>
                    <input
                      type="text"
                      value={formData.mortgageBank}
                      onChange={(e) => setFormData({ ...formData, mortgageBank: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-medium"
                    />
                  </div>
                </div>
              )}

              {/* Earnest Money & Deadlines */}
              <div className="grid sm:grid-cols-3 gap-3 text-xs pt-3 border-t border-slate-100 dark:border-slate-800">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 dark:text-slate-300">Garantía / Arras</label>
                  <select
                    value={formData.earnestMoneyType}
                    onChange={(e) => setFormData({ ...formData, earnestMoneyType: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-medium"
                  >
                    <option value="cheque_garantia_notarial">Cheque en Instrucción Notarial</option>
                    <option value="arras_penitenciales">Arras Penitenciales (Art. 1803 CC)</option>
                    <option value="vale_vista_custodia">Vale Vista en Custodia</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700 dark:text-slate-300">Monto Garantía (CLP)</label>
                  <input
                    type="number"
                    value={formData.earnestMoneyAmountCLP}
                    onChange={(e) => setFormData({ ...formData, earnestMoneyAmountCLP: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-bold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700 dark:text-slate-300">Validez Oferta (Días)</label>
                  <input
                    type="number"
                    value={formData.validityDays}
                    onChange={(e) => setFormData({ ...formData, validityDays: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-bold"
                  />
                </div>
              </div>
            </div>

            {/* Suspensive Conditions Checklist */}
            <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-slate-300 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                <ShieldCheck className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>Condiciones Suspensivas de Protección (Blindaje Jurídico)</span>
              </h3>

              <div className="space-y-2 text-xs">
                {TYPICAL_CONDITIONS_LIST.map((item, idx) => {
                  const isChecked = formData.suspensiveConditions.includes(item);
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleToggleCondition(item)}
                      className={`w-full p-2.5 rounded-xl border text-left flex items-center gap-2.5 transition-all cursor-pointer ${
                        isChecked
                          ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-300 dark:border-indigo-700 text-indigo-950 dark:text-indigo-200'
                          : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-850'
                      }`}
                    >
                      <div className={`w-4 h-4 rounded-md border shrink-0 flex items-center justify-center ${
                        isChecked ? 'bg-indigo-600 border-indigo-400 text-white' : 'border-slate-300 dark:border-slate-700'
                      }`}>
                        {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                      <span className="font-medium text-[11px] leading-tight">{item}</span>
                    </button>
                  );
                })}
              </div>

              <div className="pt-2">
                <label className="font-bold text-xs text-slate-700 dark:text-slate-300 block mb-1">
                  Bienes Muebles / Equipamiento Incluido
                </label>
                <input
                  type="text"
                  value={formData.includedItems}
                  onChange={(e) => setFormData({ ...formData, includedItems: e.target.value })}
                  placeholder="Ej: Luminarias, cortinas roller, cocina equipada, aires acondicionados..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-xs"
                />
              </div>
            </div>

          </div>

          {/* Right Column: Negotiation Health & Summary (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            
            {/* Quick Summary Metric Card */}
            <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block">
                Resumen de la Oferta
              </span>

              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs pb-2 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-500 dark:text-slate-400">Precio Lista:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{formData.listPriceUF.toLocaleString('es-CL')} UF</span>
                </div>

                <div className="flex justify-between items-center text-xs pb-2 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-500 dark:text-slate-400">Oferta Planteada:</span>
                  <span className="font-black text-emerald-600 dark:text-emerald-400 text-sm">
                    {formData.offeredPriceUF.toLocaleString('es-CL')} UF
                  </span>
                </div>

                <div className="flex justify-between items-center text-xs pb-2 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-500 dark:text-slate-400">Diferencia / Descuento:</span>
                  <span className={`font-bold px-2 py-0.5 rounded-lg ${
                    discountPct > 10 
                      ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400' 
                      : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                  }`}>
                    -{ufDiscount.toLocaleString('es-CL')} UF ({discountPct.toFixed(1)}%)
                  </span>
                </div>

                <div className="flex justify-between items-center text-xs pb-2 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-500 dark:text-slate-400">Equivalente aprox. CLP:</span>
                  <span className="font-mono font-bold text-slate-800 dark:text-slate-200">
                    ${Math.round(offeredPriceCLP).toLocaleString('es-CL')} CLP
                  </span>
                </div>

                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500 dark:text-slate-400">Garantía / Arras:</span>
                  <span className="font-bold text-indigo-600 dark:text-indigo-400">
                    ${formData.earnestMoneyAmountCLP.toLocaleString('es-CL')} CLP
                  </span>
                </div>
              </div>

              <button
                onClick={() => setActiveSubTab('letter_preview')}
                className="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 cursor-pointer transition-all"
              >
                <Sparkles className="w-4 h-4" />
                <span>Generar Carta de Oferta en 1 Clic</span>
              </button>
            </div>

            {/* Brokerage Commission Snapshot */}
            <div className="p-5 rounded-3xl bg-slate-900 border border-slate-800 text-white space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">
                  Honorarios de Corretaje (2% + IVA)
                </span>
                <Percent className="w-4 h-4 text-amber-400" />
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-slate-300">
                  <span>Comisión Comprador (2% + IVA):</span>
                  <span className="font-mono font-bold text-amber-300">
                    ${Math.round(totalBuyerFeeCLP).toLocaleString('es-CL')}
                  </span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Comisión Vendedor (2% + IVA):</span>
                  <span className="font-mono font-bold text-amber-300">
                    ${Math.round(totalSellerFeeCLP).toLocaleString('es-CL')}
                  </span>
                </div>
                <div className="pt-2 border-t border-slate-800 flex justify-between font-black text-sm">
                  <span className="text-white">Total Honorarios Oficina:</span>
                  <span className="text-emerald-400 font-mono">
                    ${Math.round(totalBrokerageCommissionCLP).toLocaleString('es-CL')}
                  </span>
                </div>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* TAB 2: FORMAL LETTER PREVIEW & EXPORT */}
      {activeSubTab === 'letter_preview' && (
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6 animate-in fade-in">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                <span>Carta de Oferta Formal & Reconocimiento de Honorarios</span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Documento legalmente vinculante para presentación a la parte vendedora.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleCopyText(formattedOfferLetter)}
                className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-sm"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copiado al Portapapeles' : 'Copiar Texto'}</span>
              </button>

              <button
                onClick={() => window.print()}
                className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-md shadow-emerald-500/20"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Imprimir / Exportar PDF</span>
              </button>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 font-serif text-xs text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-wrap shadow-inner">
            {formattedOfferLetter}
          </div>

        </div>
      )}

      {/* TAB 3: COUNTER-OFFER SIMULATOR */}
      {activeSubTab === 'counter_simulator' && (
        <div className="grid lg:grid-cols-12 gap-6 animate-in fade-in">
          
          <div className="lg:col-span-7 space-y-4">
            <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
                <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider block">
                  Simulador de Negociación
                </span>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                  Respuesta del Propietario & Contraoferta
                </h3>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => setSellerResponseStatus('accepted')}
                  className={`p-3 rounded-2xl border text-center text-xs font-bold transition-all cursor-pointer ${
                    sellerResponseStatus === 'accepted'
                      ? 'bg-emerald-600 border-emerald-500 text-white shadow-md'
                      : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  🟢 Acepta Oferta
                </button>

                <button
                  onClick={() => setSellerResponseStatus('countered')}
                  className={`p-3 rounded-2xl border text-center text-xs font-bold transition-all cursor-pointer ${
                    sellerResponseStatus === 'countered'
                      ? 'bg-amber-600 border-amber-500 text-white shadow-md'
                      : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  🟡 Contraoferta
                </button>

                <button
                  onClick={() => setSellerResponseStatus('rejected')}
                  className={`p-3 rounded-2xl border text-center text-xs font-bold transition-all cursor-pointer ${
                    sellerResponseStatus === 'rejected'
                      ? 'bg-rose-600 border-rose-500 text-white shadow-md'
                      : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  🔴 Rechaza
                </button>
              </div>

              {sellerResponseStatus === 'countered' && (
                <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 space-y-3">
                  <h4 className="text-xs font-bold text-amber-900 dark:text-amber-300">
                    Parámetros de la Contraoferta del Vendedor:
                  </h4>

                  <div className="grid sm:grid-cols-2 gap-3 text-xs">
                    <div className="space-y-1">
                      <label className="font-bold text-slate-700 dark:text-slate-300">Precio Contraofertado (UF)</label>
                      <input
                        type="number"
                        value={counterPriceUF}
                        onChange={(e) => setCounterPriceUF(Number(e.target.value))}
                        className="w-full px-3 py-2 rounded-xl border border-amber-300 dark:border-amber-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white font-extrabold"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold text-slate-700 dark:text-slate-300">Plazo para Escriturar (Días)</label>
                      <input
                        type="number"
                        value={counterDays}
                        onChange={(e) => setCounterDays(Number(e.target.value))}
                        className="w-full px-3 py-2 rounded-xl border border-amber-300 dark:border-amber-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white font-bold"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Negotiation Strategy Tips */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
                <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  Estrategia de Cierre Recomendada:
                </span>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  {sellerResponseStatus === 'accepted' && 'Proceder de inmediato a la redacción y firma de la Promesa de Compraventa notarial en un plazo máximo de 7 días, recepcionando el cheque de garantía.'}
                  {sellerResponseStatus === 'countered' && `El punto medio entre la oferta (${formData.offeredPriceUF} UF) y la contraoferta (${counterPriceUF} UF) es de ${((formData.offeredPriceUF + counterPriceUF) / 2).toLocaleString('es-CL')} UF. Proponer cerrar en ese valor incluyendo el mobiliario.`}
                  {sellerResponseStatus === 'rejected' && 'Preguntar al vendedor cuál es el precio piso absoluto al contado o explorar si aceptaría flexibilizar los plazos de entrega material a cambio de un ajuste en el valor.'}
                </p>
              </div>
            </div>
          </div>

          {/* Right Visual Comparison (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-5 rounded-3xl bg-slate-900 border border-slate-800 text-white space-y-4">
              <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider block">
                Brecha de Negociación (Delta)
              </span>

              <div className="space-y-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400">Precio Inicial de Lista:</span>
                  <span className="font-bold">{formData.listPriceUF} UF</span>
                </div>
                <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/40 flex justify-between items-center text-emerald-300">
                  <span>Oferta Comprador:</span>
                  <span className="font-extrabold">{formData.offeredPriceUF} UF</span>
                </div>
                <div className="p-3 rounded-xl bg-amber-950/60 border border-amber-500/40 flex justify-between items-center text-amber-300">
                  <span>Contraoferta Propietario:</span>
                  <span className="font-extrabold">{counterPriceUF} UF</span>
                </div>
                <div className="p-3 rounded-xl bg-indigo-950/60 border border-indigo-500/40 flex justify-between items-center text-indigo-300">
                  <span>Punto Medio de Acuerdo (50/50):</span>
                  <span className="font-black text-sm">{((formData.offeredPriceUF + counterPriceUF) / 2).toLocaleString('es-CL')} UF</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* TAB 4: CALCULATOR & LIQUIDATION */}
      {activeSubTab === 'calculator' && (
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6 animate-in fade-in">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <span>Liquidación Tributaria de Honorarios de Corretaje (Factura / Boleta)</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Desglose formal de honorarios con aplicación del 19% de IVA (Ley de IVA en servicios de intermediación).
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            
            {/* Buyer Fee Box */}
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
              <span className="text-xs font-black uppercase text-indigo-600 dark:text-indigo-400">
                1. Honorarios Parte Compradora ({formData.brokerFeeBuyerPct}%)
              </span>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-slate-600 dark:text-slate-400">
                  <span>Comisión Neta ({buyerFeeUF.toFixed(2)} UF):</span>
                  <span className="font-mono font-bold">${Math.round(buyerFeeCLP).toLocaleString('es-CL')}</span>
                </div>
                <div className="flex justify-between text-slate-600 dark:text-slate-400">
                  <span>IVA Débito Fiscal (19%):</span>
                  <span className="font-mono font-bold">${Math.round(buyerFeeIVA).toLocaleString('es-CL')}</span>
                </div>
                <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex justify-between font-black text-slate-900 dark:text-white text-sm">
                  <span>Total Factura Comprador:</span>
                  <span className="text-indigo-600 dark:text-indigo-400 font-mono">
                    ${Math.round(totalBuyerFeeCLP).toLocaleString('es-CL')}
                  </span>
                </div>
              </div>
            </div>

            {/* Seller Fee Box */}
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
              <span className="text-xs font-black uppercase text-emerald-600 dark:text-emerald-400">
                2. Honorarios Parte Vendedora ({formData.brokerFeeSellerPct}%)
              </span>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-slate-600 dark:text-slate-400">
                  <span>Comisión Neta ({sellerFeeUF.toFixed(2)} UF):</span>
                  <span className="font-mono font-bold">${Math.round(sellerFeeCLP).toLocaleString('es-CL')}</span>
                </div>
                <div className="flex justify-between text-slate-600 dark:text-slate-400">
                  <span>IVA Débito Fiscal (19%):</span>
                  <span className="font-mono font-bold">${Math.round(sellerFeeIVA).toLocaleString('es-CL')}</span>
                </div>
                <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex justify-between font-black text-slate-900 dark:text-white text-sm">
                  <span>Total Factura Vendedor:</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-mono">
                    ${Math.round(totalSellerFeeCLP).toLocaleString('es-CL')}
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { 
  MessageSquareQuote, 
  Send, 
  Sparkles, 
  Copy, 
  Check, 
  FileCheck2, 
  ShieldAlert, 
  ShieldCheck, 
  AlertTriangle, 
  BookOpen, 
  UserCheck, 
  Share2, 
  Layers, 
  ChevronRight, 
  FileText, 
  Clock, 
  ExternalLink,
  Bot,
  RotateCcw,
  Building,
  KeyRound,
  Download,
  HelpCircle,
  Calculator,
  Coins,
  EyeOff,
  Scale,
  DollarSign,
  Phone,
  User,
  CheckCircle2,
  FileSignature,
  RefreshCw,
  Laptop,
  Smartphone
} from 'lucide-react';
import { 
  WhatsAppCaseAnalysis, 
  WhatsAppMessageTemplate, 
  WhatsAppDocumentItem, 
  WhatsAppStepItem,
  WhatsAppChatMessage,
  WhatsAppRiskItem
} from '../types';
import { 
  WHATSAPP_PRESET_CASES, 
  getCuratedCaseAnalysis,
  extractCommissionData,
  generateBlindListingCopy,
  generateRiskScan,
  generateCanjeContract
} from '../data/whatsappAgentKnowledge';
import { DEFAULT_UF_VALUE, fetchLiveEconomicIndicators } from '../services/economicIndicators';

/**
 * Función ultra-robusta para interpretar números en formato chileno (con puntos de miles o comas decimales)
 */
function parseChileanNumber(value: string | number): number {
  if (typeof value === 'number') return isNaN(value) ? 0 : value;
  if (!value) return 0;
  const trimmed = String(value).trim();
  if (!trimmed) return 0;

  // Si tiene puntos y comas (ej: "3.500,50" o "120.000.000,00")
  if (trimmed.includes('.') && trimmed.includes(',')) {
    const clean = trimmed.replace(/\./g, '').replace(',', '.');
    const num = parseFloat(clean);
    return isNaN(num) ? 0 : num;
  }

  // Si solo tiene puntos (ej: "38.500" o "120.000.000" o decimal "5.8")
  if (trimmed.includes('.')) {
    // Si coincide con patrón de miles (ej: 38.500 o 1.500.000)
    if (/^\d{1,3}(\.\d{3})+$/.test(trimmed) || (trimmed.length >= 5 && trimmed.indexOf('.') === trimmed.length - 4)) {
      const clean = trimmed.replace(/\./g, '');
      const num = parseFloat(clean);
      return isNaN(num) ? 0 : num;
    }
    const num = parseFloat(trimmed);
    return isNaN(num) ? 0 : num;
  }

  // Si solo tiene comas (ej: "38,500" o decimal "5,8")
  if (trimmed.includes(',')) {
    if (/^\d{1,3}(,\d{3})+$/.test(trimmed)) {
      const clean = trimmed.replace(/,/g, '');
      const num = parseFloat(clean);
      return isNaN(num) ? 0 : num;
    }
    const clean = trimmed.replace(',', '.');
    const num = parseFloat(clean);
    return isNaN(num) ? 0 : num;
  }

  const num = parseFloat(trimmed);
  return isNaN(num) ? 0 : num;
}

interface WhatsAppBrokerAgentProps {
  onEarnXP?: (xp: number, actionName: string) => void;
  liveUfValue?: number;
}

export const WhatsAppBrokerAgent: React.FC<WhatsAppBrokerAgentProps> = ({
  onEarnXP,
  liveUfValue = DEFAULT_UF_VALUE
}) => {
  const [inputText, setInputText] = useState<string>(WHATSAPP_PRESET_CASES[0].sampleMessage);
  const [operationFilter, setOperationFilter] = useState<string>('Automático');
  const [loading, setLoading] = useState<boolean>(false);
  const [analysis, setAnalysis] = useState<WhatsAppCaseAnalysis | null>(() => {
    return getCuratedCaseAnalysis(WHATSAPP_PRESET_CASES[0].sampleMessage);
  });
  
  // Navigation tabs: original + 4 requested power tools
  const [activeTab, setActiveTab] = useState<'pasos' | 'documentos' | 'plantillas' | 'comisiones' | 'fichaciega' | 'riesgos' | 'convenio' | 'chat'>('pasos');
  
  // Document checklist local state
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});

  // WhatsApp copy feedback state
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // -------------------------------------------------------------
  // TOOL 1 STATE: CALCULADORA DE COMISIONES & REPARTO
  // -------------------------------------------------------------
  const [priceInput, setPriceInput] = useState<string>(() => String(analysis?.commissionCalc?.extractedValue || 3000));
  const [customCurrency, setCustomCurrency] = useState<'UF' | 'CLP'>(() => analysis?.commissionCalc?.currency || 'UF');
  const [ufInput, setUfInput] = useState<string>(() => String(liveUfValue));
  const [officialUf, setOfficialUf] = useState<number | null>(liveUfValue);
  const [taxMode, setTaxMode] = useState<'factura_iva' | 'boleta_honorarios'>('factura_iva');
  const [calcOperation, setCalcOperation] = useState<'Venta' | 'Arriendo'>(() => 
    analysis?.operationType === 'Arriendo' ? 'Arriendo' : 'Venta'
  );

  // Cargar UF oficial viva al montar o sincronizar desde App
  useEffect(() => {
    if (liveUfValue > 10000) {
      const rounded = Math.round(liveUfValue);
      setOfficialUf(rounded);
      setUfInput(String(rounded));
    }
    fetchLiveEconomicIndicators()
      .then(ind => {
        if (ind && ind.uf && ind.uf > 10000) {
          const rounded = Math.round(ind.uf);
          setOfficialUf(rounded);
          setUfInput(String(rounded));
        }
      })
      .catch(() => {});
  }, [liveUfValue]);

  // -------------------------------------------------------------
  // TOOL 2 STATE: FICHA CIEGA PERSONALIZADA
  // -------------------------------------------------------------
  const [brokerName, setBrokerName] = useState<string>('Carlos Valenzuela | Corretaje Pro Chile');
  const [brokerPhone, setBrokerPhone] = useState<string>('+56 9 8765 4321');
  const [customHeadline, setCustomHeadline] = useState<string>('Oportunidad de Inversión & Vida Residencial');
  const [blindFormat, setBlindFormat] = useState<'emoji' | 'symbols' | 'clean'>('emoji');

  // -------------------------------------------------------------
  // TOOL 4 STATE: CONVENIO DE CANJE FORMALIZADO
  // -------------------------------------------------------------
  const [captadorName, setCaptadorName] = useState<string>('Carlos Valenzuela');
  const [captadorRut, setCaptadorRut] = useState<string>('15.432.890-K');
  const [colocadorName, setColocadorName] = useState<string>('Colega Red WhatsApp');
  const [colocadorRut, setColocadorRut] = useState<string>('16.789.012-3');

  // Chat follow-up state
  const [chatInput, setChatInput] = useState<string>('');
  const [chatLoading, setChatLoading] = useState<boolean>(false);
  const [chatMessages, setChatMessages] = useState<WhatsAppChatMessage[]>([
    {
      id: 'msg-welcome',
      sender: 'agent',
      text: '¡Hola colega! Soy tu Asesor Senior para Redes de Corredores y WhatsApp. Pega cualquier aviso o consulta y te daré el paso a paso, documentos, calculadora de comisiones de canje, ficha ciega protegida, escáner de riesgos y el convenio listo para firmar.',
      timestamp: 'Ahora',
      tips: [
        'Usa la Calculadora de Comisiones para saber cuánto ganas en canje.',
        'Genera la Ficha Ciega para reenviarla a tus clientes sin que te salten.',
        'Revisa el Escáner de Riesgos para detectar vicios ocultos en el aviso.'
      ]
    }
  ]);

  const handleSelectPreset = (sample: string) => {
    setInputText(sample);
  };

  const handleAnalyze = async () => {
    if (!inputText.trim()) return;
    setLoading(true);

    try {
      const res = await fetch('/api/ai/whatsapp-broker-agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'analyze_case',
          message: inputText,
          operationHint: operationFilter !== 'Automático' ? operationFilter : undefined
        })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.analysis) {
          const fresh = data.analysis as WhatsAppCaseAnalysis;
          setAnalysis(fresh);
          setCheckedDocs({});
          if (fresh.commissionCalc) {
            setPriceInput(String(fresh.commissionCalc.extractedValue));
            setCustomCurrency(fresh.commissionCalc.currency);
            setCalcOperation(fresh.operationType === 'Arriendo' ? 'Arriendo' : 'Venta');
          }
          if (onEarnXP) {
            onEarnXP(60, 'Auditoría Integral de Aviso WhatsApp');
          }
        }
      } else {
        const fallback = getCuratedCaseAnalysis(inputText, operationFilter);
        setAnalysis(fallback);
        if (fallback.commissionCalc) {
          setPriceInput(String(fallback.commissionCalc.extractedValue));
          setCustomCurrency(fallback.commissionCalc.currency);
          setCalcOperation(fallback.operationType === 'Arriendo' ? 'Arriendo' : 'Venta');
        }
      }
    } catch (err) {
      console.warn('Analysis error, fallback to curated local knowledge:', err);
      const fallback = getCuratedCaseAnalysis(inputText, operationFilter);
      setAnalysis(fallback);
      if (fallback.commissionCalc) {
        setPriceInput(String(fallback.commissionCalc.extractedValue));
        setCustomCurrency(fallback.commissionCalc.currency);
        setCalcOperation(fallback.operationType === 'Arriendo' ? 'Arriendo' : 'Venta');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCopyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId(null);
    }, 2500);
  };

  const toggleDocumentCheck = (id: string) => {
    setCheckedDocs(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleSendChatMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!chatInput.trim() || chatLoading) return;

    const userQ = chatInput.trim();
    setChatInput('');

    const newMsg: WhatsAppChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: userQ,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, newMsg]);
    setChatLoading(true);

    try {
      const res = await fetch('/api/ai/whatsapp-broker-agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'chat',
          question: userQ,
          contextCase: analysis,
          history: chatMessages.slice(-4).map(m => ({ role: m.sender, content: m.text }))
        })
      });

      if (res.ok) {
        const data = await res.json();
        setChatMessages(prev => [
          ...prev,
          {
            id: `agt-${Date.now()}`,
            sender: 'agent',
            text: data.reply || 'Recuerda formalizar todo por escrito y revisar los certificados de dominio vigente.',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            tips: data.tips
          }
        ]);
        if (onEarnXP) {
          onEarnXP(20, 'Consulta a Asesor de Red');
        }
      } else {
        throw new Error('Error en respuesta');
      }
    } catch (err) {
      setChatMessages(prev => [
        ...prev,
        {
          id: `agt-${Date.now()}`,
          sender: 'agent',
          text: `Para resguardar tu gestión en "${userQ}", la regla clave en Chile es exigir siempre el Convenio de Canje firmado antes de proporcionar datos sensibles (rol, dirección o fotos de fachada) y validar que el propietario otorgó autorización escrita de venta o arriendo al colega.`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          tips: ['Descarga el modelo de Convenio de Canje.', 'Solicita certificado de pre-aprobación del comprador.']
        }
      ]);
    } finally {
      setChatLoading(false);
    }
  };

  // -------------------------------------------------------------
  // CALCULADORA DE COMISIONES (MATH)
  // -------------------------------------------------------------
  const isRent = calcOperation === 'Arriendo';
  
  // Parseo seguro con soporte para formato chileno (puntos de miles o comas)
  const numericPrice = parseChileanNumber(priceInput);
  const numericUf = parseChileanNumber(ufInput) > 0 ? parseChileanNumber(ufInput) : (officialUf || liveUfValue);

  // Conversión bidireccional exacta
  const totalClp = customCurrency === 'UF' ? numericPrice * numericUf : numericPrice;
  const totalUf = customCurrency === 'UF' ? numericPrice : (numericUf > 0 ? numericPrice / numericUf : 0);

  // Porcentajes de mercado en Chile:
  // Venta: 2% captador + 2% colocador = 4% punta completa
  // Arriendo: 50% de 1 mes captador + 50% colocador = 100% (1 mes íntegro) punta completa
  const captadorPct = isRent ? 0.50 : 0.02;
  const colocadorPct = isRent ? 0.50 : 0.02;
  const puntaCompletaPct = isRent ? 1.00 : 0.04;

  const captadorGrossClp = totalClp * captadorPct;
  const captadorGrossUf = totalUf * captadorPct;

  const colocadorGrossClp = totalClp * colocadorPct;
  const colocadorGrossUf = totalUf * colocadorPct;

  const puntaCompletaGrossClp = totalClp * puntaCompletaPct;
  const puntaCompletaGrossUf = totalUf * puntaCompletaPct;

  // Impuestos
  const ivaRate = 0.19; // 19% IVA (Ley 21.420 servicios de corretaje)
  const retentionRate = 0.145; // 14.5% Retención Boleta Honorarios (Ley 21.133)

  const calcTaxAmounts = (grossClp: number, grossUf: number) => {
    if (taxMode === 'factura_iva') {
      const ivaClp = grossClp * ivaRate;
      const totalFacturaClp = grossClp + ivaClp;
      const ivaUf = grossUf * ivaRate;
      const totalFacturaUf = grossUf + ivaUf;
      return {
        label: 'Factura con IVA (+19%)',
        subtotalClp: grossClp,
        subtotalUf: grossUf,
        taxClp: ivaClp,
        taxUf: ivaUf,
        finalTotalClp: totalFacturaClp,
        finalTotalUf: totalFacturaUf,
        pocketLiquidClp: grossClp, // Ingreso operacional neto para la empresa corredora
        pocketLiquidUf: grossUf
      };
    } else {
      const retentionClp = grossClp * retentionRate;
      const liquidClp = grossClp - retentionClp;
      const retentionUf = grossUf * retentionRate;
      const liquidUf = grossUf - retentionUf;
      return {
        label: 'Boleta de Honorarios (Retención 14.5%)',
        subtotalClp: grossClp,
        subtotalUf: grossUf,
        taxClp: retentionClp,
        taxUf: retentionUf,
        finalTotalClp: grossClp,
        finalTotalUf: grossUf,
        pocketLiquidClp: liquidClp, // Líquido pagado al bolsillo tras retención
        pocketLiquidUf: liquidUf
      };
    }
  };

  const captadorTax = calcTaxAmounts(captadorGrossClp, captadorGrossUf);
  const colocadorTax = calcTaxAmounts(colocadorGrossClp, colocadorGrossUf);
  const puntaCompletaTax = calcTaxAmounts(puntaCompletaGrossClp, puntaCompletaGrossUf);

  // -------------------------------------------------------------
  // EXPORTADORES
  // -------------------------------------------------------------
  const handleExportFullSummary = () => {
    if (!analysis) return;
    let exportText = `=======================================================\n`;
    exportText += `GUÍA ESTRATÉGICA DE CORRETAJE - RED DE CORREDORES CHILE\n`;
    exportText += `OPERACIÓN: ${analysis.operationType.toUpperCase()} | URGENCIA: ${analysis.urgencyLevel}\n`;
    exportText += `=======================================================\n\n`;
    exportText += `RESUMEN:\n${analysis.summary}\n\n`;
    exportText += `REGLA DE ORO:\n${analysis.goldenRule}\n\n`;
    exportText += `ESTRATEGIA DE PROTECCIÓN DE COMISIÓN:\n${analysis.commissionProtectionStrategy}\n\n`;
    
    if (analysis.riskScan) {
      exportText += `-------------------------------------------------------\n`;
      exportText += `ESCÁNER DE RIESGOS (SCORE DE SEGURIDAD: ${analysis.riskScan.securityScore}/100):\n`;
      exportText += `Veredicto: ${analysis.riskScan.verdict}\n`;
      analysis.riskScan.risks.forEach((r, idx) => {
        exportText += `\n[${r.level.toUpperCase()}] ${r.title}\n`;
        exportText += `Detalle: ${r.detail}\n`;
        exportText += `Solución de blindaje: ${r.solution}\n`;
      });
      exportText += `\n`;
    }

    exportText += `-------------------------------------------------------\n`;
    exportText += `PASO A PASO RECOMENDADO:\n`;
    analysis.firstActionSteps.forEach((s, idx) => {
      exportText += `\n${idx + 1}. [${s.phase}] ${s.title} (${s.timing})\n`;
      exportText += `   ${s.description}\n`;
      if (s.actionScript) exportText += `   Script: "${s.actionScript}"\n`;
    });

    exportText += `\n-------------------------------------------------------\n`;
    exportText += `DOCUMENTOS REQUERIDOS (CHECKLIST):\n`;
    analysis.requiredDocuments.forEach((d, idx) => {
      exportText += `[ ] ${idx + 1}. ${d.name} (${d.category})\n`;
      exportText += `    Vigencia: ${d.validity} | Dónde: ${d.whereToGet}\n`;
      exportText += `    Detalle: ${d.description}\n`;
    });

    const blob = new Blob([exportText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Hoja-de-Ruta-${analysis.operationType.replace(/\s+/g, '-')}-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Ficha ciega reactiva (según formato seleccionado: emojis, símbolos o limpio)
  const rawBlindListing = analysis
    ? generateBlindListingCopy(inputText, analysis, blindFormat)
    : '';

  const renderedBlindListing = rawBlindListing
    ? rawBlindListing
        .replace(/\[Tu Nombre \| Tu Inmobiliaria\]/g, brokerName)
        .replace(/\[Tu Teléfono\]/g, brokerPhone)
    : '';

  // Convenio de canje reactivo
  const renderedCanjeContract = analysis?.canjeContractTemplate
    ? analysis.canjeContractTemplate
        .replace(/\[NOMBRE DEL CORREDOR CAPTADOR\]/g, captadorName)
        .replace(/\[CORREDOR CAPTADOR\]/g, captadorName)
        .replace(/\[RUT\]/g, captadorRut)
        .replace(/\[NOMBRE DEL CORREDOR COLOCADOR\]/g, colocadorName)
        .replace(/\[CORREDOR COLOCADOR\]/g, colocadorName)
    : '';

  return (
    <div className="whatsapp-agent-container max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Top Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950/90 via-slate-900 to-slate-950 border border-emerald-500/40 p-6 sm:p-8 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 -mb-8 w-60 h-60 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold tracking-wide">
              <MessageSquareQuote className="w-4 h-4 text-emerald-400" />
              <span>Agente Especialista en Redes de Corredores & Canje WhatsApp</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Asesor de Negocios para <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-400">Grupos de WhatsApp</span>
            </h1>
            
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              ¿Viste un aviso en tu red de corredores y no sabes cómo abordarlo? Pega el texto aquí: obtén el <strong>paso a paso inmediato</strong>, <strong>checklist de títulos y DOM</strong>, la <strong>calculadora de reparto de comisiones</strong>, el <strong>generador de fichas ciegas</strong>, el <strong>escáner anti-trampas</strong> y el <strong>convenio de canje legal listo para firmar</strong>.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
            {analysis && (
              <button
                onClick={handleExportFullSummary}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 text-xs font-bold transition-all shadow-md active:scale-95 cursor-pointer"
              >
                <Download className="w-4 h-4 text-emerald-400" />
                <span>Exportar Hoja de Ruta (.txt)</span>
              </button>
            )}
            <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-emerald-950/50 border border-emerald-500/30 text-xs text-emerald-200">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Blindaje Anti-Salto Activo</span>
            </div>
          </div>
        </div>

        {/* Quick Presets Carousel / Badges */}
        <div className="relative z-10 mt-6 pt-5 border-t border-slate-800/80">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              Casos Reales Frecuentes en Redes de WhatsApp (Haz clic para probar):
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            {WHATSAPP_PRESET_CASES.map(c => (
              <button
                key={c.id}
                onClick={() => handleSelectPreset(c.sampleMessage)}
                className="text-left p-3 rounded-xl bg-slate-900/90 hover:bg-slate-850 border border-slate-800 hover:border-emerald-500/50 transition-all group cursor-pointer shadow-sm active:scale-98"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    {c.badge}
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all" />
                </div>
                <h4 className="text-xs font-bold text-slate-200 group-hover:text-white line-clamp-1">
                  {c.title}
                </h4>
                <p className="text-[11px] text-slate-400 line-clamp-2 mt-1">
                  {c.sampleMessage}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Input Box / Case Parser */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <label className="text-sm font-bold text-white flex items-center gap-2">
            <MessageSquareQuote className="w-4 h-4 text-emerald-400" />
            <span>Pega aquí el aviso o mensaje del grupo de WhatsApp:</span>
          </label>
          
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400">Tipo forzado:</span>
            <select
              value={operationFilter}
              onChange={(e) => setOperationFilter(e.target.value)}
              className="bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-xs text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
            >
              <option value="Automático">Detección Automática</option>
              <option value="Venta">Venta de Inmueble</option>
              <option value="Arriendo">Arriendo Habitacional</option>
              <option value="Canje Inmobiliario">Canje en Red WhatsApp (50/50)</option>
              <option value="Herencia / Sucesión">Propiedad en Herencia</option>
              <option value="Terreno / Parcela">Parcela o Terreno Rural</option>
              <option value="Comercial / Oficina">Comercial / Local / Oficina</option>
            </select>
          </div>
        </div>

        <div className="relative">
          <textarea
            rows={4}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Ejemplo: 'Colegas, tengo departamento en venta en Providencia 2D2B en 5.800 UF, dueño con apuro. Comparto comisión 50/50...' o 'Clienta quiere arrendar casa en Maipú en $650.000 pero nunca ha arrendado, ¿qué documentos pido?'"
            className="w-full bg-white dark:bg-slate-950/90 border border-slate-300 dark:border-slate-700/80 focus:border-emerald-500 rounded-xl p-4 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all font-sans"
          />
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
          <span className="text-xs text-slate-400 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span>Audita el aviso, calcula comisiones, genera fichas ciegas y redacta el convenio de canje.</span>
          </span>

          <button
            onClick={handleAnalyze}
            disabled={loading || !inputText.trim()}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/25 hover:scale-[1.02] active:scale-98 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <RotateCcw className="w-4 h-4 animate-spin" />
                <span>Analizando Caso con el Agente...</span>
              </>
            ) : (
              <>
                <Bot className="w-4 h-4" />
                <span>Auditar Aviso & Activar Herramientas</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Analysis Results View */}
      {analysis && (
        <div className="space-y-6">
          
          {/* Diagnostic & Strategic Top Card */}
          <div className="bg-slate-900/95 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-black uppercase tracking-wider">
                  Operación: {analysis.operationType}
                </span>
                <span className={`px-2.5 py-0.5 rounded text-xs font-bold ${
                  analysis.urgencyLevel === 'Crítica' ? 'bg-red-500/20 text-red-300 border border-red-500/30' :
                  analysis.urgencyLevel === 'Alta' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
                  'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                }`}>
                  Prioridad: {analysis.urgencyLevel}
                </span>

                {analysis.riskScan && (
                  <span className={`px-2.5 py-0.5 rounded text-xs font-bold flex items-center gap-1.5 ${
                    analysis.riskScan.securityScore >= 80 
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' 
                      : analysis.riskScan.securityScore >= 60 
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' 
                      : 'bg-red-500/20 text-red-300 border border-red-500/40'
                  }`}>
                    <ShieldAlert className="w-3.5 h-3.5" />
                    <span>Seguridad Aviso: {analysis.riskScan.securityScore}/100</span>
                  </span>
                )}
              </div>

              {analysis.estimatedPriceInsight && (
                <span className="text-xs text-slate-300 bg-slate-950/80 px-3 py-1 rounded-lg border border-slate-800">
                  💰 {analysis.estimatedPriceInsight}
                </span>
              )}
            </div>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              {analysis.summary}
            </p>

            {/* Quick action grid: Golden Rule & Commission Protection */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-gradient-to-r from-amber-500/15 via-slate-900 to-slate-900 border border-amber-500/40 flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center shrink-0 mt-0.5">
                  <ShieldAlert className="w-5 h-5 text-amber-400" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-black uppercase tracking-wider text-amber-400">
                    Regla de Oro Inquebrantable
                  </h4>
                  <p className="text-xs sm:text-sm font-medium text-slate-200 leading-relaxed">
                    {analysis.goldenRule}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/30 flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center shrink-0 mt-0.5">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-black uppercase tracking-wider text-emerald-400">
                    Estrategia Anti-Salto de Comisión (WhatsApp)
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {analysis.commissionProtectionStrategy}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Tabs (Organized with all 8 modules) */}
          <div className="flex border-b border-slate-800 gap-1 sm:gap-2 overflow-x-auto pb-1">
            <button
              onClick={() => setActiveTab('pasos')}
              className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'pasos'
                  ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Clock className="w-4 h-4 text-emerald-400" />
              <span>1. Paso a Paso ({analysis.firstActionSteps.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('comisiones')}
              className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'comisiones'
                  ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Calculator className="w-4 h-4 text-emerald-400" />
              <span>2. Calculadora de Canje (💰)</span>
            </button>

            <button
              onClick={() => setActiveTab('fichaciega')}
              className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'fichaciega'
                  ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <EyeOff className="w-4 h-4 text-cyan-400" />
              <span>3. Ficha Ciega WhatsApp (🛡️)</span>
            </button>

            <button
              onClick={() => setActiveTab('riesgos')}
              className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'riesgos'
                  ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <AlertTriangle className="w-4 h-4 text-red-400" />
              <span>4. Escáner Anti-Trampas ({analysis.riskScan?.risks.length || analysis.redFlags.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('convenio')}
              className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'convenio'
                  ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <FileSignature className="w-4 h-4 text-amber-400" />
              <span>5. Convenio de Canje Formal (📄)</span>
            </button>

            <button
              onClick={() => setActiveTab('documentos')}
              className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'documentos'
                  ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <FileCheck2 className="w-4 h-4 text-blue-400" />
              <span>6. Checklist Docs ({analysis.requiredDocuments.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('plantillas')}
              className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'plantillas'
                  ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Send className="w-4 h-4 text-amber-400" />
              <span>7. Mensajes Listos ({analysis.whatsAppTemplates.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('chat')}
              className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'chat'
                  ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Bot className="w-4 h-4 text-purple-400" />
              <span>8. Consultorio en Vivo</span>
            </button>
          </div>

          {/* TAB 1: Paso a Paso */}
          {activeTab === 'pasos' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {analysis.firstActionSteps.map((step, idx) => (
                <div 
                  key={idx}
                  className="bg-slate-900/90 border border-slate-800 hover:border-emerald-500/40 rounded-2xl p-5 shadow-lg transition-all flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-[11px] font-black uppercase">
                        {step.phase}
                      </span>
                      <span className="text-[11px] text-slate-400 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {step.timing}
                      </span>
                    </div>

                    <h3 className="text-sm sm:text-base font-extrabold text-white flex items-center gap-2">
                      {step.isCritical && (
                        <span className="w-2 h-2 rounded-full bg-red-400 shrink-0" title="Paso crítico obligatorio" />
                      )}
                      {step.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {step.actionScript && (
                    <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-xs space-y-1">
                      <span className="text-[10px] font-bold uppercase text-amber-400 tracking-wider">
                        Qué decir exactamente (Script):
                      </span>
                      <p className="italic text-slate-300">
                        "{step.actionScript}"
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* TAB 2: CALCULADORA DE COMISIONES Y REPARTO DE CANJE */}
          {activeTab === 'comisiones' && (
            <div className="bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                    <Coins className="w-5 h-5 text-emerald-500" />
                    <span>Calculadora de Comisiones y Reparto de Canje en Red</span>
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Calcula con precisión tus honorarios brutos, netos, IVA (+19%) o retención de boleta (-14.5%) según las normas tributarias de Chile.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {/* Tipo Operación Switch */}
                  <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-950 p-1 rounded-xl border border-slate-200 dark:border-slate-800 text-xs">
                    <button
                      type="button"
                      onClick={() => setCalcOperation('Venta')}
                      className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                        calcOperation === 'Venta'
                          ? 'bg-emerald-500 text-slate-950 shadow-sm'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      🏠 Venta (2% c/u)
                    </button>
                    <button
                      type="button"
                      onClick={() => setCalcOperation('Arriendo')}
                      className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                        calcOperation === 'Arriendo'
                          ? 'bg-emerald-500 text-slate-950 shadow-sm'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      🔑 Arriendo (50% 1 mes)
                    </button>
                  </div>

                  {/* Régimen Tributario Switch */}
                  <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-950 p-1 rounded-xl border border-slate-200 dark:border-slate-800 text-xs">
                    <button
                      type="button"
                      onClick={() => setTaxMode('factura_iva')}
                      className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                        taxMode === 'factura_iva' 
                          ? 'bg-emerald-500 text-slate-950 shadow-sm' 
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      Factura (+19% IVA)
                    </button>
                    <button
                      type="button"
                      onClick={() => setTaxMode('boleta_honorarios')}
                      className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                        taxMode === 'boleta_honorarios' 
                          ? 'bg-emerald-500 text-slate-950 shadow-sm' 
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      Boleta (-14.5% Ret.)
                    </button>
                  </div>
                </div>
              </div>

              {/* Param Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-50 dark:bg-slate-950/70 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                {/* Valor Propiedad */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      {isRent ? 'Renta Mensual en Aviso:' : 'Valor Propiedad en Aviso:'}
                    </label>
                    <span className="text-[10px] text-slate-400">
                      {isRent ? 'Renta de 1 mes' : 'Precio venta'}
                    </span>
                  </div>
                  <div className="flex">
                    <input
                      type="text"
                      inputMode="decimal"
                      value={priceInput}
                      onChange={(e) => setPriceInput(e.target.value)}
                      placeholder={customCurrency === 'UF' ? 'Ej. 3000' : 'Ej. 120000000'}
                      className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-l-xl px-3 py-2 text-sm text-slate-900 dark:text-white font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                    />
                    <select
                      value={customCurrency}
                      onChange={(e) => {
                        const newCurr = e.target.value as 'UF' | 'CLP';
                        setCustomCurrency(newCurr);
                      }}
                      className="bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 border-l-0 rounded-r-xl px-3 py-2 text-xs text-slate-800 dark:text-slate-200 font-bold focus:outline-none cursor-pointer"
                    >
                      <option value="UF">UF</option>
                      <option value="CLP">Pesos ($)</option>
                    </select>
                  </div>
                </div>

                {/* Valor UF Referencia */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      Valor UF de Referencia (CLP):
                    </label>
                    {officialUf && (
                      <button
                        type="button"
                        onClick={() => setUfInput(String(officialUf))}
                        className="text-[10px] text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1 font-bold cursor-pointer"
                        title="Restablecer al valor oficial de hoy"
                      >
                        <RefreshCw className="w-2.5 h-2.5" />
                        <span>Hoy: ${officialUf.toLocaleString('es-CL')}</span>
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <input
                      type="text"
                      inputMode="numeric"
                      value={ufInput}
                      onChange={(e) => setUfInput(e.target.value)}
                      placeholder="Ej. 38500 o 38.500"
                      className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl pl-3 pr-14 py-2 text-sm text-slate-900 dark:text-white font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                    />
                    <span className="absolute right-3 top-2.5 text-xs font-bold text-slate-400 dark:text-slate-500 pointer-events-none">
                      CLP
                    </span>
                  </div>
                  {/* Presets rápidos de UF */}
                  <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
                    <span className="text-[10px] text-slate-400">Atajos UF:</span>
                    {[38000, 38500, 39000, 40000].map(u => (
                      <button
                        key={u}
                        type="button"
                        onClick={() => setUfInput(String(u))}
                        className="text-[10px] px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 hover:bg-emerald-500/20 hover:text-emerald-500 text-slate-700 dark:text-slate-300 transition-all font-mono cursor-pointer"
                      >
                        ${u.toLocaleString('es-CL')}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Total Operación Convertida */}
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Total Operación Convertida:
                  </label>
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2.5 text-xs font-mono space-y-1 shadow-sm">
                    <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                      <span>Monto Base:</span>
                      <strong className="text-slate-900 dark:text-white font-bold">
                        {customCurrency === 'UF' 
                          ? `${numericPrice.toLocaleString('es-CL')} UF` 
                          : `$${Math.round(numericPrice).toLocaleString('es-CL')} CLP`}
                      </strong>
                    </div>
                    <div className="flex items-center justify-between text-emerald-600 dark:text-emerald-400 font-bold border-t border-slate-100 dark:border-slate-800/80 pt-1">
                      <span>Equivalente:</span>
                      <span>
                        {customCurrency === 'UF'
                          ? `≈ $${Math.round(totalClp).toLocaleString('es-CL')} CLP`
                          : `≈ ${totalUf.toLocaleString('es-CL', { maximumFractionDigits: 2 })} UF`}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 3 Interactive Scenario Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* Scenario 1: Eres el Captador */}
                <div className="bg-white dark:bg-slate-950 border border-emerald-500/40 rounded-2xl p-5 space-y-3 relative overflow-hidden shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-[10px] font-black uppercase tracking-wider">
                      Rol 1: Corredor Captador
                    </span>
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                      {isRent ? '50% mes renta' : '2% del total'}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    Cobras al Propietario ({isRent ? 'Arrendador' : 'Vendedor'})
                  </h4>

                  <div className="space-y-1.5 py-2 border-y border-slate-200 dark:border-slate-800/80 font-mono">
                    <div className="text-xs text-slate-500 dark:text-slate-400 flex justify-between items-center">
                      <span>Honorario Base Neto:</span>
                      <div className="text-right">
                        <strong className="text-slate-900 dark:text-white block">${Math.round(captadorTax.subtotalClp).toLocaleString('es-CL')} CLP</strong>
                        <span className="text-[10px] text-slate-400">({captadorTax.subtotalUf.toLocaleString('es-CL', { maximumFractionDigits: 2 })} UF)</span>
                      </div>
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 flex justify-between items-center">
                      <span>{taxMode === 'factura_iva' ? '+ IVA (19%):' : '- Retención (14.5%):'}</span>
                      <span className="text-amber-500 font-bold">${Math.round(captadorTax.taxClp).toLocaleString('es-CL')} CLP</span>
                    </div>
                    <div className="text-sm font-extrabold flex justify-between items-center pt-1.5 border-t border-slate-200 dark:border-slate-800">
                      <span className="text-slate-700 dark:text-slate-300">
                        {taxMode === 'factura_iva' ? 'Total Factura a Cobrar:' : 'Líquido al Bolsillo:'}
                      </span>
                      <div className="text-right">
                        <span className="text-emerald-600 dark:text-emerald-400 block text-base font-black">
                          ${Math.round(taxMode === 'factura_iva' ? captadorTax.finalTotalClp : captadorTax.pocketLiquidClp).toLocaleString('es-CL')}
                        </span>
                        {taxMode === 'factura_iva' && (
                          <span className="text-[10px] text-slate-400 font-normal">
                            (Neto empresa: ${Math.round(captadorTax.pocketLiquidClp).toLocaleString('es-CL')})
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    💡 <em>Blindaje:</em> Asegura que tu Orden de Venta o Mandato establezca expresamente este porcentaje antes de mostrar la propiedad a colegas.
                  </p>
                </div>

                {/* Scenario 2: Eres el Colocador */}
                <div className="bg-white dark:bg-slate-950 border border-blue-500/40 rounded-2xl p-5 space-y-3 relative overflow-hidden shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded bg-blue-500/20 text-blue-700 dark:text-blue-300 text-[10px] font-black uppercase tracking-wider">
                      Rol 2: Corredor Colocador
                    </span>
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                      {isRent ? '50% mes renta' : '2% del total'}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    Cobras al Cliente ({isRent ? 'Arrendatario' : 'Comprador'})
                  </h4>

                  <div className="space-y-1.5 py-2 border-y border-slate-200 dark:border-slate-800/80 font-mono">
                    <div className="text-xs text-slate-500 dark:text-slate-400 flex justify-between items-center">
                      <span>Honorario Base Neto:</span>
                      <div className="text-right">
                        <strong className="text-slate-900 dark:text-white block">${Math.round(colocadorTax.subtotalClp).toLocaleString('es-CL')} CLP</strong>
                        <span className="text-[10px] text-slate-400">({colocadorTax.subtotalUf.toLocaleString('es-CL', { maximumFractionDigits: 2 })} UF)</span>
                      </div>
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 flex justify-between items-center">
                      <span>{taxMode === 'factura_iva' ? '+ IVA (19%):' : '- Retención (14.5%):'}</span>
                      <span className="text-amber-500 font-bold">${Math.round(colocadorTax.taxClp).toLocaleString('es-CL')} CLP</span>
                    </div>
                    <div className="text-sm font-extrabold flex justify-between items-center pt-1.5 border-t border-slate-200 dark:border-slate-800">
                      <span className="text-slate-700 dark:text-slate-300">
                        {taxMode === 'factura_iva' ? 'Total Factura a Cobrar:' : 'Líquido al Bolsillo:'}
                      </span>
                      <div className="text-right">
                        <span className="text-blue-600 dark:text-blue-400 block text-base font-black">
                          ${Math.round(taxMode === 'factura_iva' ? colocadorTax.finalTotalClp : colocadorTax.pocketLiquidClp).toLocaleString('es-CL')}
                        </span>
                        {taxMode === 'factura_iva' && (
                          <span className="text-[10px] text-slate-400 font-normal">
                            (Neto empresa: ${Math.round(colocadorTax.pocketLiquidClp).toLocaleString('es-CL')})
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    💡 <em>Blindaje:</em> El comprador firma la Orden de Visita con Cláusula de Honorarios ANTES de ingresar con el colega.
                  </p>
                </div>

                {/* Scenario 3: Punta Completa */}
                <div className="bg-white dark:bg-slate-950 border border-amber-500/40 rounded-2xl p-5 space-y-3 relative overflow-hidden shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded bg-amber-500/20 text-amber-700 dark:text-amber-300 text-[10px] font-black uppercase tracking-wider">
                      Rol 3: Punta Completa
                    </span>
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                      {isRent ? '100% (1 mes renta)' : '4% del total'}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    Cierras Directo con Ambas Partes
                  </h4>

                  <div className="space-y-1.5 py-2 border-y border-slate-200 dark:border-slate-800/80 font-mono">
                    <div className="text-xs text-slate-500 dark:text-slate-400 flex justify-between items-center">
                      <span>Honorario Base Neto:</span>
                      <div className="text-right">
                        <strong className="text-slate-900 dark:text-white block">${Math.round(puntaCompletaTax.subtotalClp).toLocaleString('es-CL')} CLP</strong>
                        <span className="text-[10px] text-slate-400">({puntaCompletaTax.subtotalUf.toLocaleString('es-CL', { maximumFractionDigits: 2 })} UF)</span>
                      </div>
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 flex justify-between items-center">
                      <span>{taxMode === 'factura_iva' ? '+ IVA (19%):' : '- Retención (14.5%):'}</span>
                      <span className="text-amber-500 font-bold">${Math.round(puntaCompletaTax.taxClp).toLocaleString('es-CL')} CLP</span>
                    </div>
                    <div className="text-sm font-extrabold flex justify-between items-center pt-1.5 border-t border-slate-200 dark:border-slate-800">
                      <span className="text-slate-700 dark:text-slate-300">
                        {taxMode === 'factura_iva' ? 'Total Factura a Cobrar:' : 'Líquido al Bolsillo:'}
                      </span>
                      <div className="text-right">
                        <span className="text-amber-600 dark:text-amber-400 block text-base font-black">
                          ${Math.round(taxMode === 'factura_iva' ? puntaCompletaTax.finalTotalClp : puntaCompletaTax.pocketLiquidClp).toLocaleString('es-CL')}
                        </span>
                        {taxMode === 'factura_iva' && (
                          <span className="text-[10px] text-slate-400 font-normal">
                            (Neto empresa: ${Math.round(puntaCompletaTax.pocketLiquidClp).toLocaleString('es-CL')})
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    💡 <em>Blindaje:</em> Si el aviso de WhatsApp no tiene exclusividad y tú consigues al comprador directo, ¡ganas el doble!
                  </p>
                </div>

              </div>
            </div>
          )}

          {/* TAB 3: GENERADOR DE FICHA CIEGA PARA REENVIAR */}
          {activeTab === 'fichaciega' && (
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
                <div>
                  <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                    <EyeOff className="w-5 h-5 text-cyan-400" />
                    <span>Generador de Ficha Ciega Protegida (Para Estados & Clientes)</span>
                  </h3>
                  <p className="text-xs text-slate-400">
                    Elimina direcciones exactas, roles y teléfonos de terceros. Agrega tu propia marca y compártela de inmediato en tus redes de WhatsApp sin riesgo de ser puenteado.
                  </p>
                </div>
              </div>

              {/* Config fields for broker */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-950/70 p-4 rounded-xl border border-slate-800">
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Tu Nombre o Empresa de Corretaje:
                  </label>
                  <input
                    type="text"
                    value={brokerName}
                    onChange={(e) => setBrokerName(e.target.value)}
                    className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all font-medium"
                    placeholder="Ej. María Soto | Propiedades del Maipo"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Tu Número de WhatsApp Directo:
                  </label>
                  <input
                    type="text"
                    value={brokerPhone}
                    onChange={(e) => setBrokerPhone(e.target.value)}
                    className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all font-medium"
                    placeholder="Ej. +56 9 9876 5432"
                  />
                </div>
              </div>

              {/* Preview bubble */}
              <div className="bg-slate-950 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800/80">
                  <div className="flex items-center gap-2">
                    <MessageSquareQuote className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                      Vista previa formateada para WhatsApp:
                    </span>
                  </div>

                  {/* Selector de formato / emojis */}
                  <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs">
                    <button
                      type="button"
                      onClick={() => setBlindFormat('emoji')}
                      className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                        blindFormat === 'emoji'
                          ? 'bg-emerald-500 text-slate-950 shadow-sm'
                          : 'text-slate-400 hover:text-white'
                      }`}
                      title="Estilo visual enriquecido con emojis inmobiliarios"
                    >
                      🌟 Emojis
                    </button>
                    <button
                      type="button"
                      onClick={() => setBlindFormat('symbols')}
                      className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                        blindFormat === 'symbols'
                          ? 'bg-cyan-500 text-slate-950 shadow-sm'
                          : 'text-slate-400 hover:text-white'
                      }`}
                      title="Símbolos y viñetas universales (100% compatibles con cualquier dispositivo)"
                    >
                      ⭐ Símbolos Anti-Fallas
                    </button>
                    <button
                      type="button"
                      onClick={() => setBlindFormat('clean')}
                      className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                        blindFormat === 'clean'
                          ? 'bg-purple-500 text-slate-950 shadow-sm'
                          : 'text-slate-400 hover:text-white'
                      }`}
                      title="Texto limpio y sobrio para inversionistas"
                    >
                      📄 Formal
                    </button>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 font-mono text-xs text-slate-100 whitespace-pre-wrap leading-relaxed shadow-inner">
                  {renderedBlindListing}
                </div>

                {/* Botones de Exportación y Compartir Directo */}
                <div className="space-y-3 pt-1">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {/* Botón Principal: Copiar (Recomendado porque el portapapeles nunca deforma emojis) */}
                    <button
                      onClick={() => handleCopyText('fichaciega-copy', renderedBlindListing)}
                      className={`px-5 py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg active:scale-95 ${
                        copiedId === 'fichaciega-copy'
                          ? 'bg-emerald-500 text-slate-950 font-black ring-2 ring-emerald-400'
                          : 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-emerald-950/50'
                      }`}
                    >
                      {copiedId === 'fichaciega-copy' ? (
                        <>
                          <Check className="w-4 h-4 stroke-[3]" />
                          <span>¡Copiado con Emojis Intactos!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Copiar Ficha Lista (100% Nítida)</span>
                        </>
                      )}
                    </button>

                    {/* Enlace Directo a WhatsApp Web (Bypassea el redirect de wa.me que corrompe emojis) */}
                    <a
                      href={`https://web.whatsapp.com/send?text=${encodeURIComponent(renderedBlindListing)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700/80 font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
                      title="Abre directo WhatsApp Web sin redirección previa"
                    >
                      <Laptop className="w-4 h-4 text-emerald-400" />
                      <span>Abrir en WhatsApp Web (PC)</span>
                    </a>

                    {/* Enlace Directo a WhatsApp App / Móvil */}
                    <a
                      href={`https://api.whatsapp.com/send?text=${encodeURIComponent(renderedBlindListing)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700/80 font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
                      title="Abre la app de WhatsApp en smartphones o tablets"
                    >
                      <Smartphone className="w-4 h-4 text-cyan-400" />
                      <span>WhatsApp App / Móvil</span>
                    </a>
                  </div>

                  {/* Diagnóstico y Solución Visual de Caracteres Rotos */}
                  <div className="flex items-start gap-3 p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-xs text-emerald-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p className="font-bold text-white text-[12px]">
                        ¿Por qué a veces aparecían rombos negros con signo de interrogación () en WhatsApp?
                      </p>
                      <p className="text-[11px] text-slate-300 leading-relaxed">
                        Meta/WhatsApp tiene un error de codificación en sus enlaces cortos <code>wa.me</code> al redirigir al navegador, lo que transforma los emojis en símbolos extraños ().
                      </p>
                      <p className="text-[11px] text-emerald-300 font-medium">
                        ✅ <strong>Solución aplicada:</strong> Ahora los enlaces se envían directo a WhatsApp Web/Móvil sin redirección intermedia. Además, al presionar <strong>"Copiar Ficha Lista"</strong> y pegar con <kbd className="px-1 py-0.5 rounded bg-slate-800 text-[10px] font-mono border border-slate-700 text-slate-300">Ctrl + V</kbd>, tus emojis y viñetas se transfieren con calidad nativa al 100%.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: ESCÁNER DE RIESGOS Y FILTRO ANTI-TRAMPAS */}
          {activeTab === 'riesgos' && (
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-6">
              
              {/* Score Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-2xl bg-slate-950 border border-slate-800">
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-xl border ${
                    (analysis.riskScan?.securityScore || 70) >= 80
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                      : (analysis.riskScan?.securityScore || 70) >= 60
                      ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                      : 'bg-red-500/20 text-red-300 border-red-500/40'
                  }`}>
                    {analysis.riskScan?.securityScore || 75}
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-white">
                      Puntuación de Seguridad del Aviso ({analysis.riskScan?.securityScore || 75}/100)
                    </h3>
                    <p className="text-xs text-slate-400">
                      Veredicto: <strong className="text-amber-300">{analysis.riskScan?.verdict || 'Riesgo Moderado'}</strong>
                    </p>
                  </div>
                </div>

                <div className="text-xs text-slate-400 max-w-sm">
                  El escáner audita si el aviso expone datos que permitan que te salten o si contiene señales de loteos irregulares, embargos o falta de exclusividad.
                </div>
              </div>

              {/* Detected Risks List */}
              <div className="space-y-3">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-red-400" />
                  Vulnerabilidades Detectadas en el Texto del Aviso:
                </h4>

                {analysis.riskScan?.risks && analysis.riskScan.risks.length > 0 ? (
                  analysis.riskScan.risks.map((r, i) => (
                    <div 
                      key={i}
                      className={`p-4 rounded-xl border space-y-2 ${
                        r.level === 'alta'
                          ? 'bg-red-950/25 border-red-500/40'
                          : r.level === 'media'
                          ? 'bg-amber-950/25 border-amber-500/40'
                          : 'bg-slate-950 border-slate-800'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h5 className="text-sm font-extrabold text-white flex items-center gap-2">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                            r.level === 'alta' ? 'bg-red-500 text-slate-950' : 'bg-amber-500 text-slate-950'
                          }`}>
                            {r.level}
                          </span>
                          {r.title}
                        </h5>
                      </div>

                      <p className="text-xs text-slate-300">
                        {r.detail}
                      </p>

                      <div className="p-3 rounded-lg bg-slate-950/80 border border-slate-800 text-xs text-emerald-300 flex items-start gap-2">
                        <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-400 mt-0.5" />
                        <div>
                          <strong>Blindaje Recomendado:</strong> {r.solution}
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-xs text-emerald-300 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>No se detectaron direcciones expuestas ni términos de alto riesgo en este aviso.</span>
                  </div>
                )}
              </div>

              {/* Static Red Flags from base knowledge */}
              <div className="space-y-2 pt-2 border-t border-slate-800">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-400">
                  Trampas Clásicas de Corredores en {analysis.operationType}:
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {analysis.redFlags.map((flag, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300">
                      {flag}
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 5: GENERADOR EXPRESS DE CONVENIO DE CANJE LISTO */}
          {activeTab === 'convenio' && (
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
                <div>
                  <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                    <FileSignature className="w-5 h-5 text-amber-400" />
                    <span>Convenio de Canje Inmobiliario & Confidencialidad (Chile)</span>
                  </h3>
                  <p className="text-xs text-slate-400">
                    Contrato legal completo con cláusula penal anti-puente y reparto 50/50. Completa los nombres y fírmalo antes de entregar las llaves o la dirección.
                  </p>
                </div>
              </div>

              {/* Personalization Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-slate-950/70 p-4 rounded-xl border border-slate-800">
                <div>
                  <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Corredor Captador (Nombre):
                  </label>
                  <input
                    type="text"
                    value={captadorName}
                    onChange={(e) => setCaptadorName(e.target.value)}
                    className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 font-medium"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    RUT Captador:
                  </label>
                  <input
                    type="text"
                    value={captadorRut}
                    onChange={(e) => setCaptadorRut(e.target.value)}
                    className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 font-medium"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Corredor Colocador (Nombre):
                  </label>
                  <input
                    type="text"
                    value={colocadorName}
                    onChange={(e) => setColocadorName(e.target.value)}
                    className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 font-medium"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    RUT Colocador:
                  </label>
                  <input
                    type="text"
                    value={colocadorRut}
                    onChange={(e) => setColocadorRut(e.target.value)}
                    className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 font-medium"
                  />
                </div>
              </div>

              {/* Contract Preview Box */}
              <div className="bg-slate-950 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-4">
                <div className="p-4 sm:p-5 rounded-xl bg-slate-900/90 border border-slate-800 font-serif text-xs sm:text-sm text-slate-200 whitespace-pre-wrap leading-relaxed max-h-[480px] overflow-y-auto shadow-inner select-text">
                  {renderedCanjeContract}
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-3">
                  <button
                    onClick={() => handleCopyText('convenio-copy', renderedCanjeContract)}
                    className={`w-full sm:w-auto px-5 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md active:scale-95 ${
                      copiedId === 'convenio-copy'
                        ? 'bg-emerald-500 text-slate-950 font-black'
                        : 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                    }`}
                  >
                    {copiedId === 'convenio-copy' ? (
                      <>
                        <Check className="w-4 h-4 stroke-[3]" />
                        <span>¡Convenio Copiado al Portapapeles!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copiar Convenio de Canje Completo</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => {
                      const blob = new Blob([renderedCanjeContract], { type: 'text/plain;charset=utf-8' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = `Convenio-Canje-${captadorName.replace(/\s+/g, '-')}-${Date.now()}.txt`;
                      a.click();
                      URL.revokeObjectURL(url);
                    }}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <Download className="w-4 h-4 text-amber-400" />
                    <span>Descargar Convenio (.doc / .txt)</span>
                  </button>
                </div>
              </div>

            </div>
          )}

          {/* TAB 6: Checklist de Documentos */}
          {activeTab === 'documentos' && (
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
                <div>
                  <h3 className="text-base font-extrabold text-white">
                    Checklist Documental para {analysis.operationType} en Chile
                  </h3>
                  <p className="text-xs text-slate-400">
                    Marca los documentos que ya posees en la carpeta de la propiedad para auditar el expediente.
                  </p>
                </div>

                <div className="text-xs text-slate-300 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800">
                  Progreso: <strong className="text-emerald-400">
                    {Object.values(checkedDocs).filter(Boolean).length} / {analysis.requiredDocuments.length}
                  </strong> reunidos
                </div>
              </div>

              <div className="space-y-3">
                {analysis.requiredDocuments.map(doc => {
                  const isChecked = !!checkedDocs[doc.id];
                  return (
                    <div
                      key={doc.id}
                      onClick={() => toggleDocumentCheck(doc.id)}
                      className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-3.5 select-none ${
                        isChecked 
                          ? 'bg-emerald-950/20 border-emerald-500/50 text-slate-200' 
                          : 'bg-slate-950/70 border-slate-800 hover:border-slate-700 text-slate-300'
                      }`}
                    >
                      <button 
                        type="button"
                        className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                          isChecked 
                            ? 'bg-emerald-500 border-emerald-400 text-slate-950' 
                            : 'border-slate-600 bg-slate-900 hover:border-emerald-400'
                        }`}
                      >
                        {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </button>

                      <div className="space-y-1.5 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className={`text-sm font-bold ${isChecked ? 'text-emerald-300 line-through' : 'text-white'}`}>
                            {doc.name}
                          </h4>
                          <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded bg-slate-800 text-[10px] font-semibold text-slate-300 border border-slate-700">
                              {doc.category}
                            </span>
                            {doc.required ? (
                              <span className="px-1.5 py-0.5 rounded bg-red-500/20 text-red-300 text-[10px] font-bold border border-red-500/30">
                                Obligatorio
                              </span>
                            ) : (
                              <span className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 text-[10px]">
                                Complementario
                              </span>
                            )}
                          </div>
                        </div>

                        <p className="text-xs text-slate-400">
                          {doc.description}
                        </p>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-500 pt-1">
                          <span>⏱️ <strong>Vigencia:</strong> {doc.validity}</span>
                          <span>🏢 <strong>Dónde se obtiene:</strong> {doc.whereToGet}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 7: Mensajes Listos WhatsApp */}
          {activeTab === 'plantillas' && (
            <div className="space-y-4">
              <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 flex items-center justify-between gap-3">
                <span className="text-xs text-slate-300">
                  📲 <strong>Plantillas adaptadas al mercado chileno:</strong> Haz clic en <strong>"Copiar Mensaje"</strong> y pégalo directamente en WhatsApp a tu colega, al dueño o a un cliente interesado.
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {analysis.whatsAppTemplates.map(tmpl => {
                  const isCopied = copiedId === tmpl.id;
                  return (
                    <div
                      key={tmpl.id}
                      className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col justify-between space-y-4"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-black uppercase">
                            {tmpl.target}
                          </span>
                        </div>

                        <h3 className="text-sm font-extrabold text-white">
                          {tmpl.title}
                        </h3>

                        <p className="text-xs text-slate-400">
                          {tmpl.description}
                        </p>

                        <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/90 font-mono text-xs text-slate-200 whitespace-pre-wrap leading-relaxed max-h-72 overflow-y-auto">
                          {tmpl.messageText}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 pt-1">
                        <button
                          onClick={() => handleCopyText(tmpl.id, tmpl.messageText)}
                          className={`flex-1 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md active:scale-95 ${
                            isCopied
                              ? 'bg-emerald-500 text-slate-950 font-black'
                              : 'bg-slate-800 hover:bg-emerald-500 hover:text-slate-950 text-slate-200 border border-slate-700'
                          }`}
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-4 h-4 stroke-[3]" />
                              <span>¡Copiado!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-4 h-4" />
                              <span>Copiar Texto</span>
                            </>
                          )}
                        </button>

                        <a
                          href={`https://web.whatsapp.com/send?text=${encodeURIComponent(tmpl.messageText)}`}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                          title="Abrir directamente en WhatsApp Web (sin distorsión de emojis)"
                        >
                          <Laptop className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Web</span>
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 8: Consultorio / Chat en Vivo con el Agente */}
          {activeTab === 'chat' && (
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center shrink-0">
                    <Bot className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-white">
                      Consultorio de Red con el Broker Senior
                    </h3>
                    <p className="text-xs text-slate-400">
                      Pregúntale lo que quieras sobre cómo responder a un colega, objeciones de comisión o dudas legales en este caso.
                    </p>
                  </div>
                </div>

                <span className="text-[10px] font-bold px-2.5 py-1 rounded bg-purple-500/20 text-purple-300 border border-purple-500/40">
                  Gemini AI Activo
                </span>
              </div>

              {/* Chat Message List */}
              <div className="space-y-3.5 max-h-96 overflow-y-auto pr-1">
                {chatMessages.map(msg => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-emerald-600 text-white rounded-br-none shadow-md'
                          : 'bg-slate-950 border border-slate-800 text-slate-200 rounded-bl-none shadow-md'
                      }`}
                    >
                      <div className="whitespace-pre-wrap">{msg.text}</div>
                      
                      {msg.tips && msg.tips.length > 0 && (
                        <div className="mt-3 pt-2.5 border-t border-slate-800/80 space-y-1">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                            Consejos Clave:
                          </span>
                          {msg.tips.map((t, i) => (
                            <div key={i} className="text-[11px] text-slate-300 flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                              <span>{t}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    <span className="text-[10px] text-slate-500 mt-1 px-1">
                      {msg.timestamp}
                    </span>
                  </div>
                ))}

                {chatLoading && (
                  <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-950 p-3 rounded-xl border border-slate-800 max-w-[200px]">
                    <RotateCcw className="w-3.5 h-3.5 animate-spin text-purple-400" />
                    <span>El Asesor está redactando...</span>
                  </div>
                )}
              </div>

              {/* Input Form */}
              <form onSubmit={handleSendChatMessage} className="flex gap-2 pt-2 border-t border-slate-800">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Escribe tu consulta: Ej. ¿Cómo convenzo al colega de firmar el canje antes de ir a la visita?"
                  className="flex-1 bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700/80 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-900 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 font-medium"
                />
                <button
                  type="submit"
                  disabled={chatLoading || !chatInput.trim()}
                  className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white font-bold text-xs sm:text-sm flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Enviar</span>
                </button>
              </form>
            </div>
          )}

        </div>
      )}

    </div>
  );
};

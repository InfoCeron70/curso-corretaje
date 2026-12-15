import React, { useState } from 'react';
import { 
  Presentation, 
  ChevronLeft, 
  ChevronRight, 
  TrendingDown, 
  CheckCircle2, 
  ShieldCheck, 
  Printer, 
  Sparkles, 
  Building, 
  DollarSign, 
  Clock, 
  Award,
  Users,
  Eye,
  Camera,
  Share2
} from 'lucide-react';
import { DEFAULT_PITCH_CONFIG, PITCH_SLIDES_METADATA } from '../data/pitchDeckData';
import { PitchDeckConfig } from '../types';

export const ListingPitchDeck: React.FC<{
  onEarnXP?: (xp: number, actionName: string) => void;
}> = ({ onEarnXP }) => {
  const [config, setConfig] = useState<PitchDeckConfig>(DEFAULT_PITCH_CONFIG);
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const [isEditMode, setIsEditMode] = useState<boolean>(false);

  const totalSlides = PITCH_SLIDES_METADATA.length;

  const handleNext = () => {
    if (currentSlideIndex < totalSlides - 1) {
      setCurrentSlideIndex(prev => prev + 1);
      if (currentSlideIndex === totalSlides - 2 && onEarnXP) {
        onEarnXP(90, 'Presentación de ACM y Pitch de Exclusividad Revisada');
      }
    }
  };

  const handlePrev = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex(prev => prev - 1);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  // Calculations
  const commissionUF = (config.suggestedPriceUF * config.commissionPct) / 100;
  const netProceedsUF = config.suggestedPriceUF - commissionUF;
  const overpricePct = Math.round(((config.ownerDreamPriceUF - config.suggestedPriceUF) / config.suggestedPriceUF) * 100);

  return (
    <div className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Header */}
      <div className="rounded-3xl bg-gradient-to-r from-purple-950/60 via-purple-900/30 to-slate-900 border border-purple-500/30 p-6 sm:p-8 relative overflow-hidden shadow-2xl print:hidden">
        <div className="relative z-10 space-y-3 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-bold uppercase">
            <Presentation className="w-3.5 h-3.5" />
            Presentador de ACM & Pitch de Exclusividad al 2% (Listing Pitch Deck)
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Presentación Visual para Cerrar Captaciones Exclusivas
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            La herramienta definitiva para la primera reunión presencial con el dueño. Demuestra con datos reales del Conservador el precio de mercado, advierte el riesgo de la "Curva de Quema" por sobreprecio y justifica tus honorarios del 2% con un plan de marketing 360°.
          </p>
        </div>
      </div>

      {/* Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/95 p-3 rounded-2xl border border-slate-800 print:hidden">
        {/* Slide Indicator Tabs */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {PITCH_SLIDES_METADATA.map((slide, idx) => (
            <button
              key={slide.id}
              onClick={() => setCurrentSlideIndex(idx)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                currentSlideIndex === idx
                  ? 'bg-purple-600 text-white shadow-md shadow-purple-500/30 ring-1 ring-purple-400'
                  : 'bg-slate-950 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {slide.title}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsEditMode(!isEditMode)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              isEditMode 
                ? 'bg-amber-500 text-slate-950 ring-1 ring-amber-400' 
                : 'bg-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            {isEditMode ? '✓ Guardar Datos' : '✏️ Personalizar Informe'}
          </button>
          <button
            onClick={handlePrint}
            className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Imprimir / PDF</span>
          </button>
        </div>
      </div>

      {/* Config Editor Form (Collapsible) */}
      {isEditMode && (
        <div className="bg-slate-900 border border-amber-500/40 rounded-3xl p-6 space-y-4 shadow-xl print:hidden">
          <h3 className="text-sm font-bold text-amber-400">
            Editar Parámetros de la Propiedad y Tasación
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
            <div>
              <label className="text-slate-400 block mb-1">Nombre Propietario:</label>
              <input
                type="text"
                value={config.ownerName}
                onChange={(e) => setConfig({ ...config, ownerName: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-bold"
              />
            </div>
            <div>
              <label className="text-slate-400 block mb-1">Dirección del Inmueble:</label>
              <input
                type="text"
                value={config.address}
                onChange={(e) => setConfig({ ...config, address: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-bold"
              />
            </div>
            <div>
              <label className="text-slate-400 block mb-1">Precio Sugerido de Mercado (UF):</label>
              <input
                type="number"
                value={config.suggestedPriceUF}
                onChange={(e) => setConfig({ ...config, suggestedPriceUF: Number(e.target.value) })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-bold"
              />
            </div>
            <div>
              <label className="text-slate-400 block mb-1">Precio Deseado por el Dueño (UF):</label>
              <input
                type="number"
                value={config.ownerDreamPriceUF}
                onChange={(e) => setConfig({ ...config, ownerDreamPriceUF: Number(e.target.value) })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-bold"
              />
            </div>
            <div>
              <label className="text-slate-400 block mb-1">Superficie Total (m²):</label>
              <input
                type="number"
                value={config.areaM2}
                onChange={(e) => setConfig({ ...config, areaM2: Number(e.target.value) })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-bold"
              />
            </div>
            <div>
              <label className="text-slate-400 block mb-1">Comisión de Corretaje (%):</label>
              <input
                type="number"
                step="0.1"
                value={config.commissionPct}
                onChange={(e) => setConfig({ ...config, commissionPct: Number(e.target.value) })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-bold"
              />
            </div>
            <div>
              <label className="text-slate-400 block mb-1">Plazo de Exclusividad (Días):</label>
              <input
                type="number"
                value={config.exclusiveDays}
                onChange={(e) => setConfig({ ...config, exclusiveDays: Number(e.target.value) })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-bold"
              />
            </div>
          </div>
        </div>
      )}

      {/* ACTIVE PRESENTATION SLIDE STAGE (16:9 Aspect Ratio Container) */}
      <div className="bg-slate-950 border-2 border-purple-500/40 rounded-3xl p-6 sm:p-10 shadow-2xl relative min-h-[540px] flex flex-col justify-between">
        
        {/* SLIDE 1: COVER / PORTADA */}
        {currentSlideIndex === 0 && (
          <div className="space-y-8 my-auto max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              Estudio Profesional de Mercado & Valor Comercial
            </div>
            
            <div className="space-y-3">
              <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
                {config.propertyName}
              </h2>
              <p className="text-lg sm:text-xl text-purple-300 font-semibold">
                {config.address}, {config.comuna}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto pt-4">
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                <span className="text-xs text-slate-400 block">Propietario:</span>
                <span className="text-sm font-bold text-white">{config.ownerName}</span>
              </div>
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                <span className="text-xs text-slate-400 block">Superficie Útil:</span>
                <span className="text-sm font-bold text-amber-400">{config.areaM2} m²</span>
              </div>
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                <span className="text-xs text-slate-400 block">Valor Sugerido:</span>
                <span className="text-sm font-bold text-emerald-400">{config.suggestedPriceUF.toLocaleString()} UF</span>
              </div>
            </div>

            <p className="text-xs text-slate-400 italic">
              Preparado por Corretaje Pro Chile • Auditoría Basada en Conservador de Bienes Raíces
            </p>
          </div>
        )}

        {/* SLIDE 2: COMPARATIVE MARKET ANALYSIS (ACM) */}
        {currentSlideIndex === 1 && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <span className="text-xs font-bold text-purple-400 uppercase">Slide 2</span>
                <h3 className="text-xl sm:text-2xl font-black text-white">
                  Análisis Comparativo de Mercado (ACM)
                </h3>
              </div>
              <span className="text-xs text-slate-400 font-medium">
                Muestra de 4 propiedades en el radio de 500 metros
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {config.comparables.map((comp) => (
                <div 
                  key={comp.id}
                  className={`p-4 rounded-2xl border text-xs space-y-2.5 ${
                    comp.status === 'Vendido'
                      ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300'
                      : comp.status === 'En Venta'
                      ? 'bg-blue-950/40 border-blue-500/40 text-blue-300'
                      : 'bg-rose-950/40 border-rose-500/40 text-rose-300'
                  }`}
                >
                  <div className="flex items-center justify-between font-bold">
                    <span className="px-2 py-0.5 rounded-full bg-slate-950 text-[10px] uppercase">
                      {comp.status}
                    </span>
                    <span>{comp.daysOnMarket} días</span>
                  </div>

                  <div>
                    <h4 className="font-bold text-white text-sm">{comp.title}</h4>
                    <span className="text-[11px] opacity-80">{comp.address}</span>
                  </div>

                  <div className="pt-2 border-t border-slate-800/80 space-y-1">
                    <div className="flex justify-between">
                      <span>Precio:</span>
                      <span className="font-extrabold text-white">{comp.priceUF.toLocaleString()} UF</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Valor m²:</span>
                      <span className="font-bold">{comp.pricePerM2UF.toFixed(1)} UF/m²</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Similitud:</span>
                      <span className="font-bold">{comp.similarityPct}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-2xl bg-slate-900 border border-purple-500/30 flex items-center justify-between gap-4 text-xs">
              <div className="space-y-0.5">
                <span className="font-bold text-purple-300 block">Conclusión Técnica del Estudio:</span>
                <p className="text-slate-300">
                  Las propiedades que salieron a <strong>{config.marketPricePerM2} UF/m²</strong> se vendieron en promedio en <strong>35 días</strong>. La propiedad fuera de precio lleva más de 200 días sin ofertas.
                </p>
              </div>
              <div className="text-right shrink-0">
                <span className="text-slate-400 block text-[10px]">Precio Óptimo de Captación:</span>
                <span className="text-base sm:text-lg font-black text-emerald-400">{config.suggestedPriceUF.toLocaleString()} UF</span>
              </div>
            </div>
          </div>
        )}

        {/* SLIDE 3: LA CURVA DE QUEMA POR SOBREPRECIO */}
        {currentSlideIndex === 2 && (
          <div className="space-y-6">
            <div className="border-b border-slate-800 pb-3">
              <span className="text-xs font-bold text-purple-400 uppercase">Slide 3</span>
              <h3 className="text-xl sm:text-2xl font-black text-white">
                El Peligro del Sobreprecio: La "Curva de Quema"
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              {/* Overprice Stats */}
              <div className="space-y-4">
                <div className="p-5 rounded-2xl bg-rose-950/40 border border-rose-500/40 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-rose-300 uppercase">
                      Sobreprecio Solicitado: +{overpricePct}%
                    </span>
                    <TrendingDown className="w-5 h-5 text-rose-400" />
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-slate-400 block">Precio Pretendido:</span>
                      <span className="text-base font-bold text-white">{config.ownerDreamPriceUF.toLocaleString()} UF</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Precio Real de Mercado:</span>
                      <span className="text-base font-bold text-emerald-400">{config.suggestedPriceUF.toLocaleString()} UF</span>
                    </div>
                  </div>
                  <p className="text-xs text-rose-200 leading-relaxed">
                    Si publicamos a {config.ownerDreamPriceUF.toLocaleString()} UF, la propiedad no aparecerá en las búsquedas de los compradores con pre-aprobación bancaria real.
                  </p>
                </div>

                <div className="space-y-2 text-xs text-slate-300">
                  <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                    <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                    <span><strong>Días 1 a 30:</strong> Momento cumbre de interés de compradores calificados.</span>
                  </div>
                  <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                    <TrendingDown className="w-4 h-4 text-rose-400 shrink-0" />
                    <span><strong>Días 90+:</strong> La propiedad se "quema", el mercado asume que tiene fallas o problemas legales.</span>
                  </div>
                </div>
              </div>

              {/* Visual Timeline Card */}
              <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4 text-center">
                <span className="text-xs font-bold text-purple-300 uppercase">
                  Ventana de Oportunidad de Venta en Precio Correcto
                </span>
                <div className="w-full bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-emerald-400">Semana 1 - 4 (Alta Demanda)</span>
                    <span className="text-slate-500">Semana 12+ (Pérdida de Valor)</span>
                  </div>
                  <div className="w-full h-4 bg-slate-800 rounded-full overflow-hidden flex">
                    <div className="h-full bg-emerald-500 w-1/3" />
                    <div className="h-full bg-amber-500 w-1/3" />
                    <div className="h-full bg-rose-500 w-1/3" />
                  </div>
                  <span className="text-[11px] text-slate-400 block">
                    Publicar al precio justo genera competencia entre compradores y cierra ventas sin descuentos agresivos.
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SLIDE 4: SERVICIOS & EXCLUSIVIDAD 2% */}
        {currentSlideIndex === 3 && (
          <div className="space-y-6">
            <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-purple-400 uppercase">Slide 4</span>
                <h3 className="text-xl sm:text-2xl font-black text-white">
                  ¿Por Qué Trabajar en Exclusiva al {config.commissionPct}%?
                </h3>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold">
                Plazo: {config.exclusiveDays} Días
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                <Camera className="w-5 h-5 text-amber-400" />
                <h4 className="font-bold text-white text-sm">Fotografía Pro & Tour Virtual</h4>
                <p className="text-slate-400 leading-relaxed">
                  Sesión fotográfica HDR con gran angular, plano de distribución arquitectónico y video reel para Instagram/TikTok.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                <Users className="w-5 h-5 text-blue-400" />
                <h4 className="font-bold text-white text-sm">Filtro Bancario 100% Previo</h4>
                <p className="text-slate-400 leading-relaxed">
                  Nunca ingresa un desconocido a su hogar. Exigimos certificado de pre-aprobación bancaria para evitar caídas de promesas.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                <Share2 className="w-5 h-5 text-emerald-400" />
                <h4 className="font-bold text-white text-sm">Red de Canje Nacional (50/50)</h4>
                <p className="text-slate-400 leading-relaxed">
                  Compartimos el 50% de nuestra comisión con todos los corredores de Chile para multiplicar x10 la velocidad de venta.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                <ShieldCheck className="w-5 h-5 text-purple-400" />
                <h4 className="font-bold text-white text-sm">Auditoría Legal CBR & SII</h4>
                <p className="text-slate-400 leading-relaxed">
                  Estudio de títulos a 10 años, certificados de hipotecas y gravámenes al día para asegurar la firma notarial sin trabas.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                <Eye className="w-5 h-5 text-cyan-400" />
                <h4 className="font-bold text-white text-sm">Posicionamiento Destacado</h4>
                <p className="text-slate-400 leading-relaxed">
                  Inversión en anuncios Top en Portalinmobiliario, Yapo y campañas segmentadas en Meta Ads.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                <Award className="w-5 h-5 text-rose-400" />
                <h4 className="font-bold text-white text-sm">Honorarios Contra Éxito</h4>
                <p className="text-slate-400 leading-relaxed">
                  Usted no paga ni un solo peso hasta que el Conservador de Bienes Raíces inscriba la propiedad y se liberen los fondos.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* SLIDE 5: PLAN DE ACCIÓN 15 DÍAS & BOLSILLO VENDEDOR */}
        {currentSlideIndex === 4 && (
          <div className="space-y-6">
            <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-purple-400 uppercase">Slide 5</span>
                <h3 className="text-xl sm:text-2xl font-black text-white">
                  Plan de Acción 15 Días & Liquidación Neta Vendedor
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              {/* Net Proceeds Calculation */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-emerald-500/40 space-y-4">
                <span className="text-xs font-bold text-emerald-400 uppercase block">
                  Liquidación Neta Estimada para el Propietario:
                </span>
                
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between py-1.5 border-b border-slate-800">
                    <span className="text-slate-400">Precio de Venta Sugerido:</span>
                    <span className="font-extrabold text-white text-sm">{config.suggestedPriceUF.toLocaleString()} UF</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-800">
                    <span className="text-slate-400">Comisión Corretaje ({config.commissionPct}%):</span>
                    <span className="font-bold text-rose-400">- {commissionUF.toLocaleString()} UF</span>
                  </div>
                  <div className="flex justify-between py-2 pt-3 border-t border-emerald-500/30 text-emerald-300">
                    <span className="font-black text-sm">TOTAL NETO A RECIBIR:</span>
                    <span className="font-black text-lg text-emerald-400">{netProceedsUF.toLocaleString()} UF</span>
                  </div>
                </div>

                <p className="text-[11px] text-slate-400 italic">
                  * Pago condicionado a la inscripción exitosa en el Conservador de Bienes Raíces respectivo.
                </p>
              </div>

              {/* 15 Days Action Plan */}
              <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3 text-xs">
                <span className="font-bold text-purple-300 uppercase block">
                  Cronograma de Lanzamiento Inmediato:
                </span>
                <div className="space-y-2 text-slate-300">
                  <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-purple-600 text-white font-bold flex items-center justify-center text-[10px]">1</span>
                    <span><strong>Día 1-3:</strong> Sesión fotográfica y recopilación de títulos CBR.</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-purple-600 text-white font-bold flex items-center justify-center text-[10px]">2</span>
                    <span><strong>Día 4-7:</strong> Publicación en portales y envío a cartera de compradores.</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-purple-600 text-white font-bold flex items-center justify-center text-[10px]">3</span>
                    <span><strong>Día 8-15:</strong> Primeras visitas con clientes pre-evaluados y recepción de ofertas.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Slide Navigation Bar */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-800/80 mt-6 print:hidden">
          <button
            onClick={handlePrev}
            disabled={currentSlideIndex === 0}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-30 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Diapositiva Anterior</span>
          </button>

          <span className="text-xs font-extrabold text-slate-400">
            {currentSlideIndex + 1} / {totalSlides}
          </span>

          <button
            onClick={handleNext}
            disabled={currentSlideIndex === totalSlides - 1}
            className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-30 text-white font-extrabold text-xs flex items-center gap-1.5 cursor-pointer shadow-lg shadow-purple-600/30"
          >
            <span>Siguiente Diapositiva</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
};

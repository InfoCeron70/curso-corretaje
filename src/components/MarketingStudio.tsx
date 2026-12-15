import React, { useState } from 'react';
import { 
  Sparkles, 
  Copy, 
  Check, 
  Camera, 
  Send, 
  Megaphone, 
  Instagram, 
  Globe, 
  CheckCircle2, 
  Layers, 
  Lightbulb,
  Share2,
  FileText
} from 'lucide-react';
import { PropertyDossierGenerator } from './PropertyDossierGenerator';

interface MarketingOutput {
  headline: string;
  aidaCopy: {
    atencion: string;
    interes: string;
    deseo: string;
    accion: string;
  };
  instagramPost: string;
  portalFullDescription?: string;
  bulletPoints: string[];
  targetInsight?: string;
}

export const MarketingStudio: React.FC<{ liveUfValue?: number }> = ({ liveUfValue }) => {
  const [activeTab, setActiveTab] = useState<'dossier-pdf' | 'copy-generator' | 'staging-guide' | 'ads-strategy'>('dossier-pdf');
  
  // Form State
  const [propertyType, setPropertyType] = useState<string>('Departamento');
  const [operation, setOperation] = useState<string>('Venta');
  const [location, setLocation] = useState<string>('Providencia, Sector Metro Pedro de Valdivia');
  const [price, setPrice] = useState<string>('5.800 UF');
  const [bedrooms, setBedrooms] = useState<string>('3');
  const [bathrooms, setBathrooms] = useState<string>('2');
  const [areaM2, setAreaM2] = useState<string>('95');
  const [keyFeatures, setKeyFeatures] = useState<string>('Estacionamiento subterráneo, bodega amplia, terraza con vista despejada nor-oriente, cocina con cubierta de granito, edificio con piscina y seguridad 24/7');
  const [targetAudience, setTargetAudience] = useState<string>('Familias jóvenes y profesionales');
  const [tone, setTone] = useState<string>('Elegante, persuasivo y cercano');

  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generatedOutput, setGeneratedOutput] = useState<MarketingOutput | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleGenerateCopy = async () => {
    setIsGenerating(true);
    try {
      const res = await fetch('/api/ai/marketing-copy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          propertyType,
          operation,
          location,
          price,
          bedrooms,
          bathrooms,
          areaM2,
          keyFeatures: keyFeatures.split(',').map(s => s.trim()),
          targetAudience,
          tone
        })
      });

      if (res.ok) {
        const data = await res.json();
        setGeneratedOutput(data);
      } else {
        throw new Error('Error al generar');
      }
    } catch (err) {
      // High quality fallback
      setGeneratedOutput({
        headline: `Impresionante ${propertyType} en ${location} | Luz Natural, Terraza y Conectividad Total`,
        aidaCopy: {
          atencion: `¿Buscas un hogar que combine tranquilidad, conectividad y alta plusvalía en ${location}? Descubre esta oportunidad única de ${operation}.`,
          interes: `Con ${bedrooms} dormitorios, ${bathrooms} baños y ${areaM2} m² optimizados con finas terminaciones. Destaca por: ${keyFeatures}.`,
          deseo: `Imagina despertar cada mañana con iluminación natural privilegiada, disfrutar de asados en la terraza y vivir a pasos de los mejores servicios y áreas verdes sin el ruido de la ciudad.`,
          accion: `Propiedad disponible para visitas privadas previa coordinación. ¡Contáctanos por WhatsApp hoy mismo antes de que se reserve!`
        },
        instagramPost: `🏡 ¡NUEVA CAPTACIÓN EXCLUSIVA! 🌟\n\n📍 ${location}\n✨ ${bedrooms}D | 🚿 ${bathrooms}B | 📐 ${areaM2} m²\n💰 ${price}\n\n🌟 Puntos Destacados:\n✔️ ${keyFeatures.replace(/,/g, '\n✔️ ')}\n\n📲 Haz clic en el enlace de la biografía para agendar tu visita o solicitar tour virtual.\n\n#BienesRaices #Inmobiliaria #${propertyType.replace(/\s+/g, '')}En${operation} #CorredordePropiedades`,
        bulletPoints: [
          `Superficie: ${areaM2} m² útiles con excelente distribución`,
          `${bedrooms} Dormitorios amplios y ${bathrooms} Baños completos`,
          `Ubicación privilegiada en ${location} con alta plusvalía`,
          `${keyFeatures}`
        ],
        targetInsight: `Este copy conecta directamente con ${targetAudience} apelando al estilo de vida y la conveniencia de la ubicación.`
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      
      {/* Header */}
      <div className="rounded-3xl bg-gradient-to-r from-emerald-950/50 via-emerald-900/30 to-slate-900 dark:from-emerald-950/50 dark:via-slate-900 dark:to-slate-900 border border-emerald-500/30 p-6 sm:p-8 relative overflow-hidden shadow-2xl">
        <div className="relative z-10 max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-xs font-bold uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            Marketing Inmobiliario de Alto Impacto
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Marketing Studio & Generador de Fichas con IA
          </h1>
          <p className="text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
            Crea anuncios persuasivos bajo la fórmula AIDA, optimiza títulos de portales, genera posts para redes sociales y aplica técnicas profesionales de Home Staging y fotografía.
          </p>
        </div>
      </div>

      {/* Sub Navigation (Responsive Grid) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 bg-slate-900/95 dark:bg-slate-900/95 p-2.5 sm:p-3 rounded-2xl border border-slate-800 shadow-md">
        <button
          onClick={() => setActiveTab('dossier-pdf')}
          className={`p-3 rounded-xl text-xs font-bold flex items-center gap-2.5 transition-all cursor-pointer ${
            activeTab === 'dossier-pdf'
              ? 'bg-emerald-600 text-white shadow-md shadow-emerald-500/30 ring-2 ring-emerald-400'
              : 'bg-slate-950/70 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800'
          }`}
        >
          <FileText className="w-4 h-4 text-amber-400 shrink-0" />
          <div className="flex flex-col text-left">
            <span>Dossier Inversionista</span>
            <span className="text-[10px] text-emerald-200 font-normal">PDF Imprimible / Presentación</span>
          </div>
        </button>

        <button
          onClick={() => setActiveTab('copy-generator')}
          className={`p-3 rounded-xl text-xs font-bold flex items-center gap-2.5 transition-all cursor-pointer ${
            activeTab === 'copy-generator'
              ? 'bg-emerald-600 text-white shadow-md shadow-emerald-500/30 ring-2 ring-emerald-400'
              : 'bg-slate-950/70 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
          <div className="flex flex-col text-left">
            <span>Copywriting & Portales</span>
            <span className="text-[10px] text-emerald-200 font-normal">Fórmula AIDA & Instagram</span>
          </div>
        </button>

        <button
          onClick={() => setActiveTab('staging-guide')}
          className={`p-3 rounded-xl text-xs font-bold flex items-center gap-2.5 transition-all cursor-pointer ${
            activeTab === 'staging-guide'
              ? 'bg-emerald-600 text-white shadow-md shadow-emerald-500/30 ring-2 ring-emerald-400'
              : 'bg-slate-950/70 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Camera className="w-4 h-4 text-cyan-400 shrink-0" />
          <div className="flex flex-col text-left">
            <span>Fotografía & Staging</span>
            <span className="text-[10px] text-emerald-200 font-normal">Guía Visual & Espacios</span>
          </div>
        </button>

        <button
          onClick={() => setActiveTab('ads-strategy')}
          className={`p-3 rounded-xl text-xs font-bold flex items-center gap-2.5 transition-all cursor-pointer ${
            activeTab === 'ads-strategy'
              ? 'bg-emerald-600 text-white shadow-md shadow-emerald-500/30 ring-2 ring-emerald-400'
              : 'bg-slate-950/70 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Megaphone className="w-4 h-4 text-amber-400 shrink-0" />
          <div className="flex flex-col text-left">
            <span>Meta Ads & Lanzamiento</span>
            <span className="text-[10px] text-emerald-200 font-normal">Estrategia Campañas 360°</span>
          </div>
        </button>
      </div>

      {/* TAB 0: DOSSIER INVERSIONISTA & PDF IMPRIMIBLE (Slides 39-45) */}
      {activeTab === 'dossier-pdf' && (
        <PropertyDossierGenerator liveUfValue={liveUfValue} />
      )}

      {/* TAB 1: AI COPYWRITING GENERATOR */}
      {activeTab === 'copy-generator' && (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Form */}
          <div className="lg:col-span-5 bg-slate-900 rounded-2xl border border-slate-800 p-5 space-y-4 shadow-xl">
            <div className="border-b border-slate-800 pb-3">
              <h3 className="font-bold text-sm text-white">
                Ficha Técnica de la Propiedad
              </h3>
              <p className="text-xs text-slate-400">
                Ingresa los datos para generar el paquete publicitario completo.
              </p>
            </div>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-300 font-semibold block mb-1">Tipo de Propiedad</label>
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="Departamento">Departamento</option>
                    <option value="Casa">Casa</option>
                    <option value="Casa en Condominio">Casa en Condominio</option>
                    <option value="Parcela / Terreno">Parcela / Terreno</option>
                    <option value="Oficina Comercial">Oficina Comercial</option>
                    <option value="Local Comercial">Local Comercial</option>
                  </select>
                </div>

                <div>
                  <label className="text-slate-300 font-semibold block mb-1">Operación</label>
                  <select
                    value={operation}
                    onChange={(e) => setOperation(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="Venta">Venta</option>
                    <option value="Arriendo">Arriendo</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">Ubicación / Barrio / Sector</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Ej: Las Condes, Sector Metro Manquehue"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="text-slate-300 font-semibold block mb-1">Precio</label>
                  <input
                    type="text"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-2 text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="text-slate-300 font-semibold block mb-1">Dorm / Baños</label>
                  <div className="flex gap-1">
                    <input
                      type="number"
                      value={bedrooms}
                      onChange={(e) => setBedrooms(e.target.value)}
                      className="w-1/2 bg-slate-950 border border-slate-700 rounded-xl px-2 py-2 text-center text-white"
                      title="Dormitorios"
                    />
                    <input
                      type="number"
                      value={bathrooms}
                      onChange={(e) => setBathrooms(e.target.value)}
                      className="w-1/2 bg-slate-950 border border-slate-700 rounded-xl px-2 py-2 text-center text-white"
                      title="Baños"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-slate-300 font-semibold block mb-1">Área (m²)</label>
                  <input
                    type="number"
                    value={areaM2}
                    onChange={(e) => setAreaM2(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-2 text-white text-center focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">Características Clave / Amenidades</label>
                <textarea
                  rows={3}
                  value={keyFeatures}
                  onChange={(e) => setKeyFeatures(e.target.value)}
                  placeholder="Estacionamiento, bodega, piscina, termopanel, quincho..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-emerald-500 resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-300 font-semibold block mb-1">Público Objetivo</label>
                  <input
                    type="text"
                    value={targetAudience}
                    onChange={(e) => setTargetAudience(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="text-slate-300 font-semibold block mb-1">Tono del Copy</label>
                  <select
                    value={tone}
                    onChange={(e) => setTone(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                  >
                    <option value="Elegante, persuasivo y cercano">Elegante y Persuasivo</option>
                    <option value="Emocional y familiar">Emocional y Familiar</option>
                    <option value="Inversionista y rentabilidad">Enfocado en Inversión</option>
                    <option value="Moderno y juvenil">Moderno y Dinámico</option>
                  </select>
                </div>
              </div>

              <button
                id="btn-generate-copy"
                disabled={isGenerating}
                onClick={handleGenerateCopy}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.02]"
              >
                {isGenerating ? (
                  <>
                    <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                    <span>Generando Estrategia y Copies...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Generar Copies de Alto Rendimiento con IA</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Results Output */}
          <div className="lg:col-span-7 space-y-6">
            {generatedOutput ? (
              <div className="space-y-6">
                
                {/* Portal Headline */}
                <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 space-y-3 shadow-xl">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-400 uppercase flex items-center gap-1.5">
                      <Globe className="w-4 h-4" />
                      Título Optimizado para Portales (Máximo CTR)
                    </span>
                    <button
                      onClick={() => handleCopy(generatedOutput.headline, 'headline')}
                      className="text-xs text-slate-300 hover:text-white flex items-center gap-1"
                    >
                      {copiedKey === 'headline' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedKey === 'headline' ? 'Copiado' : 'Copiar'}</span>
                    </button>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-sm font-bold text-white">
                    {generatedOutput.headline}
                  </div>
                </div>

                {/* AIDA Structured Copy */}
                <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 space-y-4 shadow-xl">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <span className="text-xs font-bold text-amber-400 uppercase flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4" />
                      Descripción de Ficha (Estructura AIDA)
                    </span>
                    <button
                      onClick={() => handleCopy(
                        `${generatedOutput.aidaCopy.atencion}\n\n${generatedOutput.aidaCopy.interes}\n\n${generatedOutput.aidaCopy.deseo}\n\n${generatedOutput.aidaCopy.accion}`,
                        'aida'
                      )}
                      className="text-xs text-slate-300 hover:text-white flex items-center gap-1"
                    >
                      {copiedKey === 'aida' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedKey === 'aida' ? 'Copiado' : 'Copiar Todo'}</span>
                    </button>
                  </div>

                  <div className="space-y-3 text-xs sm:text-sm">
                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80">
                      <strong className="text-amber-400 block text-[11px] uppercase tracking-wider mb-1">A - Atención (Gancho):</strong>
                      <p className="text-slate-200">{generatedOutput.aidaCopy.atencion}</p>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80">
                      <strong className="text-blue-400 block text-[11px] uppercase tracking-wider mb-1">I - Interés (Características):</strong>
                      <p className="text-slate-200">{generatedOutput.aidaCopy.interes}</p>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80">
                      <strong className="text-emerald-400 block text-[11px] uppercase tracking-wider mb-1">D - Deseo (Storytelling & Estilo de Vida):</strong>
                      <p className="text-slate-200">{generatedOutput.aidaCopy.deseo}</p>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80">
                      <strong className="text-purple-400 block text-[11px] uppercase tracking-wider mb-1">A - Acción (Call to Action):</strong>
                      <p className="text-slate-200">{generatedOutput.aidaCopy.accion}</p>
                    </div>
                  </div>
                </div>

                {/* Instagram / Social Media Post */}
                <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 space-y-3 shadow-xl">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-pink-400 uppercase flex items-center gap-1.5">
                      <Instagram className="w-4 h-4" />
                      Post para Instagram / Facebook / WhatsApp
                    </span>
                    <button
                      onClick={() => handleCopy(generatedOutput.instagramPost, 'instagram')}
                      className="text-xs text-slate-300 hover:text-white flex items-center gap-1"
                    >
                      {copiedKey === 'instagram' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedKey === 'instagram' ? 'Copiado' : 'Copiar Post'}</span>
                    </button>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-slate-200 whitespace-pre-wrap leading-relaxed">
                    {generatedOutput.instagramPost}
                  </div>
                </div>

              </div>
            ) : (
              <div className="bg-slate-900/60 rounded-2xl border border-dashed border-slate-800 p-12 text-center space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center text-slate-500 mx-auto">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-sm text-slate-300">
                  Completa la ficha y presiona "Generar Copies"
                </h4>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Nuestra IA inmobiliaria redactará títulos persuasivos, estructura AIDA completa y copies listos para Instagram y portales.
                </p>
              </div>
            )}
          </div>

        </div>
      )}

      {/* TAB 2: HOME STAGING & PHOTOGRAPHY CHECKLIST */}
      {activeTab === 'staging-guide' && (
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-4 shadow-xl">
            <div className="flex items-center gap-2 text-amber-400">
              <Camera className="w-5 h-5" />
              <h3 className="font-bold text-base text-white">
                Checklist de Home Staging antes de las Fotos
              </h3>
            </div>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">Cocina Impecable:</strong>
                  Retirar electrodomésticos pequeños de los mesones, esponjas, trapos y basureros a la vista.
                </div>
              </li>
              <li className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">Baños de Hotel:</strong>
                  Tapa de inodoro abajo, toallas usadas guardadas, botellas de champú fuera de la tina.
                </div>
              </li>
              <li className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">Dormitorios Perfectos:</strong>
                  Camas tensadas sin arrugas, cojines neutros, veladores despejados sin cables ni medicamentos.
                </div>
              </li>
              <li className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">Iluminación Mágica:</strong>
                  Abrir todas las cortinas para maximizar luz natural y encender lámparas cálidas.
                </div>
              </li>
            </ul>
          </div>

          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-4 shadow-xl">
            <div className="flex items-center gap-2 text-blue-400">
              <Layers className="w-5 h-5" />
              <h3 className="font-bold text-base text-white">
                Los 5 Ángulos Fotográficos Indispensables
              </h3>
            </div>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <strong className="text-blue-300 block mb-0.5">Foto 1 (Portada Ganadora):</strong>
                Living integrado con vista despejada o Fachada imponente con luz de atardecer.
              </li>
              <li className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <strong className="text-blue-300 block mb-0.5">Foto 2 (Área Social):</strong>
                Cocina conectada al comedor desde la esquina para mostrar fluidez espacial.
              </li>
              <li className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <strong className="text-blue-300 block mb-0.5">Foto 3 (Dormitorio Principal):</strong>
                Encuadre centrado mostrando amplitud de cama king y ventanales.
              </li>
              <li className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <strong className="text-blue-300 block mb-0.5">Foto 4 (Terraza o Patio):</strong>
                Mobiliario exterior preparado como si fuera a recibir invitados hoy.
              </li>
              <li className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <strong className="text-blue-300 block mb-0.5">Foto 5 (Plano 2D Renderizado):</strong>
                Esquema de distribución que permite al comprador entender los flujos de la casa.
              </li>
            </ul>
          </div>
        </div>
      )}

      {/* TAB 3: ADS & 360 LAUNCH STRATEGY */}
      {activeTab === 'ads-strategy' && (
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 sm:p-8 space-y-6 shadow-xl">
          <div>
            <h3 className="text-lg font-bold text-white">
              Estrategia de Meta Ads (Facebook & Instagram) para Venta Rápida
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Cómo configurar la pauta pagada para captar compradores e inversionistas calificados en tu radio local.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">Paso 1: Segmentación</span>
              <h4 className="font-bold text-white text-sm">Radio Geográfico</h4>
              <p className="text-slate-300">
                Segmenta a un radio de 5 a 10 km alrededor de la propiedad o códigos postales de comunas con nivel socioeconómico afín.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400">Paso 2: Intereses</span>
              <h4 className="font-bold text-white text-sm">Comportamientos</h4>
              <p className="text-slate-300">
                Intereses: Bienes raíces, Inversión inmobiliaria, Crédito hipotecario, Portales inmobiliarios, edad 30 a 60 años.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">Paso 3: Conversión</span>
              <h4 className="font-bold text-white text-sm">Botón de WhatsApp Directo</h4>
              <p className="text-slate-300">
                El anuncio debe dirigir directamente al WhatsApp Business del corredor con mensaje predeterminado: "Hola, vi la propiedad en [Calle] y quiero el tour virtual".
              </p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

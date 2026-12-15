import React, { useState } from 'react';
import { 
  BookOpen, 
  Search, 
  CheckCircle2, 
  Award, 
  Calculator, 
  FileText, 
  MessageSquare, 
  Share2, 
  Scale, 
  TrendingUp, 
  HelpCircle, 
  ChevronRight, 
  Building2, 
  ShieldCheck, 
  Printer, 
  Sparkles,
  ArrowRight,
  Layers,
  PhoneCall,
  Flame,
  Zap,
  Bookmark
} from 'lucide-react';

interface ManualSection {
  id: string;
  title: string;
  category: 'operativo' | 'herramientas' | 'legal_tributario' | 'negociacion';
  icon: React.ElementType;
  badge: string;
  description: string;
  content: {
    objective: string;
    whenToUse: string;
    stepByStep: string[];
    proTips: string[];
    legalNote?: string;
  };
}

interface UserManualHubProps {
  onNavigateToPdfAgent?: () => void;
}

export const UserManualHub: React.FC<UserManualHubProps> = ({ onNavigateToPdfAgent }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'operativo' | 'herramientas' | 'legal_tributario' | 'negociacion'>('all');
  const [activeArticleId, setActiveArticleId] = useState<string>('flujo_venta_paso_a_paso');

  const manualArticles: ManualSection[] = [
    {
      id: 'flujo_venta_paso_a_paso',
      title: '1. Flujograma Completo de Venta Inmobiliaria en Chile',
      category: 'operativo',
      icon: Layers,
      badge: 'Proceso Central',
      description: 'Guía paso a paso desde la primera llamada de prospección hasta la inscripción en el CBR y el pago de comisiones.',
      content: {
        objective: 'Conocer las 7 etapas críticas de una compraventa de inmuebles para evitar errores legales y demoras en el pago de comisiones.',
        whenToUse: 'En cada nueva operación de captación o venta para hacer seguimiento de los hitos y plazos con clientes compradores y vendedores.',
        stepByStep: [
          'Fase 1: Prospección y Primera Llamada: Contactar al propietario, validar si es dueño directo o heredero, y agendar visita de captación.',
          'Fase 2: Visita de Captación & ACM: Inspección técnica del inmueble, toma de fotografías y presentación del Análisis Comparativo de Mercado (ACM) para fijar el precio real.',
          'Fase 3: Firma de Orden de Venta: Suscripción de la Orden de Venta (preferentemente con Exclusividad al 2% + IVA por cada parte) y recopilación del CIP y Certificado de Dominio Vigente.',
          'Fase 4: Plan de Marketing & Visitas: Publicación en portales, difusión en grupos de canje y filtro financiero previo de interesados (carta de preaprobación bancaria).',
          'Fase 5: Cierre de Negocio & Oferta de Compra: Recepción de Carta de Oferta firmada con cheque de garantía o vale vista en notaría.',
          'Fase 6: Promesa de Compraventa & Estudio de Títulos: Redacción de promesa con cláusulas penales claras y entrega de antecedentes al banco alzante/comprador (estudio de 10 años).',
          'Fase 7: Escritura Pública, Firma e Inscripción CBR: Firma en Notaría, tramitación del set en el Conservador de Bienes Raíces (CBR) y liberación de fondos/comisión.'
        ],
        proTips: [
          'Nunca muestres una propiedad sin hacer firmar previamente la "Orden de Visita y Reconocimiento de Comisión" al comprador.',
          'Si la propiedad tiene hipoteca vigente, solicita desde el día 1 la liquidación de deuda para prepago con el banco acreedor.',
          'Revisa el estado conyugal del vendedor (sociedad conyugal requiere comparecencia y firma del cónyuge).'
        ],
        legalNote: 'Regulado por el Código Civil Chileno y Ley N° 18.101 sobre Arrendamiento de Predios Urbanos.'
      }
    },
    {
      id: 'guia_acm_tasacion',
      title: '2. Cómo Usar el ACM de Mercado Homogeneizado',
      category: 'herramientas',
      icon: Calculator,
      badge: 'Calculadora ACM',
      description: 'Metodología para tasar propiedades aplicando coeficientes de corrección técnica (antigüedad, orientación, piso y m²).',
      content: {
        objective: 'Demostrar al propietario con fundamentos numéricos y científicos por qué el precio que pide está sobrevalorado o ajustado al mercado.',
        whenToUse: 'En la reunión de captación o cuando una propiedad lleva más de 60 días publicada sin recibir ofertas.',
        stepByStep: [
          'Paso 1: Ingresa al módulo "Calculadoras" y selecciona "ACM de Mercado".',
          'Paso 2: Completa los datos de la propiedad objeto (superficie útil, terraza, dormitorios, baños, orientación y estado).',
          'Paso 3: Añade entre 3 y 5 propiedades comparables reales extraídas de portales o transacciones cerradas recientes.',
          'Paso 4: El sistema calculará automáticamente los factores de ajuste por superficie (raíz cuadrada), piso/vista, estado de conservación y coeficiente de negociación.',
          'Paso 5: Presenta el informe al cliente en UF y pesos chilenos según la UF del día actualizada en vivo.'
        ],
        proTips: [
          'Las terrazas se ponderan normalmente al 50% de su superficie útil para el cálculo de m² equivalentes.',
          'En departamentos, la orientación Nor-Oriente tiene una prima de valor respecto a Sur-Poniente en Santiago y zona central.'
        ],
        legalNote: 'Norma Técnica Chilena NCh 3658 de Tasaciones Inmobiliarias.'
      }
    },
    {
      id: 'guia_tributacion_8000uf',
      title: '3. Simulador de Tributación & Franquicia de 8.000 UF (Art. 17 N°8 LIR)',
      category: 'legal_tributario',
      icon: Scale,
      badge: 'Tributación SII',
      description: 'Cómo calcular el mayor valor afecto a impuesto, el costo tributario deducible y las opciones de pago (10% vs IGC).',
      content: {
        objective: 'Asesorar con certeza tributaria al vendedor si debe pagar impuesto al SII por la venta de su inmueble y cuál es la vía más económica.',
        whenToUse: 'Siempre que un cliente persona natural o sociedad esté evaluando vender una propiedad con ganancia de capital.',
        stepByStep: [
          'Paso 1: Dirígete a "Calculadoras" > "Tributación & 8000 UF".',
          'Paso 2: Selecciona si el vendedor es Persona Natural o Sociedad/Empresa.',
          'Paso 3: Define la fecha de adquisición (Antes de 2004 = 100% Exento e Ingreso No Renta; 2004 en adelante = Sujeto a franquicia de 8.000 UF).',
          'Paso 4: Ingresa el precio de venta acordado y el costo original de adquisición (ambos en UF).',
          'Paso 5: Suma las mejoras declaradas ante la DOM o SII con facturas y recepción municipal.',
          'Paso 6: El sistema indicará si la ganancia está cubierta por el saldo de las 8.000 UF o si debe pagar, comparando la Tasa Única 10% vs Reliquidación IGC.'
        ],
        proTips: [
          'La franquicia de las 8.000 UF de por vida es personal e intransferible para personas naturales domiciliadas en Chile.',
          'Si la propiedad es de una comunidad hereditaria, cada comunero puede aplicar su propia cuota de franquicia respecto de su porcentaje de propiedad.'
        ],
        legalNote: 'Ley N° 20.780 y Ley N° 20.899. Circulares SII N° 44 (2016) y N° 37 (2021).'
      }
    },
    {
      id: 'guia_estudio_cabida_cip',
      title: '4. Cómo Analizar un Certificado de Informaciones Previas (CIP)',
      category: 'herramientas',
      icon: Building2,
      badge: 'Urbanismo & CIP',
      description: 'Interpretación de coeficientes de constructibilidad, ocupación de suelo, rasantes y densidad para venta de terrenos.',
      content: {
        objective: 'Determinar el potencial inmobiliario máximo y el valor residual del suelo de un terreno o casa antigua con aptitud comercial/edificación.',
        whenToUse: 'Al captar sitios eriazos, terrenos industriales, lotes agrícolas o casas en zonas con plan regulador mixto/comercial.',
        stepByStep: [
          'Paso 1: Solicita el CIP actualizado en la Dirección de Obras Municipales (DOM) respectiva.',
          'Paso 2: Ingresa a "Calculadoras" > "Cabida CIP & Terrenos".',
          'Paso 3: Digita la superficie predial, el coeficiente de constructibilidad (ej: 2.4) y el coeficiente de ocupación de suelo (ej: 0.60).',
          'Paso 4: El simulador calculará los metros cuadrados máximos construibles, la huella en primer piso y la cabida estimada de departamentos o locales.',
          'Paso 5: Calcula el valor de incidencia de suelo (UF/m² vendible) para presentar a inversionistas o constructoras.'
        ],
        proTips: [
          'Revisa si el terreno está afecto a declaratoria de utilidad pública o ensanche de calles en el plano municipal.',
          'La constructibilidad real puede verse restringida por las rasantes y distanciamientos según la Ordenanza General de Urbanismo y Construcciones (OGUC).'
        ],
        legalNote: 'Ley General de Urbanismo y Construcciones (LGUC) y OGUC.'
      }
    },
    {
      id: 'guia_simulador_objeciones',
      title: '5. Manejo de Objeciones y Cierre con Clientes Difíciles',
      category: 'negociacion',
      icon: MessageSquare,
      badge: 'Entrenamiento',
      description: 'Técnicas de persuasión verbal basadas en los scripts del curso para debatir rebaja de comisiones y sobreprecio.',
      content: {
        objective: 'Entrenar al agente en respuestas asertivas e inmediatas frente a las 6 objeciones más frecuentes de propietarios y compradores.',
        whenToUse: 'Antes de visitas de captación, llamadas en frío o negociaciones de comisión.',
        stepByStep: [
          'Paso 1: Ingresa al módulo "Simulador de Objeciones".',
          'Paso 2: Selecciona el escenario a practicar (ej: "¿Por qué cobrar el 2%?", "No quiero exclusividad", "El vecino vendió más caro").',
          'Paso 3: Escucha el argumento del cliente y selecciona la respuesta estratégica fundamentada en valor profesional.',
          'Paso 4: Revisa la retroalimentación técnica y los errores comunes a evitar.'
        ],
        proTips: [
          'Nunca defiendas tu comisión atacando al cliente; defiéndela explicando el costo de marketing, el canje nacional y el filtro legal que realizas.',
          'Cuando el cliente diga "tengo otro corredor que me cobra el 1%", responde: "Si no es capaz de defender el valor de su propio trabajo, ¿cómo defenderá el precio de su propiedad frente a un comprador?".'
        ]
      }
    },
    {
      id: 'guia_marketing_whatsapp_canje',
      title: '6. Generación de Copys para WhatsApp, Redes y Grupos de Canje',
      category: 'operativo',
      icon: Share2,
      badge: 'Marketing Studio',
      description: 'Cómo generar fichas técnicas con emojis, llamadas a la acción y enlaces directos a WhatsApp para captar leads.',
      content: {
        objective: 'Acelerar la difusión de captaciones con fichas redactadas profesionalmente y listas para compartir en segundos.',
        whenToUse: 'Inmediatamente después de firmar la orden de venta y tomar el material fotográfico del inmueble.',
        stepByStep: [
          'Paso 1: Entra a "Marketing & Redes" en la barra de navegación.',
          'Paso 2: Rellena los datos clave: tipología, comuna, valor UF, dormitorios, baños, estacionamientos y gastos comunes.',
          'Paso 3: Elige la plantilla de destino: "Ficha WhatsApp Cliente", "Post Redes Sociales (Instagram)" o "Mensaje Grupo de Canje (50/50)".',
          'Paso 4: Haz clic en "Copiar al Portapapeles" o "Enviar directo a WhatsApp" para difundir entre colegas corredores.'
        ],
        proTips: [
          'En grupos de canje, incluye siempre la comisión ofrecida (ej: "Canje 50/50 con orden firmada") para aumentar el interés de colegas.',
          'Evita textos gigantescos en WhatsApp; utiliza listas con viñetas claras y emojis estratégicos para facilitar la lectura en móviles.'
        ]
      }
    },
    {
      id: 'guia_examen_certificacion',
      title: '7. Proceso de Examen y Emisión del Diploma Profesional',
      category: 'operativo',
      icon: Award,
      badge: 'Certificación',
      description: 'Requisitos para rendir la evaluación final de 20 preguntas y descargar el diploma oficial con folio único.',
      content: {
        objective: 'Validar formalmente las competencias normativas, técnicas y comerciales en corretaje de propiedades.',
        whenToUse: 'Al finalizar el estudio de todos los módulos de la Academia Inmobiliaria.',
        stepByStep: [
          'Paso 1: Accede a "Certificación" en el menú principal.',
          'Paso 2: Responde las 20 preguntas aleatorias de selección múltiple (tiempo recomendado: 30 minutos).',
          'Paso 3: Obtén al menos un 80% de respuestas correctas (16 de 20).',
          'Paso 4: Ingresa tu Nombre Completo y RUT oficial.',
          'Paso 5: Descarga o imprime el Diploma de Certificación con tu nota, fecha y código de validación.'
        ],
        proTips: [
          'Puedes repetir el examen las veces que necesites hasta alcanzar el puntaje de excelencia.',
          'El diploma descargado en PDF es un excelente documento de respaldo para presentar a nuevos clientes en tu carpeta de presentación.'
        ]
      }
    }
  ];

  // Normalization helper for smart search
  const normalizeText = (text: string) => {
    return text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '') // remove accents
      .replace(/[.\-,/#!$%^&*;:{}=\-_`~()]/g, ''); // remove punctuation
  };

  const filteredArticles = manualArticles.filter(art => {
    if (!searchTerm.trim()) {
      return selectedCategory === 'all' || art.category === selectedCategory;
    }

    const term = normalizeText(searchTerm);
    const searchSpace = normalizeText(`
      ${art.title} 
      ${art.description} 
      ${art.badge} 
      ${art.content.objective} 
      ${art.content.whenToUse} 
      ${art.content.stepByStep.join(' ')} 
      ${art.content.proTips.join(' ')} 
      ${art.content.legalNote || ''}
    `);

    const matchesSearch = searchSpace.includes(term);
    const matchesCategory = selectedCategory === 'all' || art.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const activeArticle = manualArticles.find(a => a.id === activeArticleId) || manualArticles[0];

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header del Manual */}
      <div className="bg-gradient-to-r from-purple-950/70 via-slate-900 to-indigo-950/50 border border-purple-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-bold uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5" />
              Centro de Inducción y Soporte Operativo
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Manual de Usuario & Protocolos de Corretaje
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              Guía técnica y operativa diseñada para corredores de propiedades en Chile. Aprende a dominar cada herramienta, resolver dudas normativas del **CBR/SII** y cerrar operaciones con máxima seguridad.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 print:hidden">
            <button
              onClick={() => window.print()}
              className="px-4 py-2.5 rounded-2xl bg-slate-800/90 hover:bg-slate-700 text-purple-300 border border-purple-500/30 font-bold text-xs flex items-center gap-2 transition-all shadow-lg shadow-purple-950/40"
            >
              <Printer className="w-4 h-4" />
              <span>Imprimir Protocolo</span>
            </button>
          </div>
        </div>
      </div>

      {/* Banner de Acceso al Agente PDF */}
      <div className="bg-gradient-to-r from-amber-500/15 via-orange-500/10 to-slate-900 border border-amber-500/30 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 border border-amber-500/30">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-white">
                ¿Tienes el archivo MANUAL-DEL-CURSO-DE-CORRETAJE-DE-PROPIEDADES.pdf?
              </h3>
              <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-extrabold border border-amber-500/30">
                Nuevo Agente IA
              </span>
            </div>
            <p className="text-xs text-slate-300">
              Súbelo a nuestro Agente Inteligente para hacerle consultas directas o que te evalúe con 5 o más preguntas didácticas por lección o módulo.
            </p>
          </div>
        </div>
        {onNavigateToPdfAgent && (
          <button
            onClick={onNavigateToPdfAgent}
            className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-md transition-all active:scale-95 shrink-0 cursor-pointer"
          >
            <span>Abrir Agente PDF & Quiz</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Barra de Búsqueda y Filtros */}
      <div className="space-y-2.5">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none z-10" />
            <input
              type="text"
              placeholder="Buscar por concepto (ej: 8000 UF, CIP, Exclusividad, Promesa, ACM)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-2xl pl-10 pr-10 py-2.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 focus:outline-none transition-all shadow-sm"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-200 bg-slate-200 dark:bg-slate-800 rounded-full w-5 h-5 flex items-center justify-center font-bold"
                title="Limpiar búsqueda"
              >
                ✕
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            {[
              { id: 'all', label: 'Todos' },
              { id: 'operativo', label: 'Operaciones' },
              { id: 'herramientas', label: 'Herramientas' },
              { id: 'legal_tributario', label: 'Legal & SII' },
              { id: 'negociacion', label: 'Negociación' }
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as any)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                    : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Quick Search Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto text-[11px] text-slate-400 pb-1">
          <span className="font-semibold text-slate-500 shrink-0">Búsquedas rápidas:</span>
          {[
            '8.000 UF',
            'Estudio CIP',
            'ACM Homogeneizado',
            'Exclusividad 2%',
            'Promesa CBR',
            'WhatsApp Canje',
            'Certificación'
          ].map(tag => (
            <button
              key={tag}
              onClick={() => setSearchTerm(tag)}
              className="px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-purple-950/60 hover:text-purple-300 border border-slate-700 text-slate-300 whitespace-nowrap transition-colors"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Grid Principal: Lista Lateral + Contenido Detallado */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        
        {/* Columna Izquierda: Índice de Protocolos */}
        <div className="lg:col-span-4 space-y-2.5">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-1">
            Módulos del Manual ({filteredArticles.length})
          </h3>
          
          <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
            {filteredArticles.map((article) => {
              const Icon = article.icon;
              const isSelected = activeArticleId === article.id;
              
              return (
                <button
                  key={article.id}
                  onClick={() => setActiveArticleId(article.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start gap-3.5 ${
                    isSelected
                      ? 'bg-purple-600 text-white border-purple-500 shadow-lg shadow-purple-600/20 ring-2 ring-purple-400/40'
                      : 'bg-slate-900/80 border-slate-800/80 hover:bg-slate-850 hover:border-slate-700 text-slate-300'
                  }`}
                >
                  <div className={`p-2.5 rounded-xl shrink-0 mt-0.5 ${
                    isSelected ? 'bg-purple-800 text-white' : 'bg-slate-800 text-purple-400'
                  }`}>
                    <Icon className="w-4 h-4" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className={`text-[10px] font-extrabold uppercase tracking-wide px-2 py-0.5 rounded-full border ${
                        isSelected 
                          ? 'bg-purple-700 text-purple-100 border-purple-500' 
                          : 'bg-slate-800 text-purple-300 border-slate-700'
                      }`}>
                        {article.badge}
                      </span>
                      {isSelected && <ChevronRight className="w-3.5 h-3.5 text-white" />}
                    </div>
                    <h4 className={`text-xs font-bold truncate ${isSelected ? 'text-white' : 'text-slate-200'}`}>
                      {article.title}
                    </h4>
                    <p className={`text-[11px] line-clamp-2 mt-0.5 ${isSelected ? 'text-purple-100' : 'text-slate-400'}`}>
                      {article.description}
                    </p>
                  </div>
                </button>
              );
            })}

            {filteredArticles.length === 0 && (
              <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 text-center space-y-2">
                <HelpCircle className="w-8 h-8 text-slate-500 mx-auto" />
                <p className="text-xs text-slate-400 font-medium">No se encontraron artículos con esa búsqueda.</p>
                <button
                  onClick={() => { setSearchTerm(''); setSelectedCategory('all'); }}
                  className="text-xs text-purple-400 hover:underline"
                >
                  Restablecer filtros
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Columna Derecha: Vista Completa del Artículo Activo */}
        <div className="lg:col-span-8">
          <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6 sm:p-8 space-y-6 shadow-xl">
            
            {/* Header del Artículo */}
            <div className="border-b border-slate-800 pb-5 space-y-3">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-full bg-purple-500/20 border border-purple-500/30 text-purple-300 text-[11px] font-bold uppercase">
                  {activeArticle.badge}
                </span>
                <span className="text-xs text-slate-500">Protocolo de Operación</span>
              </div>

              <h2 className="text-xl sm:text-2xl font-black text-white">
                {activeArticle.title}
              </h2>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {activeArticle.description}
              </p>
            </div>

            {/* Objetivo y Momento de Uso */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1.5">
                <span className="text-[10px] uppercase font-bold text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Objetivo Principal
                </span>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {activeArticle.content.objective}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1.5">
                <span className="text-[10px] uppercase font-bold text-purple-400 flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5" />
                  ¿Cuándo Aplicar?
                </span>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {activeArticle.content.whenToUse}
                </p>
              </div>
            </div>

            {/* Paso a Paso Operativo */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-purple-400" />
                Guía Paso a Paso
              </h3>

              <div className="space-y-2.5">
                {activeArticle.content.stepByStep.map((step, idx) => (
                  <div 
                    key={idx}
                    className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/80 text-xs text-slate-200 flex items-start gap-3 hover:border-purple-500/40 transition-colors"
                  >
                    <span className="flex items-center justify-center w-5 h-5 rounded-full bg-purple-600 text-white font-mono text-[11px] font-bold shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Consejos Pro (Buenas Prácticas) */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-amber-950/30 to-slate-950 border border-amber-500/30 space-y-3">
              <h3 className="text-xs font-extrabold uppercase text-amber-400 flex items-center gap-2 tracking-wider">
                <Sparkles className="w-4 h-4 text-amber-400" />
                Consejos de Oro para el Corredor (Pro-Tips)
              </h3>

              <ul className="space-y-2">
                {activeArticle.content.proTips.map((tip, idx) => (
                  <li key={idx} className="text-xs text-slate-300 flex items-start gap-2 leading-relaxed">
                    <span className="text-amber-400 font-bold">✓</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Nota Legal / Normativa */}
            {activeArticle.content.legalNote && (
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center gap-3 text-xs text-slate-400">
                <ShieldCheck className="w-4 h-4 text-purple-400 shrink-0" />
                <span>
                  <strong>Marco Regulatorio de Referencia:</strong> {activeArticle.content.legalNote}
                </span>
              </div>
            )}

          </div>
        </div>

      </div>

    </div>
  );
};

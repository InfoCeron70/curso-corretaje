import React, { useState, useEffect } from 'react';
import { DEFAULT_UF_VALUE } from '../services/economicIndicators';
import { 
  BarChart3, 
  Building2, 
  Calculator, 
  CheckCircle2, 
  Printer, 
  Sparkles, 
  TrendingUp, 
  Plus, 
  Trash2, 
  FileText, 
  ShieldAlert, 
  HelpCircle, 
  ArrowRight,
  MapPin,
  Car,
  Compass,
  Download,
  Info
} from 'lucide-react';

export interface SubjectProperty {
  address: string;
  comuna: string;
  propertyType: 'Departamento' | 'Casa' | 'Oficina' | 'Terreno';
  usefulM2: number; // Superficie útil m²
  terraceM2: number; // Terraza m²
  bedrooms: number;
  bathrooms: number;
  parkings: number;
  storageUnits: number; // Bodegas
  floorNumber: number; // Piso
  orientation: 'Nor-Oriente' | 'Nor-Poniente' | 'Sur-Oriente' | 'Sur-Poniente' | 'Norte' | 'Sur' | 'Oriente' | 'Poniente';
  ageYears: number; // Antigüedad años
  condition: 'Excelente / Remodelado' | 'Bueno' | 'Regular / Requiere mejoras' | 'A reparar';
  commonExpensesCLP: number; // Gastos comunes
  clientOwnerName: string;
  clientRequestedPriceUF?: number; // Lo que pide el dueño
}

export interface ComparableProperty {
  id: string;
  source: 'Portal Inmobiliario' | 'Transacción Real CBR' | 'En Venta Zona' | 'Venta Cerrada Oficina';
  address: string;
  portalUrlOrFolio?: string;
  askingPriceUF: number;
  usefulM2: number;
  terraceM2: number;
  bedrooms: number;
  bathrooms: number;
  parkings: number;
  storageUnits: number;
  floorNumber: number;
  orientation: string;
  ageYears: number;
  condition: 'Excelente / Remodelado' | 'Bueno' | 'Regular / Requiere mejoras' | 'A reparar';
  // Factores de Homogeneización calculados
  factorNegotiation: number; // Descuento de negociación habitual (-5% a -8% en portales)
  factorAge: number; // Ajuste por antigüedad
  factorCondition: number; // Ajuste por estado
  factorFloorOrientation: number; // Ajuste por piso y orientación
}

const PRESET_SUBJECT: SubjectProperty = {
  address: 'Av. Providencia 1950, Depto 704',
  comuna: 'Providencia, Santiago',
  propertyType: 'Departamento',
  usefulM2: 78,
  terraceM2: 10,
  bedrooms: 2,
  bathrooms: 2,
  parkings: 1,
  storageUnits: 1,
  floorNumber: 7,
  orientation: 'Nor-Oriente',
  ageYears: 8,
  condition: 'Bueno',
  commonExpensesCLP: 145000,
  clientOwnerName: 'Gonzalo Morales Echeverría',
  clientRequestedPriceUF: 6900
};

const INITIAL_COMPARABLES: ComparableProperty[] = [
  {
    id: 'c1',
    source: 'Portal Inmobiliario',
    address: 'Av. Providencia 1880, Depto 502',
    portalUrlOrFolio: 'Publicación Activa (45 días)',
    askingPriceUF: 6600,
    usefulM2: 75,
    terraceM2: 8,
    bedrooms: 2,
    bathrooms: 2,
    parkings: 1,
    storageUnits: 1,
    floorNumber: 5,
    orientation: 'Nor-Oriente',
    ageYears: 10,
    condition: 'Bueno',
    factorNegotiation: 0.95, // -5% por ser precio publicado en portal
    factorAge: 1.02,
    factorCondition: 1.0,
    factorFloorOrientation: 1.0
  },
  {
    id: 'c2',
    source: 'Transacción Real CBR',
    address: 'Calle Guardia Vieja 255, Depto 901',
    portalUrlOrFolio: 'Inscripción CBR Fs. 1420 N° 1890',
    askingPriceUF: 6250,
    usefulM2: 80,
    terraceM2: 12,
    bedrooms: 2,
    bathrooms: 2,
    parkings: 1,
    storageUnits: 1,
    floorNumber: 9,
    orientation: 'Sur-Oriente',
    ageYears: 7,
    condition: 'Excelente / Remodelado',
    factorNegotiation: 1.00, // 0% de descuento pues ya es precio real de cierre
    factorAge: 0.99,
    factorCondition: 0.96, // Se castiga porque el testigo está remodelado y el evaluado no
    factorFloorOrientation: 1.01
  },
  {
    id: 'c3',
    source: 'Portal Inmobiliario',
    address: 'Av. Pedro de Valdivia 520, Depto 304',
    portalUrlOrFolio: 'Publicación Activa (20 días)',
    askingPriceUF: 6450,
    usefulM2: 74,
    terraceM2: 6,
    bedrooms: 2,
    bathrooms: 2,
    parkings: 1,
    storageUnits: 0,
    floorNumber: 3,
    orientation: 'Poniente',
    ageYears: 12,
    condition: 'Regular / Requiere mejoras',
    factorNegotiation: 0.94,
    factorAge: 1.04,
    factorCondition: 1.05, // Se premia porque el testigo está en peor estado
    factorFloorOrientation: 1.03 // Se premia al evaluado por mejor orientación y piso
  },
  {
    id: 'c4',
    source: 'Venta Cerrada Oficina',
    address: 'Av. Los Leones 1120, Depto 803',
    portalUrlOrFolio: 'Cierre Corretaje Pro (Mes anterior)',
    askingPriceUF: 6300,
    usefulM2: 77,
    terraceM2: 9,
    bedrooms: 2,
    bathrooms: 2,
    parkings: 1,
    storageUnits: 1,
    floorNumber: 8,
    orientation: 'Nor-Poniente',
    ageYears: 9,
    condition: 'Bueno',
    factorNegotiation: 1.00,
    factorAge: 1.01,
    factorCondition: 1.0,
    factorFloorOrientation: 1.01
  }
];

interface AcmMarketAnalysisProps {
  initialUfValue?: number;
}

export const AcmMarketAnalysis: React.FC<AcmMarketAnalysisProps> = ({ initialUfValue = DEFAULT_UF_VALUE }) => {
  const [subject, setSubject] = useState<SubjectProperty>(PRESET_SUBJECT);
  const [comparables, setComparables] = useState<ComparableProperty[]>(INITIAL_COMPARABLES);
  const [ufValue, setUfValue] = useState<number>(initialUfValue); // $ CLP
  const [brokerName, setBrokerName] = useState<string>('Corretaje Pro Chile');
  const [notes, setNotes] = useState<string>(
    'El sector presenta alta absorción y demanda activa por cercanía a Metro y servicios. Se recomienda fijar el precio de captación en el rango óptimo de mercado para concretar la venta en un plazo estimado de 45 a 60 días.'
  );

  useEffect(() => {
    if (initialUfValue) {
      setUfValue(initialUfValue);
    }
  }, [initialUfValue]);

  // Valor asignado a accesorios estándar
  const PARKING_VALUE_UF = 380;
  const STORAGE_VALUE_UF = 100;

  // Función para calcular Superficie Ponderada Homogénea (Útil + 50% de Terraza)
  const calcWeightedArea = (useful: number, terrace: number) => {
    return useful + (terrace * 0.5);
  };

  const subjectWeightedArea = calcWeightedArea(subject.usefulM2, subject.terraceM2);

  // Cálculos individuales para cada testigo (Comparable)
  const evaluatedComparables = comparables.map((comp) => {
    const compWeightedArea = calcWeightedArea(comp.usefulM2, comp.terraceM2);
    
    // 1. Descontar valor de estacionamientos y bodegas para aislar el valor del metro cuadrado construido
    const baseBuildingPriceUF = comp.askingPriceUF - (comp.parkings * PARKING_VALUE_UF) - (comp.storageUnits * STORAGE_VALUE_UF);
    
    // 2. Precio base por m² ponderado sin homogeneizar
    const rawUfPerM2 = compWeightedArea > 0 ? (baseBuildingPriceUF / compWeightedArea) : 0;
    
    // 3. Multiplicador de factores de homogeneización combinados
    const combinedFactor = comp.factorNegotiation * comp.factorAge * comp.factorCondition * comp.factorFloorOrientation;
    
    // 4. Precio por m² HOMOGENEIZADO ajustado a las características del inmueble evaluado
    const homogenizedUfPerM2 = rawUfPerM2 * combinedFactor;

    // 5. Valor estimado del inmueble sujeto a partir de este testigo
    const subjectEstimatedFromCompUF = (homogenizedUfPerM2 * subjectWeightedArea) + 
      (subject.parkings * PARKING_VALUE_UF) + 
      (subject.storageUnits * STORAGE_VALUE_UF);

    return {
      ...comp,
      compWeightedArea,
      rawUfPerM2,
      combinedFactor,
      homogenizedUfPerM2,
      subjectEstimatedFromCompUF
    };
  });

  // Estadísticas del Análisis de Mercado
  const validComparables = evaluatedComparables.filter(c => c.homogenizedUfPerM2 > 0);
  const count = validComparables.length || 1;

  const sumUfPerM2 = validComparables.reduce((acc, c) => acc + c.homogenizedUfPerM2, 0);
  const avgHomogenizedUfPerM2 = sumUfPerM2 / count;

  const minUfPerM2 = Math.min(...validComparables.map(c => c.homogenizedUfPerM2));
  const maxUfPerM2 = Math.max(...validComparables.map(c => c.homogenizedUfPerM2));

  // Rango de Precio Sugerido para el Inmueble Sujeto
  const suggestedAvgPriceUF = Math.round(
    (avgHomogenizedUfPerM2 * subjectWeightedArea) + 
    (subject.parkings * PARKING_VALUE_UF) + 
    (subject.storageUnits * STORAGE_VALUE_UF)
  );

  // Rango Mínimo (-4% para venta rápida / liquidación)
  const suggestedMinPriceUF = Math.round(suggestedAvgPriceUF * 0.96);
  // Rango Óptimo de Salida a Portales (+3% para margen de negociación del 3%)
  const suggestedMaxPriceUF = Math.round(suggestedAvgPriceUF * 1.03);

  // Comparación contra lo que pide el dueño
  const ownerPrice = subject.clientRequestedPriceUF || suggestedAvgPriceUF;
  const priceDifferencePct = suggestedAvgPriceUF > 0 
    ? ((ownerPrice - suggestedAvgPriceUF) / suggestedAvgPriceUF) * 100 
    : 0;

  const formatCLP = (valUF: number) => {
    const totalCLP = valUF * ufValue;
    return new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 }).format(totalCLP);
  };

  const handleAddComparable = () => {
    const newComp: ComparableProperty = {
      id: `c_${Date.now()}`,
      source: 'Portal Inmobiliario',
      address: `Propiedad Testigo #${comparables.length + 1}`,
      portalUrlOrFolio: 'Publicación de Referencia',
      askingPriceUF: Math.round(suggestedAvgPriceUF || 6000),
      usefulM2: subject.usefulM2,
      terraceM2: subject.terraceM2,
      bedrooms: subject.bedrooms,
      bathrooms: subject.bathrooms,
      parkings: subject.parkings,
      storageUnits: subject.storageUnits,
      floorNumber: subject.floorNumber,
      orientation: subject.orientation,
      ageYears: subject.ageYears,
      condition: subject.condition,
      factorNegotiation: 0.95,
      factorAge: 1.0,
      factorCondition: 1.0,
      factorFloorOrientation: 1.0
    };
    setComparables([...comparables, newComp]);
  };

  const handleRemoveComparable = (id: string) => {
    if (comparables.length <= 1) return;
    setComparables(comparables.filter(c => c.id !== id));
  };

  const handleUpdateComp = (id: string, field: keyof ComparableProperty, value: any) => {
    setComparables(comparables.map(c => c.id === id ? { ...c, [field]: value } : c));
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8 print:p-0 print:m-0">
      
      {/* Header Banner ACM */}
      <div className="bg-gradient-to-r from-indigo-950/70 via-slate-900 to-purple-950/50 border border-indigo-500/30 rounded-2xl p-5 sm:p-6 shadow-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-bold uppercase">
              <BarChart3 className="w-3.5 h-3.5" />
              Tasación Comercial & Captación Exclusiva
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              ACM: Análisis Comparativo de Mercado Homogeneizado
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
              Compara propiedades testigo de la zona, aplica <strong>factores de ajuste técnico</strong> (antigüedad, estado, orientación y margen de negociación) y fundamenta el precio real de captación ante el propietario.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0 print:hidden">
            <button
              onClick={handlePrint}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs flex items-center gap-2 shadow-md shadow-amber-500/20 active:scale-95 transition-all"
            >
              <Printer className="w-4 h-4" />
              <span>Imprimir Dossier de Tasación</span>
            </button>
          </div>
        </div>
      </div>

      {/* Grid Principal: Propiedad a Captar (Sujeto) + Rango de Tasación Sugerido */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        
        {/* Columna Izquierda: Ficha de la Propiedad Evaluada (Inmueble Sujeto) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-sm text-white flex items-center gap-2">
                <Building2 className="w-4 h-4 text-indigo-400" />
                1. Propiedad Evaluada (Inmueble Sujeto)
              </h3>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/30">
                {subject.propertyType}
              </span>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Dirección del Inmueble</label>
                <input
                  type="text"
                  value={subject.address}
                  onChange={(e) => setSubject({ ...subject, address: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-medium text-xs focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Comuna / Sector</label>
                  <input
                    type="text"
                    value={subject.comuna}
                    onChange={(e) => setSubject({ ...subject, comuna: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white text-xs focus:border-indigo-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Nombre Propietario / Cliente</label>
                  <input
                    type="text"
                    value={subject.clientOwnerName}
                    onChange={(e) => setSubject({ ...subject, clientOwnerName: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white text-xs focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Superficies */}
              <div className="grid grid-cols-3 gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800">
                <div>
                  <label className="text-[10px] text-slate-400 block">Sup. Útil (m²)</label>
                  <input
                    type="number"
                    value={subject.usefulM2}
                    onChange={(e) => setSubject({ ...subject, usefulM2: Number(e.target.value) })}
                    className="w-full bg-transparent text-white font-mono font-bold text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 block">Terraza (m²)</label>
                  <input
                    type="number"
                    value={subject.terraceM2}
                    onChange={(e) => setSubject({ ...subject, terraceM2: Number(e.target.value) })}
                    className="w-full bg-transparent text-white font-mono font-bold text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-indigo-400 block font-semibold">Sup. Ponderada</label>
                  <span className="font-mono font-bold text-indigo-300 text-sm block">
                    {subjectWeightedArea} m²
                  </span>
                  <span className="text-[9px] text-slate-500 block">(Útil + 50% terr.)</span>
                </div>
              </div>

              {/* Habitaciones y Accesorios */}
              <div className="grid grid-cols-4 gap-2 text-center">
                <div className="bg-slate-950 p-2 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Dorm.</span>
                  <input
                    type="number"
                    value={subject.bedrooms}
                    onChange={(e) => setSubject({ ...subject, bedrooms: Number(e.target.value) })}
                    className="w-full bg-transparent text-center text-white font-mono font-bold text-xs"
                  />
                </div>
                <div className="bg-slate-950 p-2 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Baños</span>
                  <input
                    type="number"
                    value={subject.bathrooms}
                    onChange={(e) => setSubject({ ...subject, bathrooms: Number(e.target.value) })}
                    className="w-full bg-transparent text-center text-white font-mono font-bold text-xs"
                  />
                </div>
                <div className="bg-slate-950 p-2 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Estac.</span>
                  <input
                    type="number"
                    value={subject.parkings}
                    onChange={(e) => setSubject({ ...subject, parkings: Number(e.target.value) })}
                    className="w-full bg-transparent text-center text-amber-400 font-mono font-bold text-xs"
                  />
                </div>
                <div className="bg-slate-950 p-2 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Bodegas</span>
                  <input
                    type="number"
                    value={subject.storageUnits}
                    onChange={(e) => setSubject({ ...subject, storageUnits: Number(e.target.value) })}
                    className="w-full bg-transparent text-center text-white font-mono font-bold text-xs"
                  />
                </div>
              </div>

              {/* Atributos Cualitativos */}
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="text-[10px] text-slate-400 block mb-1">Piso / Nivel</label>
                  <input
                    type="number"
                    value={subject.floorNumber}
                    onChange={(e) => setSubject({ ...subject, floorNumber: Number(e.target.value) })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-1.5 text-white font-mono text-xs"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 block mb-1">Orientación</label>
                  <select
                    value={subject.orientation}
                    onChange={(e: any) => setSubject({ ...subject, orientation: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-2 py-1.5 text-white text-xs"
                  >
                    <option value="Nor-Oriente">Nor-Oriente</option>
                    <option value="Nor-Poniente">Nor-Poniente</option>
                    <option value="Sur-Oriente">Sur-Oriente</option>
                    <option value="Sur-Poniente">Sur-Poniente</option>
                    <option value="Oriente">Oriente</option>
                    <option value="Poniente">Poniente</option>
                    <option value="Norte">Norte</option>
                    <option value="Sur">Sur</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 block mb-1">Antigüedad</label>
                  <input
                    type="number"
                    value={subject.ageYears}
                    onChange={(e) => setSubject({ ...subject, ageYears: Number(e.target.value) })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-1.5 text-white font-mono text-xs"
                  />
                </div>
              </div>

              {/* Estado de Conservación */}
              <div>
                <label className="text-[10px] text-slate-400 block mb-1">Estado de Conservación</label>
                <select
                  value={subject.condition}
                  onChange={(e: any) => setSubject({ ...subject, condition: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white text-xs"
                >
                  <option value="Excelente / Remodelado">Excelente / Remodelado</option>
                  <option value="Bueno">Bueno (Estándar habitual)</option>
                  <option value="Regular / Requiere mejoras">Regular / Requiere mejoras cosméticas</option>
                  <option value="A reparar">A reparar / Deteriorado</option>
                </select>
              </div>

              {/* Pretensión del Propietario */}
              <div className="pt-2 border-t border-slate-800">
                <label className="text-xs text-amber-300 font-bold block mb-1">
                  Precio Pretendido por el Propietario (UF)
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={subject.clientRequestedPriceUF || ''}
                    onChange={(e) => setSubject({ ...subject, clientRequestedPriceUF: Number(e.target.value) })}
                    placeholder="Ej: 6900"
                    className="w-full bg-slate-950 border border-amber-500/50 rounded-xl px-3 py-2 text-amber-400 font-mono font-bold text-sm focus:border-amber-400 focus:outline-none"
                  />
                  <div className="bg-slate-950 px-3 py-2 rounded-xl border border-slate-800 text-xs text-slate-400 font-mono flex items-center whitespace-nowrap">
                    UF {subject.clientRequestedPriceUF ? formatCLP(subject.clientRequestedPriceUF) : '$0'}
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Variables de Entorno del Dossier */}
          <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-4 space-y-3 shadow-xl text-xs print:hidden">
            <h4 className="font-bold text-slate-300 flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-indigo-400" />
              Parámetros de Emisión del Informe
            </h4>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] text-slate-400 block mb-1">Valor UF de Referencia ($)</label>
                <input
                  type="number"
                  value={ufValue}
                  onChange={(e) => setUfValue(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-1.5 text-white font-mono text-xs"
                />
              </div>
              <div>
                <label className="text-[10px] text-slate-400 block mb-1">Corredor / Oficina Emisora</label>
                <input
                  type="text"
                  value={brokerName}
                  onChange={(e) => setBrokerName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-1.5 text-white text-xs"
                />
              </div>
            </div>
            <div>
              <label className="text-[10px] text-slate-400 block mb-1">Comentarios y Recomendación Estratégica</label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2 text-slate-300 text-xs focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Columna Derecha: RESULTADOS DEL ACM & DICTAMEN DE PRECIO */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Card Principal: Rango de Valor Sugerido */}
          <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/60 rounded-2xl border-2 border-indigo-500/40 p-5 sm:p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <span className="text-xs uppercase font-bold tracking-wider text-indigo-400 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                Dictamen de Tasación Comercial
              </span>
              <span className="text-xs text-slate-400">
                Basado en {validComparables.length} testigos analizados
              </span>
            </div>

            {/* Tres Cajas de Rango */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              
              {/* Rango Mínimo / Venta Rápida */}
              <div className="bg-slate-950/90 p-3.5 rounded-xl border border-slate-800 text-center space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  1. Liquidación / Rápida
                </span>
                <span className="text-lg sm:text-xl font-black text-slate-200 font-mono block">
                  {suggestedMinPriceUF.toLocaleString('es-CL')} UF
                </span>
                <span className="text-[10px] text-slate-500 block font-mono">
                  {formatCLP(suggestedMinPriceUF)}
                </span>
                <span className="text-[9px] text-slate-400 block pt-1">
                  Plazo est.: &lt;30 días
                </span>
              </div>

              {/* Rango Medio / Valor de Mercado Real (Recomendado) */}
              <div className="bg-indigo-950/40 p-3.5 rounded-xl border-2 border-indigo-500 text-center space-y-1 shadow-lg shadow-indigo-500/10">
                <span className="text-[10px] font-extrabold text-indigo-400 uppercase tracking-wider block">
                  2. Valor Real de Mercado
                </span>
                <span className="text-xl sm:text-2xl font-black text-indigo-300 font-mono block">
                  {suggestedAvgPriceUF.toLocaleString('es-CL')} UF
                </span>
                <span className="text-[10px] text-indigo-200 block font-mono font-bold">
                  {formatCLP(suggestedAvgPriceUF)}
                </span>
                <span className="text-[9px] text-indigo-300 block font-bold pt-1">
                  🎯 Precio Objetivo
                </span>
              </div>

              {/* Rango Máximo / Publicación en Portales */}
              <div className="bg-slate-950/90 p-3.5 rounded-xl border border-slate-800 text-center space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  3. Salida a Portales
                </span>
                <span className="text-lg sm:text-xl font-black text-amber-400 font-mono block">
                  {suggestedMaxPriceUF.toLocaleString('es-CL')} UF
                </span>
                <span className="text-[10px] text-slate-500 block font-mono">
                  {formatCLP(suggestedMaxPriceUF)}
                </span>
                <span className="text-[9px] text-slate-400 block pt-1">
                  Incluye margen negoc. (~3%)
                </span>
              </div>

            </div>

            {/* Métrica de Valor por m² Homogeneizado */}
            <div className="grid grid-cols-2 gap-3 pt-1 text-xs">
              <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-slate-400 text-[11px] block">Valor m² Homogeneizado Promedio:</span>
                <span className="text-sm sm:text-base font-bold text-indigo-300 font-mono">
                  {avgHomogenizedUfPerM2.toFixed(2)} UF/m² pond.
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-slate-400 text-[11px] block">Rango de Dispersión Testigos:</span>
                <span className="text-sm sm:text-base font-bold text-slate-200 font-mono">
                  {minUfPerM2.toFixed(1)} - {maxUfPerM2.toFixed(1)} UF/m²
                </span>
              </div>
            </div>

            {/* Diagnóstico vs. Pretensión del Dueño */}
            {subject.clientRequestedPriceUF && (
              <div className={`p-3.5 rounded-xl border text-xs flex items-start gap-2.5 ${
                Math.abs(priceDifferencePct) <= 4
                  ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300'
                  : priceDifferencePct > 4
                  ? 'bg-rose-950/40 border-rose-500/40 text-rose-300'
                  : 'bg-amber-950/40 border-amber-500/40 text-amber-300'
              }`}>
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <strong className="block font-bold">
                    {Math.abs(priceDifferencePct) <= 4
                      ? `✅ Precio del Propietario Alineado con el Mercado (${priceDifferencePct > 0 ? '+' : ''}${priceDifferencePct.toFixed(1)}%)`
                      : priceDifferencePct > 4
                      ? `⚠️ Propiedad Sobrevalorada en un +${priceDifferencePct.toFixed(1)}% (+${(ownerPrice - suggestedAvgPriceUF).toLocaleString('es-CL')} UF)`
                      : `💡 Propiedad Subvalorada en un ${priceDifferencePct.toFixed(1)}% (${(ownerPrice - suggestedAvgPriceUF).toLocaleString('es-CL')} UF)`}
                  </strong>
                  <p className="text-[11px] opacity-90 leading-tight">
                    {priceDifferencePct > 4
                      ? 'Recomendación de Captación: Si se publica al precio que pide el cliente, la propiedad permanecerá estancada y "quemará" su periodo de novedad en los portales. Usa este informe para fundamentar la captación en el valor real de mercado.'
                      : 'El valor fijado se encuentra dentro del rango de absorción comercial del sector.'}
                  </p>
                </div>
              </div>
            )}

          </div>

          {/* Tabla de Propiedades Testigo Homogeneizadas */}
          <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="font-bold text-sm text-white flex items-center gap-2">
                  <FileText className="w-4 h-4 text-purple-400" />
                  2. Matriz de Propiedades Comparables (Testigos)
                </h3>
                <span className="text-[11px] text-slate-400">
                  Propiedades en oferta activa y ventas cerradas en el sector
                </span>
              </div>
              
              <button
                onClick={handleAddComparable}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-indigo-300 border border-indigo-500/30 text-xs font-bold flex items-center gap-1.5 transition-all print:hidden"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Agregar Testigo</span>
              </button>
            </div>

            <div className="space-y-3">
              {evaluatedComparables.map((comp, idx) => (
                <div 
                  key={comp.id}
                  className="bg-slate-950 rounded-xl border border-slate-800 p-3.5 space-y-3 relative group"
                >
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-300 font-bold flex items-center justify-center text-[10px]">
                        #{idx + 1}
                      </span>
                      <span className="font-bold text-white truncate max-w-[200px] sm:max-w-[300px]">
                        {comp.address}
                      </span>
                      <span className={`text-[9px] px-2 py-0.5 rounded-full font-semibold ${
                        comp.source === 'Transacción Real CBR' || comp.source === 'Venta Cerrada Oficina'
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                          : 'bg-blue-500/10 text-blue-400 border border-blue-500/30'
                      }`}>
                        {comp.source}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-amber-400">
                        {comp.askingPriceUF.toLocaleString('es-CL')} UF
                      </span>
                      {comparables.length > 1 && (
                        <button
                          onClick={() => handleRemoveComparable(comp.id)}
                          className="text-slate-500 hover:text-rose-400 p-1 transition-colors print:hidden"
                          title="Eliminar testigo"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Datos del Testigo */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] text-slate-300">
                    <div className="bg-slate-900/80 p-2 rounded-lg border border-slate-800/80">
                      <span className="text-slate-500 text-[10px] block">Superficie:</span>
                      <span className="font-mono font-medium">{comp.usefulM2}m² + {comp.terraceM2}m²t</span>
                      <span className="text-[9px] text-slate-400 block font-mono">({comp.compWeightedArea}m² pond.)</span>
                    </div>
                    <div className="bg-slate-900/80 p-2 rounded-lg border border-slate-800/80">
                      <span className="text-slate-500 text-[10px] block">Programa:</span>
                      <span className="font-medium">{comp.bedrooms}D / {comp.bathrooms}B / {comp.parkings}E</span>
                    </div>
                    <div className="bg-slate-900/80 p-2 rounded-lg border border-slate-800/80">
                      <span className="text-slate-500 text-[10px] block">Piso & Orientación:</span>
                      <span className="font-medium">Piso {comp.floorNumber} ({comp.orientation})</span>
                    </div>
                    <div className="bg-slate-900/80 p-2 rounded-lg border border-slate-800/80">
                      <span className="text-slate-500 text-[10px] block">Antigüedad & Estado:</span>
                      <span className="font-medium">{comp.ageYears} años · {comp.condition.split('/')[0]}</span>
                    </div>
                  </div>

                  {/* Factores de Homogeneización y Resultado */}
                  <div className="bg-slate-900/40 p-2.5 rounded-lg border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px]">
                    <div className="flex items-center gap-3 text-slate-400 text-[10px] flex-wrap">
                      <span>Negoc: <strong className="text-slate-200 font-mono">{(comp.factorNegotiation).toFixed(2)}</strong></span>
                      <span>Edad: <strong className="text-slate-200 font-mono">{(comp.factorAge).toFixed(2)}</strong></span>
                      <span>Estado: <strong className="text-slate-200 font-mono">{(comp.factorCondition).toFixed(2)}</strong></span>
                      <span>Piso/Orient: <strong className="text-slate-200 font-mono">{(comp.factorFloorOrientation).toFixed(2)}</strong></span>
                      <span>Factor Global: <strong className="text-indigo-400 font-mono">x{(comp.combinedFactor).toFixed(2)}</strong></span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-slate-400 text-[10px]">UF/m² Homogeneizado:</span>
                      <span className="font-mono font-bold text-indigo-300 text-xs">
                        {comp.homogenizedUfPerM2.toFixed(1)} UF/m²
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Footer Membrete para Impresión */}
      <div className="border-t border-slate-800 pt-4 text-xs text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Building2 className="w-4 h-4 text-amber-400" />
          <span>Informe Emitido por: <strong className="text-white">{brokerName}</strong></span>
        </div>
        <span className="text-[11px] text-slate-500">
          Metodología de Homogeneización de Tasación Inmobiliaria (Norma NCh 2728 / Estándares Internacionales IVS)
        </span>
      </div>

    </div>
  );
};

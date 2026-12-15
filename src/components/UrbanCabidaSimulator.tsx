import React, { useState, useEffect } from 'react';
import { DEFAULT_UF_VALUE } from '../services/economicIndicators';
import { 
  Building, 
  Layers, 
  Ruler, 
  Car, 
  DollarSign, 
  CheckCircle2, 
  AlertTriangle, 
  Printer, 
  TrendingUp, 
  FileText, 
  Compass, 
  HelpCircle,
  BarChart3,
  MapPin,
  Sparkles
} from 'lucide-react';

interface ZonePreset {
  name: string;
  comuna: string;
  zoneCode: string;
  description: string;
  lotMin: number;
  coefConst: number;
  coefOcup: number;
  maxHeight: number; // metros
  maxFloors: number;
  densityHabHa: number;
  antejardin: number;
  parkingRatio: number; // 1 cada X m2 útiles
  avgSalePriceUfM2: number;
}

const PRESET_ZONES: ZonePreset[] = [
  {
    name: 'Providencia - Zona Mixta Alta Densidad',
    comuna: 'Providencia',
    zoneCode: 'UpR / Em1',
    description: 'Eje estructurante con alta demanda habitacional y equipamiento comercial.',
    lotMin: 800,
    coefConst: 4.5,
    coefOcup: 0.50,
    maxHeight: 28,
    maxFloors: 10,
    densityHabHa: 1200,
    antejardin: 5,
    parkingRatio: 60,
    avgSalePriceUfM2: 95
  },
  {
    name: 'Ñuñoa - Zona Residencial Media Densidad',
    comuna: 'Ñuñoa',
    zoneCode: 'Z-2B / R2',
    description: 'Sector residencial consolidado próximo a líneas de Metro, ideal edificios boutique.',
    lotMin: 600,
    coefConst: 3.2,
    coefOcup: 0.45,
    maxHeight: 18,
    maxFloors: 6,
    densityHabHa: 800,
    antejardin: 4,
    parkingRatio: 70,
    avgSalePriceUfM2: 82
  },
  {
    name: 'Santiago Centro - Renovación Urbana',
    comuna: 'Santiago',
    zoneCode: 'Z-1 / Eje Céntrico',
    description: 'Alta constructibilidad para renta residencial y unidades pequeñas (1D / 2D).',
    lotMin: 500,
    coefConst: 5.0,
    coefOcup: 0.60,
    maxHeight: 32,
    maxFloors: 12,
    densityHabHa: 1500,
    antejardin: 3,
    parkingRatio: 80,
    avgSalePriceUfM2: 74
  },
  {
    name: 'Las Condes / Vitacura - Residencial Exclusivo',
    comuna: 'Las Condes',
    zoneCode: 'U-Em3 / Res-Alta',
    description: 'Grandes departamentos familiares con alta exigencia de estacionamientos y áreas verdes.',
    lotMin: 1200,
    coefConst: 2.8,
    coefOcup: 0.40,
    maxHeight: 24,
    maxFloors: 8,
    densityHabHa: 600,
    antejardin: 5,
    parkingRatio: 50,
    avgSalePriceUfM2: 110
  },
  {
    name: 'Viña del Mar / Concón - Costa Residencial',
    comuna: 'Viña del Mar',
    zoneCode: 'V-3 / Costa',
    description: 'Edificación con vista despejada y segunda vivienda / inversión turística.',
    lotMin: 700,
    coefConst: 3.0,
    coefOcup: 0.50,
    maxHeight: 21,
    maxFloors: 7,
    densityHabHa: 750,
    antejardin: 5,
    parkingRatio: 65,
    avgSalePriceUfM2: 85
  }
];

interface UrbanCabidaSimulatorProps {
  initialUfValue?: number;
}

export const UrbanCabidaSimulator: React.FC<UrbanCabidaSimulatorProps> = ({ initialUfValue = DEFAULT_UF_VALUE }) => {
  // --- Parámetros de Entrada ---
  const [selectedPresetIndex, setSelectedPresetIndex] = useState<number>(0);
  const [lotArea, setLotArea] = useState<number>(1000); // m²
  const [lotFront, setLotFront] = useState<number>(20); // m
  const [lotDepth, setLotDepth] = useState<number>(50); // m
  const [landPriceUF, setLandPriceUF] = useState<number>(28000); // UF
  const [ufValue, setUfValue] = useState<number>(initialUfValue); // $ CLP

  useEffect(() => {
    if (initialUfValue) {
      setUfValue(initialUfValue);
    }
  }, [initialUfValue]);

  // Parámetros CIP Normativos
  const [coefConstructibilidad, setCoefConstructibilidad] = useState<number>(4.5);
  const [coefOcupacion, setCoefOcupacion] = useState<number>(0.50);
  const [maxHeightFloors, setMaxHeightFloors] = useState<number>(10);
  const [antejardin, setAntejardin] = useState<number>(5);
  const [distanciamiento, setDistanciamiento] = useState<number>(4);
  const [parkingRatioM2, setParkingRatioM2] = useState<number>(60);
  const [avgSalePriceUf, setAvgSalePriceUf] = useState<number>(95);
  const [buildCostUfM2, setBuildCostUfM2] = useState<number>(32); // Costo construcción UF/m2

  // Mix de Departamentos Estimado
  const [pct1D, setPct1D] = useState<number>(40); // 40% de 38 m²
  const [pct2D, setPct2D] = useState<number>(45); // 45% de 56 m²
  const [pct3D, setPct3D] = useState<number>(15); // 15% de 78 m²

  // Aplicar Preset
  const handleApplyPreset = (index: number) => {
    setSelectedPresetIndex(index);
    const p = PRESET_ZONES[index];
    setCoefConstructibilidad(p.coefConst);
    setCoefOcupacion(p.coefOcup);
    setMaxHeightFloors(p.maxFloors);
    setAntejardin(p.antejardin);
    setParkingRatioM2(p.parkingRatio);
    setAvgSalePriceUf(p.avgSalePriceUfM2);
  };

  // --- CÁLCULOS URBANÍSTICOS (OGUC) ---
  // 1. Superficies
  const maxBuildableM2 = lotArea * coefConstructibilidad; // Total m² útiles sobre rasante
  const groundFootprintM2 = lotArea * coefOcupacion; // Huella 1er piso
  const freeLotAreaM2 = Math.max(0, lotArea - groundFootprintM2);
  const estimatedFloors = Math.min(
    maxHeightFloors, 
    Math.ceil(maxBuildableM2 / (groundFootprintM2 > 0 ? groundFootprintM2 : 1))
  );

  // 2. Pérdida por circulaciones / muros comunes (~15% según estándar OGUC)
  const netSellableM2 = maxBuildableM2 * 0.85;

  // 3. Unidades Habitacionales Proyectadas
  const avgUnitM2 = (pct1D * 38 + pct2D * 56 + pct3D * 78) / 100;
  const totalUnits = avgUnitM2 > 0 ? Math.floor(netSellableM2 / avgUnitM2) : 0;
  const units1D = Math.round(totalUnits * (pct1D / 100));
  const units2D = Math.round(totalUnits * (pct2D / 100));
  const units3D = Math.max(0, totalUnits - units1D - units2D);

  // 4. Estacionamientos (OGUC Art. 2.4.1)
  const reqResidentParking = parkingRatioM2 > 0 ? Math.ceil(netSellableM2 / parkingRatioM2) : 0;
  const reqVisitorParking = Math.ceil(reqResidentParking * 0.15); // 15% visitas
  const totalParking = reqResidentParking + reqVisitorParking;
  const reqBicycleParking = Math.ceil(totalParking * 0.5); // OGUC Art. 2.4.1 bis
  const estimatedSubterraneanLevels = Math.ceil((totalParking * 28) / (lotArea * 0.8 || 1)); // 28 m² por auto en subterráneo

  // 5. Aporte al Espacio Público (Ley 20.958 - Mitigación Urbana)
  // Tasa referencial ~2.5% a 4.0% del avalúo fiscal proporcional
  const estimatedPublicContributionUF = Math.round(maxBuildableM2 * 0.45);

  // --- CÁLCULOS FINANCIEROS & REPERCUSIÓN DE SUELO ---
  const landPriceCLP = landPriceUF * ufValue;
  const landPricePerLotM2UF = lotArea > 0 ? (landPriceUF / lotArea) : 0;
  const landIncidencePerSellableM2UF = netSellableM2 > 0 ? (landPriceUF / netSellableM2) : 0;
  const landIncidencePct = avgSalePriceUf > 0 ? (landIncidencePerSellableM2UF / avgSalePriceUf) * 100 : 0;

  // Facturación Inmobiliaria Estimada
  const totalSalesRevenueUF = netSellableM2 * avgSalePriceUf + totalParking * 380; // 380 UF aprox por estacionamiento
  const totalConstructionCostUF = maxBuildableM2 * buildCostUfM2 + (totalParking * 28) * (buildCostUfM2 * 0.7);
  const grossMarginUF = totalSalesRevenueUF - totalConstructionCostUF - landPriceUF;
  const grossMarginPct = totalSalesRevenueUF > 0 ? (grossMarginUF / totalSalesRevenueUF) * 100 : 0;

  const formatCLP = (val: number) => {
    return new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 }).format(val);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8 print:p-0">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-teal-950/60 via-slate-900 to-cyan-950/40 border border-teal-500/30 rounded-2xl p-5 sm:p-6 shadow-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-400 text-xs font-bold uppercase">
              <Compass className="w-3.5 h-3.5" />
              Urbanismo, OGUC & Factibilidad DOM
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Simulador de Estudio de Cabida y Factibilidad CIP
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
              Modela la constructibilidad máxima, huella en 1er piso, número de pisos, mix de departamentos y calcula la <strong>incidencia del suelo (UF/m² vendible)</strong> para presentar a constructoras e inmobiliarias.
            </p>
          </div>

          <button
            onClick={handlePrint}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-teal-300 border border-teal-500/30 text-xs font-bold flex items-center gap-2 shrink-0 transition-all active:scale-95 shadow-md print:hidden"
          >
            <Printer className="w-4 h-4" />
            <span>Imprimir Ficha de Cabida</span>
          </button>
        </div>
      </div>

      {/* Selector de Presets de Zonas Urbanas */}
      <div className="space-y-3 print:hidden">
        <label className="text-xs font-bold text-slate-300 flex items-center gap-2">
          <MapPin className="w-3.5 h-3.5 text-amber-400" />
          Plantillas de Normativa Comunal de Referencia (Planes Reguladores Comunales - PRC):
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
          {PRESET_ZONES.map((p, idx) => (
            <button
              key={idx}
              onClick={() => handleApplyPreset(idx)}
              className={`p-3 rounded-xl border text-left text-xs transition-all ${
                selectedPresetIndex === idx
                  ? 'bg-teal-600/20 border-teal-500 text-white shadow-md shadow-teal-500/10 ring-1 ring-teal-500'
                  : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <span className="font-bold block text-teal-300 truncate">{p.comuna}</span>
              <span className="text-[10px] text-slate-400 block font-mono">{p.zoneCode}</span>
              <div className="flex justify-between items-center mt-2 text-[10px] text-slate-300">
                <span>Const: <strong>{p.coefConst}</strong></span>
                <span>Pisos: <strong>{p.maxFloors}</strong></span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Grid Principal: Parámetros del Terreno + Parámetros CIP */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        
        {/* Columna Izquierda: Entradas de Datos */}
        <div className="lg:col-span-6 space-y-6">
          
          {/* Bloque 1: Dimensiones y Valor del Terreno */}
          <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-5 space-y-4 shadow-xl">
            <h3 className="font-bold text-sm text-white flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="flex items-center gap-2">
                <Ruler className="w-4 h-4 text-teal-400" />
                1. Datos Físicos y Comerciales del Paño
              </span>
              <span className="text-[11px] text-teal-400 font-mono">
                {lotArea > 0 ? (landPriceUF / lotArea).toFixed(1) : 0} UF/m² suelo
              </span>
            </h3>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Superficie Terreno (m²)</label>
                <input
                  type="number"
                  value={lotArea}
                  onChange={(e) => setLotArea(Math.max(1, Number(e.target.value)))}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono text-sm focus:border-teal-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">Frente Predial (m)</label>
                <input
                  type="number"
                  value={lotFront}
                  onChange={(e) => setLotFront(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono text-sm focus:border-teal-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">Fondo Predial (m)</label>
                <input
                  type="number"
                  value={lotDepth}
                  onChange={(e) => setLotDepth(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono text-sm focus:border-teal-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Precio Solicitado Terreno (UF)</label>
                <input
                  type="number"
                  value={landPriceUF}
                  onChange={(e) => setLandPriceUF(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-amber-400 font-mono font-bold text-sm focus:border-teal-500 focus:outline-none"
                />
                <span className="text-[10px] text-slate-500 block mt-0.5">{formatCLP(landPriceCLP)}</span>
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">Valor UF de Referencia ($)</label>
                <input
                  type="number"
                  value={ufValue}
                  onChange={(e) => setUfValue(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono text-sm focus:border-teal-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Bloque 2: Normativa del CIP (Certificado de Informaciones Previas) */}
          <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-5 space-y-4 shadow-xl">
            <h3 className="font-bold text-sm text-white flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-cyan-400" />
                2. Parámetros del Certificado de Inf. Previas (CIP)
              </span>
              <span className="text-[10px] px-2 py-0.5 bg-cyan-500/10 text-cyan-400 rounded-full border border-cyan-500/30">
                Art. 116 LGUC
              </span>
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Coef. Constructibilidad</label>
                <input
                  type="number"
                  step="0.1"
                  value={coefConstructibilidad}
                  onChange={(e) => setCoefConstructibilidad(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono text-sm focus:border-teal-500 focus:outline-none"
                />
                <span className="text-[10px] text-slate-500">Ej: 3.5 a 5.0</span>
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">Coef. Ocupación Suelo</label>
                <input
                  type="number"
                  step="0.05"
                  value={coefOcupacion}
                  onChange={(e) => setCoefOcupacion(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono text-sm focus:border-teal-500 focus:outline-none"
                />
                <span className="text-[10px] text-slate-500">{(coefOcupacion * 100).toFixed(0)}% del terreno</span>
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">Altura Máx (Pisos)</label>
                <input
                  type="number"
                  value={maxHeightFloors}
                  onChange={(e) => setMaxHeightFloors(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono text-sm focus:border-teal-500 focus:outline-none"
                />
                <span className="text-[10px] text-slate-500">~{(maxHeightFloors * 2.8).toFixed(1)}m rasante</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Antejardín (m)</label>
                <input
                  type="number"
                  value={antejardin}
                  onChange={(e) => setAntejardin(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono text-sm focus:border-teal-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">Distanciamiento (m)</label>
                <input
                  type="number"
                  value={distanciamiento}
                  onChange={(e) => setDistanciamiento(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono text-sm focus:border-teal-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">Ratio Estac. (1 c/ X m²)</label>
                <input
                  type="number"
                  value={parkingRatioM2}
                  onChange={(e) => setParkingRatioM2(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono text-sm focus:border-teal-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Bloque 3: Supuestos Económicos & Mix Habitacional */}
          <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-5 space-y-4 shadow-xl">
            <h3 className="font-bold text-sm text-white flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-emerald-400" />
                3. Precios de Venta de Mercado y Mix Inmobiliario
              </span>
            </h3>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Precio Venta Promedio (UF/m²)</label>
                <input
                  type="number"
                  value={avgSalePriceUf}
                  onChange={(e) => setAvgSalePriceUf(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-emerald-400 font-mono font-bold text-sm focus:border-teal-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">Costo Construcción (UF/m²)</label>
                <input
                  type="number"
                  value={buildCostUfM2}
                  onChange={(e) => setBuildCostUfM2(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono text-sm focus:border-teal-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <label className="text-xs text-slate-400 block">Distribución Tipologías (%):</label>
              <div className="grid grid-cols-3 gap-2">
                <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">1D1B (38m²)</span>
                  <input
                    type="number"
                    value={pct1D}
                    onChange={(e) => setPct1D(Number(e.target.value))}
                    className="w-full bg-transparent text-white font-mono font-bold text-xs"
                  />
                  <span className="text-[9px] text-slate-500">% mix</span>
                </div>
                <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">2D2B (56m²)</span>
                  <input
                    type="number"
                    value={pct2D}
                    onChange={(e) => setPct2D(Number(e.target.value))}
                    className="w-full bg-transparent text-white font-mono font-bold text-xs"
                  />
                  <span className="text-[9px] text-slate-500">% mix</span>
                </div>
                <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">3D2B (78m²)</span>
                  <input
                    type="number"
                    value={pct3D}
                    onChange={(e) => setPct3D(Number(e.target.value))}
                    className="w-full bg-transparent text-white font-mono font-bold text-xs"
                  />
                  <span className="text-[9px] text-slate-500">% mix</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Columna Derecha: RESULTADOS & ESTUDIO DE CABIDA */}
        <div className="lg:col-span-6 space-y-6">
          
          {/* Card Principal: Repercusión del Suelo (Key Metric para Inversionistas) */}
          <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-teal-950/60 rounded-2xl border-2 border-teal-500/40 p-5 sm:p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <span className="text-xs uppercase font-bold tracking-wider text-teal-400 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                Métrica Decisoria Inmobiliaria
              </span>
              <span className="text-xs text-slate-400">Indicador Clave</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-950/90 p-4 rounded-xl border border-teal-500/30">
                <span className="text-[11px] text-slate-400 block">Incidencia / Repercusión Suelo:</span>
                <span className="text-2xl sm:text-3xl font-black text-teal-300 font-mono">
                  {landIncidencePerSellableM2UF.toFixed(1)} <span className="text-sm font-sans text-teal-400">UF/m² útil</span>
                </span>
                <span className="text-[10px] text-slate-400 block mt-1">
                  Representa el <strong>{landIncidencePct.toFixed(1)}%</strong> del precio de venta
                </span>
              </div>

              <div className="bg-slate-950/90 p-4 rounded-xl border border-amber-500/30">
                <span className="text-[11px] text-slate-400 block">Margen Bruto del Proyecto:</span>
                <span className="text-2xl sm:text-3xl font-black text-amber-400 font-mono">
                  {grossMarginPct.toFixed(1)}%
                </span>
                <span className="text-[10px] text-slate-400 block mt-1 font-mono">
                  +{Math.round(grossMarginUF).toLocaleString('es-CL')} UF utilidad
                </span>
              </div>
            </div>

            {/* Diagnóstico de Viabilidad de Compra */}
            <div className={`p-3.5 rounded-xl border text-xs flex items-start gap-2.5 ${
              landIncidencePct <= 18
                ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300'
                : landIncidencePct <= 23
                ? 'bg-amber-950/40 border-amber-500/40 text-amber-300'
                : 'bg-rose-950/40 border-rose-500/40 text-rose-300'
            }`}>
              {landIncidencePct <= 18 ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400 mt-0.5" />
              ) : (
                <AlertTriangle className="w-4 h-4 shrink-0 text-amber-400 mt-0.5" />
              )}
              <div>
                <strong className="block font-bold">
                  {landIncidencePct <= 18
                    ? '✅ Paño con Alta Viabilidad Inmobiliaria (<18% de Incidencia)'
                    : landIncidencePct <= 23
                    ? '⚠️ Precio Ajustado (18% - 23% de Incidencia). Requiere optimización de producto.'
                    : '🛑 Suelo Sobredimensionado (>23% de Incidencia). Inviable para la mayoría de fondos.'}
                </strong>
                <p className="text-[11px] mt-0.5 opacity-90 leading-tight">
                  Las inmobiliarias en Chile suelen ofertar hasta un máximo de 15% a 18% del valor de venta final proyectado.
                </p>
              </div>
            </div>
          </div>

          {/* Desglose Cuantitativo de Cabida (OGUC) */}
          <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-5 space-y-4 shadow-xl">
            <h3 className="font-bold text-sm text-white flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyan-400" />
                Resumen de Edificabilidad y Unidades
              </span>
              <span className="text-xs font-mono text-cyan-400 font-bold">
                {totalUnits} Unidades Proyectadas
              </span>
            </h3>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between py-1.5 border-b border-slate-800">
                <span className="text-slate-400">Superficie Total Construible (Constructibilidad):</span>
                <span className="font-mono font-bold text-white">{Math.round(maxBuildableM2).toLocaleString('es-CL')} m²</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-800">
                <span className="text-slate-400">Superficie Útil Vendible Estimada (85% neto):</span>
                <span className="font-mono font-bold text-teal-300">{Math.round(netSellableM2).toLocaleString('es-CL')} m²</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-800">
                <span className="text-slate-400">Huella Máxima en 1er Piso (Ocupación):</span>
                <span className="font-mono text-white">{Math.round(groundFootprintM2).toLocaleString('es-CL')} m² ({(coefOcupacion*100)}%)</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-800">
                <span className="text-slate-400">Terreno Libre / Áreas Verdes:</span>
                <span className="font-mono text-emerald-400 font-bold">{Math.round(freeLotAreaM2).toLocaleString('es-CL')} m²</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-800">
                <span className="text-slate-400">Pisos Teóricos en Altura:</span>
                <span className="font-mono font-bold text-amber-400">{estimatedFloors} Pisos</span>
              </div>
            </div>

            {/* Desglose del Mix de Departamentos */}
            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2">
              <span className="text-[11px] font-bold text-slate-300 block">Distribución de Departamentos:</span>
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="p-2 bg-slate-900 rounded-lg border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">1D1B</span>
                  <span className="text-sm font-bold text-white font-mono">{units1D}</span>
                  <span className="text-[9px] text-slate-500 block">deptos</span>
                </div>
                <div className="p-2 bg-slate-900 rounded-lg border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">2D2B</span>
                  <span className="text-sm font-bold text-white font-mono">{units2D}</span>
                  <span className="text-[9px] text-slate-500 block">deptos</span>
                </div>
                <div className="p-2 bg-slate-900 rounded-lg border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">3D2B</span>
                  <span className="text-sm font-bold text-white font-mono">{units3D}</span>
                  <span className="text-[9px] text-slate-500 block">deptos</span>
                </div>
              </div>
            </div>

            {/* Exigencia de Estacionamientos & Mitigación */}
            <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800 space-y-2 text-xs">
              <span className="text-[11px] font-bold text-slate-300 flex items-center gap-1.5">
                <Car className="w-3.5 h-3.5 text-blue-400" />
                Exigencias de Estacionamientos & Subterráneos (OGUC):
              </span>
              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="flex justify-between py-1 border-b border-slate-900">
                  <span className="text-slate-400">Autos Residentes + Visitas:</span>
                  <span className="font-mono font-bold text-white">{totalParking} un.</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-900">
                  <span className="text-slate-400">Bicicleteros Exigidos:</span>
                  <span className="font-mono font-bold text-white">{reqBicycleParking} un.</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-400">Niveles de Subterráneo:</span>
                  <span className="font-mono font-bold text-blue-400">{estimatedSubterraneanLevels} pisos (-{estimatedSubterraneanLevels})</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-400">Aporte Ley 20.958 (Esp. Público):</span>
                  <span className="font-mono font-bold text-amber-400">~{estimatedPublicContributionUF} UF</span>
                </div>
              </div>
            </div>

          </div>

          {/* Proyección de Facturación Inmobiliaria */}
          <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-5 space-y-3 shadow-xl">
            <h3 className="font-bold text-sm text-white flex items-center gap-2 border-b border-slate-800 pb-3">
              <BarChart3 className="w-4 h-4 text-emerald-400" />
              Proyección de Flujo de Venta & Costos
            </h3>

            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-slate-400">Facturación Bruta por Departamentos + Parking:</span>
                <span className="font-mono font-bold text-emerald-400">{Math.round(totalSalesRevenueUF).toLocaleString('es-CL')} UF</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-slate-400">Costo Estimado de Obra y Construcción:</span>
                <span className="font-mono text-rose-300">-{Math.round(totalConstructionCostUF).toLocaleString('es-CL')} UF</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-slate-400">Costo de Adquisición de Suelo:</span>
                <span className="font-mono text-amber-400">-{landPriceUF.toLocaleString('es-CL')} UF</span>
              </div>
              <div className="flex justify-between py-2 text-sm font-bold border-t border-slate-700">
                <span className="text-white">Margen Operacional Neto Estimado:</span>
                <span className="font-mono text-emerald-400 text-base">+{Math.round(grossMarginUF).toLocaleString('es-CL')} UF</span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Nota técnica final */}
      <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-400 space-y-1">
        <strong className="text-slate-300 block">📚 Fundamento Normativo del Estudio de Cabida en Chile:</strong>
        <p>
          Este simulador aplica las reglas de la <strong>Ley General de Urbanismo y Construcciones (LGUC)</strong> y la <strong>Ordenanza General (OGUC Art. 2.1.22, Art. 2.4.1 y Art. 2.6.3 sobre rasantes y distanciamientos)</strong>. La superficie final edificable está sujeta al Certificado de Informaciones Previas emitido formalmente por la Dirección de Obras Municipales (DOM) respectiva y a los estudios de mecánica de suelos y mitigación vial (IMIV).
        </p>
      </div>

    </div>
  );
};

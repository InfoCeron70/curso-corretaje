import React, { useState } from 'react';
import { 
  Building2, 
  FileSpreadsheet, 
  Ruler, 
  MapPin, 
  CheckCircle2, 
  AlertCircle, 
  Copy, 
  Check, 
  HelpCircle, 
  Maximize2, 
  Layers, 
  TrendingUp, 
  Calculator,
  Compass,
  FileCheck
} from 'lucide-react';

interface ZonePreset {
  name: string;
  comuna: string;
  zoneCode: string;
  constructibility: number; // Coeficiente de constructibilidad
  groundOccupation: number; // Coeficiente ocupación de suelo (0 a 1)
  maxHeightMeters: number; // Altura máxima en metros o pisos
  maxDensityHabHa: number; // Densidad hab/ha
  minSubdivisionM2: number; // Subdivisión predial mínima
  allowedUses: string[];
}

const ZONE_PRESETS: ZonePreset[] = [
  {
    name: 'Eje Residencial Alta Densidad',
    comuna: 'Ñuñoa',
    zoneCode: 'Z-1A (Eje Irarrázaval)',
    constructibility: 3.5,
    groundOccupation: 0.5,
    maxHeightMeters: 36, // ~12 pisos
    maxDensityHabHa: 1500,
    minSubdivisionM2: 800,
    allowedUses: ['Residencial Mixto', 'Comercio Escala Menor', 'Oficinas']
  },
  {
    name: 'Sector Residencial Exclusivo',
    comuna: 'Las Condes',
    zoneCode: 'U-Ec2 (El Golf / Manquehue)',
    constructibility: 2.8,
    groundOccupation: 0.4,
    maxHeightMeters: 45, // ~15 pisos
    maxDensityHabHa: 900,
    minSubdivisionM2: 1000,
    allowedUses: ['Vivienda Colectiva', 'Equipamiento Clase A']
  },
  {
    name: 'Corredor Comercial & Servicios',
    comuna: 'Providencia',
    zoneCode: 'Up (Urbana Preferente)',
    constructibility: 4.2,
    groundOccupation: 0.6,
    maxHeightMeters: 28, // ~9 pisos
    maxDensityHabHa: 1800,
    minSubdivisionM2: 600,
    allowedUses: ['Vivienda', 'Comercio', 'Salud', 'Educación']
  },
  {
    name: 'Expansión Urbana / Parcelación',
    comuna: 'Colina / Chicureo',
    zoneCode: 'ZEU-3 (Zona Residencial Baja)',
    constructibility: 0.4,
    groundOccupation: 0.2,
    maxHeightMeters: 7.5, // 2 pisos
    maxDensityHabHa: 120,
    minSubdivisionM2: 2500,
    allowedUses: ['Vivienda Unifamiliar', 'Agroturismo']
  }
];

export const UrbanCIPAndDevelopmentLab: React.FC<{ onEarnXP?: (xp: number, action: string) => void }> = ({ onEarnXP }) => {
  const [selectedPreset, setSelectedPreset] = useState<ZonePreset>(ZONE_PRESETS[0]);
  const [landAreaM2, setLandAreaM2] = useState<number>(1200);
  const [landPriceUF, setLandPriceUF] = useState<number>(45000);
  const [expectedSalePriceM2UF, setExpectedSalePriceM2UF] = useState<number>(85); // Estimated sale price per m2 of finished apartment
  const [copied, setCopied] = useState<boolean>(false);

  // Urban calculations
  const maxBuildableM2 = landAreaM2 * selectedPreset.constructibility;
  const maxGroundFootprintM2 = landAreaM2 * selectedPreset.groundOccupation;
  const estimatedSellableM2 = maxBuildableM2 * 0.78; // Standard 78% sellable efficiency (excluding corridors, stairs, shafts)
  const estimatedFloors = Math.min(Math.ceil(maxBuildableM2 / maxGroundFootprintM2), Math.floor(selectedPreset.maxHeightMeters / 3));
  
  // Land Incidency (Incidencia del Suelo)
  const landPricePerM2LandUF = landAreaM2 > 0 ? landPriceUF / landAreaM2 : 0;
  const landIncidencyPerSellableM2UF = estimatedSellableM2 > 0 ? landPriceUF / estimatedSellableM2 : 0;
  const landIncidencyPercentage = expectedSalePriceM2UF > 0 ? (landIncidencyPerSellableM2UF / expectedSalePriceM2UF) * 100 : 0;

  // Max housing units based on density (Densidad hab/ha)
  // Standard in Chile: 1 dwelling ≈ 3 to 4 inhabitants (OGUC)
  const landHectares = landAreaM2 / 10000;
  const maxInhabitants = Math.floor(selectedPreset.maxDensityHabHa * landHectares);
  const maxUnitsAllowed = Math.floor(maxInhabitants / 3.5);

  const handleCopyCIPSummary = () => {
    const text = `
=== INFORME DE CABIDA INMOBILIARIA & NORMAS URBANÍSTICAS (CIP) ===
Predio: ${selectedPreset.comuna} - Zona ${selectedPreset.zoneCode}
• Superficie de Terreno: ${landAreaM2.toLocaleString('es-CL')} m²
• Coeficiente de Constructibilidad: ${selectedPreset.constructibility} (Máx. Construible: ${Math.round(maxBuildableM2).toLocaleString('es-CL')} m²)
• Coeficiente de Ocupación de Suelo: ${selectedPreset.groundOccupation} (Huella: ${Math.round(maxGroundFootprintM2).toLocaleString('es-CL')} m²)
• Superficie Útil Vendible Estimada (78%): ${Math.round(estimatedSellableM2).toLocaleString('es-CL')} m²
• Altura Máxima / Pisos Estimados: ${selectedPreset.maxHeightMeters}m (~${estimatedFloors} pisos)
• Densidad Máxima: ${selectedPreset.maxDensityHabHa} hab/ha (~${maxUnitsAllowed} departamentos)
• Incidencia de Suelo: ${landIncidencyPerSellableM2UF.toFixed(1)} UF/m² útil (${landIncidencyPercentage.toFixed(1)}% del precio de venta final)
==================================================================
    `.trim();

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);

    if (onEarnXP) {
      onEarnXP(80, 'Generó un Estudio de Cabida Inmobiliaria e Incidencia de Suelo');
    }
  };

  return (
    <div className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-cyan-950 to-slate-900 border border-cyan-500/30 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-xs font-bold uppercase tracking-wider">
              <Compass className="w-3.5 h-3.5" />
              Urbanismo & Desarrollo Inmobiliario (OGUC / PRC)
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Laboratorio de Cabida, Terrenos & Certificado CIP
            </h1>
            <p className="text-slate-300 text-sm max-w-3xl leading-relaxed">
              Interpreta Certificados de Informaciones Previas (CIP), calcula la cabida máxima edificable (OGUC), m² vendibles y la Incidencia del Suelo (UF/m²) para negociar paños con inmobiliarias.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 bg-slate-950/60 border border-cyan-500/30 rounded-xl p-3">
            <Ruler className="w-8 h-8 text-cyan-400 shrink-0" />
            <div>
              <div className="text-[11px] text-slate-400 font-bold uppercase">Herramienta Pro</div>
              <div className="text-sm font-black text-white">Estudio de Cabida CIP</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Inputs (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl text-xs">
            <h3 className="font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
              <FileSpreadsheet className="w-4 h-4" />
              1. Selección de Zona y Parámetros del Terreno
            </h3>

            {/* Zone Presets */}
            <div className="space-y-2">
              <label className="block text-slate-300 font-bold">Zona del Plan Regulador Comunal (PRC):</label>
              <div className="grid grid-cols-1 gap-2">
                {ZONE_PRESETS.map((preset) => {
                  const isSelected = selectedPreset.name === preset.name;
                  return (
                    <button
                      key={preset.name}
                      onClick={() => setSelectedPreset(preset)}
                      className={`p-3 rounded-xl text-left border transition-all cursor-pointer flex items-center justify-between ${
                        isSelected 
                          ? 'bg-cyan-950/70 border-cyan-400 text-white shadow-md' 
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <div>
                        <div className="font-black text-xs">{preset.comuna}: {preset.zoneCode}</div>
                        <div className="text-[10px] text-slate-400">{preset.name} (Constr: {preset.constructibility}x)</div>
                      </div>
                      {isSelected && <span className="text-cyan-400 font-bold text-xs">✓ Activa</span>}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Manual Controls */}
            <div className="space-y-3 pt-2 border-t border-slate-800">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-bold mb-1">Superficie Terreno (m²):</label>
                  <input
                    type="number"
                    value={landAreaM2}
                    onChange={(e) => setLandAreaM2(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-bold mb-1">Precio Paño (UF):</label>
                  <input
                    type="number"
                    value={landPriceUF}
                    onChange={(e) => setLandPriceUF(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-amber-300 font-mono font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-bold mb-1">Precio Venta Promedio Deptos (UF/m² útil):</label>
                <input
                  type="number"
                  value={expectedSalePriceM2UF}
                  onChange={(e) => setExpectedSalePriceM2UF(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono font-bold"
                />
              </div>
            </div>

          </div>
        </div>

        {/* Right Study of Capacity (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5 shadow-xl">
            
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-black text-white flex items-center gap-2">
                <Building2 className="w-5 h-5 text-cyan-400" />
                Estudio de Cabida Edificable & Ratios Inmobiliarios
              </h3>
              <button
                onClick={handleCopyCIPSummary}
                className="px-3 py-1.5 rounded-lg bg-cyan-600/30 hover:bg-cyan-600 text-cyan-200 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? '¡Copiado!' : 'Copiar Estudio CIP'}
              </button>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                <div className="text-[10px] uppercase font-bold text-slate-400">Total m² Construibles</div>
                <div className="text-lg font-black text-white font-mono mt-1">
                  {Math.round(maxBuildableM2).toLocaleString('es-CL')} m²
                </div>
                <div className="text-[10px] text-cyan-400 mt-0.5">Coef: {selectedPreset.constructibility}</div>
              </div>

              <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                <div className="text-[10px] uppercase font-bold text-emerald-400">m² Útiles Vendibles</div>
                <div className="text-lg font-black text-emerald-300 font-mono mt-1">
                  {Math.round(estimatedSellableM2).toLocaleString('es-CL')} m²
                </div>
                <div className="text-[10px] text-emerald-500 mt-0.5">78% Eficiencia</div>
              </div>

              <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                <div className="text-[10px] uppercase font-bold text-amber-400">Incidencia Suelo</div>
                <div className="text-lg font-black text-amber-300 font-mono mt-1">
                  {landIncidencyPerSellableM2UF.toFixed(1)} UF/m²
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5">{landIncidencyPercentage.toFixed(1)}% de venta</div>
              </div>

              <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                <div className="text-[10px] uppercase font-bold text-indigo-400">Unidades Máx.</div>
                <div className="text-lg font-black text-indigo-300 font-mono mt-1">
                  ~{maxUnitsAllowed} Deptos
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5">Densidad hab/ha</div>
              </div>
            </div>

            {/* Visual breakdown of norms */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3 text-xs">
              <div className="font-bold text-cyan-300 uppercase tracking-wider text-[11px]">
                Desglose de Normas Urbanísticas del Certificado CIP:
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-slate-300 text-[11px]">
                <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                  <span className="font-bold text-white block">Ocupación de Suelo ({selectedPreset.groundOccupation * 100}%):</span>
                  Huella máxima en primer piso de <strong>{Math.round(maxGroundFootprintM2)} m²</strong>.
                </div>
                <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                  <span className="font-bold text-white block">Altura Máxima:</span>
                  <strong>{selectedPreset.maxHeightMeters} metros</strong> (permite aproximadamente <strong>{estimatedFloors} pisos</strong>).
                </div>
                <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                  <span className="font-bold text-white block">Subdivisión Mínima:</span>
                  Predio mínimo de <strong>{selectedPreset.minSubdivisionM2} m²</strong> para autorizar edificación.
                </div>
                <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                  <span className="font-bold text-white block">Usos de Suelo Permitidos:</span>
                  {selectedPreset.allowedUses.join(', ')}.
                </div>
              </div>
            </div>

            {/* Broker Negotiation Rule */}
            <div className="bg-cyan-950/40 p-4 rounded-xl border border-cyan-500/30 text-xs text-cyan-200 space-y-1">
              <div className="font-bold text-white">💡 Regla de Negociación con Inmobiliarias:</div>
              <p className="text-slate-300 leading-relaxed text-[11px]">
                En Santiago, las inmobiliarias buscan que la <strong>Incidencia de Suelo</strong> no supere el <strong>15% al 22%</strong> del precio de venta proyectado del m² útil. En este caso, con una incidencia de <strong>{landIncidencyPercentage.toFixed(1)}%</strong>, el paño resulta {landIncidencyPercentage <= 22 ? '🟢 altamente atractivo y viable para desarrollo directo.' : '🔴 elevado para el desarrollador; se recomienda negociar un ajuste de precio con el dueño.'}
              </p>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};

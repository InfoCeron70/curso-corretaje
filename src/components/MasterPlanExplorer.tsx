import React, { useState } from 'react';
import { 
  MapPin, 
  TrendingUp, 
  Building2, 
  Layers, 
  DollarSign, 
  HelpCircle, 
  Compass, 
  Train, 
  Sparkles,
  ShieldAlert,
  Search,
  CheckCircle2
} from 'lucide-react';
import { COMUNAS_CHILE_DATA } from '../data/comunasData';
import { ComunaProfile } from '../types';

export const MasterPlanExplorer: React.FC<{
  onEarnXP?: (xp: number, actionName: string) => void;
}> = ({ onEarnXP }) => {
  const [selectedZone, setSelectedZone] = useState<string>('all');
  const [selectedComuna, setSelectedComuna] = useState<ComunaProfile>(COMUNAS_CHILE_DATA[0]);
  const [searchTerm, setSearchTerm] = useState<string>('');

  const filteredComunas = COMUNAS_CHILE_DATA.filter((comuna) => {
    const matchesZone = selectedZone === 'all' || comuna.zoneType === selectedZone;
    const matchesSearch = comuna.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          comuna.region.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesZone && matchesSearch;
  });

  const handleSelectComuna = (comuna: ComunaProfile) => {
    setSelectedComuna(comuna);
    if (onEarnXP) {
      onEarnXP(50, `Exploración de Mercado: ${comuna.name}`);
    }
  };

  return (
    <div className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Header */}
      <div className="rounded-3xl bg-gradient-to-r from-cyan-950/60 via-cyan-900/30 to-slate-900 border border-cyan-500/30 p-6 sm:p-8 relative overflow-hidden shadow-2xl">
        <div className="relative z-10 space-y-3 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase">
            <Compass className="w-3.5 h-3.5" />
            Explorador de Normativa & Comunas de Chile (Master Plan Explorer)
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Guía de Plusvalía, PRC y Rentabilidad por Comuna
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Domina el lenguaje urbanístico y comercial de los principales polos inmobiliarios de Chile. Analiza los Planes Reguladores Comunales (PRC), el impacto de las nuevas líneas de Metro, los precios por m² y las tasas de Cap Rate de arriendo.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/95 p-3 rounded-2xl border border-slate-800">
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            onClick={() => setSelectedZone('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              selectedZone === 'all'
                ? 'bg-cyan-600 text-white shadow-md shadow-cyan-500/30 ring-1 ring-cyan-400'
                : 'bg-slate-950 text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            Todas ({COMUNAS_CHILE_DATA.length})
          </button>
          <button
            onClick={() => setSelectedZone('Santiago Oriente')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              selectedZone === 'Santiago Oriente'
                ? 'bg-cyan-600 text-white shadow-md shadow-cyan-500/30 ring-1 ring-cyan-400'
                : 'bg-slate-950 text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            Stgo Oriente
          </button>
          <button
            onClick={() => setSelectedZone('Santiago Centro-Sur')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              selectedZone === 'Santiago Centro-Sur'
                ? 'bg-cyan-600 text-white shadow-md shadow-cyan-500/30 ring-1 ring-cyan-400'
                : 'bg-slate-950 text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            Stgo Centro-Sur
          </button>
          <button
            onClick={() => setSelectedZone('Santiago Norte & Periferia')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              selectedZone === 'Santiago Norte & Periferia'
                ? 'bg-cyan-600 text-white shadow-md shadow-cyan-500/30 ring-1 ring-cyan-400'
                : 'bg-slate-950 text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            Chicureo / Norte
          </button>
          <button
            onClick={() => setSelectedZone('Regiones - Costa')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              selectedZone === 'Regiones - Costa'
                ? 'bg-cyan-600 text-white shadow-md shadow-cyan-500/30 ring-1 ring-cyan-400'
                : 'bg-slate-950 text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            Costa (Viña/Concón/La Serena)
          </button>
          <button
            onClick={() => setSelectedZone('Regiones - Sur')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              selectedZone === 'Regiones - Sur'
                ? 'bg-cyan-600 text-white shadow-md shadow-cyan-500/30 ring-1 ring-cyan-400'
                : 'bg-slate-950 text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            Sur (Conce/Temuco/P. Varas)
          </button>
          <button
            onClick={() => setSelectedZone('Regiones - Norte')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              selectedZone === 'Regiones - Norte'
                ? 'bg-cyan-600 text-white shadow-md shadow-cyan-500/30 ring-1 ring-cyan-400'
                : 'bg-slate-950 text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            Norte Minero (Antofagasta)
          </button>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Buscar comuna..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
          />
        </div>
      </div>

      {/* Main Grid: Left Comunas List & Right Selected Comuna Profile */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Comuna Cards (4 cols) */}
        <div className="lg:col-span-4 space-y-2.5 max-h-[680px] overflow-y-auto pr-1">
          {filteredComunas.map((comuna) => {
            const isSelected = selectedComuna.id === comuna.id;
            return (
              <div
                key={comuna.id}
                onClick={() => handleSelectComuna(comuna)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-slate-900 border-cyan-500/60 ring-2 ring-cyan-500/30 shadow-lg'
                    : 'bg-slate-950/80 border-slate-800 hover:bg-slate-900 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-cyan-400" />
                    {comuna.name}
                  </h4>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                    {comuna.zoneType}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px] pt-2 border-t border-slate-800/80">
                  <div>
                    <span className="text-slate-400 block text-[10px]">Valor m²:</span>
                    <span className="font-extrabold text-amber-400">{comuna.avgPricePerM2UF} UF/m²</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Cap Rate Bruto:</span>
                    <span className="font-extrabold text-emerald-400">{comuna.avgCapRateGross}% Anual</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Full Comuna Urban Dossier (8 cols) */}
        <div className="lg:col-span-8">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
            
            {/* Header of Comuna */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-bold text-cyan-400 uppercase">{selectedComuna.region}</span>
                <h2 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-2">
                  {selectedComuna.name}
                </h2>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 text-center">
                  <span className="text-[10px] text-slate-400 block">Cap Rate Arriendo</span>
                  <span className="text-lg font-black text-emerald-400">{selectedComuna.avgCapRateGross}%</span>
                </div>
                <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 text-center">
                  <span className="text-[10px] text-slate-400 block">Precio Promedio m²</span>
                  <span className="text-lg font-black text-amber-400">{selectedComuna.avgPricePerM2UF} UF</span>
                </div>
              </div>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-slate-400 block mb-0.5">Demanda de Arriendo:</span>
                <span className="font-bold text-white flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5 text-cyan-400" />
                  {selectedComuna.rentalDemandIndex}
                </span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-slate-400 block mb-0.5">Plusvalía Histórica 5 Años:</span>
                <span className="font-bold text-emerald-400">
                  {selectedComuna.appreciationTrend5Yr}
                </span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-slate-400 block mb-0.5">Tipología Líder de Venta:</span>
                <span className="font-bold text-purple-300 truncate block">
                  {selectedComuna.topTypology}
                </span>
              </div>
            </div>

            {/* Urban Plan (PRC) Directives */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase text-cyan-400 flex items-center gap-1.5">
                <Layers className="w-4 h-4" />
                Normativa del Plan Regulador Comunal (PRC) & Alturas:
              </h3>
              <div className="space-y-2 text-xs">
                {selectedComuna.urbanPlanHighlights.map((hl, i) => (
                  <div key={i} className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-2.5 text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Metro & Infrastructure */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase text-purple-400 flex items-center gap-1.5">
                <Train className="w-4 h-4" />
                Conexiones de Metro & Ejes Estructurantes:
              </h3>
              <div className="flex flex-wrap gap-2">
                {selectedComuna.metroConnections.map((metro, i) => (
                  <span key={i} className="px-3 py-1.5 rounded-xl bg-purple-950/50 border border-purple-500/30 text-purple-300 text-xs font-bold">
                    🚇 {metro}
                  </span>
                ))}
              </div>
            </div>

            {/* Investor Recommendation & Risk Profile */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-2">
              <div className="p-4 rounded-2xl bg-slate-950 border border-emerald-500/30 space-y-1.5">
                <span className="font-bold text-emerald-400 block">Perfil de Inversionista Recomendado:</span>
                <p className="text-slate-300 leading-relaxed">
                  {selectedComuna.idealInvestorProfile}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-rose-500/30 space-y-1.5">
                <span className="font-bold text-rose-400 flex items-center gap-1">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  Factores de Riesgo a Mitigar:
                </span>
                <ul className="text-slate-300 list-disc list-inside space-y-0.5">
                  {selectedComuna.keyRisks.map((risk, i) => (
                    <li key={i}>{risk}</li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};

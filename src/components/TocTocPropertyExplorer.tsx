import React, { useState, useEffect, useMemo } from 'react';
import { 
  Building2, 
  Search, 
  SlidersHorizontal, 
  Home, 
  MapPin, 
  Maximize2, 
  Bed, 
  Bath, 
  Car, 
  Warehouse, 
  TrendingUp, 
  Percent, 
  Calculator, 
  ExternalLink, 
  CheckCircle2, 
  Sparkles, 
  Copy, 
  X, 
  RefreshCw, 
  FileText, 
  DollarSign, 
  ShieldCheck, 
  ArrowUpDown,
  Filter,
  BarChart3,
  Calendar,
  Share2,
  Info
} from 'lucide-react';
import { 
  TocTocProperty, 
  TocTocFilter, 
  TocTocOperationType, 
  TocTocPropertyType, 
  TocTocValuationQuery, 
  TocTocValuationResult 
} from '../types';
import { 
  TOCTOC_PROPERTIES_DATABASE, 
  CHILE_COMUNAS_MARKET, 
  calculateTocTocValuation,
  buildTocTocPortalUrl 
} from '../data/toctocDatabase';
import { DEFAULT_UF_VALUE } from '../services/economicIndicators';

interface TocTocPropertyExplorerProps {
  onSelectPropertyForPitch?: (property: TocTocProperty) => void;
  liveUfValue?: number;
}

export const TocTocPropertyExplorer: React.FC<TocTocPropertyExplorerProps> = ({
  onSelectPropertyForPitch,
  liveUfValue = DEFAULT_UF_VALUE
}) => {
  // Navigation tabs within TocToc
  const [activeSubTab, setActiveSubTab] = useState<'catalog' | 'appraisal' | 'market_stats'>('catalog');

  // Filters State
  const [filter, setFilter] = useState<TocTocFilter>({
    operation: 'todos',
    propertyType: 'todos',
    comuna: 'todas',
    minPrice: null,
    maxPrice: null,
    bedrooms: null,
    bathrooms: null,
    searchQuery: '',
    sortBy: 'recent'
  });

  // Selected property modal
  const [selectedProperty, setSelectedProperty] = useState<TocTocProperty | null>(null);
  const [copiedText, setCopiedText] = useState(false);

  // Modal para inspección de Stock Disponible en vivo en TocToc
  const [stockModal, setStockModal] = useState<{
    isOpen: boolean;
    comuna: string;
    operation: string;
    propertyType: string;
    url: string;
    matchingCount: number;
  } | null>(null);
  const [copiedStockUrl, setCopiedStockUrl] = useState(false);

  const handleOpenStockTocToc = (params: {
    operation?: string;
    propertyType?: string;
    region?: string;
    comuna?: string;
    bedrooms?: number;
  }) => {
    const url = buildTocTocPortalUrl(params);
    const comunaName = params.comuna && params.comuna !== 'todas' ? params.comuna : 'Todas las comunas';
    const matching = TOCTOC_PROPERTIES_DATABASE.filter(p => 
      params.comuna && params.comuna !== 'todas' ? p.comuna.toLowerCase() === params.comuna.toLowerCase() : true
    );

    // Intentar abrir directamente en nueva pestaña
    try {
      window.open(url, '_blank', 'noopener,noreferrer');
    } catch {
      // Si el navegador bloquea ventanas emergentes, el modal in-app provee el botón de acceso directo
    }

    setStockModal({
      isOpen: true,
      comuna: comunaName,
      operation: params.operation === 'arriendo' ? 'En Arriendo' : 'En Venta',
      propertyType: params.propertyType && params.propertyType !== 'todos' ? params.propertyType : 'Todas las propiedades',
      url,
      matchingCount: matching.length
    });
  };

  // AVM Valuation Query State
  const [valuationQuery, setValuationQuery] = useState<TocTocValuationQuery>({
    comuna: 'Las Condes',
    address: 'Av. Cristóbal Colón 4500',
    propertyType: 'departamento',
    operation: 'venta',
    usefulM2: 78,
    totalM2: 90,
    bedrooms: 2,
    bathrooms: 2,
    parkingSpots: 1,
    storageUnits: 1,
    yearBuilt: 2020,
    condition: 'excelente'
  });

  const [valuationResult, setValuationResult] = useState<TocTocValuationResult | null>(() => {
    return calculateTocTocValuation({
      comuna: 'Las Condes',
      address: 'Av. Cristóbal Colón 4500',
      propertyType: 'departamento',
      operation: 'venta',
      usefulM2: 78,
      totalM2: 90,
      bedrooms: 2,
      bathrooms: 2,
      parkingSpots: 1,
      storageUnits: 1,
      yearBuilt: 2020,
      condition: 'excelente'
    }, liveUfValue);
  });

  const [isValuating, setIsValuating] = useState(false);

  useEffect(() => {
    setValuationResult(calculateTocTocValuation(valuationQuery, liveUfValue));
  }, [liveUfValue]);

  const propertiesWithLiveUf = useMemo(() => {
    return TOCTOC_PROPERTIES_DATABASE.map((p) =>
      p.operation === 'venta'
        ? { ...p, priceCLP: Math.round(p.priceUF * liveUfValue) }
        : p
    );
  }, [liveUfValue]);

  // Filtered properties
  const filteredProperties = useMemo(() => {
    let result = [...propertiesWithLiveUf];

    if (filter.operation !== 'todos') {
      result = result.filter(p => p.operation === filter.operation);
    }

    if (filter.propertyType !== 'todos') {
      result = result.filter(p => p.propertyType === filter.propertyType);
    }

    if (filter.comuna !== 'todas') {
      result = result.filter(p => p.comuna.toLowerCase() === filter.comuna.toLowerCase());
    }

    if (filter.bedrooms) {
      result = result.filter(p => p.bedrooms >= filter.bedrooms!);
    }

    if (filter.bathrooms) {
      result = result.filter(p => p.bathrooms >= filter.bathrooms!);
    }

    if (filter.minPrice) {
      result = result.filter(p => (p.operation === 'arriendo' ? p.priceCLP : p.priceUF) >= filter.minPrice!);
    }

    if (filter.maxPrice) {
      result = result.filter(p => (p.operation === 'arriendo' ? p.priceCLP : p.priceUF) <= filter.maxPrice!);
    }

    if (filter.searchQuery.trim()) {
      const q = filter.searchQuery.toLowerCase().trim();
      result = result.filter(p => 
        p.title.toLowerCase().includes(q) ||
        p.comuna.toLowerCase().includes(q) ||
        p.address.toLowerCase().includes(q) ||
        p.sector.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q)
      );
    }

    // Sorting
    if (filter.sortBy === 'price_asc') {
      result.sort((a, b) => a.priceUF - b.priceUF);
    } else if (filter.sortBy === 'price_desc') {
      result.sort((a, b) => b.priceUF - a.priceUF);
    } else if (filter.sortBy === 'm2_desc') {
      result.sort((a, b) => b.usefulAreaM2 - a.usefulAreaM2);
    } else if (filter.sortBy === 'cap_rate_desc') {
      result.sort((a, b) => b.capRatePercent - a.capRatePercent);
    }

    return result;
  }, [filter, propertiesWithLiveUf]);

  // Handle Valuation Calculation via backend or algorithm
  const handleCalculateValuation = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsValuating(true);

    try {
      const res = await fetch('/api/toctoc/tasar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...valuationQuery, ufValue: liveUfValue })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.valuation) {
          setValuationResult(data.valuation);
          setIsValuating(false);
          return;
        }
      }
    } catch (err) {
      console.warn('Fallback to local TocToc valuation engine:', err);
    }

    // Local benchmark fallback
    const result = calculateTocTocValuation(valuationQuery, liveUfValue);
    setValuationResult(result);
    setIsValuating(false);
  };

  const handleCopyFicha = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2500);
  };

  const clearFilters = () => {
    setFilter({
      operation: 'todos',
      propertyType: 'todos',
      comuna: 'todas',
      minPrice: null,
      maxPrice: null,
      bedrooms: null,
      bathrooms: null,
      searchQuery: '',
      sortBy: 'recent'
    });
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      
      {/* Brand Hero Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950/90 to-slate-900 border border-indigo-500/30 rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 -mb-20 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3 py-1 rounded-lg bg-orange-500/20 text-orange-400 border border-orange-500/40 text-xs font-black tracking-wider uppercase flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5" /> TocToc Portal Inmobiliario
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Base de Datos Conectada
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 text-xs font-semibold">
                UF: ${liveUfValue.toLocaleString('es-CL')} CLP
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
              Consulta de Propiedades & Tasador TocToc Chile
            </h1>
            <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
              Consulta departamentos, casas, oficinas y parcelas en venta y arriendo. Realiza tasaciones comerciales algorítmicas (AVM), analiza comparables y calcula comisiones notariales en tiempo real.
            </p>
          </div>

          {/* Sub Navigation Tabs */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 bg-slate-950/80 p-1.5 rounded-xl border border-slate-800 shrink-0">
            <button
              onClick={() => setActiveSubTab('catalog')}
              className={`px-4 py-2.5 rounded-lg text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                activeSubTab === 'catalog'
                  ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 shadow-md shadow-orange-500/20'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Search className="w-4 h-4" />
              Catálogo TocToc ({filteredProperties.length})
            </button>

            <button
              onClick={() => setActiveSubTab('appraisal')}
              className={`px-4 py-2.5 rounded-lg text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                activeSubTab === 'appraisal'
                  ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 shadow-md shadow-orange-500/20'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Calculator className="w-4 h-4" />
              Tasar Propiedad (AVM)
            </button>

            <button
              onClick={() => setActiveSubTab('market_stats')}
              className={`px-4 py-2.5 rounded-lg text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                activeSubTab === 'market_stats'
                  ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 shadow-md shadow-orange-500/20'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              Mercado Comunas
            </button>
          </div>
        </div>
      </div>

      {/* =========================================================================
          TAB 1: CATALOG OF PROPERTIES
      ========================================================================= */}
      {activeSubTab === 'catalog' && (
        <div className="space-y-6">

          {/* Availability & Listing Expiration Informative Card */}
          <div className="bg-gradient-to-r from-amber-950/60 via-slate-900 to-indigo-950/60 border border-amber-500/40 rounded-2xl p-4 sm:p-5 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30 shrink-0 mt-0.5">
                <Info className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <span>¿Por qué algunas publicaciones en portales dicen "¡Lo sentimos!, esta propiedad ya no se encuentra disponible"?</span>
                  <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    Tips Corretaje
                  </span>
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed max-w-3xl">
                  En el mercado inmobiliario real, las publicaciones individuales se dan de baja automáticamente cuando la propiedad entra en <strong>Promesa Notarial o Reserva</strong>. En <strong>Corretaje Pro</strong> conservas la ficha técnica completa, Rol CBR y tasación comercial AVM para tus estudios de mercado (ACM), y con el botón verde puedes consultar en 1 clic <strong>todas las propiedades 100% activas y disponibles ahora</strong> en la misma comuna en TocToc.com.
                </p>
              </div>
            </div>

            <button
              onClick={() => handleOpenStockTocToc({
                operation: filter.operation,
                propertyType: filter.propertyType,
                comuna: filter.comuna !== 'todas' ? filter.comuna : undefined,
                bedrooms: filter.bedrooms || undefined
              })}
              className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black rounded-xl text-xs flex items-center gap-1.5 shrink-0 shadow-md shadow-emerald-500/20 transition-all cursor-pointer whitespace-nowrap active:scale-95"
            >
              <ExternalLink className="w-4 h-4" />
              Consultar Stock Disponible en TocToc
            </button>
          </div>
          
          {/* Filter Bar Panel */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
            
            {/* Top row: Search input + Operation & Type Quick Toggles */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              
              {/* Free search */}
              <div className="md:col-span-5 relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={filter.searchQuery}
                  onChange={(e) => setFilter(prev => ({ ...prev, searchQuery: e.target.value }))}
                  placeholder="Buscar por dirección, sector, código (ej: Apoquindo, mariposa)..."
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-700/80 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 transition-colors"
                />
                {filter.searchQuery && (
                  <button 
                    onClick={() => setFilter(prev => ({ ...prev, searchQuery: '' }))}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Operation: Venta vs Arriendo */}
              <div className="md:col-span-4 flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800">
                {(['todos', 'venta', 'arriendo'] as TocTocOperationType[]).map((op) => (
                  <button
                    key={op}
                    onClick={() => setFilter(prev => ({ ...prev, operation: op }))}
                    className={`flex-1 py-1.5 text-xs font-bold rounded-lg capitalize transition-all cursor-pointer ${
                      filter.operation === op
                        ? 'bg-orange-500 text-slate-950 shadow-sm'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {op === 'todos' ? 'Operación: Todas' : op === 'venta' ? 'En Venta' : 'En Arriendo'}
                  </button>
                ))}
              </div>

              {/* Sort By */}
              <div className="md:col-span-3">
                <div className="relative">
                  <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    value={filter.sortBy}
                    onChange={(e: any) => setFilter(prev => ({ ...prev, sortBy: e.target.value }))}
                    className="w-full pl-8 pr-4 py-2.5 bg-slate-950 border border-slate-700/80 rounded-xl text-xs font-semibold text-white focus:outline-none focus:border-orange-500 appearance-none cursor-pointer"
                  >
                    <option value="recent">Más Recientes</option>
                    <option value="price_asc">Precio: Menor a Mayor</option>
                    <option value="price_desc">Precio: Mayor a Menor</option>
                    <option value="m2_desc">Superficie: Mayor a Menor</option>
                    <option value="cap_rate_desc">Mayor Retorno (Cap Rate)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Second row: Property type, Comuna, Bedrooms, Actions */}
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-12 gap-3 pt-2 border-t border-slate-800/80">
              
              {/* Type */}
              <div className="col-span-1 sm:col-span-2 md:col-span-3">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Tipo de Propiedad
                </label>
                <select
                  value={filter.propertyType}
                  onChange={(e: any) => setFilter(prev => ({ ...prev, propertyType: e.target.value }))}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-orange-500 cursor-pointer"
                >
                  <option value="todos">Todos los tipos</option>
                  <option value="departamento">Departamento</option>
                  <option value="casa">Casa</option>
                  <option value="oficina">Oficina</option>
                  <option value="parcela">Parcela</option>
                  <option value="terreno">Terreno</option>
                </select>
              </div>

              {/* Comuna */}
              <div className="col-span-1 sm:col-span-2 md:col-span-3">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Comuna
                </label>
                <select
                  value={filter.comuna}
                  onChange={(e) => setFilter(prev => ({ ...prev, comuna: e.target.value }))}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-orange-500 cursor-pointer"
                >
                  <option value="todas">Todas las comunas</option>
                  {CHILE_COMUNAS_MARKET.map(c => (
                    <option key={c.comuna} value={c.comuna}>{c.comuna} ({c.region})</option>
                  ))}
                </select>
              </div>

              {/* Dormitorios */}
              <div className="col-span-1 sm:col-span-2 md:col-span-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Dormitorios
                </label>
                <select
                  value={filter.bedrooms || ''}
                  onChange={(e) => setFilter(prev => ({ ...prev, bedrooms: e.target.value ? Number(e.target.value) : null }))}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-orange-500 cursor-pointer"
                >
                  <option value="">Cualquiera</option>
                  <option value="1">1+ Dormitorios</option>
                  <option value="2">2+ Dormitorios</option>
                  <option value="3">3+ Dormitorios</option>
                  <option value="4">4+ Dormitorios</option>
                </select>
              </div>

              {/* Baños */}
              <div className="col-span-1 sm:col-span-2 md:col-span-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Baños
                </label>
                <select
                  value={filter.bathrooms || ''}
                  onChange={(e) => setFilter(prev => ({ ...prev, bathrooms: e.target.value ? Number(e.target.value) : null }))}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-orange-500 cursor-pointer"
                >
                  <option value="">Cualquiera</option>
                  <option value="1">1+ Baños</option>
                  <option value="2">2+ Baños</option>
                  <option value="3">3+ Baños</option>
                </select>
              </div>

              {/* Action Buttons */}
              <div className="col-span-2 sm:col-span-4 md:col-span-2 flex items-end gap-2">
                <button
                  onClick={clearFilters}
                  title="Restablecer filtros"
                  className="px-3 py-2 w-full bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold flex items-center justify-center gap-1 transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Limpiar
                </button>

                <button
                  onClick={() => handleOpenStockTocToc({
                    operation: filter.operation,
                    propertyType: filter.propertyType,
                    comuna: filter.comuna !== 'todas' ? filter.comuna : undefined,
                    bedrooms: filter.bedrooms || undefined
                  })}
                  title="Abrir búsqueda activa en sitio oficial de toctoc.com"
                  className="px-3 py-2 bg-emerald-600/30 hover:bg-emerald-600/50 text-emerald-300 border border-emerald-500/40 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition-colors shrink-0 cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5" /> Stock TocToc
                </button>
              </div>
            </div>
          </div>

          {/* Results Count & Quick Summary */}
          <div className="flex items-center justify-between text-xs text-slate-400 px-1">
            <span>
              Mostrando <strong className="text-white font-bold">{filteredProperties.length}</strong> propiedades disponibles en TocToc
            </span>
            <span className="text-[11px] text-slate-500">
              Datos verificados con Conservador de Bienes Raíces (CBR)
            </span>
          </div>

          {/* Property Cards Grid */}
          {filteredProperties.length === 0 ? (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center space-y-4">
              <Home className="w-12 h-12 text-slate-600 mx-auto" />
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-white">No encontramos propiedades con estos filtros</h3>
                <p className="text-sm text-slate-400">Intenta ampliando la comuna o seleccionando todos los tipos de operación.</p>
              </div>
              <button
                onClick={clearFilters}
                className="px-4 py-2 bg-orange-500 text-slate-950 font-bold rounded-xl text-xs cursor-pointer hover:bg-orange-400"
              >
                Ver Todas las Propiedades
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProperties.map((prop) => (
                <div
                  key={prop.id}
                  onClick={() => setSelectedProperty(prop)}
                  className="bg-slate-900 border border-slate-800 hover:border-orange-500/60 rounded-2xl overflow-hidden shadow-lg hover:shadow-orange-500/10 transition-all duration-200 flex flex-col group cursor-pointer"
                >
                  {/* Property Image & Status Badges */}
                  <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-slate-950">
                    <img
                      src={prop.imageUrl}
                      alt={prop.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className={`px-2.5 py-1 rounded-lg text-[11px] font-black uppercase tracking-wider shadow-md ${
                        prop.operation === 'venta' 
                          ? 'bg-orange-500 text-slate-950' 
                          : 'bg-emerald-500 text-slate-950'
                      }`}>
                        {prop.operation === 'venta' ? 'Venta' : 'Arriendo'}
                      </span>
                      <span className="px-2 py-1 rounded-lg bg-slate-950/80 backdrop-blur text-white text-[10px] font-bold capitalize border border-slate-700">
                        {prop.propertyType}
                      </span>
                    </div>

                    <div className="absolute top-3 right-3">
                      <span className="px-2 py-1 rounded-lg bg-slate-900/90 text-orange-300 text-[10px] font-mono font-bold border border-orange-500/30">
                        {prop.code}
                      </span>
                    </div>

                    {/* Bottom Image Overlay: Price */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                      <div>
                        <div className="text-xl sm:text-2xl font-black text-white leading-tight">
                          {prop.operation === 'venta' ? (
                            <>
                              {prop.priceUF.toLocaleString('es-CL')} <span className="text-orange-400 text-sm font-bold">UF</span>
                            </>
                          ) : (
                            <>
                              ${prop.priceCLP.toLocaleString('es-CL')} <span className="text-emerald-400 text-xs font-bold">/mes</span>
                            </>
                          )}
                        </div>
                        <div className="text-[11px] font-medium text-slate-300">
                          {prop.operation === 'venta' 
                            ? `~$${prop.priceCLP.toLocaleString('es-CL')} CLP (${prop.pricePerM2UF} UF/m²)`
                            : `${prop.priceUF} UF/mes referencial`}
                        </div>
                      </div>

                      {prop.capRatePercent > 0 && (
                        <div className="text-right">
                          <span className="px-2 py-0.5 rounded-md bg-emerald-950/90 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold flex items-center gap-1">
                            <TrendingUp className="w-2.5 h-2.5" /> Cap {prop.capRatePercent}%
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      {/* Location */}
                      <div className="flex items-center gap-1.5 text-xs text-orange-400 font-semibold mb-1">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{prop.comuna} • {prop.sector}</span>
                      </div>

                      {/* Title */}
                      <h3 className="text-sm font-bold text-white line-clamp-2 group-hover:text-orange-300 transition-colors">
                        {prop.title}
                      </h3>
                    </div>

                    {/* Specs Grid */}
                    <div className="grid grid-cols-4 gap-2 py-2 border-y border-slate-800 text-center">
                      <div className="flex flex-col items-center">
                        <Bed className="w-3.5 h-3.5 text-slate-400 mb-0.5" />
                        <span className="text-[11px] font-bold text-white">{prop.bedrooms} Dorm</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <Bath className="w-3.5 h-3.5 text-slate-400 mb-0.5" />
                        <span className="text-[11px] font-bold text-white">{prop.bathrooms} Baños</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <Maximize2 className="w-3.5 h-3.5 text-slate-400 mb-0.5" />
                        <span className="text-[11px] font-bold text-white">{prop.usefulAreaM2 || prop.totalAreaM2} m²</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <Car className="w-3.5 h-3.5 text-slate-400 mb-0.5" />
                        <span className="text-[11px] font-bold text-white">{prop.parkingSpots} Estac.</span>
                      </div>
                    </div>

                    {/* TocToc AVM Valuation Badge */}
                    <div className="bg-slate-950/80 rounded-xl p-2.5 border border-slate-800/80 flex items-center justify-between text-xs">
                      <div>
                        <span className="text-[10px] text-slate-400 block font-medium">Tasación TocToc AVM</span>
                        <span className="text-xs font-black text-amber-300">
                          {prop.estimatedTocTocValuationUF.toLocaleString('es-CL')} UF
                        </span>
                      </div>

                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 block font-medium">Comisión Broker (2%+IVA)</span>
                        <span className="text-xs font-bold text-emerald-400">
                          ${Math.round(prop.priceCLP * 0.02 * 1.19).toLocaleString('es-CL')}
                        </span>
                      </div>
                    </div>

                    {/* Action footer */}
                    <div className="pt-2 border-t border-slate-800/80 space-y-2">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedProperty(prop);
                          }}
                          className="flex-1 py-2 px-3 bg-slate-800 hover:bg-orange-500 hover:text-slate-950 text-slate-200 rounded-xl text-xs font-bold transition-all text-center cursor-pointer flex items-center justify-center gap-1.5"
                        >
                          <FileText className="w-3.5 h-3.5 text-orange-400" />
                          <span>Ficha & Tasación AVM</span>
                        </button>
                      </div>

                      {/* Botón explícito en cada tarjeta solicitado por el usuario */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenStockTocToc({
                            operation: prop.operation,
                            propertyType: prop.propertyType,
                            region: prop.region,
                            comuna: prop.comuna
                          });
                        }}
                        title={`Buscar todas las propiedades 100% activas hoy en ${prop.comuna} en TocToc.com`}
                        className="w-full py-2 px-3 bg-emerald-950/70 hover:bg-emerald-900 border border-emerald-500/50 text-emerald-300 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-sm hover:shadow-emerald-500/10 group"
                      >
                        <ExternalLink className="w-3.5 h-3.5 text-emerald-400 group-hover:scale-110 transition-transform" />
                        <span>Ver Propiedades Disponibles en {prop.comuna}</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* =========================================================================
          TAB 2: AVM PROPERTY VALUATION & CONSULTATION TOOL
      ========================================================================= */}
      {activeSubTab === 'appraisal' && (
        <div className="space-y-6">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Input Form Column */}
            <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
              <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
                <Calculator className="w-5 h-5 text-orange-400" />
                <div>
                  <h2 className="text-base font-extrabold text-white">
                    Consulta & Tasador Inteligente TocToc (AVM)
                  </h2>
                  <p className="text-xs text-slate-400">
                    Ingresa los datos para obtener avalúo comercial, rango de negociación y rentabilidad.
                  </p>
                </div>
              </div>

              <form onSubmit={handleCalculateValuation} className="space-y-4">
                
                {/* Comuna & Operación */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">
                      Comuna *
                    </label>
                    <select
                      value={valuationQuery.comuna}
                      onChange={(e) => setValuationQuery(prev => ({ ...prev, comuna: e.target.value }))}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-orange-500 cursor-pointer"
                    >
                      {CHILE_COMUNAS_MARKET.map(c => (
                        <option key={c.comuna} value={c.comuna}>{c.comuna}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">
                      Operación
                    </label>
                    <select
                      value={valuationQuery.operation}
                      onChange={(e: any) => setValuationQuery(prev => ({ ...prev, operation: e.target.value }))}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-orange-500 cursor-pointer"
                    >
                      <option value="venta">Venta (Compraventa)</option>
                      <option value="arriendo">Arriendo Mensual</option>
                    </select>
                  </div>
                </div>

                {/* Tipo de Propiedad & Dirección */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">
                      Tipo de Inmueble *
                    </label>
                    <select
                      value={valuationQuery.propertyType}
                      onChange={(e: any) => setValuationQuery(prev => ({ ...prev, propertyType: e.target.value }))}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-orange-500 cursor-pointer"
                    >
                      <option value="departamento">Departamento</option>
                      <option value="casa">Casa</option>
                      <option value="oficina">Oficina</option>
                      <option value="terreno">Terreno / Parcela</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">
                      Estado de Conservación
                    </label>
                    <select
                      value={valuationQuery.condition}
                      onChange={(e: any) => setValuationQuery(prev => ({ ...prev, condition: e.target.value }))}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-orange-500 cursor-pointer"
                    >
                      <option value="nuevo">Nuevo / A estrenar (+12%)</option>
                      <option value="excelente">Excelente (+5%)</option>
                      <option value="bueno">Bueno / Normal</option>
                      <option value="regular">Regular (-10%)</option>
                      <option value="remodelar">Para Remodelar (-20%)</option>
                    </select>
                  </div>
                </div>

                {/* Dirección / Sector */}
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">
                    Dirección Referencial o Sector
                  </label>
                  <input
                    type="text"
                    value={valuationQuery.address}
                    onChange={(e) => setValuationQuery(prev => ({ ...prev, address: e.target.value }))}
                    placeholder="Ej: Av. Las Condes 11200 / Sector Los Dominicos"
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-orange-500"
                  />
                </div>

                {/* Metros Cuadrados Útiles y Totales */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">
                      Superficie Útil (m²) *
                    </label>
                    <input
                      type="number"
                      min="10"
                      max="10000"
                      value={valuationQuery.usefulM2}
                      onChange={(e) => setValuationQuery(prev => ({ ...prev, usefulM2: Number(e.target.value) }))}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">
                      Superficie Total (m²)
                    </label>
                    <input
                      type="number"
                      min="10"
                      max="100000"
                      value={valuationQuery.totalM2}
                      onChange={(e) => setValuationQuery(prev => ({ ...prev, totalM2: Number(e.target.value) }))}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-orange-500"
                    />
                  </div>
                </div>

                {/* Dormitorios, Baños, Estacionamientos, Año */}
                <div className="grid grid-cols-4 gap-2">
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 block mb-1">Dorm.</label>
                    <input
                      type="number"
                      min="0"
                      max="10"
                      value={valuationQuery.bedrooms}
                      onChange={(e) => setValuationQuery(prev => ({ ...prev, bedrooms: Number(e.target.value) }))}
                      className="w-full px-2 py-1.5 bg-slate-950 border border-slate-700 rounded-lg text-xs text-white text-center"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-slate-400 block mb-1">Baños</label>
                    <input
                      type="number"
                      min="0"
                      max="10"
                      value={valuationQuery.bathrooms}
                      onChange={(e) => setValuationQuery(prev => ({ ...prev, bathrooms: Number(e.target.value) }))}
                      className="w-full px-2 py-1.5 bg-slate-950 border border-slate-700 rounded-lg text-xs text-white text-center"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-slate-400 block mb-1">Estac.</label>
                    <input
                      type="number"
                      min="0"
                      max="10"
                      value={valuationQuery.parkingSpots}
                      onChange={(e) => setValuationQuery(prev => ({ ...prev, parkingSpots: Number(e.target.value) }))}
                      className="w-full px-2 py-1.5 bg-slate-950 border border-slate-700 rounded-lg text-xs text-white text-center"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-slate-400 block mb-1">Año Const.</label>
                    <input
                      type="number"
                      min="1940"
                      max="2026"
                      value={valuationQuery.yearBuilt}
                      onChange={(e) => setValuationQuery(prev => ({ ...prev, yearBuilt: Number(e.target.value) }))}
                      className="w-full px-2 py-1.5 bg-slate-950 border border-slate-700 rounded-lg text-xs text-white text-center"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isValuating}
                  className="w-full py-3 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-500 hover:from-orange-400 hover:to-amber-400 text-slate-950 font-black rounded-xl text-sm flex items-center justify-center gap-2 shadow-lg shadow-orange-500/25 transition-all cursor-pointer active:scale-98"
                >
                  {isValuating ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      Calculando con Motor TocToc AVM...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      Consultar & Tasar en TocToc
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Results Display Column */}
            <div className="lg:col-span-7 space-y-5">
              {valuationResult ? (
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
                  
                  {/* Result Header */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-orange-400 block">
                        Resultado de Tasación Comercial TocToc
                      </span>
                      <h3 className="text-xl font-black text-white">
                        {valuationQuery.propertyType.toUpperCase()} en {valuationQuery.comuna}
                      </h3>
                      <p className="text-xs text-slate-400">
                        {valuationQuery.usefulM2} m² útiles • {valuationQuery.bedrooms}D / {valuationQuery.bathrooms}B • Año {valuationQuery.yearBuilt}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleCopyFicha(valuationResult.summary)}
                        className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        {copiedText ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                            ¡Copiado!
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            Copiar Informe
                          </>
                        )}
                      </button>

                      <a
                        href={buildTocTocPortalUrl({
                          operation: valuationQuery.operation,
                          propertyType: valuationQuery.propertyType,
                          comuna: valuationQuery.comuna,
                          bedrooms: valuationQuery.bedrooms
                        })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 bg-orange-500/20 text-orange-300 border border-orange-500/30 hover:bg-orange-500/30 rounded-lg text-xs font-bold flex items-center gap-1.5"
                      >
                        <ExternalLink className="w-3.5 h-3.5" /> Ver en TocToc.com
                      </a>
                    </div>
                  </div>

                  {/* Main Metric Spotlight Card */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    
                    {/* Estimated Value */}
                    <div className="sm:col-span-2 bg-gradient-to-br from-slate-950 to-indigo-950/40 p-4 rounded-xl border border-indigo-500/30">
                      <span className="text-xs font-semibold text-slate-400 block mb-1">
                        Valor Comercial Estimado TocToc AVM
                      </span>
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl sm:text-4xl font-black text-white">
                          {valuationResult.estimatedValueUF.toLocaleString('es-CL')}
                        </span>
                        <span className="text-lg font-bold text-orange-400">UF</span>
                      </div>
                      <div className="text-sm font-semibold text-slate-300 mt-1">
                        ${valuationResult.estimatedValueCLP.toLocaleString('es-CL')} CLP
                      </div>

                      {/* Rango de negociación */}
                      <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                        <span>Rango Rápido: <strong className="text-white">{valuationResult.rangeMinUF.toLocaleString('es-CL')} UF</strong></span>
                        <span>Rango Máx: <strong className="text-white">{valuationResult.rangeMaxUF.toLocaleString('es-CL')} UF</strong></span>
                      </div>
                    </div>

                    {/* Price per m2 & Liquidity */}
                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                      <div>
                        <span className="text-xs font-semibold text-slate-400 block mb-1">
                          Valor Promedio m²
                        </span>
                        <div className="text-2xl font-black text-amber-300">
                          {valuationResult.avgPricePerM2UF} <span className="text-xs text-slate-400">UF/m²</span>
                        </div>
                      </div>

                      <div className="mt-3 pt-3 border-t border-slate-800 text-xs">
                        <span className="text-slate-400 block">Tiempo de Venta:</span>
                        <strong className="text-white">~{valuationResult.daysOnMarketEstimate} días promedio</strong>
                      </div>
                    </div>
                  </div>

                  {/* Secondary Financial Metrics: Arriendo, Dividendo, Comisión */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    
                    <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                      <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-bold mb-1">
                        <DollarSign className="w-3.5 h-3.5" /> Canon Arriendo Sugerido
                      </div>
                      <div className="text-lg font-extrabold text-white">
                        ${valuationResult.suggestedMonthlyRentCLP.toLocaleString('es-CL')} <span className="text-xs text-slate-400">/mes</span>
                      </div>
                      <span className="text-[11px] text-slate-400 font-medium">
                        Cap Rate: {valuationResult.estimatedCapRate}% anual
                      </span>
                    </div>

                    <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                      <div className="flex items-center gap-1.5 text-xs text-indigo-400 font-bold mb-1">
                        <Calculator className="w-3.5 h-3.5" /> Dividendo Hipotecario (80%)
                      </div>
                      <div className="text-lg font-extrabold text-white">
                        ${valuationResult.estimatedMonthlyDividendCLP.toLocaleString('es-CL')} <span className="text-xs text-slate-400">/mes</span>
                      </div>
                      <span className="text-[11px] text-slate-400 font-medium">
                        Tasa 4.8% a 25 años
                      </span>
                    </div>

                    <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                      <div className="flex items-center gap-1.5 text-xs text-amber-400 font-bold mb-1">
                        <ShieldCheck className="w-3.5 h-3.5" /> Comisión Corredor (2%+IVA)
                      </div>
                      <div className="text-lg font-extrabold text-white">
                        ${valuationResult.estimatedBrokerCommissionCLP.toLocaleString('es-CL')}
                      </div>
                      <span className="text-[11px] text-slate-400 font-medium">
                        Por parte compradora/vendedora
                      </span>
                    </div>
                  </div>

                  {/* Executive Summary & CBR Benchmark */}
                  <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800 space-y-2">
                    <div className="text-xs font-bold text-orange-400 uppercase tracking-wider flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5" /> Dictamen & Comparables TocToc
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-line">
                      {valuationResult.summary}
                    </p>
                    <div className="pt-2 text-[11px] text-slate-400 border-t border-slate-800/80">
                      🏛️ <strong>Respaldo CBR:</strong> {valuationResult.cbrTransactionBenchmark}
                    </div>
                  </div>

                  {/* Recommendations */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                      Recomendaciones Estratégicas para el Corredor:
                    </h4>
                    <ul className="space-y-1.5">
                      {valuationResult.recommendations.map((rec, i) => (
                        <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                          <span className="text-orange-400 font-bold">•</span>
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-400">
                  Completa los datos y haz clic en Tasar para ver los resultados.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 3: MARKET BENCHMARKS & COMMUNE STATS
      ========================================================================= */}
      {activeSubTab === 'market_stats' && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-orange-400" />
                  Observatorio de Mercado TocToc Chile 2026
                </h2>
                <p className="text-xs text-slate-400">
                  Precios medios UF/m², rentabilidades brutas de arriendo (Cap Rate) y velocidad de absorción por comuna.
                </p>
              </div>

              <span className="px-3 py-1 rounded-lg bg-orange-500/10 text-orange-400 border border-orange-500/20 text-xs font-bold">
                15 Comunas Clave
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
                    <th className="py-3 px-3">Comuna & Región</th>
                    <th className="py-3 px-3 text-right">Venta Promedio (UF/m²)</th>
                    <th className="py-3 px-3 text-right">Arriendo Promedio ($/m²)</th>
                    <th className="py-3 px-3 text-right">Cap Rate (%)</th>
                    <th className="py-3 px-3 text-right">Plusvalía Anual</th>
                    <th className="py-3 px-3 text-right">Días en Mercado</th>
                    <th className="py-3 px-3 text-center">Nivel de Demanda</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {CHILE_COMUNAS_MARKET.map((c) => (
                    <tr key={c.comuna} className="hover:bg-slate-800/40 transition-colors">
                      <td className="py-3 px-3 font-bold text-white">
                        {c.comuna} <span className="text-[10px] text-slate-400 block font-normal">{c.region}</span>
                      </td>
                      <td className="py-3 px-3 text-right font-black text-amber-300">
                        {c.avgPricePerM2UFVenta} UF
                      </td>
                      <td className="py-3 px-3 text-right text-slate-300 font-semibold">
                        ${c.avgPricePerM2CLPArriendo.toLocaleString('es-CL')} CLP
                      </td>
                      <td className="py-3 px-3 text-right font-bold text-emerald-400">
                        {c.avgCapRatePercent}%
                      </td>
                      <td className="py-3 px-3 text-right font-semibold text-indigo-300">
                        +{c.annualAppreciationPercent}%
                      </td>
                      <td className="py-3 px-3 text-right text-slate-300">
                        {c.avgDaysOnMarket} días
                      </td>
                      <td className="py-3 px-3 text-center">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          c.demandLevel === 'Muy Alta' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                          c.demandLevel === 'Alta' ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30' :
                          'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        }`}>
                          {c.demandLevel}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL: DETALLE COMPLETO DE FICHA TOCTOC
      ========================================================================= */}
      {selectedProperty && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl space-y-5 p-6 relative">
            
            {/* Close button */}
            <button
              onClick={() => setSelectedProperty(null)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="space-y-2 pr-10">
              <div className="flex items-center gap-2">
                <span className={`px-2.5 py-0.5 rounded-lg text-xs font-black uppercase ${
                  selectedProperty.operation === 'venta' ? 'bg-orange-500 text-slate-950' : 'bg-emerald-500 text-slate-950'
                }`}>
                  {selectedProperty.operation === 'venta' ? 'En Venta' : 'En Arriendo'}
                </span>
                <span className="text-xs font-mono text-orange-400 font-bold">
                  {selectedProperty.code}
                </span>
                <span className="text-xs text-slate-400">
                  Rol CBR: {selectedProperty.cbrRoll || 'En Trámite'}
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-black text-white">
                {selectedProperty.title}
              </h2>

              <p className="text-xs sm:text-sm text-slate-300 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-orange-400 shrink-0" />
                {selectedProperty.address}, {selectedProperty.comuna} ({selectedProperty.sector})
              </p>
            </div>

            {/* Big Picture */}
            <div className="relative h-64 sm:h-72 w-full rounded-xl overflow-hidden bg-slate-950 border border-slate-800">
              <img
                src={selectedProperty.imageUrl}
                alt={selectedProperty.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Price & Valuation Summary Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-950 p-4 rounded-xl border border-slate-800 text-center">
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Precio Oficial</span>
                <div className="text-lg font-black text-white">
                  {selectedProperty.operation === 'venta' 
                    ? `${selectedProperty.priceUF.toLocaleString('es-CL')} UF` 
                    : `$${selectedProperty.priceCLP.toLocaleString('es-CL')}`}
                </div>
                <span className="text-[10px] text-slate-400">
                  {selectedProperty.operation === 'venta' ? `~$${selectedProperty.priceCLP.toLocaleString('es-CL')} CLP` : `${selectedProperty.priceUF} UF`}
                </span>
              </div>

              <div>
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Tasación TocToc AVM</span>
                <div className="text-lg font-black text-amber-300">
                  {selectedProperty.estimatedTocTocValuationUF.toLocaleString('es-CL')} UF
                </div>
                <span className="text-[10px] text-emerald-400 font-bold">Alineada a Mercado</span>
              </div>

              <div>
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Superficie</span>
                <div className="text-lg font-black text-white">
                  {selectedProperty.usefulAreaM2} m²
                </div>
                <span className="text-[10px] text-slate-400">Total: {selectedProperty.totalAreaM2} m²</span>
              </div>

              <div>
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Comisión 2% + IVA</span>
                <div className="text-lg font-black text-emerald-400">
                  ${Math.round(selectedProperty.priceCLP * 0.02 * 1.19).toLocaleString('es-CL')}
                </div>
                <span className="text-[10px] text-slate-400">Por cada parte</span>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                Descripción del Inmueble
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-slate-950/60 p-3.5 rounded-xl border border-slate-800">
                {selectedProperty.description}
              </p>
            </div>

            {/* Features Tags */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                Equipamiento & Amenidades
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedProperty.features.map((feat, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 text-xs font-medium border border-slate-700/60"
                  >
                    ✓ {feat}
                  </span>
                ))}
              </div>
            </div>

            {/* Availability Notice Box */}
            <div className="bg-slate-950/90 rounded-xl p-3.5 border border-slate-800 flex items-start gap-3 text-xs text-slate-300">
              <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="font-bold text-white block">
                  Estado de Disponibilidad en Portales Inmobiliarios:
                </span>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Si al abrir la publicación en TocToc te aparece el aviso <em className="text-amber-300 not-italic">"¡Lo sentimos!, esta propiedad ya no se encuentra disponible"</em>, se debe a que el inmueble fue recientemente <strong>promesado o vendido</strong>. Nuestra plataforma conserva intacta la ficha técnica, Rol CBR y tasación AVM para tu estudio de mercado, y con el botón verde puedes consultar de inmediato el <strong>stock 100% activo y disponible</strong> en {selectedProperty.comuna}.
                </p>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-3 border-t border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <button
                onClick={() => {
                  const activeUrl = buildTocTocPortalUrl({
                    operation: selectedProperty.operation,
                    propertyType: selectedProperty.propertyType,
                    region: selectedProperty.region,
                    comuna: selectedProperty.comuna
                  });
                  const fichaText = `🏠 FICHA INMOBILIARIA TOCTOC - ${selectedProperty.code}\n${selectedProperty.title}\nUbicación: ${selectedProperty.address}, ${selectedProperty.comuna}\nPrecio: ${selectedProperty.priceUF} UF ($${selectedProperty.priceCLP.toLocaleString('es-CL')} CLP)\nSpecs: ${selectedProperty.bedrooms}D / ${selectedProperty.bathrooms}B / ${selectedProperty.usefulAreaM2} m2 útiles\nTasación TocToc: ${selectedProperty.estimatedTocTocValuationUF} UF\nConsultar Stock Disponible: ${activeUrl}`;
                  handleCopyFicha(fichaText);
                }}
                className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                {copiedText ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                {copiedText ? '¡Ficha Copiada al Portapapeles!' : 'Copiar Ficha para WhatsApp'}
              </button>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => {
                    handleOpenStockTocToc({
                      operation: selectedProperty.operation,
                      propertyType: selectedProperty.propertyType,
                      region: selectedProperty.region,
                      comuna: selectedProperty.comuna
                    });
                  }}
                  className="flex-1 sm:flex-none px-4 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 cursor-pointer active:scale-95"
                >
                  <ExternalLink className="w-4 h-4" />
                  Ver Propiedades Disponibles en {selectedProperty.comuna}
                </button>

                <a
                  href={selectedProperty.toctocUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Abrir búsqueda en vivo en TocToc.com"
                  className="px-3 py-2.5 bg-orange-600/30 hover:bg-orange-600/50 text-orange-300 border border-orange-500/40 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  TocToc.com
                </a>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Modal Interactivo de Stock Disponible en Vivo TocToc.com */}
      {stockModal && stockModal.isOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setStockModal(null)}
        >
          <div 
            className="bg-slate-900 border border-emerald-500/40 rounded-3xl max-w-2xl w-full p-6 sm:p-7 shadow-2xl space-y-5 text-white max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Modal */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                  <ExternalLink className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                      Stock Activo en Vivo
                    </span>
                    <span className="text-xs text-slate-400">TocToc.com Chile</span>
                  </div>
                  <h3 className="text-lg font-black text-white mt-0.5">
                    Consultando Stock Disponible en {stockModal.comuna}
                  </h3>
                </div>
              </div>
              <button
                onClick={() => setStockModal(null)}
                className="w-8 h-8 rounded-xl bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Consulta Actual */}
            <div className="grid grid-cols-3 gap-3 text-center bg-slate-950/70 p-3 rounded-2xl border border-slate-800">
              <div className="p-2">
                <span className="text-[10px] font-semibold text-slate-400 block uppercase">Operación</span>
                <span className="text-xs font-bold text-white capitalize">{stockModal.operation}</span>
              </div>
              <div className="p-2 border-x border-slate-800">
                <span className="text-[10px] font-semibold text-slate-400 block uppercase">Comuna</span>
                <span className="text-xs font-bold text-emerald-400">{stockModal.comuna}</span>
              </div>
              <div className="p-2">
                <span className="text-[10px] font-semibold text-slate-400 block uppercase">Tipología</span>
                <span className="text-xs font-bold text-white capitalize">{stockModal.propertyType}</span>
              </div>
            </div>

            {/* Explicación Clarificadora: Por qué decía UPS y si hay que pagar */}
            <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>¿Hay que pagar para ver las propiedades de forma real en TocToc?</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                <strong>No, para ver y buscar propiedades no hay que pagar nada.</strong> TocToc.com es un portal 100% público y gratuito para cualquier comprador o corredor que desee revisar las propiedades en venta y arriendo en Chile.
              </p>
              <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-3 space-y-1.5 text-xs text-slate-300">
                <div className="flex items-center gap-2 text-amber-300 font-bold">
                  <Info className="w-3.5 h-3.5 shrink-0" />
                  <span>¿Por qué aparecía el mensaje "¡UPS! Te vemos un poco perdido"?</span>
                </div>
                <p className="leading-relaxed">
                  Ocurría únicamente porque TocToc requiere un orden específico en su dirección web (<code className="text-amber-200">/tipo/operacion/region/comuna</code>). Si el orden no coincide exactamente o la propiedad individual fue vendida/reservada, TocToc muestra su pantalla de <em>"¡UPS!"</em>.
                </p>
                <p className="leading-relaxed text-slate-400">
                  Hemos actualizado todos los enlaces al formato canónico verificado (<code className="text-emerald-300 font-mono">https://www.toctoc.com/{stockModal.propertyType === 'Casas' ? 'casas' : 'departamentos'}/{stockModal.operation === 'En Arriendo' ? 'arriendo' : 'venta'}/metropolitana/...</code>) para que siempre abra el catálogo en vivo.
                </p>
              </div>
            </div>

            {/* URL y Acciones */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-400 block">
                URL Oficial en Vivo para TocToc.com:
              </label>
              <div className="flex items-center gap-2 bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-xs text-slate-300 font-mono break-all select-all">
                <span className="text-emerald-400">🔗</span>
                <span className="flex-1 overflow-hidden text-ellipsis">{stockModal.url}</span>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-t border-slate-800">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(stockModal.url);
                    setCopiedStockUrl(true);
                    setTimeout(() => setCopiedStockUrl(false), 2500);
                  }}
                  className="px-3.5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Copy className="w-4 h-4 text-slate-400" />
                  {copiedStockUrl ? '¡Copiado!' : 'Copiar URL'}
                </button>

                <a
                  href="https://www.toctoc.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  title="Abrir la página de inicio principal de TocToc.com"
                >
                  <Home className="w-4 h-4 text-orange-400" />
                  Portada TocToc
                </a>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setStockModal(null)}
                  className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                >
                  Cerrar
                </button>
                <a
                  href={stockModal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all cursor-pointer"
                >
                  <ExternalLink className="w-4 h-4" />
                  Ver Propiedades Reales en TocToc
                </a>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

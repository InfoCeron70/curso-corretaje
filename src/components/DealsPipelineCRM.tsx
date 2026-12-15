import React, { useState } from 'react';
import { DEFAULT_UF_VALUE } from '../services/economicIndicators';
import { 
  Building2, 
  DollarSign, 
  ChevronRight, 
  ChevronLeft, 
  Plus, 
  CheckCircle2, 
  Clock, 
  Filter, 
  TrendingUp, 
  FileCheck, 
  Phone, 
  User, 
  MapPin, 
  Tag, 
  Trash2, 
  Sparkles, 
  Layers,
  Award
} from 'lucide-react';

export type PipelineStage = 
  | 'prospeccion'
  | 'acm_pitch'
  | 'captacion_exclusiva'
  | 'portales_visitas'
  | 'oferta_arras'
  | 'promesa_titulos'
  | 'cbr_comision_cobrada';

export interface DealItem {
  id: string;
  title: string;
  propertyType: 'Departamento' | 'Casa' | 'Oficina' | 'Parcela' | 'Local';
  comuna: string;
  priceUF: number;
  stage: PipelineStage;
  ownerName: string;
  ownerPhone: string;
  daysInStage: number;
  isExclusive: boolean;
  commissionRate: number; // usually 2%
  documentsReady: string[]; // e.g., ['rol', 'dominio', 'ggcc']
  notes: string;
}

const INITIAL_DEALS: DealItem[] = [
  {
    id: 'deal-1',
    title: 'Depto 2D2B Parque Araucano',
    propertyType: 'Departamento',
    comuna: 'Las Condes',
    priceUF: 7400,
    stage: 'portales_visitas',
    ownerName: 'Gonzalo Fuenzalida',
    ownerPhone: '+56 9 8452 1102',
    daysInStage: 12,
    isExclusive: true,
    commissionRate: 2.0,
    documentsReady: ['rol', 'dominio', 'ggcc', 'plano'],
    notes: '3 visitas agendadas para el sábado. Interés alto de familia joven.'
  },
  {
    id: 'deal-2',
    title: 'Casa Colonial Pedro de Valdivia Norte',
    propertyType: 'Casa',
    comuna: 'Providencia',
    priceUF: 14200,
    stage: 'promesa_titulos',
    ownerName: 'Bernardita Matte',
    ownerPhone: '+56 9 7321 9900',
    daysInStage: 18,
    isExclusive: true,
    commissionRate: 2.0,
    documentsReady: ['rol', 'dominio', 'hipotecas', 'recepcion'],
    notes: 'Estudio de títulos en revisión por el Banco BCI. Minuta de alzamiento lista.'
  },
  {
    id: 'deal-3',
    title: 'Depto 1D1B Metro Irarrázaval',
    propertyType: 'Departamento',
    comuna: 'Ñuñoa',
    priceUF: 3650,
    stage: 'cbr_comision_cobrada',
    ownerName: 'Esteban Morales',
    ownerPhone: '+56 9 6554 2210',
    daysInStage: 4,
    isExclusive: true,
    commissionRate: 2.0,
    documentsReady: ['rol', 'dominio', 'ggcc', 'recepcion', 'cbr'],
    notes: 'Inscripción en CBRS completada a Fs. 1204. Comisión pagada con vale vista.'
  },
  {
    id: 'deal-4',
    title: 'Parcela 5.000 m² Orilla de Lago',
    propertyType: 'Parcela',
    comuna: 'Puerto Varas',
    priceUF: 4800,
    stage: 'acm_pitch',
    ownerName: 'Agustín Vial',
    ownerPhone: '+56 9 9123 4455',
    daysInStage: 5,
    isExclusive: false,
    commissionRate: 2.0,
    documentsReady: ['rol'],
    notes: 'Reunión de presentación de ACM y defensa de exclusividad agendada para mañana.'
  },
  {
    id: 'deal-5',
    title: 'Depto 2D1B Metro El Llano',
    propertyType: 'Departamento',
    comuna: 'San Miguel',
    priceUF: 3200,
    stage: 'oferta_arras',
    ownerName: 'Claudia Sepúlveda',
    ownerPhone: '+56 9 8877 6655',
    daysInStage: 3,
    isExclusive: true,
    commissionRate: 2.0,
    documentsReady: ['rol', 'dominio', 'ggcc'],
    notes: 'Carta oferta por UF 3.100 recibida. En negociación con el propietario.'
  }
];

const STAGES_CONFIG: { id: PipelineStage; title: string; color: string; badge: string }[] = [
  { id: 'prospeccion', title: '1. Prospección & Frío', color: 'border-slate-700 bg-slate-900/90', badge: 'Contacto' },
  { id: 'acm_pitch', title: '2. ACM & Pitch Exclusiva', color: 'border-blue-500/40 bg-blue-950/30', badge: 'Defensa 2%' },
  { id: 'captacion_exclusiva', title: '3. Captación Firmada', color: 'border-amber-500/40 bg-amber-950/30', badge: 'Exclusiva' },
  { id: 'portales_visitas', title: '4. Portales & Visitas', color: 'border-indigo-500/40 bg-indigo-950/30', badge: 'Comercialización' },
  { id: 'oferta_arras', title: '5. Oferta & Arras', color: 'border-purple-500/40 bg-purple-950/30', badge: 'Negociación' },
  { id: 'promesa_titulos', title: '6. Promesa & Títulos', color: 'border-orange-500/40 bg-orange-950/30', badge: 'CBR & Banco' },
  { id: 'cbr_comision_cobrada', title: '7. CBR & Cobrada', color: 'border-emerald-500/40 bg-emerald-950/30', badge: '¡Éxito!' }
];

interface DealsPipelineCRMProps {
  onEarnXP?: (xp: number, action: string) => void;
  liveUfValue?: number;
}

export const DealsPipelineCRM: React.FC<DealsPipelineCRMProps> = ({ onEarnXP, liveUfValue = DEFAULT_UF_VALUE }) => {
  const [deals, setDeals] = useState<DealItem[]>(INITIAL_DEALS);
  const [filterComuna, setFilterComuna] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState<boolean>(false);

  // New Deal Form State
  const [newDeal, setNewDeal] = useState<{
    title: string;
    propertyType: 'Departamento' | 'Casa' | 'Oficina' | 'Parcela' | 'Local';
    comuna: string;
    priceUF: string;
    ownerName: string;
    ownerPhone: string;
    isExclusive: boolean;
    stage: PipelineStage;
    notes: string;
  }>({
    title: '',
    propertyType: 'Departamento',
    comuna: 'Las Condes',
    priceUF: '4500',
    ownerName: '',
    ownerPhone: '',
    isExclusive: true,
    stage: 'prospeccion',
    notes: ''
  });

  const moveDeal = (dealId: string, direction: 'forward' | 'backward') => {
    const stageOrder: PipelineStage[] = [
      'prospeccion',
      'acm_pitch',
      'captacion_exclusiva',
      'portales_visitas',
      'oferta_arras',
      'promesa_titulos',
      'cbr_comision_cobrada'
    ];

    setDeals(prev => prev.map(d => {
      if (d.id !== dealId) return d;
      const currentIndex = stageOrder.indexOf(d.stage);
      let newIndex = direction === 'forward' ? currentIndex + 1 : currentIndex - 1;
      if (newIndex < 0) newIndex = 0;
      if (newIndex >= stageOrder.length) newIndex = stageOrder.length - 1;

      const newStage = stageOrder[newIndex];
      if (newStage === 'cbr_comision_cobrada' && d.stage !== 'cbr_comision_cobrada' && onEarnXP) {
        onEarnXP(250, `¡Cierre de Venta y Cobro de Comisión!: ${d.title}`);
      } else if (direction === 'forward' && onEarnXP) {
        onEarnXP(50, `Avance en Pipeline: ${d.title} a ${newStage}`);
      }

      return {
        ...d,
        stage: newStage,
        daysInStage: 0
      };
    }));
  };

  const deleteDeal = (dealId: string) => {
    setDeals(prev => prev.filter(d => d.id !== dealId));
  };

  const handleCreateDeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDeal.title || !newDeal.priceUF) return;

    const created: DealItem = {
      id: `deal-${Date.now()}`,
      title: newDeal.title,
      propertyType: newDeal.propertyType,
      comuna: newDeal.comuna,
      priceUF: parseFloat(newDeal.priceUF) || 4000,
      stage: newDeal.stage,
      ownerName: newDeal.ownerName || 'Propietario',
      ownerPhone: newDeal.ownerPhone || '+56 9 0000 0000',
      daysInStage: 0,
      isExclusive: newDeal.isExclusive,
      commissionRate: 2.0,
      documentsReady: ['rol'],
      notes: newDeal.notes || 'Nueva oportunidad registrada en el CRM.'
    };

    setDeals(prev => [created, ...prev]);
    setShowAddModal(false);
    setNewDeal({
      title: '',
      propertyType: 'Departamento',
      comuna: 'Las Condes',
      priceUF: '4500',
      ownerName: '',
      ownerPhone: '',
      isExclusive: true,
      stage: 'prospeccion',
      notes: ''
    });

    if (onEarnXP) {
      onEarnXP(60, 'Nueva propiedad incorporada al Pipeline de Ventas');
    }
  };

  // Metrics Calculations
  const filteredDeals = deals.filter(d => filterComuna === 'all' || d.comuna === filterComuna);
  const totalVolumeUF = filteredDeals.reduce((sum, d) => sum + d.priceUF, 0);
  const totalCommissionUF = filteredDeals.reduce((sum, d) => sum + (d.priceUF * (d.commissionRate / 100)), 0);
  const closedCommissionUF = filteredDeals
    .filter(d => d.stage === 'cbr_comision_cobrada')
    .reduce((sum, d) => sum + (d.priceUF * (d.commissionRate / 100)), 0);
  const activeExclusivesCount = filteredDeals.filter(d => d.isExclusive && d.stage !== 'cbr_comision_cobrada').length;

  return (
    <div className="max-w-[1700px] mx-auto px-3 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-purple-950 to-slate-900 border border-purple-500/30 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 text-xs font-bold uppercase tracking-wider">
              <TrendingUp className="w-3.5 h-3.5" />
              CRM Inmobiliario & Pipeline de Transacciones
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Tablero de Control de Captaciones & Cierres
            </h1>
            <p className="text-slate-300 text-sm max-w-3xl leading-relaxed">
              Administra tu cartera de propiedades en tiempo real a través de las 7 etapas críticas del corretaje chileno, proyectando comisiones líquidas en UF y CLP.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setShowAddModal(true)}
              className="px-4 py-3 rounded-xl bg-gradient-to-r from-purple-600 via-purple-500 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-black text-xs sm:text-sm shadow-lg shadow-purple-600/30 flex items-center gap-2 cursor-pointer active:scale-95 transition-all"
            >
              <Plus className="w-4 h-4" />
              Nueva Captación
            </button>
          </div>
        </div>
      </div>

      {/* KPI Financial Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-1">
          <div className="text-[11px] font-bold text-slate-400 uppercase">Cartera Total Valorizada</div>
          <div className="text-xl sm:text-2xl font-black text-white">
            UF {totalVolumeUF.toLocaleString('es-CL')}
          </div>
          <div className="text-[11px] text-slate-400 font-mono">
            ~ ${(totalVolumeUF * liveUfValue).toLocaleString('es-CL')} CLP
          </div>
        </div>

        <div className="bg-slate-900/90 border border-purple-500/40 rounded-2xl p-4 space-y-1">
          <div className="text-[11px] font-bold text-purple-300 uppercase">Comisión Proyectada (2%)</div>
          <div className="text-xl sm:text-2xl font-black text-purple-400">
            UF {totalCommissionUF.toLocaleString('es-CL', { maximumFractionDigits: 1 })}
          </div>
          <div className="text-[11px] text-purple-300/80 font-mono">
            ~ ${(totalCommissionUF * liveUfValue).toLocaleString('es-CL', { maximumFractionDigits: 0 })} CLP
          </div>
        </div>

        <div className="bg-slate-900/90 border border-emerald-500/40 rounded-2xl p-4 space-y-1">
          <div className="text-[11px] font-bold text-emerald-400 uppercase">Comisión Cobrada & Facturada</div>
          <div className="text-xl sm:text-2xl font-black text-emerald-400">
            UF {closedCommissionUF.toLocaleString('es-CL', { maximumFractionDigits: 1 })}
          </div>
          <div className="text-[11px] text-emerald-300/80 font-mono">
            ~ ${(closedCommissionUF * liveUfValue).toLocaleString('es-CL', { maximumFractionDigits: 0 })} CLP
          </div>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-1">
          <div className="text-[11px] font-bold text-amber-400 uppercase">Exclusivas Activas en Portales</div>
          <div className="text-xl sm:text-2xl font-black text-white">
            {activeExclusivesCount} Propiedades
          </div>
          <div className="text-[11px] text-amber-300/80">
            100% Blindadas con Orden de Venta
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex items-center justify-between gap-3 bg-slate-900 border border-slate-800 p-3 rounded-xl text-xs">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-purple-400" />
          <span className="font-bold text-slate-300">Filtrar por Comuna:</span>
          <select
            value={filterComuna}
            onChange={(e) => setFilterComuna(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-1 text-white font-bold outline-none"
          >
            <option value="all">Todas las Comunas</option>
            <option value="Las Condes">Las Condes</option>
            <option value="Providencia">Providencia</option>
            <option value="Ñuñoa">Ñuñoa</option>
            <option value="San Miguel">San Miguel</option>
            <option value="Puerto Varas">Puerto Varas</option>
          </select>
        </div>

        <div className="text-slate-400 text-[11px]">
          Mostrando <strong>{filteredDeals.length}</strong> operaciones activas
        </div>
      </div>

      {/* Kanban Board Container (7 columns horizontal scroll) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-3 overflow-x-auto pb-4">
        {STAGES_CONFIG.map((col) => {
          const colDeals = filteredDeals.filter(d => d.stage === col.id);
          const colVolumeUF = colDeals.reduce((sum, d) => sum + d.priceUF, 0);

          return (
            <div
              key={col.id}
              className={`rounded-2xl border p-3 flex flex-col justify-between min-w-[240px] space-y-3 ${col.color}`}
            >
              {/* Column Header */}
              <div className="border-b border-slate-800 pb-2 space-y-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-black text-white">{col.title}</h3>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-slate-800 text-slate-300">
                    {colDeals.length}
                  </span>
                </div>
                <div className="text-[10px] text-slate-400 font-mono">
                  UF {colVolumeUF.toLocaleString('es-CL')}
                </div>
              </div>

              {/* Deal Cards Container */}
              <div className="space-y-2.5 flex-1 min-h-[300px]">
                {colDeals.length === 0 ? (
                  <div className="h-full flex items-center justify-center p-4 border border-dashed border-slate-800 rounded-xl text-[11px] text-slate-600 text-center">
                    Sin operaciones en esta etapa
                  </div>
                ) : (
                  colDeals.map((deal) => {
                    const commissionUF = deal.priceUF * (deal.commissionRate / 100);

                    return (
                      <div
                        key={deal.id}
                        className="bg-slate-950/90 border border-slate-800/90 hover:border-purple-500/50 rounded-xl p-3 shadow-md space-y-2.5 transition-all text-xs group"
                      >
                        {/* Header & Badges */}
                        <div className="flex items-start justify-between gap-1">
                          <div>
                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800 inline-block mb-1">
                              {deal.propertyType}
                            </span>
                            <h4 className="font-black text-white leading-tight">{deal.title}</h4>
                          </div>
                          {deal.isExclusive && (
                            <span className="text-[9px] font-black uppercase px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 shrink-0">
                              Exclusiva
                            </span>
                          )}
                        </div>

                        {/* Location & Client */}
                        <div className="space-y-1 text-[11px] text-slate-400">
                          <div className="flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-purple-400 shrink-0" />
                            <span>{deal.comuna}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <User className="w-3 h-3 text-slate-500 shrink-0" />
                            <span className="truncate">{deal.ownerName}</span>
                          </div>
                        </div>

                        {/* Pricing & Commission */}
                        <div className="bg-slate-900 p-2 rounded-lg border border-slate-800/80 flex items-center justify-between">
                          <div>
                            <div className="text-[10px] text-slate-500 uppercase">Precio</div>
                            <div className="text-xs font-black text-white">UF {deal.priceUF.toLocaleString('es-CL')}</div>
                          </div>
                          <div className="text-right">
                            <div className="text-[10px] text-purple-400 uppercase">Comisión (2%)</div>
                            <div className="text-xs font-black text-purple-300">UF {commissionUF.toLocaleString('es-CL')}</div>
                          </div>
                        </div>

                        {/* Notes preview */}
                        {deal.notes && (
                          <p className="text-[10px] text-slate-400 italic line-clamp-2 bg-slate-900/50 p-1.5 rounded border border-slate-900">
                            "{deal.notes}"
                          </p>
                        )}

                        {/* Action Movements */}
                        <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between gap-1">
                          <button
                            onClick={() => moveDeal(deal.id, 'backward')}
                            disabled={deal.stage === 'prospeccion'}
                            title="Retroceder etapa"
                            className="p-1 rounded bg-slate-900 hover:bg-slate-800 disabled:opacity-30 text-slate-400 hover:text-white cursor-pointer"
                          >
                            <ChevronLeft className="w-3.5 h-3.5" />
                          </button>

                          <button
                            onClick={() => deleteDeal(deal.id)}
                            title="Eliminar del pipeline"
                            className="p-1 rounded bg-slate-900 hover:bg-red-950 text-slate-500 hover:text-red-400 cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>

                          <button
                            onClick={() => moveDeal(deal.id, 'forward')}
                            disabled={deal.stage === 'cbr_comision_cobrada'}
                            title="Avanzar etapa"
                            className="px-2 py-1 rounded bg-purple-600/80 hover:bg-purple-600 disabled:opacity-30 text-white font-bold flex items-center gap-1 cursor-pointer"
                          >
                            <span className="text-[10px]">Avanzar</span>
                            <ChevronRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Deal Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Building2 className="w-5 h-5 text-purple-400" />
                <h3 className="text-base font-black text-white">Registrar Nueva Captación</h3>
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-white cursor-pointer text-sm"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateDeal} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-300 block mb-1">Título de la Propiedad</label>
                <input
                  type="text"
                  required
                  value={newDeal.title}
                  onChange={(e) => setNewDeal({ ...newDeal, title: e.target.value })}
                  placeholder="Ej: Depto 3D2B El Golf"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-bold outline-none focus:border-purple-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-slate-300 block mb-1">Tipo</label>
                  <select
                    value={newDeal.propertyType}
                    onChange={(e: any) => setNewDeal({ ...newDeal, propertyType: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white outline-none"
                  >
                    <option value="Departamento">Departamento</option>
                    <option value="Casa">Casa</option>
                    <option value="Oficina">Oficina</option>
                    <option value="Parcela">Parcela</option>
                    <option value="Local">Local</option>
                  </select>
                </div>
                <div>
                  <label className="font-bold text-slate-300 block mb-1">Comuna</label>
                  <input
                    type="text"
                    required
                    value={newDeal.comuna}
                    onChange={(e) => setNewDeal({ ...newDeal, comuna: e.target.value })}
                    placeholder="Comuna"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-slate-300 block mb-1">Precio (UF)</label>
                  <input
                    type="number"
                    required
                    value={newDeal.priceUF}
                    onChange={(e) => setNewDeal({ ...newDeal, priceUF: e.target.value })}
                    placeholder="4500"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-amber-400 font-bold outline-none focus:border-purple-500"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-300 block mb-1">Etapa Inicial</label>
                  <select
                    value={newDeal.stage}
                    onChange={(e: any) => setNewDeal({ ...newDeal, stage: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white outline-none"
                  >
                    <option value="prospeccion">1. Prospección</option>
                    <option value="acm_pitch">2. ACM & Pitch</option>
                    <option value="captacion_exclusiva">3. Captación Exclusiva</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-slate-300 block mb-1">Nombre Propietario</label>
                  <input
                    type="text"
                    value={newDeal.ownerName}
                    onChange={(e) => setNewDeal({ ...newDeal, ownerName: e.target.value })}
                    placeholder="Nombre"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white outline-none"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-300 block mb-1">Teléfono</label>
                  <input
                    type="text"
                    value={newDeal.ownerPhone}
                    onChange={(e) => setNewDeal({ ...newDeal, ownerPhone: e.target.value })}
                    placeholder="+56 9 ..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-300 block mb-1">Notas / Próxima Acción</label>
                <textarea
                  rows={2}
                  value={newDeal.notes}
                  onChange={(e) => setNewDeal({ ...newDeal, notes: e.target.value })}
                  placeholder="Ej: Enviar ACM por correo y agendar visita el jueves."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white outline-none focus:border-purple-500 resize-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-bold cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-black cursor-pointer shadow-lg shadow-purple-600/30"
                >
                  Guardar Oportunidad
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

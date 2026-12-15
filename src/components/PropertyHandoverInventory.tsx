import React, { useState } from 'react';
import { 
  ClipboardCheck, 
  Key, 
  Zap, 
  Droplets, 
  Flame, 
  Home, 
  FileText, 
  Printer, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  Camera, 
  Plus, 
  Trash2, 
  UserCheck, 
  Copy, 
  Check, 
  Calendar,
  Layers,
  ShieldCheck,
  Building
} from 'lucide-react';

export type ConditionState = 'excelente' | 'bueno' | 'regular' | 'deteriorado' | 'no_aplica';

export interface RoomItem {
  id: string;
  name: string;
  condition: ConditionState;
  observations: string;
  hasPhotoProof: boolean;
}

export interface RoomInventory {
  roomName: string;
  items: RoomItem[];
}

export interface MeterReading {
  utility: 'Luz / Electricidad' | 'Agua Potable' | 'Gas de Cañería / Balón' | 'Agua Caliente / Remarcador';
  provider: string;
  meterNumber: string;
  currentReading: string;
  unit: string;
  isUpToDate: boolean;
}

export interface HandoverState {
  actType: 'check_in' | 'check_out' | 'compraventa_final';
  propertyAddress: string;
  commune: string;
  rolSII: string;
  date: string;
  
  // Parties
  ownerName: string;
  ownerRut: string;
  occupantName: string; // Tenant or Buyer
  occupantRut: string;
  brokerName: string;
  brokerRut: string;

  // Keys & Controls
  mainDoorKeys: number;
  roomKeys: number;
  buildingAccessCards: number;
  parkingControls: number;
  mailboxKeys: number;
  storageKeys: number;

  // Utilities
  meters: MeterReading[];

  // Rooms Inventory
  rooms: RoomInventory[];

  // General observations
  generalNotes: string;
  guaranteeDeductionsEstimateCLP: number;
}

const INITIAL_ROOMS: RoomInventory[] = [
  {
    roomName: 'Acceso Principal & Hall',
    items: [
      { id: '1', name: 'Chapa de seguridad y cerradura', condition: 'excelente', observations: 'Cerradura Yale con 3 copias operativas', hasPhotoProof: true },
      { id: '2', name: 'Puerta principal y marco', condition: 'bueno', observations: 'Sin golpes visibles, mirilla limpia', hasPhotoProof: true },
      { id: '3', name: 'Piso flotante / porcelanato', condition: 'bueno', observations: 'Limpio, sin tablas levantadas', hasPhotoProof: true },
      { id: '4', name: 'Campanilla / Citófono', condition: 'excelente', observations: 'Conexión con conserjería probada OK', hasPhotoProof: false }
    ]
  },
  {
    roomName: 'Living & Comedor',
    items: [
      { id: '5', name: 'Pintura muros y cielo', condition: 'bueno', observations: 'Color blanco invierno, 2 pequeños agujeros de cuadro tapados', hasPhotoProof: true },
      { id: '6', name: 'Ventanales y rieles de aluminio', condition: 'bueno', observations: 'Cierre hermético funcional, correderas suaves', hasPhotoProof: false },
      { id: '7', name: 'Enchufes e interruptores', condition: 'excelente', observations: 'Todos con voltaje verificado', hasPhotoProof: false },
      { id: '8', name: 'Cortinas Roller / Mallas de seguridad', condition: 'excelente', observations: 'Roller Blackout sin manchas', hasPhotoProof: true }
    ]
  },
  {
    roomName: 'Cocina & Loggia',
    items: [
      { id: '9', name: 'Encimera a gas / eléctrica', condition: 'excelente', observations: '4 platos encendiendo con chispero eléctrico', hasPhotoProof: true },
      { id: '10', name: 'Horno empotrado y campana', condition: 'bueno', observations: 'Filtro desengrasado, luz interior operativa', hasPhotoProof: true },
      { id: '11', name: 'Muebles de cocina y bisagras', condition: 'bueno', observations: 'Cubiertas de granito sin fisuras', hasPhotoProof: true },
      { id: '12', name: 'Grifería y lavaplatos', condition: 'excelente', observations: 'Sin fugas bajo cubierta, monomando suave', hasPhotoProof: true },
      { id: '13', name: 'Calefont / Caldera', condition: 'bueno', observations: 'Sello Verde SEC vigente con mantención 2025', hasPhotoProof: true }
    ]
  },
  {
    roomName: 'Dormitorio Principal',
    items: [
      { id: '14', name: 'Puerta interior y manilla', condition: 'bueno', observations: 'Cierra perfectamente sin rozar el piso', hasPhotoProof: false },
      { id: '15', name: 'Closet / Walking Closet', condition: 'excelente', observations: 'Cajoneras y barras de colgar impecables', hasPhotoProof: true },
      { id: '16', name: 'Pintura y zócalos', condition: 'bueno', observations: 'Sin piquetes ni humedad', hasPhotoProof: true }
    ]
  },
  {
    roomName: 'Baño Principal En Suite',
    items: [
      { id: '17', name: 'WC y estanque', condition: 'excelente', observations: 'Descarga eficiente, sello de silicona nuevo', hasPhotoProof: true },
      { id: '18', name: 'Tina / Shower door', condition: 'bueno', observations: 'Vidrio templado limpio y sellos antihongos', hasPhotoProof: true },
      { id: '19', name: 'Vanitorio y espejo', condition: 'excelente', observations: 'Desagüe rápido, sin fisuras en loza', hasPhotoProof: true },
      { id: '20', name: 'Extractor de aire', condition: 'bueno', observations: 'Extractor automático operando sin ruido', hasPhotoProof: false }
    ]
  }
];

const INITIAL_HANDOVER_STATE: HandoverState = {
  actType: 'check_in',
  propertyAddress: 'Av. Cristobal Colón 4520, Depto 804',
  commune: 'Las Condes, Santiago',
  rolSII: '1402-95',
  date: new Date().toISOString().split('T')[0],
  ownerName: 'Inversiones El Roble SpA / Juan Pablo Larraín',
  ownerRut: '77.302.810-4',
  occupantName: 'Camila Francisca Rojas Baeza',
  occupantRut: '18.942.301-2',
  brokerName: 'Corretaje Propiedades Pro / Gabriel Montes',
  brokerRut: '15.602.819-7',
  mainDoorKeys: 3,
  roomKeys: 4,
  buildingAccessCards: 2,
  parkingControls: 1,
  mailboxKeys: 2,
  storageKeys: 2,
  meters: [
    { utility: 'Luz / Electricidad', provider: 'Enel Distribución', meterNumber: 'EN-8492014', currentReading: '42.850', unit: 'kWh', isUpToDate: true },
    { utility: 'Agua Potable', provider: 'Aguas Andinas', meterNumber: 'AA-39482', currentReading: '1.248', unit: 'm³', isUpToDate: true },
    { utility: 'Gas de Cañería / Balón', provider: 'Metrogas', meterNumber: 'MG-109283', currentReading: '894', unit: 'm³', isUpToDate: true },
    { utility: 'Agua Caliente / Remarcador', provider: 'Gasto Común Edificio', meterNumber: 'REM-804', currentReading: '312', unit: 'm³', isUpToDate: true }
  ],
  rooms: INITIAL_ROOMS,
  generalNotes: 'Se hace entrega formal del departamento limpio y aseado. El arrendatario dispone de un plazo fatal de 5 días hábiles a contar de la firma para informar cualquier observación oculta.',
  guaranteeDeductionsEstimateCLP: 0
};

export const PropertyHandoverInventory: React.FC = () => {
  const [data, setData] = useState<HandoverState>(INITIAL_HANDOVER_STATE);
  const [activeTab, setActiveTab] = useState<'inventory' | 'meters_keys' | 'certificate_preview'>('inventory');
  const [copied, setCopied] = useState<boolean>(false);

  const handleUpdateItemCondition = (roomIndex: number, itemId: string, newCondition: ConditionState) => {
    setData(prev => {
      const updatedRooms = [...prev.rooms];
      updatedRooms[roomIndex].items = updatedRooms[roomIndex].items.map(item => 
        item.id === itemId ? { ...item, condition: newCondition } : item
      );
      return { ...prev, rooms: updatedRooms };
    });
  };

  const handleUpdateItemObs = (roomIndex: number, itemId: string, obs: string) => {
    setData(prev => {
      const updatedRooms = [...prev.rooms];
      updatedRooms[roomIndex].items = updatedRooms[roomIndex].items.map(item => 
        item.id === itemId ? { ...item, observations: obs } : item
      );
      return { ...prev, rooms: updatedRooms };
    });
  };

  const handleUpdateMeter = (index: number, field: keyof MeterReading, val: any) => {
    setData(prev => {
      const updatedMeters = [...prev.meters];
      updatedMeters[index] = { ...updatedMeters[index], [field]: val };
      return { ...prev, meters: updatedMeters };
    });
  };

  const handleCopyAct = () => {
    const text = generateActText();
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const generateActText = () => {
    const isCheckIn = data.actType === 'check_in';
    const title = data.actType === 'check_in' 
      ? 'ACTA NOTARIAL DE ENTREGA MATERIAL E INVENTARIO DE RECEPCIÓN (CHECK-IN)'
      : data.actType === 'check_out'
        ? 'ACTA DE DEVOLUCIÓN DE INMUEBLE Y LIQUIDACIÓN DE GARANTÍA (CHECK-OUT)'
        : 'ACTA DE ENTREGA MATERIAL DEFINITIVA - COMPRAVENTA DE INMUEBLE';

    let content = `${title}\n\n`;
    content += `En Santiago de Chile, a ${data.date}.\n\n`;
    content += `1. PARTES COMPARECIENTES:\n`;
    content += `- PROPIETARIO / ARRENDADOR: ${data.ownerName}, RUT: ${data.ownerRut}\n`;
    content += `- ARRENDATARIO / COMPRADOR: ${data.occupantName}, RUT: ${data.occupantRut}\n`;
    content += `- MINISTRO DE FE / CORREDOR: ${data.brokerName}, RUT: ${data.brokerRut}\n\n`;
    content += `2. INDIVIDUALIZACIÓN DEL INMUEBLE:\n`;
    content += `Inmueble ubicado en ${data.propertyAddress}, comuna de ${data.commune}, Rol SII ${data.rolSII}.\n\n`;
    content += `3. ENTREGA DE LLAVES Y DISPOSITIVOS DE ACCESO:\n`;
    content += `- Llaves puerta principal: ${data.mainDoorKeys} unidades.\n`;
    content += `- Llaves de dormitorios/puertas interiores: ${data.roomKeys} unidades.\n`;
    content += `- Tarjetas / Chips de acceso al edificio: ${data.buildingAccessCards} unidades.\n`;
    content += `- Controles remotos de portón vehicular: ${data.parkingControls} unidades.\n`;
    content += `- Llaves de buzón y bodega: ${data.mailboxKeys + data.storageKeys} unidades.\n\n`;
    content += `4. ESTADO DE MEDIDORES Y SERVICIOS BÁSICOS AL MOMENTO DEL ACTA:\n`;
    data.meters.forEach(m => {
      content += `- ${m.utility} (${m.provider}): N° Medidor ${m.meterNumber} | Lectura: ${m.currentReading} ${m.unit} [${m.isUpToDate ? 'Al Día' : 'Con Saldo Pendiente'}]\n`;
    });
    content += `\n5. INVENTARIO Y ESTADO DE CONSERVACIÓN POR RECINTO:\n`;
    data.rooms.forEach(r => {
      content += `\n[ ${r.roomName.toUpperCase()} ]\n`;
      r.items.forEach(it => {
        content += `  • ${it.name}: Estado ${it.condition.toUpperCase()} | Obs: ${it.observations}\n`;
      });
    });
    content += `\n6. OBSERVACIONES FINALES Y CONFORMIDAD:\n${data.generalNotes}\n\n`;
    content += `\n__________________________________        __________________________________\n`;
    content += `FIRMA PROPIETARIO / ARRENDADOR            FIRMA ARRENDATARIO / COMPRADOR\n`;
    content += `RUT: ${data.ownerRut}                     RUT: ${data.occupantRut}\n\n`;
    content += `__________________________________\n`;
    content += `MINISTRO DE FE / CORREDOR INTERMEDIARIO\n`;
    content += `RUT: ${data.brokerRut}\n`;

    return content;
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-blue-950/40 via-slate-900 to-indigo-950/40 border border-blue-500/30 shadow-2xl relative overflow-hidden">
        <div className="max-w-3xl space-y-2 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-bold uppercase">
            <ClipboardCheck className="w-3.5 h-3.5" />
            Operaciones de Entrega & Cierre
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white">
            Actas Digitales de Entrega Material & Inventario (Check-in / Check-out)
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Genera actas notariales blindadas para entrega de inmuebles en arriendo o compraventa. Registra lecturas de medidores de servicios básicos, inventario detallado por recinto, llaves, controles y respaldo para la restitución de garantías.
          </p>
        </div>
      </div>

      {/* Mode and Tab Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        
        {/* Act Type Selector */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-950">
          <button
            onClick={() => setData({ ...data, actType: 'check_in' })}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              data.actType === 'check_in'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            📥 Entrega Inicial (Check-in)
          </button>
          <button
            onClick={() => setData({ ...data, actType: 'check_out' })}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              data.actType === 'check_out'
                ? 'bg-amber-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            📤 Recepción / Término (Check-out)
          </button>
          <button
            onClick={() => setData({ ...data, actType: 'compraventa_final' })}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              data.actType === 'compraventa_final'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            🏡 Entrega Compraventa Definitiva
          </button>
        </div>

        {/* View Tabs */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('inventory')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'inventory'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Home className="w-3.5 h-3.5" />
            <span>1. Inventario de Recintos</span>
          </button>
          <button
            onClick={() => setActiveTab('meters_keys')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'meters_keys'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Key className="w-3.5 h-3.5" />
            <span>2. Llaves & Medidores</span>
          </button>
          <button
            onClick={() => setActiveTab('certificate_preview')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'certificate_preview'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>3. Acta Formal Imprimible</span>
          </button>
        </div>

      </div>

      {/* TAB 1: INVENTORY PER ROOM */}
      {activeTab === 'inventory' && (
        <div className="space-y-6 animate-in fade-in">
          
          {/* Header Info */}
          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-slate-300 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Building className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span>Datos del Inmueble & Partes Firmantes</span>
            </h3>

            <div className="grid sm:grid-cols-3 gap-3 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700 dark:text-slate-300">Dirección y N° Depto/Casa</label>
                <input
                  type="text"
                  value={data.propertyAddress}
                  onChange={(e) => setData({ ...data, propertyAddress: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 dark:text-slate-300">Comuna</label>
                <input
                  type="text"
                  value={data.commune}
                  onChange={(e) => setData({ ...data, commune: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 dark:text-slate-300">Fecha del Acta</label>
                <input
                  type="date"
                  value={data.date}
                  onChange={(e) => setData({ ...data, date: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 text-xs pt-2 border-t border-slate-100 dark:border-slate-800">
              <div className="space-y-1">
                <label className="font-bold text-slate-700 dark:text-slate-300">Propietario / Arrendador</label>
                <input
                  type="text"
                  value={data.ownerName}
                  onChange={(e) => setData({ ...data, ownerName: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                />
              </div>
              <div className="space-y-1">
                <label className="font-bold text-slate-700 dark:text-slate-300">Arrendatario / Comprador</label>
                <input
                  type="text"
                  value={data.occupantName}
                  onChange={(e) => setData({ ...data, occupantName: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                />
              </div>
            </div>
          </div>

          {/* Rooms List */}
          <div className="space-y-4">
            {data.rooms.map((room, roomIdx) => (
              <div 
                key={room.roomName}
                className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
              >
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-indigo-600 dark:text-indigo-400 flex items-center gap-2">
                    <Home className="w-4 h-4" />
                    <span>{room.roomName} ({room.items.length} elementos auditados)</span>
                  </h4>
                  <span className="text-[10px] text-slate-500">Haz clic en el estado para actualizar</span>
                </div>

                <div className="space-y-3">
                  {room.items.map((item) => (
                    <div 
                      key={item.id}
                      className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800/80 space-y-2.5"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                            {item.name}
                          </span>
                          {item.hasPhotoProof && (
                            <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center gap-1">
                              <Camera className="w-3 h-3" /> Foto OK
                            </span>
                          )}
                        </div>

                        {/* Condition Chips */}
                        <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
                          {(['excelente', 'bueno', 'regular', 'deteriorado'] as ConditionState[]).map((cond) => (
                            <button
                              key={cond}
                              type="button"
                              onClick={() => handleUpdateItemCondition(roomIdx, item.id, cond)}
                              className={`px-2.5 py-1 rounded-lg font-bold uppercase transition-all cursor-pointer ${
                                item.condition === cond
                                  ? cond === 'excelente'
                                    ? 'bg-emerald-600 text-white shadow-sm ring-1 ring-emerald-400'
                                    : cond === 'bueno'
                                      ? 'bg-blue-600 text-white shadow-sm ring-1 ring-blue-400'
                                      : cond === 'regular'
                                        ? 'bg-amber-600 text-white shadow-sm ring-1 ring-amber-400'
                                        : 'bg-rose-600 text-white shadow-sm ring-1 ring-rose-400'
                                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-850'
                              }`}
                            >
                              {cond}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Observations Input */}
                      <input
                        type="text"
                        value={item.observations}
                        onChange={(e) => handleUpdateItemObs(roomIdx, item.id, e.target.value)}
                        placeholder="Agregar observación o detalle técnico..."
                        className="w-full px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs text-slate-800 dark:text-slate-200"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* TAB 2: KEYS & UTILITY METERS */}
      {activeTab === 'meters_keys' && (
        <div className="grid lg:grid-cols-12 gap-6 animate-in fade-in">
          
          {/* Key Deliveries (6 cols) */}
          <div className="lg:col-span-6 space-y-4">
            <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-slate-300 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                <Key className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                <span>Control y Conteo de Llaves & Dispositivos</span>
              </h3>

              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                  <span className="font-bold text-slate-700 dark:text-slate-300">🔑 Llaves Puerta Principal</span>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min={0}
                      value={data.mainDoorKeys}
                      onChange={(e) => setData({ ...data, mainDoorKeys: Number(e.target.value) })}
                      className="w-16 px-2 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-center font-bold"
                    />
                    <span className="text-slate-400 text-[10px]">unid.</span>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                  <span className="font-bold text-slate-700 dark:text-slate-300">🚪 Llaves Puertas Interiores</span>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min={0}
                      value={data.roomKeys}
                      onChange={(e) => setData({ ...data, roomKeys: Number(e.target.value) })}
                      className="w-16 px-2 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-center font-bold"
                    />
                    <span className="text-slate-400 text-[10px]">unid.</span>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                  <span className="font-bold text-slate-700 dark:text-slate-300">💳 Tarjetas / Chips Acceso Edificio</span>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min={0}
                      value={data.buildingAccessCards}
                      onChange={(e) => setData({ ...data, buildingAccessCards: Number(e.target.value) })}
                      className="w-16 px-2 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-center font-bold"
                    />
                    <span className="text-slate-400 text-[10px]">unid.</span>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                  <span className="font-bold text-slate-700 dark:text-slate-300">🚗 Control Remoto Portón Estacionamiento</span>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min={0}
                      value={data.parkingControls}
                      onChange={(e) => setData({ ...data, parkingControls: Number(e.target.value) })}
                      className="w-16 px-2 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-center font-bold"
                    />
                    <span className="text-slate-400 text-[10px]">unid.</span>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                  <span className="font-bold text-slate-700 dark:text-slate-300">📦 Llaves de Bodega y Buzón</span>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min={0}
                      value={data.storageKeys}
                      onChange={(e) => setData({ ...data, storageKeys: Number(e.target.value) })}
                      className="w-16 px-2 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-center font-bold"
                    />
                    <span className="text-slate-400 text-[10px]">unid.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Utility Meters (6 cols) */}
          <div className="lg:col-span-6 space-y-4">
            <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-slate-300 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                <Zap className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Lecturas Oficiales de Medidores de Consumo</span>
              </h3>

              <div className="space-y-3">
                {data.meters.map((meter, mIdx) => (
                  <div 
                    key={meter.utility}
                    className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900 dark:text-white">{meter.utility}</span>
                      <span className="text-[10px] text-slate-500 font-mono">{meter.provider}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-0.5">
                        <label className="text-[10px] text-slate-500">N° Medidor</label>
                        <input
                          type="text"
                          value={meter.meterNumber}
                          onChange={(e) => handleUpdateMeter(mIdx, 'meterNumber', e.target.value)}
                          className="w-full px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-xs"
                        />
                      </div>
                      <div className="space-y-0.5">
                        <label className="text-[10px] text-slate-500">Lectura Actual ({meter.unit})</label>
                        <input
                          type="text"
                          value={meter.currentReading}
                          onChange={(e) => handleUpdateMeter(mIdx, 'currentReading', e.target.value)}
                          className="w-full px-2 py-1 rounded-lg border border-emerald-500/50 bg-emerald-500/10 font-mono font-bold text-emerald-950 dark:text-emerald-200 text-xs"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      )}

      {/* TAB 3: FORMAL PRINTABLE ACT */}
      {activeTab === 'certificate_preview' && (
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6 animate-in fade-in">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <span>Acta Notarial de Entrega Material & Inventario Certificado</span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Documento de respaldo legal listo para firma entre las partes y el corredor ministro de fe.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyAct}
                className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-sm"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copiado al Portapapeles' : 'Copiar Acta'}</span>
              </button>

              <button
                onClick={() => window.print()}
                className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-md shadow-blue-500/20"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Imprimir / Exportar PDF</span>
              </button>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 font-serif text-xs text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-wrap shadow-inner">
            {generateActText()}
          </div>

        </div>
      )}

    </div>
  );
};

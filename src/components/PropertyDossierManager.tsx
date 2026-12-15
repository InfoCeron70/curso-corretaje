import React, { useState, useEffect } from 'react';
import { 
  FolderCheck, 
  Plus, 
  Search, 
  Trash2, 
  Edit3, 
  Save, 
  CheckCircle2, 
  AlertTriangle, 
  Building, 
  Home, 
  MapPin, 
  Phone, 
  User, 
  FileText, 
  Sparkles, 
  Share2, 
  Printer, 
  Cloud,
  Check,
  ChevronRight,
  ShieldCheck,
  Calendar,
  Layers,
  ArrowUpRight
} from 'lucide-react';
import { PropertyFolder, PropertyType } from '../types';
import { PropertyFoldersService } from '../services/propertyFoldersService';
import { useAuth } from '../context/AuthContext';

interface PropertyDossierManagerProps {
  onOpenContractWithFolder?: (folder: PropertyFolder) => void;
}

const PROPERTY_TYPE_LABELS: Record<string, { label: string; icon: any; color: string }> = {
  casa: { label: 'Casa Habitación', icon: Home, color: 'text-amber-400 bg-amber-500/10 border-amber-500/30' },
  departamento: { label: 'Departamento / Copropiedad', icon: Building, color: 'text-sky-400 bg-sky-500/10 border-sky-500/30' },
  herencia: { label: 'Inmueble en Herencia / Sucesión', icon: Layers, color: 'text-purple-400 bg-purple-500/10 border-purple-500/30' },
  terreno: { label: 'Sitio / Parcela / Terreno', icon: MapPin, color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30' }
};

const STATUS_LABELS: Record<string, { label: string; color: string }> = {
  captacion: { label: 'Captación Inicial', color: 'bg-blue-500/20 text-blue-300 border-blue-500/40' },
  en_estudio: { label: 'Estudio de Títulos', color: 'bg-amber-500/20 text-amber-300 border-amber-500/40' },
  promesada: { label: 'Promesada', color: 'bg-purple-500/20 text-purple-300 border-purple-500/40' },
  escriturada: { label: 'Escriturada & Cerrada', color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' },
  archivada: { label: 'Archivada', color: 'bg-slate-700/40 text-slate-400 border-slate-600/40' }
};

// Core 10 key audit items for fast title folder tracking
const KEY_AUDIT_DOCUMENTS = [
  { id: 'cbr_vigencia', label: 'Copia de Dominio Vigente CBR (<30 días)', critical: true },
  { id: 'cbr_gp', label: 'Certificado de Hipotecas y Gravámenes (GP)', critical: true },
  { id: 'cbr_titulos_10', label: 'Títulos de Dominio 10 Años (Escrituras)', critical: true },
  { id: 'sii_contribuciones', label: 'Certificado Deuda Contribuciones (TGR)', critical: true },
  { id: 'dom_numero', label: 'Certificado de Número Municipal (DOM)', critical: false },
  { id: 'dom_no_exprop', label: 'Certificado No Expropiación (SERVIU/DOM)', critical: true },
  { id: 'dom_recepcion', label: 'Recepción Definitiva Total / Parcial', critical: true },
  { id: 'coprop_gastos_comunes', label: 'Certificado No Deuda Gastos Comunes', critical: false },
  { id: 'servicios_basicos', label: 'Cuentas de Servicios al Día (Luz/Agua/Gas)', critical: false },
  { id: 'herencia_auto_posesion', label: 'Inscripción Posesión Efectiva / F4423', critical: true }
];

export const PropertyDossierManager: React.FC<PropertyDossierManagerProps> = ({ onOpenContractWithFolder }) => {
  const { user } = useAuth();
  const [folders, setFolders] = useState<PropertyFolder[]>([]);
  const [selectedFolder, setSelectedFolder] = useState<PropertyFolder | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [isCreatingNew, setIsCreatingNew] = useState<boolean>(false);

  // Form State
  const [formData, setFormData] = useState<Partial<PropertyFolder>>({
    propertyName: '',
    propertyType: 'casa',
    address: '',
    comuna: 'Las Condes',
    siiRole: '',
    priceUF: 4500,
    ownerName: '',
    ownerRut: '',
    ownerPhone: '+56 9 ',
    status: 'captacion',
    checkedDocs: {},
    docNotes: {}
  });

  // Load and subscribe
  useEffect(() => {
    const unsub = PropertyFoldersService.subscribeFolders((updated) => {
      setFolders(updated);
      if (selectedFolder) {
        const fresh = updated.find(f => f.id === selectedFolder.id);
        if (fresh) setSelectedFolder(fresh);
      } else if (updated.length > 0 && !selectedFolder && !isCreatingNew) {
        setSelectedFolder(updated[0]);
      }
    });

    return () => unsub();
  }, [user]);

  // Handle create new
  const handleStartCreate = () => {
    setFormData({
      propertyName: 'Depto. 402 - Av. Providencia',
      propertyType: 'departamento',
      address: 'Av. Providencia 1240, Depto 402',
      comuna: 'Providencia',
      siiRole: '1540-42',
      priceUF: 5200,
      ownerName: 'Carolina Soto Morales',
      ownerRut: '15.420.312-K',
      ownerPhone: '+56 9 8765 4321',
      status: 'captacion',
      checkedDocs: {
        'cbr_vigencia': true,
        'sii_contribuciones': true
      },
      docNotes: {}
    });
    setIsCreatingNew(true);
    setIsEditing(true);
    setSelectedFolder(null);
  };

  const handleStartEdit = (folder: PropertyFolder) => {
    setSelectedFolder(folder);
    setFormData(folder);
    setIsCreatingNew(false);
    setIsEditing(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.propertyName) return;

    const savedId = await PropertyFoldersService.saveFolder({
      id: isCreatingNew ? undefined : selectedFolder?.id,
      propertyName: formData.propertyName || 'Propiedad Sin Título',
      propertyType: formData.propertyType as PropertyType || 'casa',
      address: formData.address || '',
      comuna: formData.comuna || '',
      siiRole: formData.siiRole || '',
      priceUF: Number(formData.priceUF) || 0,
      ownerName: formData.ownerName || '',
      ownerRut: formData.ownerRut || '',
      ownerPhone: formData.ownerPhone || '',
      status: formData.status as any || 'captacion',
      checkedDocs: formData.checkedDocs || {},
      docNotes: formData.docNotes || {}
    });

    setIsEditing(false);
    setIsCreatingNew(false);
    
    // Select newly saved
    const updatedList = PropertyFoldersService.getLocalFolders();
    const found = updatedList.find(f => f.id === savedId);
    if (found) setSelectedFolder(found);
  };

  const handleDelete = async (folderId: string) => {
    if (window.confirm('¿Seguro que deseas eliminar esta carpeta de propiedad?')) {
      await PropertyFoldersService.deleteFolder(folderId);
      if (selectedFolder?.id === folderId) {
        setSelectedFolder(null);
      }
    }
  };

  const handleToggleDocCheck = async (docId: string) => {
    if (!selectedFolder) return;
    const currentChecked = !!selectedFolder.checkedDocs?.[docId];
    const newChecked = {
      ...(selectedFolder.checkedDocs || {}),
      [docId]: !currentChecked
    };

    const updatedFolder: PropertyFolder = {
      ...selectedFolder,
      checkedDocs: newChecked
    };

    setSelectedFolder(updatedFolder);
    await PropertyFoldersService.saveFolder(updatedFolder);
  };

  // Filtered list
  const filteredFolders = folders.filter(f => 
    f.propertyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    f.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
    f.ownerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    f.siiRole.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-blue-950/80 via-slate-900 to-indigo-950/80 border border-blue-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-blue-500/20 border border-blue-500/40 text-blue-400">
            <FolderCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
              <span>Carpetas de Títulos & Captaciones</span>
              {user ? (
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold flex items-center gap-1">
                  <Cloud className="w-3 h-3 text-emerald-400" /> Sincronizado en Firestore
                </span>
              ) : (
                <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-bold">
                  Modo Local (Inicia sesión para guardar en la nube)
                </span>
              )}
            </h2>
            <p className="text-xs text-slate-300">
              Administra el estudio de títulos, checklist legal y datos de tus propiedades captadas.
            </p>
          </div>
        </div>

        <button
          onClick={handleStartCreate}
          className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-black text-xs flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Nueva Propiedad</span>
        </button>
      </div>

      {/* Main Grid: List + Detail / Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Folders List (4 cols) */}
        <div className="lg:col-span-4 space-y-3">
          {/* Search bar */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar por nombre, dirección o ROL SII..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* Cards List */}
          <div className="space-y-2.5 max-h-[600px] overflow-y-auto pr-1">
            {filteredFolders.length === 0 ? (
              <div className="p-8 text-center bg-slate-900/60 border border-dashed border-slate-800 rounded-2xl space-y-3">
                <FolderCheck className="w-8 h-8 text-slate-500 mx-auto" />
                <div className="text-xs text-slate-400">
                  No hay propiedades registradas aún.
                </div>
                <button
                  onClick={handleStartCreate}
                  className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-bold"
                >
                  Crear mi primera carpeta
                </button>
              </div>
            ) : (
              filteredFolders.map((folder) => {
                const isSelected = selectedFolder?.id === folder.id && !isCreatingNew;
                const totalDocs = KEY_AUDIT_DOCUMENTS.length;
                const checkedCount = Object.values(folder.checkedDocs || {}).filter(Boolean).length;
                const pct = Math.round((checkedCount / totalDocs) * 100);
                const typeConfig = PROPERTY_TYPE_LABELS[folder.propertyType] || PROPERTY_TYPE_LABELS.casa;
                const statusConfig = STATUS_LABELS[folder.status] || STATUS_LABELS.captacion;

                return (
                  <div
                    key={folder.id}
                    onClick={() => {
                      setSelectedFolder(folder);
                      setIsEditing(false);
                      setIsCreatingNew(false);
                    }}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer text-left space-y-2.5 ${
                      isSelected
                        ? 'bg-blue-950/40 border-blue-500 shadow-md shadow-blue-500/10'
                        : 'bg-slate-900/90 border-slate-800 hover:border-slate-700 hover:bg-slate-850'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-0.5 min-w-0">
                        <h4 className="text-xs font-black text-white truncate">
                          {folder.propertyName}
                        </h4>
                        <p className="text-[11px] text-slate-400 truncate flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-slate-500 shrink-0" />
                          {folder.comuna ? `${folder.comuna} • ${folder.address}` : folder.address}
                        </p>
                      </div>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border shrink-0 ${statusConfig.color}`}>
                        {statusConfig.label}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-[11px] pt-1 border-t border-slate-800/80">
                      <span className="font-mono font-bold text-amber-400">
                        {folder.priceUF ? `${folder.priceUF.toLocaleString('es-CL')} UF` : 'Sin precio'}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] text-slate-400">Due Diligence:</span>
                        <span className={`font-mono font-bold text-[10px] ${pct >= 80 ? 'text-emerald-400' : pct >= 40 ? 'text-amber-400' : 'text-slate-400'}`}>
                          {checkedCount}/{totalDocs} ({pct}%)
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Column: Detail View or Edit Form (8 cols) */}
        <div className="lg:col-span-8">
          {isEditing ? (
            /* ================= EDIT / CREATE FORM ================= */
            <form onSubmit={handleSave} className="p-5 sm:p-6 bg-slate-900 border border-blue-500/40 rounded-3xl space-y-5 shadow-2xl animate-in fade-in">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-base font-black text-white flex items-center gap-2">
                  <Edit3 className="w-4 h-4 text-blue-400" />
                  {isCreatingNew ? 'Nueva Carpeta de Título Inmobiliario' : `Editar: ${formData.propertyName}`}
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    setIsEditing(false);
                    setIsCreatingNew(false);
                  }}
                  className="text-xs text-slate-400 hover:text-white px-2 py-1 rounded-lg bg-slate-800"
                >
                  Cancelar
                </button>
              </div>

              {/* Form Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                
                {/* Property Name */}
                <div className="sm:col-span-2 space-y-1">
                  <label className="font-bold text-slate-300">Nombre Descriptivo de la Carpeta *</label>
                  <input
                    type="text"
                    required
                    value={formData.propertyName || ''}
                    onChange={(e) => setFormData({ ...formData, propertyName: e.target.value })}
                    placeholder="Ej: Depto 302 Edificio Parque Inglés"
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white font-medium focus:border-blue-500 focus:outline-none"
                  />
                </div>

                {/* Property Type */}
                <div className="space-y-1">
                  <label className="font-bold text-slate-300">Tipo de Inmueble</label>
                  <select
                    value={formData.propertyType || 'casa'}
                    onChange={(e) => setFormData({ ...formData, propertyType: e.target.value as any })}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white focus:border-blue-500 focus:outline-none"
                  >
                    <option value="casa">Casa Habitación</option>
                    <option value="departamento">Departamento / Copropiedad</option>
                    <option value="herencia">Inmueble en Herencia / Sucesión</option>
                    <option value="terreno">Sitio / Parcela / Terreno</option>
                  </select>
                </div>

                {/* Status */}
                <div className="space-y-1">
                  <label className="font-bold text-slate-300">Estado del Proceso</label>
                  <select
                    value={formData.status || 'captacion'}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white focus:border-blue-500 focus:outline-none"
                  >
                    <option value="captacion">Captación Inicial</option>
                    <option value="en_estudio">Estudio de Títulos en Curso</option>
                    <option value="promesada">Promesada (Cierre en Notaría)</option>
                    <option value="escriturada">Escriturada & Cerrada</option>
                    <option value="archivada">Archivada</option>
                  </select>
                </div>

                {/* Address */}
                <div className="space-y-1">
                  <label className="font-bold text-slate-300">Dirección Completa</label>
                  <input
                    type="text"
                    value={formData.address || ''}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="Ej: Av. Apoquindo 4500, Dpto 804"
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>

                {/* Comuna */}
                <div className="space-y-1">
                  <label className="font-bold text-slate-300">Comuna / Ciudad</label>
                  <input
                    type="text"
                    value={formData.comuna || ''}
                    onChange={(e) => setFormData({ ...formData, comuna: e.target.value })}
                    placeholder="Ej: Las Condes"
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>

                {/* SII Rol */}
                <div className="space-y-1">
                  <label className="font-bold text-slate-300">ROL Avalúo SII</label>
                  <input
                    type="text"
                    value={formData.siiRole || ''}
                    onChange={(e) => setFormData({ ...formData, siiRole: e.target.value })}
                    placeholder="Ej: 1420-56"
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white focus:border-blue-500 focus:outline-none font-mono"
                  />
                </div>

                {/* Price in UF */}
                <div className="space-y-1">
                  <label className="font-bold text-slate-300">Precio de Venta / Arriendo (UF)</label>
                  <input
                    type="number"
                    value={formData.priceUF || ''}
                    onChange={(e) => setFormData({ ...formData, priceUF: Number(e.target.value) })}
                    placeholder="Ej: 6500"
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white focus:border-blue-500 focus:outline-none font-mono"
                  />
                </div>

                {/* Owner Name */}
                <div className="space-y-1">
                  <label className="font-bold text-slate-300">Nombre del Propietario / Cliente</label>
                  <input
                    type="text"
                    value={formData.ownerName || ''}
                    onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                    placeholder="Ej: Rodrigo Martínez González"
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>

                {/* Owner RUT & Phone */}
                <div className="space-y-1">
                  <label className="font-bold text-slate-300">RUT Propietario</label>
                  <input
                    type="text"
                    value={formData.ownerRut || ''}
                    onChange={(e) => setFormData({ ...formData, ownerRut: e.target.value })}
                    placeholder="Ej: 13.560.890-4"
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white focus:border-blue-500 focus:outline-none font-mono"
                  />
                </div>

                <div className="sm:col-span-2 space-y-1">
                  <label className="font-bold text-slate-300">Teléfono / WhatsApp de Contacto</label>
                  <input
                    type="text"
                    value={formData.ownerPhone || ''}
                    onChange={(e) => setFormData({ ...formData, ownerPhone: e.target.value })}
                    placeholder="+56 9 1234 5678"
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white focus:border-blue-500 focus:outline-none font-mono"
                  />
                </div>

              </div>

              {/* Submit Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setIsEditing(false);
                    setIsCreatingNew(false);
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-bold text-xs hover:bg-slate-700"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-black text-xs flex items-center gap-2 shadow-lg shadow-blue-500/20"
                >
                  <Save className="w-4 h-4" />
                  <span>Guardar Carpeta</span>
                </button>
              </div>
            </form>
          ) : selectedFolder ? (
            /* ================= DETAIL VIEW ================= */
            <div className="p-5 sm:p-6 bg-slate-900/90 border border-slate-800 rounded-3xl space-y-6 shadow-xl">
              
              {/* Detail Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-lg font-black text-white">
                      {selectedFolder.propertyName}
                    </h3>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${STATUS_LABELS[selectedFolder.status]?.color}`}>
                      {STATUS_LABELS[selectedFolder.status]?.label}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    {selectedFolder.address} ({selectedFolder.comuna || 'Sin comuna'}) • ROL SII: <span className="font-mono text-amber-400 font-bold">{selectedFolder.siiRole || 'S/R'}</span>
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => handleStartEdit(selectedFolder)}
                    className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs flex items-center gap-1.5 transition-colors"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Editar</span>
                  </button>
                  <button
                    onClick={() => handleDelete(selectedFolder.id)}
                    className="p-2 rounded-xl bg-slate-800 hover:bg-rose-950/60 text-slate-400 hover:text-rose-400 font-bold text-xs transition-colors"
                    title="Eliminar carpeta"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Quick Info Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800/80 space-y-0.5">
                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Precio Publicado</span>
                  <div className="text-sm font-black font-mono text-amber-400">
                    {selectedFolder.priceUF ? `${selectedFolder.priceUF.toLocaleString('es-CL')} UF` : 'A consultar'}
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800/80 space-y-0.5">
                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Comisión Sugerida (2%)</span>
                  <div className="text-sm font-black font-mono text-emerald-400">
                    {selectedFolder.priceUF ? `${(selectedFolder.priceUF * 0.02).toFixed(1)} UF + IVA` : '0 UF'}
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800/80 space-y-0.5">
                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Propietario</span>
                  <div className="text-xs font-bold text-white truncate">
                    {selectedFolder.ownerName || 'Sin asignar'}
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono">
                    {selectedFolder.ownerRut || ''}
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800/80 space-y-0.5">
                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Contacto Directo</span>
                  <div className="text-xs font-bold text-sky-400 font-mono truncate">
                    {selectedFolder.ownerPhone || 'Sin teléfono'}
                  </div>
                </div>
              </div>

              {/* Due Diligence Checklist Section */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-blue-400" />
                    <h4 className="text-xs font-black text-white uppercase tracking-wider">
                      Checklist Auditoría Legal (10 Años)
                    </h4>
                  </div>
                  <span className="text-xs font-mono font-bold text-blue-400">
                    {Object.values(selectedFolder.checkedDocs || {}).filter(Boolean).length} / {KEY_AUDIT_DOCUMENTS.length} Recaudados
                  </span>
                </div>

                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Marca los certificados conforme los vayas obteniendo del Conservador (CBR), Tesorería (TGR) o Dirección de Obras (DOM).
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {KEY_AUDIT_DOCUMENTS.map((doc) => {
                    const isChecked = !!selectedFolder.checkedDocs?.[doc.id];
                    return (
                      <div
                        key={doc.id}
                        onClick={() => handleToggleDocCheck(doc.id)}
                        className={`p-2.5 rounded-xl border flex items-center justify-between gap-3 cursor-pointer transition-all ${
                          isChecked 
                            ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200' 
                            : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 ${
                            isChecked ? 'bg-emerald-500 border-emerald-400 text-slate-950' : 'border-slate-600 bg-slate-800'
                          }`}>
                            {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                          </div>
                          <span className="text-[11px] font-bold truncate">
                            {doc.label}
                          </span>
                        </div>
                        {doc.critical && (
                          <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-rose-500/10 text-rose-300 border border-rose-500/30 shrink-0">
                            Crítico
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          ) : (
            <div className="p-12 text-center bg-slate-900/50 border border-dashed border-slate-800 rounded-3xl space-y-3">
              <FolderCheck className="w-12 h-12 text-slate-600 mx-auto" />
              <h3 className="text-sm font-bold text-slate-300">Selecciona o crea una carpeta de propiedad</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Organiza las carpetas de títulos de tus clientes, guarda el checklist de escrituras e inicia contratos de compraventa.
              </p>
              <button
                onClick={handleStartCreate}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-black text-xs inline-flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                <span>Crear Nueva Propiedad</span>
              </button>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};

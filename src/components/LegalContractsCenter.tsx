import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Printer, 
  Download, 
  Copy, 
  Check, 
  ShieldCheck, 
  Building, 
  User, 
  Calendar, 
  CheckCircle2, 
  ClipboardList,
  Save,
  Cloud,
  FolderPlus,
  Trash2,
  Bookmark,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { LEGAL_TEMPLATES } from '../data/legalTemplates';
import { LegalDocumentTemplate, SavedLegalDocument, PropertyFolder } from '../types';
import { SavedDocumentsService, PropertyFoldersService } from '../services/propertyFoldersService';
import { useAuth } from '../context/AuthContext';

export const LegalContractsCenter: React.FC = () => {
  const { user } = useAuth();
  const [selectedTemplate, setSelectedTemplate] = useState<LegalDocumentTemplate>(LEGAL_TEMPLATES[0]);
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'captacion' | 'compraventa' | 'arriendo' | 'cierre'>('all');
  const [savedDocs, setSavedDocs] = useState<SavedLegalDocument[]>([]);
  const [propertyFolders, setPropertyFolders] = useState<PropertyFolder[]>([]);
  
  // Link to a specific property folder (optional)
  const [selectedFolderId, setSelectedFolderId] = useState<string>('');
  const [customDocTitle, setCustomDocTitle] = useState<string>('');
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);

  // Custom values for placeholders
  const [formValues, setFormValues] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    LEGAL_TEMPLATES.forEach(tmpl => {
      tmpl.placeholders.forEach(p => {
        initial[`${tmpl.id}_${p.key}`] = p.defaultValue;
      });
    });
    return initial;
  });

  const [copied, setCopied] = useState<boolean>(false);

  // Subscribe to saved documents and property folders
  useEffect(() => {
    const unsubDocs = SavedDocumentsService.subscribeDocuments((docs) => {
      setSavedDocs(docs);
    });
    const unsubFolders = PropertyFoldersService.subscribeFolders((folders) => {
      setPropertyFolders(folders);
    });

    return () => {
      unsubDocs();
      unsubFolders();
    };
  }, [user]);

  // Filter templates
  const filteredTemplates = LEGAL_TEMPLATES.filter(tmpl => 
    selectedCategory === 'all' ? true : tmpl.category === selectedCategory
  );

  // Generate rendered document with live placeholder replacement
  const getRenderedContent = () => {
    let content = selectedTemplate.defaultContent;
    selectedTemplate.placeholders.forEach(p => {
      const val = formValues[`${selectedTemplate.id}_${p.key}`] || p.defaultValue;
      content = content.replaceAll(`[${p.key}]`, val);
    });
    return content;
  };

  const handleInputChange = (key: string, value: string) => {
    setFormValues(prev => ({
      ...prev,
      [`${selectedTemplate.id}_${key}`]: value
    }));
  };

  // Populate from property folder
  const handleSelectFolder = (folderId: string) => {
    setSelectedFolderId(folderId);
    if (!folderId) return;

    const folder = propertyFolders.find(f => f.id === folderId);
    if (folder) {
      setFormValues(prev => {
        const next = { ...prev };
        // Smart matching common keys
        const tid = selectedTemplate.id;
        if (next[`${tid}_DIRECCION_PROPIEDAD`] !== undefined) next[`${tid}_DIRECCION_PROPIEDAD`] = folder.address;
        if (next[`${tid}_COMUNA`] !== undefined) next[`${tid}_COMUNA`] = folder.comuna;
        if (next[`${tid}_ROL_SII`] !== undefined) next[`${tid}_ROL_SII`] = folder.siiRole;
        if (next[`${tid}_PRECIO_UF`] !== undefined) next[`${tid}_PRECIO_UF`] = String(folder.priceUF);
        if (next[`${tid}_NOMBRE_PROPIETARIO`] !== undefined) next[`${tid}_NOMBRE_PROPIETARIO`] = folder.ownerName;
        if (next[`${tid}_RUT_PROPIETARIO`] !== undefined) next[`${tid}_RUT_PROPIETARIO`] = folder.ownerRut;
        if (next[`${tid}_NOMBRE_CLIENTE`] !== undefined) next[`${tid}_NOMBRE_CLIENTE`] = folder.ownerName;
        if (next[`${tid}_RUT_CLIENTE`] !== undefined) next[`${tid}_RUT_CLIENTE`] = folder.ownerRut;
        return next;
      });
      setCustomDocTitle(`${selectedTemplate.title} - ${folder.propertyName}`);
    }
  };

  // Save document to Firestore / Local
  const handleSaveDocument = async () => {
    setIsSaving(true);
    try {
      const rendered = getRenderedContent();
      const title = customDocTitle.trim() || `${selectedTemplate.title} - ${new Date().toLocaleDateString('es-CL')}`;

      await SavedDocumentsService.saveDocument({
        templateId: selectedTemplate.id,
        templateTitle: selectedTemplate.title,
        category: selectedTemplate.category,
        customTitle: title,
        propertyFolderId: selectedFolderId || undefined,
        formValues: { ...formValues },
        renderedContent: rendered,
        clientName: formValues[`${selectedTemplate.id}_NOMBRE_PROPIETARIO`] || formValues[`${selectedTemplate.id}_NOMBRE_CLIENTE`] || ''
      });

      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (e) {
      console.error('Error saving document:', e);
    } finally {
      setIsSaving(false);
    }
  };

  // Load saved document back to editor
  const handleLoadSavedDoc = (savedDoc: SavedLegalDocument) => {
    const tmpl = LEGAL_TEMPLATES.find(t => t.id === savedDoc.templateId) || selectedTemplate;
    setSelectedTemplate(tmpl);
    setFormValues(prev => ({ ...prev, ...(savedDoc.formValues || {}) }));
    setCustomDocTitle(savedDoc.customTitle);
    if (savedDoc.propertyFolderId) {
      setSelectedFolderId(savedDoc.propertyFolderId);
    }
  };

  const handleDeleteSavedDoc = async (docId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('¿Eliminar este borrador guardado?')) {
      await SavedDocumentsService.deleteDocument(docId);
    }
  };

  const handleCopyDocument = () => {
    navigator.clipboard.writeText(getRenderedContent());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePrint = () => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
          <head>
            <title>${selectedTemplate.title} - Formato Legal</title>
            <style>
              @page { size: letter; margin: 25mm 20mm; }
              body { 
                font-family: 'Times New Roman', Times, serif; 
                line-height: 1.6; 
                padding: 20px; 
                color: #111; 
                font-size: 13.5px; 
              }
              .header { text-align: center; border-bottom: 2px solid #333; padding-bottom: 12px; margin-bottom: 20px; }
              .header h1 { font-size: 16px; text-transform: uppercase; margin: 0 0 6px 0; font-weight: bold; }
              .header p { font-size: 11px; color: #555; margin: 0; }
              pre { 
                white-space: pre-wrap; 
                font-family: 'Times New Roman', Times, serif; 
                font-size: 13.5px;
                text-align: justify;
                line-height: 1.65;
              }
              .footer { 
                margin-top: 40px; 
                border-top: 1px solid #ccc; 
                padding-top: 8px; 
                font-size: 10px; 
                color: #777; 
                display: flex; 
                justify-content: space-between; 
              }
            </style>
          </head>
          <body>
            <div class="header">
              <h1>${selectedTemplate.title}</h1>
              <p>Instrumento Privado Operativo de Corretaje de Propiedades - República de Chile</p>
            </div>
            <pre>${getRenderedContent()}</pre>
            <div class="footer">
              <span>Documento emitido conforme a la legislación civil y mercantil chilena.</span>
              <span>Página 1 de 1</span>
            </div>
            <script>window.print();</script>
          </body>
        </html>
      `);
      printWindow.document.close();
    }
  };

  const handleDownloadTxt = () => {
    const blob = new Blob([getRenderedContent()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedTemplate.id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleResetDefaults = () => {
    const resetValues: Record<string, string> = { ...formValues };
    selectedTemplate.placeholders.forEach(p => {
      resetValues[`${selectedTemplate.id}_${p.key}`] = p.defaultValue;
    });
    setFormValues(resetValues);
    setCustomDocTitle('');
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner: Saved Documents Pill Bar */}
      {savedDocs.length > 0 && (
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-md space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-800 dark:text-slate-300 flex items-center gap-1.5">
              <Bookmark className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
              Tus Borradores Guardados ({savedDocs.length}):
            </span>
            {user && (
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-mono flex items-center gap-1">
                <Cloud className="w-3 h-3" /> Sincronizado en Firestore
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {savedDocs.map(docItem => (
              <div
                key={docItem.id}
                onClick={() => handleLoadSavedDoc(docItem)}
                className="px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-blue-50 dark:bg-slate-950 dark:hover:bg-blue-950/40 border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-500/50 text-xs text-slate-700 dark:text-slate-300 hover:text-blue-900 dark:hover:text-white flex items-center gap-2 cursor-pointer shrink-0 transition-all group shadow-xs"
              >
                <FileText className="w-3 h-3 text-blue-500 dark:text-blue-400 shrink-0" />
                <span className="font-bold max-w-[160px] truncate">{docItem.customTitle}</span>
                <button
                  onClick={(e) => handleDeleteSavedDoc(docItem.id, e)}
                  className="text-slate-400 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity"
                  title="Eliminar"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Category and Template Selector */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <ClipboardList className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              1. Selecciona el Modelo Legal a Redactar
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Minutas blindadas con jurisprudencia y normativa del Código Civil, Código de Comercio y Ley 18.101.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            {[
              { id: 'all', label: 'Todos (10)' },
              { id: 'captacion', label: 'Captación' },
              { id: 'compraventa', label: 'Compraventa' },
              { id: 'arriendo', label: 'Arrendamiento' },
              { id: 'cierre', label: 'Cierre & Canje' }
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as any)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 border border-slate-200 dark:border-slate-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Template Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-2.5">
          {filteredTemplates.map((tmpl) => {
            const isSelected = tmpl.id === selectedTemplate.id;
            return (
              <button
                key={tmpl.id}
                onClick={() => {
                  setSelectedTemplate(tmpl);
                  setCustomDocTitle('');
                }}
                className={`p-3 rounded-2xl text-left border transition-all flex flex-col justify-between cursor-pointer ${
                  isSelected
                    ? 'bg-blue-600 text-white border-blue-500 shadow-lg shadow-blue-600/20 ring-2 ring-blue-400/40'
                    : 'bg-white dark:bg-slate-900/90 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-850 hover:border-slate-300 dark:hover:border-slate-700 shadow-xs'
                }`}
              >
                <div>
                  <span className={`text-[9px] font-extrabold uppercase tracking-wider block mb-1 ${
                    isSelected ? 'text-blue-100' : 'text-blue-600 dark:text-blue-400'
                  }`}>
                    {tmpl.category}
                  </span>
                  <h4 className={`font-bold text-xs leading-snug line-clamp-2 ${
                    isSelected ? 'text-white' : 'text-slate-900 dark:text-slate-200'
                  }`}>
                    {tmpl.title}
                  </h4>
                </div>
                <div className={`flex items-center justify-between mt-2 pt-2 border-t text-[10px] ${
                  isSelected ? 'border-blue-500/60 text-blue-100' : 'border-slate-200 dark:border-slate-800/80 text-slate-500 dark:text-slate-400'
                }`}>
                  <span>{tmpl.placeholders.length} campos</span>
                  {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Grid: Form Inputs + Live Preview */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Form & Property Auto-Fill */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900/95 rounded-3xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-5 shadow-sm dark:shadow-2xl">
          
          <div className="space-y-3 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                  Datos de la Operación y Partes
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Rellena los campos y el texto legal se actualizará al instante.
                </p>
              </div>
              <button
                onClick={handleResetDefaults}
                className="text-[11px] font-medium text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
              >
                Restablecer
              </button>
            </div>

            {/* Auto-fill from property folder selector */}
            {propertyFolders.length > 0 && (
              <div className="p-3 rounded-2xl bg-blue-50/70 dark:bg-slate-950 border border-blue-200 dark:border-blue-500/30 space-y-1.5">
                <label className="text-[11px] font-bold text-blue-800 dark:text-blue-300 flex items-center gap-1.5">
                  <FolderPlus className="w-3.5 h-3.5" />
                  <span>Autocompletar desde una Carpeta de Propiedad:</span>
                </label>
                <select
                  value={selectedFolderId}
                  onChange={(e) => handleSelectFolder(e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none"
                >
                  <option value="">-- Seleccionar Propiedad Captada --</option>
                  {propertyFolders.map(folder => (
                    <option key={folder.id} value={folder.id}>
                      {folder.propertyName} ({folder.address}) - {folder.priceUF} UF
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Form Inputs */}
          <div className="space-y-3.5 max-h-[440px] overflow-y-auto pr-1.5 scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-700">
            {selectedTemplate.placeholders.map((p) => {
              const currentVal = formValues[`${selectedTemplate.id}_${p.key}`] || p.defaultValue;
              return (
                <div key={p.key} className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 block flex items-center justify-between">
                    <span>{p.label}</span>
                    <span className="text-[9px] font-mono text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/90 px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700">
                      [{p.key}]
                    </span>
                  </label>
                  <input
                    type={p.type === 'number' ? 'number' : 'text'}
                    value={currentVal}
                    onChange={(e) => handleInputChange(p.key, e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
              );
            })}
          </div>

          {/* Key Clauses */}
          <div className="p-4 rounded-2xl bg-amber-50/70 dark:bg-slate-950 border border-amber-200 dark:border-slate-800 space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-400 block flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              Cláusulas Protectoras Incluidas:
            </span>
            <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300">
              {selectedTemplate.keyClauses.map((clause, cIdx) => (
                <li key={cIdx} className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 font-bold text-xs mt-0.5">•</span>
                  <span className="text-[11px] text-slate-800 dark:text-slate-300 leading-relaxed font-medium">{clause}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Right Column: Live Preview & Cloud Actions */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900/95 rounded-3xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4 shadow-sm dark:shadow-2xl">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
            <div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                Vista Previa del Documento Redactado
              </h3>
              <span className="text-xs text-slate-600 dark:text-slate-400">
                Formato notarial y legal chileno listo para firma
              </span>
            </div>

            {/* Actions Bar */}
            <div className="flex items-center gap-2 flex-wrap">
              
              {/* Save Draft in Cloud Button */}
              <button
                onClick={handleSaveDocument}
                disabled={isSaving}
                className="px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-md shadow-indigo-600/20 active:scale-95 cursor-pointer"
                title="Guardar borrador en Firestore"
              >
                {saveSuccess ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-300" />
                    <span>¡Guardado!</span>
                  </>
                ) : (
                  <>
                    <Save className="w-3.5 h-3.5" />
                    <span>{isSaving ? 'Guardando...' : 'Guardar Borrador'}</span>
                  </>
                )}
              </button>

              <button
                onClick={handleCopyDocument}
                title="Copiar texto completo"
                className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors border border-slate-200 dark:border-slate-700 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? '¡Copiado!' : 'Copiar'}</span>
              </button>

              <button
                onClick={handleDownloadTxt}
                title="Descargar archivo de texto"
                className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors border border-slate-200 dark:border-slate-700 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">.TXT</span>
              </button>

              <button
                onClick={handlePrint}
                title="Imprimir o Exportar en PDF"
                className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-blue-500/25 transition-all cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Imprimir / PDF</span>
              </button>
            </div>
          </div>

          {/* Document Sheet */}
          <div className="p-5 sm:p-7 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-serif text-xs sm:text-xs text-slate-900 dark:text-slate-200 leading-relaxed whitespace-pre-wrap max-h-[580px] overflow-y-auto scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-700 selection:bg-blue-600 selection:text-white shadow-inner">
            {getRenderedContent()}
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 pt-1">
            <span>⚖️ Válido como instrumento privado conforme a las leyes de la República de Chile.</span>
            <span>{selectedTemplate.placeholders.length} variables reemplazadas</span>
          </div>

        </div>

      </div>

    </div>
  );
};

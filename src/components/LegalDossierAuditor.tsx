import React, { useState, useMemo } from 'react';
import { 
  FolderCheck, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Calendar, 
  FileText, 
  ShieldAlert, 
  Printer, 
  Download, 
  Building, 
  Home, 
  Users, 
  MapPin, 
  Info,
  RefreshCw,
  ExternalLink,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

export type PropertyType = 'casa' | 'departamento' | 'herencia' | 'terreno';

export interface DossierDocRequirement {
  id: string;
  name: string;
  entity: string;
  costEstimate: string;
  onlineUrl?: string;
  maxValidityDays: number; // 30, 60, 90, 0 (no expira)
  criticality: 'Crítica' | 'Importante' | 'Complementaria';
  whyNeeded: string;
  commonDefect: string;
  requiredFor: PropertyType[];
}

const DOSSIER_MASTER_REQUIREMENTS: DossierDocRequirement[] = [
  // CBR & Conservatorio
  {
    id: 'cbr-vigencia',
    name: 'Copia de Dominio Vigente',
    entity: 'Conservador de Bienes Raíces (CBR)',
    costEstimate: '$4.600 - $6.500',
    onlineUrl: 'https://www.cbrs.cl',
    maxValidityDays: 30,
    criticality: 'Crítica',
    whyNeeded: 'Acredita que el vendedor es el dueño legal actual y no ha transferido el bien raíz a terceros.',
    commonDefect: 'Los bancos exigen que tenga menos de 30 o 60 días de emitido; si vence, se frena el estudio de títulos.',
    requiredFor: ['casa', 'departamento', 'herencia', 'terreno']
  },
  {
    id: 'cbr-gp',
    name: 'Certificado de Hipotecas, Gravámenes, Interdicciones y Prohibiciones (GP)',
    entity: 'Conservador de Bienes Raíces (CBR)',
    costEstimate: '$6.600 - $9.200',
    onlineUrl: 'https://www.cbrs.cl',
    maxValidityDays: 30,
    criticality: 'Crítica',
    whyNeeded: 'Verifica si la propiedad está libre de embargos judiciales, litigios, usufructos o prohibiciones de enajenar.',
    commonDefect: 'Hipotecas de créditos ya pagados que no fueron alzadas formalmente en el CBR.',
    requiredFor: ['casa', 'departamento', 'herencia', 'terreno']
  },
  {
    id: 'cbr-titulos-10',
    name: 'Títulos de Dominio de los Últimos 10 Años (Escrituras Matrices)',
    entity: 'Notarías de origen / Archivo Judicial',
    costEstimate: '$10.000 - $25.000',
    maxValidityDays: 0,
    criticality: 'Crítica',
    whyNeeded: 'Permite al abogado del banco revisar la cadena ininterrumpida de transferencias para acreditar la prescripción extraordinaria de 10 años (Art. 2510 Código Civil).',
    commonDefect: 'Falta de copias autorizadas de escrituras otorgadas hace más de 1 año custodiadas en el Archivo Judicial.',
    requiredFor: ['casa', 'departamento', 'herencia', 'terreno']
  },
  {
    id: 'cbr-herencia-inscripcion',
    name: 'Inscripción Especial de Herencia en el Registro de Propiedad CBR',
    entity: 'Conservador de Bienes Raíces (CBR)',
    costEstimate: '$15.000 - $35.000',
    onlineUrl: 'https://www.cbrs.cl',
    maxValidityDays: 0,
    criticality: 'Crítica',
    whyNeeded: 'Inscribe el inmueble a nombre de la comunidad hereditaria. Sin esto, ningún heredero puede promesar ni vender.',
    commonDefect: 'Tener la Posesión Efectiva aprobada en el Registro Civil pero no haberla inscrito en el CBR.',
    requiredFor: ['herencia']
  },
  {
    id: 'sii-f4423',
    name: 'Certificado de Pago o Exención Formulario 4423 (Impuesto a la Herencia)',
    entity: 'Servicio de Impuestos Internos (SII)',
    costEstimate: 'Gratuito en SII.cl',
    onlineUrl: 'https://www.sii.cl',
    maxValidityDays: 0,
    criticality: 'Crítica',
    whyNeeded: 'El Conservador tiene prohibición legal de inscribir la transferencia de un bien heredado si no se acredita el pago o exención del impuesto de la Ley 16.271.',
    commonDefect: 'Olvidar tramitar la resolución de exención tributaria en la oficina del SII correspondiente.',
    requiredFor: ['herencia']
  },

  // DOM & Urbanismo
  {
    id: 'dom-recepcion-final',
    name: 'Certificado de Recepción Definitiva de Obras de Edificación',
    entity: 'Dirección de Obras Municipales (DOM)',
    costEstimate: '$5.000 - $12.000',
    maxValidityDays: 0,
    criticality: 'Crítica',
    whyNeeded: 'Certifica que la vivienda y sus ampliaciones cumplen con la OGUC y los planos aprobados. El tasador bancario solo asigna valor comercial a los m² con recepción final.',
    commonDefect: 'Viviendas con quinchos, segundos pisos o mansardas sin regularizar ni recibir por la DOM.',
    requiredFor: ['casa', 'departamento']
  },
  {
    id: 'dom-permiso-edificacion',
    name: 'Permiso de Edificación y Plano Municipal Aprobado',
    entity: 'Dirección de Obras Municipales (DOM)',
    costEstimate: '$10.000 - $20.000',
    maxValidityDays: 0,
    criticality: 'Importante',
    whyNeeded: 'Permite cotejar las cotas y deslindes arquitectónicos con la realidad en terreno.',
    commonDefect: 'Planos extraviados en la DOM que requieren solicitar búsqueda histórica en archivo comunal.',
    requiredFor: ['casa', 'terreno']
  },
  {
    id: 'dom-cip',
    name: 'Certificado de Informaciones Previas (CIP)',
    entity: 'Dirección de Obras Municipales (DOM)',
    costEstimate: '$6.000 - $15.000',
    maxValidityDays: 180,
    criticality: 'Crítica',
    whyNeeded: 'Fija las normas urbanísticas del PRC (constructibilidad, ocupación, rasantes, usos permitidos y ensanches viales).',
    commonDefect: 'Comprar terrenos sin verificar si están afectados a declaratoria de utilidad pública o ensanche de calles.',
    requiredFor: ['terreno', 'casa']
  },
  {
    id: 'dom-numero-municipal',
    name: 'Certificado de Número Municipal y Afectación a Utilidad Pública',
    entity: 'Dirección de Obras Municipales (DOM)',
    costEstimate: '$4.000 - $9.000',
    maxValidityDays: 60,
    criticality: 'Importante',
    whyNeeded: 'Verifica la numeración oficial del predio asignada por el municipio y que la calle no esté afecta a ensanche.',
    commonDefect: 'Discrepancia entre el número grabado en el letrero de la casa y el folio asignado en la DOM.',
    requiredFor: ['casa', 'terreno', 'herencia']
  },
  {
    id: 'dom-no-expropiacion-mun',
    name: 'Certificado de No Expropiación Municipal',
    entity: 'Dirección de Obras Municipales (DOM)',
    costEstimate: '$3.500 - $8.000',
    maxValidityDays: 60,
    criticality: 'Importante',
    whyNeeded: 'Acredita que el municipio no tiene decretos de expropiación vigentes sobre el terreno.',
    commonDefect: 'Presentar un certificado emitido con más de 60 días de antigüedad.',
    requiredFor: ['casa', 'departamento', 'herencia', 'terreno']
  },
  {
    id: 'minvu-no-expropiacion-serviu',
    name: 'Certificado de No Expropiación SERVIU / MINVU',
    entity: 'Ministerio de Vivienda y Urbanismo (MINVU)',
    costEstimate: 'Gratuito en Serviu en línea',
    onlineUrl: 'https://www.minvu.gob.cl',
    maxValidityDays: 60,
    criticality: 'Importante',
    whyNeeded: 'Acredita que el SERVIU no tiene planes viales ni habitacionales que afecten el lote raíz.',
    commonDefect: 'Descargar el certificado con un ROL matriz en lugar del ROL de la unidad raíz correspondiente.',
    requiredFor: ['casa', 'departamento', 'herencia', 'terreno']
  },

  // Copropiedad Inmobiliaria (Ley 21.442)
  {
    id: 'cop-certificado-deuda',
    name: 'Certificado de Gastos Comunes al Día (Ley 21.442)',
    entity: 'Administración del Condominio / Edificio',
    costEstimate: 'Gratuito por Administración',
    maxValidityDays: 30,
    criticality: 'Crítica',
    whyNeeded: 'Bajo la Ley 21.442 las deudas de gastos comunes siguen al inmueble. El Notario debe dejar constancia de este certificado en la escritura pública.',
    commonDefect: 'Cobros retroactivos de fondos de reserva extraordinarios impagos no declarados por el vendedor.',
    requiredFor: ['departamento']
  },
  {
    id: 'cop-reglamento-cbr',
    name: 'Copia del Reglamento de Copropiedad con Constancia de Inscripción en CBR',
    entity: 'Conservador de Bienes Raíces / Administración',
    costEstimate: '$8.000 - $18.000',
    maxValidityDays: 0,
    criticality: 'Importante',
    whyNeeded: 'Informa sobre cuotas de participación, asignación de estacionamientos/bodegas, y restricciones de uso y mascotas.',
    commonDefect: 'No verificar si el estacionamiento es unidad independiente con ROL propio o derecho de uso y goce exclusivo.',
    requiredFor: ['departamento']
  },

  // Tributario y Servicios
  {
    id: 'tgr-deuda-contribuciones',
    name: 'Certificado de Deuda de Contribuciones (Impuesto Territorial)',
    entity: 'Tesorería General de la República (TGR)',
    costEstimate: 'Gratuito en TGR.cl',
    onlineUrl: 'https://www.tgr.cl',
    maxValidityDays: 30,
    criticality: 'Crítica',
    whyNeeded: 'Verifica si la propiedad está al día o si registra cuotas morosas de contribuciones que generen embargo fiscal.',
    commonDefect: 'Propiedades exentas que cambiaron de avalúo y adeudan cuotas no notificadas.',
    requiredFor: ['casa', 'departamento', 'herencia', 'terreno']
  },
  {
    id: 'sii-avaluo-fiscal',
    name: 'Certificado de Avalúo Fiscal Detallado',
    entity: 'Servicio de Impuestos Internos (SII)',
    costEstimate: 'Gratuito en SII.cl',
    onlineUrl: 'https://www.sii.cl',
    maxValidityDays: 90,
    criticality: 'Importante',
    whyNeeded: 'Detalla el desglose del avalúo de terreno y construcciones, y el ROL matriz oficial para tributación.',
    commonDefect: 'Errores en la superficie de terreno declarada ante el SII vs la inscrita en el CBR.',
    requiredFor: ['casa', 'departamento', 'herencia', 'terreno']
  },
  {
    id: 'servicios-cuentas-al-dia',
    name: 'Comprobantes de Pago de Servicios Básicos (Luz, Agua, Gas)',
    entity: 'Empresas de Suministro (Enel/CGE, Aguas Andinas, Metrogas)',
    costEstimate: 'Gratuito con última boleta',
    maxValidityDays: 30,
    criticality: 'Complementaria',
    whyNeeded: 'Garantiza que la propiedad se entregará libre de deudas de consumos que puedan originar cortes de suministro.',
    commonDefect: 'Convenios de pago de repactaciones anteriores no declarados por el vendedor.',
    requiredFor: ['casa', 'departamento']
  },
  {
    id: 'cbr-plano-loteo',
    name: 'Copia del Plano de Loteo o Subdivisión Archivada en CBR',
    entity: 'Conservador de Bienes Raíces (CBR)',
    costEstimate: '$8.000 - $16.000',
    maxValidityDays: 0,
    criticality: 'Crítica',
    whyNeeded: 'Verifica las medidas perimetrales, deslindes oficiales y servidumbres de paso inscritas del terreno.',
    commonDefect: 'Cierros perimetrales corridos que invaden predios colindantes respecto al plano oficial.',
    requiredFor: ['terreno', 'casa']
  }
];

interface DocState {
  status: 'pending' | 'obtained' | 'expired' | 'not_applicable';
  obtainedDate?: string;
  notes?: string;
}

export const LegalDossierAuditor: React.FC = () => {
  const [propertyType, setPropertyType] = useState<PropertyType>('departamento');
  const [propertyAddress, setPropertyAddress] = useState<string>('Manuel Rodríguez 881, Depto 508, Santiago');
  const [propertyRol, setPropertyRol] = useState<string>('1234-56');
  const [ownerName, setOwnerName] = useState<string>('Juan Carlos Valenzuela Soto');
  
  // State for each document
  const [docStates, setDocStates] = useState<Record<string, DocState>>(() => {
    const initial: Record<string, DocState> = {};
    DOSSIER_MASTER_REQUIREMENTS.forEach(doc => {
      initial[doc.id] = { status: 'pending', notes: '' };
    });
    // Set a couple pre-checked for rich realistic preview
    initial['cbr-vigencia'] = { status: 'obtained', obtainedDate: new Date().toISOString().split('T')[0] };
    initial['tgr-deuda-contribuciones'] = { status: 'obtained', obtainedDate: new Date().toISOString().split('T')[0] };
    return initial;
  });

  const [expandedDocId, setExpandedDocId] = useState<string | null>(null);

  // Requirements for currently selected property type
  const relevantDocs = useMemo(() => {
    return DOSSIER_MASTER_REQUIREMENTS.filter(doc => doc.requiredFor.includes(propertyType));
  }, [propertyType]);

  const handleStatusChange = (docId: string, status: DocState['status']) => {
    setDocStates(prev => ({
      ...prev,
      [docId]: {
        ...prev[docId],
        status,
        obtainedDate: status === 'obtained' ? (prev[docId]?.obtainedDate || new Date().toISOString().split('T')[0]) : undefined
      }
    }));
  };

  const handleDateChange = (docId: string, date: string) => {
    setDocStates(prev => ({
      ...prev,
      [docId]: {
        ...prev[docId],
        obtainedDate: date
      }
    }));
  };

  const handleNotesChange = (docId: string, notes: string) => {
    setDocStates(prev => ({
      ...prev,
      [docId]: {
        ...prev[docId],
        notes
      }
    }));
  };

  // Metrics calculation
  const totalRequired = relevantDocs.length;
  const obtainedCount = relevantDocs.filter(d => docStates[d.id]?.status === 'obtained').length;
  const criticalDocs = relevantDocs.filter(d => d.criticality === 'Crítica');
  const criticalObtained = criticalDocs.filter(d => docStates[d.id]?.status === 'obtained').length;
  const criticalPending = criticalDocs.length - criticalObtained;
  
  const completionPercentage = Math.round((obtainedCount / totalRequired) * 100) || 0;

  // Audit Diagnosis
  let auditStatus: { title: string; desc: string; badgeColor: string; textColor: string; isReady: boolean } = {
    title: 'Carpeta Incompleta - No Apta para Ingreso Bancario',
    desc: `Faltan ${criticalPending} documentos críticos esenciales. Los abogados del banco rechazarán el estudio de títulos si se ingresa en este estado.`,
    badgeColor: 'bg-rose-500/20 border-rose-500/30 text-rose-400',
    textColor: 'text-rose-400',
    isReady: false
  };

  if (criticalPending === 0 && completionPercentage >= 85) {
    auditStatus = {
      title: 'Carpeta Legal Blindada - Lista para Firma Notarial',
      desc: 'El 100% de los documentos críticos están reunidos y vigentes. Cumple con los estándares de la banca y del Conservador de Bienes Raíces.',
      badgeColor: 'bg-emerald-500/20 border-emerald-500/30 text-emerald-400',
      textColor: 'text-emerald-400',
      isReady: true
    };
  } else if (criticalPending === 0) {
    auditStatus = {
      title: 'Títulos Principales Aprobados - Pendientes Menores',
      desc: 'Todos los antecedentes conservatorios críticos están al día. Restan solo comprobantes complementarios o municipales.',
      badgeColor: 'bg-amber-500/20 border-amber-500/30 text-amber-400',
      textColor: 'text-amber-400',
      isReady: true
    };
  }

  // Print audit report
  const handlePrintReport = () => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      const rowsHtml = relevantDocs.map(doc => {
        const state = docStates[doc.id] || { status: 'pending' };
        const statusLabel = state.status === 'obtained' ? 'OBTENIDO / VIGENTE' : state.status === 'expired' ? 'VENCIDO' : 'PENDIENTE';
        return `
          <tr style="border-bottom: 1px solid #e2e8f0; font-size: 11px;">
            <td style="padding: 8px; font-weight: bold;">${doc.name}</td>
            <td style="padding: 8px;">${doc.entity}</td>
            <td style="padding: 8px;">${doc.criticality}</td>
            <td style="padding: 8px; font-weight: bold; color: ${state.status === 'obtained' ? '#059669' : '#dc2626'};">${statusLabel}</td>
            <td style="padding: 8px;">${state.obtainedDate || '---'}</td>
            <td style="padding: 8px;">${state.notes || '---'}</td>
          </tr>
        `;
      }).join('');

      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>Informe de Auditoría de Carpeta Legal - ${propertyAddress}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 30px; color: #1e293b; }
            h1 { font-size: 18px; color: #0f172a; border-bottom: 2px solid #3b82f6; padding-bottom: 8px; }
            .header-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 20px; font-size: 12px; }
            table { width: 100%; border-collapse: collapse; margin-top: 15px; }
            th { background-color: #f1f5f9; text-align: left; padding: 8px; font-size: 11px; text-transform: uppercase; }
            .status-box { padding: 12px; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 6px; margin-bottom: 20px; font-size: 12px; }
          </style>
        </head>
        <body>
          <h1>INFORME OFICIAL DE AUDITORÍA DE CARPETA LEGAL Y TÍTULOS (10 AÑOS)</h1>
          <div class="header-grid">
            <div><strong>Propiedad:</strong> ${propertyAddress}</div>
            <div><strong>ROL SII:</strong> ${propertyRol}</div>
            <div><strong>Propietario:</strong> ${ownerName}</div>
            <div><strong>Tipología:</strong> ${propertyType.toUpperCase()}</div>
            <div><strong>Fecha Auditoría:</strong> ${new Date().toLocaleDateString('es-CL')}</div>
            <div><strong>Avance Total:</strong> ${completionPercentage}% (${obtainedCount}/${totalRequired})</div>
          </div>
          
          <div class="status-box">
            <strong>DICTAMEN TÉCNICO:</strong> ${auditStatus.title}<br/>
            <span>${auditStatus.desc}</span>
          </div>

          <table>
            <thead>
              <tr>
                <th>Documento Exigido</th>
                <th>Entidad Emisora</th>
                <th>Criticidad</th>
                <th>Estado</th>
                <th>Fecha Emisión</th>
                <th>Observaciones Técnicas</th>
              </tr>
            </thead>
            <tbody>
              ${rowsHtml}
            </tbody>
          </table>

          <div style="margin-top: 40px; font-size: 10px; color: #64748b; border-top: 1px solid #e2e8f0; padding-top: 10px;">
            Auditoría generada para verificación ante Notaría, Banco y Conservador de Bienes Raíces bajo normativa chilena (Código Civil, LGUC y Ley 21.442).
          </div>
          <script>window.print();</script>
        </body>
        </html>
      `);
      printWindow.document.close();
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Configuration Header Card */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-6 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 text-xs font-bold uppercase">
              <FolderCheck className="w-3.5 h-3.5" />
              Auditor de Títulos 10 Años
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Auditoría Inteligente de Carpeta Legal Inmobiliaria
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Configura la tipología del inmueble para generar la matriz exacta de títulos requerida por bancos, Notarías y el CBR.
            </p>
          </div>

          <button
            onClick={handlePrintReport}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-2 transition-all shadow-lg shadow-blue-600/20 shrink-0 self-start md:self-auto"
          >
            <Printer className="w-4 h-4" />
            <span>Imprimir Informe de Auditoría</span>
          </button>
        </div>

        {/* Property Typology Selector */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
            1. Selecciona la Tipología del Inmueble:
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { id: 'departamento', label: 'Departamento / Copropiedad', icon: Building, desc: 'Exige Ley 21.442 + Gastos Comunes' },
              { id: 'casa', label: 'Casa Urbana / Con Ampliación', icon: Home, desc: 'Exige DOM Recepción + Planos' },
              { id: 'herencia', label: 'Propiedad Heredada (Comunidad)', icon: Users, desc: 'Posesión Efectiva + F4423 SII' },
              { id: 'terreno', label: 'Terreno / Sitio Erizo', icon: MapPin, desc: 'CIP + Plano Loteo + No Expropiación' }
            ].map((t) => {
              const Icon = t.icon;
              const isSelected = propertyType === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setPropertyType(t.id as PropertyType)}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    isSelected
                      ? 'bg-blue-600 text-white border-blue-600 ring-2 ring-blue-400/40 shadow-lg shadow-blue-600/20'
                      : 'bg-white dark:bg-slate-950/80 border-slate-300 dark:border-slate-800 text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-blue-500 dark:text-blue-400'}`} />
                    <span className={`font-bold text-xs ${isSelected ? 'text-white' : 'text-slate-900 dark:text-white'}`}>{t.label}</span>
                  </div>
                  <p className={`text-[11px] leading-snug ${isSelected ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'}`}>{t.desc}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Property Basic Data Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-800/80">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300">Dirección Completa de la Propiedad</label>
            <input
              type="text"
              value={propertyAddress}
              onChange={(e) => setPropertyAddress(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300">ROL de Avalúo SII</label>
            <input
              type="text"
              value={propertyRol}
              onChange={(e) => setPropertyRol(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300">Propietario / Vendedor</label>
            <input
              type="text"
              value={ownerName}
              onChange={(e) => setOwnerName(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Progress & Diagnostic Banner */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-4 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Diagnóstico Legal Actual:
            </span>
            <h3 className={`text-base sm:text-lg font-extrabold ${auditStatus.textColor}`}>
              {auditStatus.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              {auditStatus.desc}
            </p>
          </div>

          {/* Progress Dial */}
          <div className="flex items-center gap-3 bg-slate-950 border border-slate-800 p-3.5 rounded-xl shrink-0">
            <div className="text-right">
              <div className="text-xs text-slate-400 font-semibold">Completitud Carpeta</div>
              <div className="text-base font-extrabold text-white">
                {obtainedCount} de {totalRequired} ({completionPercentage}%)
              </div>
            </div>
            <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center font-bold text-xs text-blue-400 border-2 border-blue-500">
              {completionPercentage}%
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800">
          <div 
            className="bg-gradient-to-r from-blue-500 to-emerald-400 h-full rounded-full transition-all duration-500"
            style={{ width: `${completionPercentage}%` }}
          />
        </div>
      </div>

      {/* Interactive Document Checklist Table */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-xl space-y-4">
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <h3 className="font-bold text-sm text-white flex items-center gap-2">
            <FileText className="w-4 h-4 text-blue-400" />
            Matriz de Documentos Exigibles para {propertyType.toUpperCase()} ({relevantDocs.length} documentos)
          </h3>
          <span className="text-xs text-slate-400 hidden sm:inline">
            Haz clic en cada documento para ver detalles técnicos y costo
          </span>
        </div>

        <div className="divide-y divide-slate-800/80">
          {relevantDocs.map((doc, idx) => {
            const state = docStates[doc.id] || { status: 'pending' };
            const isExpanded = expandedDocId === doc.id;
            const isCritical = doc.criticality === 'Crítica';

            return (
              <div key={doc.id} className="p-4 sm:p-5 hover:bg-slate-950/40 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  
                  {/* Left: Info */}
                  <div className="space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-slate-800 text-slate-300 text-xs font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <h4 className="text-sm font-bold text-white">
                        {doc.name}
                      </h4>
                      <span className={`text-[10px] px-2 py-0.5 rounded-md font-bold uppercase ${
                        isCritical ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' : 'bg-slate-800 text-slate-400'
                      }`}>
                        {doc.criticality}
                      </span>
                      {doc.maxValidityDays > 0 && (
                        <span className="text-[10px] px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center gap-1 font-semibold">
                          <Clock className="w-3 h-3" />
                          Vigencia: {doc.maxValidityDays} días
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400 pl-8">
                      <span><strong>Entidad:</strong> {doc.entity}</span>
                      <span><strong>Costo Aprox:</strong> {doc.costEstimate}</span>
                      {doc.onlineUrl && (
                        <a 
                          href={doc.onlineUrl} 
                          target="_blank" 
                          rel="noreferrer"
                          className="text-blue-400 hover:text-blue-300 inline-flex items-center gap-1 underline"
                        >
                          Tramitar en línea <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Right: Actions & Status Selector */}
                  <div className="flex flex-wrap items-center gap-3 pl-8 sm:pl-0 shrink-0">
                    <select
                      value={state.status}
                      onChange={(e) => handleStatusChange(doc.id, e.target.value as DocState['status'])}
                      className={`text-xs font-bold rounded-xl px-3 py-2 border transition-all focus:outline-none ${
                        state.status === 'obtained'
                          ? 'bg-emerald-950/60 border-emerald-500 text-emerald-300'
                          : state.status === 'expired'
                          ? 'bg-rose-950/60 border-rose-500 text-rose-300'
                          : 'bg-slate-950 border-slate-700 text-slate-300'
                      }`}
                    >
                      <option value="pending">⏳ Pendiente</option>
                      <option value="obtained">✅ Obtenido / Vigente</option>
                      <option value="expired">⚠️ Vencido (+30 días)</option>
                      <option value="not_applicable">⚪ No Aplica</option>
                    </select>

                    {state.status === 'obtained' && (
                      <input
                        type="date"
                        value={state.obtainedDate || ''}
                        onChange={(e) => handleDateChange(doc.id, e.target.value)}
                        className="bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                        title="Fecha de emisión del certificado"
                      />
                    )}

                    <button
                      onClick={() => setExpandedDocId(isExpanded ? null : doc.id)}
                      className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all"
                      title="Ver por qué es exigido y vicios comunes"
                    >
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Expanded Details Panel */}
                {isExpanded && (
                  <div className="mt-4 p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3 animate-in fade-in duration-200 ml-0 sm:ml-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      <div className="p-3 rounded-lg bg-blue-950/30 border border-blue-900/40">
                        <strong className="block text-blue-300 font-bold mb-1">
                          🛡️ ¿Por qué lo exige el Banco y el Abogado?
                        </strong>
                        <p className="text-slate-300 leading-relaxed">
                          {doc.whyNeeded}
                        </p>
                      </div>

                      <div className="p-3 rounded-lg bg-rose-950/30 border border-rose-900/40">
                        <strong className="block text-rose-300 font-bold mb-1">
                          ⚠️ Vicio Oculto o Error Común en este Documento:
                        </strong>
                        <p className="text-slate-300 leading-relaxed">
                          {doc.commonDefect}
                        </p>
                      </div>
                    </div>

                    {/* Notes Input */}
                    <div className="space-y-1">
                      <label className="text-[11px] font-semibold text-slate-400">
                        Notas de la Auditoría o Folio de Carátula:
                      </label>
                      <input
                        type="text"
                        value={state.notes || ''}
                        onChange={(e) => handleNotesChange(doc.id, e.target.value)}
                        placeholder="Ej. Carátula CBRS N° 987654 - Vence el 15 de Octubre..."
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};

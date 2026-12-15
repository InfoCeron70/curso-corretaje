import React, { useState } from 'react';
import { 
  Scale, 
  FileText, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  ShieldCheck, 
  Search, 
  Eye, 
  Download, 
  Copy, 
  Check, 
  Award, 
  BookOpen, 
  HelpCircle, 
  RefreshCw,
  Building,
  Calendar,
  Layers,
  FileCheck
} from 'lucide-react';

interface AuditCase {
  id: string;
  title: string;
  propertyType: string;
  location: string;
  sellerProfile: string;
  cbrJurisdiction: string;
  difficulty: 'Intermedio' | 'Avanzado' | 'Experto';
  overview: string;
  documents: {
    name: string;
    type: 'dominio' | 'gravamenes' | 'interdicciones' | 'serviu' | 'dom';
    cbrFojaNumeroAno: string;
    excerpt: string;
    hasDefect: boolean;
    defectDetail?: string;
  }[];
  correctDefects: string[];
  allPossibleDefects: {
    id: string;
    label: string;
    category: 'Dominio y Tradición' | 'Gravámenes e Hipotecas' | 'Prohibiciones y Juicios' | 'Municipal y Urbanístico';
    legalBasis: string;
  }[];
  recommendationType: 'viable_directo' | 'viable_con_alzamiento' | 'reparacion_herencia' | 'inviable_precautoria';
  resolutionExplanation: string;
}

const AUDIT_CASES: AuditCase[] = [
  {
    id: 'caso-1',
    title: 'Depto en Providencia con Hipoteca y Garantía General Vigente',
    propertyType: 'Departamento habitacional (78 m² + Est. + Bod.)',
    location: 'Av. Providencia / Los Leones, Providencia, RM',
    sellerProfile: 'Rodrigo Morales (Compró en 2018 con Crédito Banco Santander)',
    cbrJurisdiction: 'Conservador de Bienes Raíces de Santiago (CBRS)',
    difficulty: 'Intermedio',
    overview: 'El cliente quiere vender al contado o con crédito del Banco BCI. Presenta copia simple de dominio. Al solicitar los certificados de 10 años al CBRS, aparecen inscripciones en el Registro de Hipotecas y Gravámenes.',
    documents: [
      {
        name: 'Copia de Inscripción de Dominio con Vigencia',
        type: 'dominio',
        cbrFojaNumeroAno: 'Fs. 45.120 N° 38.900 del Registro de Propiedad de 2018',
        excerpt: 'Don Rodrigo Morales Peña, C.I. 14.890.123-K, soltero, adquirió por compraventa a Inmobiliaria Los Parques SpA. Título de dominio plenamente vigente al día de hoy.',
        hasDefect: false
      },
      {
        name: 'Certificado de Hipotecas y Gravámenes (GP)',
        type: 'gravamenes',
        cbrFojaNumeroAno: 'Fs. 22.140 N° 18.230 de 2018',
        excerpt: 'CONSTA HIPOTECA a favor de BANCO SANTANDER-CHILE en garantía de pagaré por UF 3.200. Asimismo, consta CLÁUSULA DE GARANTÍA GENERAL para responder de toda obligación presente o futura del deudor.',
        hasDefect: true,
        defectDetail: 'Hipoteca vigente y Cláusula de Garantía General. Se requiere Carta de Resguardo y Minuta de Alzamiento del Banco Santander antes del pago del saldo de precio.'
      },
      {
        name: 'Certificado de Interdicciones y Prohibiciones de Enajenar',
        type: 'interdicciones',
        cbrFojaNumeroAno: 'Fs. 19.800 N° 16.450 de 2018',
        excerpt: 'PROHIBICIÓN VOLUNTARIA DE GRAVAR Y ENAJENAR a favor de Banco Santander-Chile. No constan embargos, medidas precautorias ni litigios decretados por Tribunales de Justicia.',
        hasDefect: true,
        defectDetail: 'Prohibición convencional asociada al crédito hipotecario. Se alza conjuntamente en la misma escritura de compraventa mediante comparecencia o instrucción notarial.'
      },
      {
        name: 'Certificado de No Expropiación SERVIU y Municipal',
        type: 'serviu',
        cbrFojaNumeroAno: 'Certificado SERVIU Metropolitano N° 84920/2026',
        excerpt: 'Se certifica que el inmueble Rol 1420-88 de Providencia NO se encuentra afecto a utilidad pública ni a expropiación por planes viales vigentes.',
        hasDefect: false
      },
      {
        name: 'Certificado de Recepción Final DOM Providencia',
        type: 'dom',
        cbrFojaNumeroAno: 'Recepción N° 142/2018 - Permiso N° 88/2016',
        excerpt: 'Edificio con Recepción Final Definitiva. Acogido a la Ley 19.537 de Copropiedad Inmobiliaria (actual 21.442). No existen obras clandestinas.',
        hasDefect: false
      }
    ],
    correctDefects: ['def-hipoteca', 'def-prohibicion_convencional'],
    allPossibleDefects: [
      { id: 'def-hipoteca', label: 'Hipoteca bancaria vigente con cláusula de garantía general', category: 'Gravámenes e Hipotecas', legalBasis: 'Art. 2407 y sgtes. del Código Civil' },
      { id: 'def-prohibicion_convencional', label: 'Prohibición voluntaria de gravar y enajenar a favor del banco acreedor', category: 'Prohibiciones y Juicios', legalBasis: 'Reglamento del CBR y contratos de mutuo' },
      { id: 'def-embargo', label: 'Embargo judicial decretado por Juzgado Civil', category: 'Prohibiciones y Juicios', legalBasis: 'Art. 1464 N° 3 del Código Civil' },
      { id: 'def-herencia_sin_inscribir', label: 'Posesión efectiva sin Inscripción Especial de Herencia', category: 'Dominio y Tradición', legalBasis: 'Art. 688 del Código Civil' },
      { id: 'def-bien_familiar', label: 'Afectación vigente como Bien Familiar', category: 'Dominio y Tradición', legalBasis: 'Art. 141 del Código Civil' },
      { id: 'def-sin_recepcion', label: 'Falta de Recepción Final o ampliación no regularizada', category: 'Municipal y Urbanístico', legalBasis: 'Art. 145 LGUC' }
    ],
    recommendationType: 'viable_con_alzamiento',
    resolutionExplanation: 'El inmueble es 100% comercializable. Como existe hipoteca previa, en la Promesa de Compraventa se debe estipular que el Banco comprador emitirá una CARTA DE RESGUARDO y que el Banco acreedor firmará la Minuta de Alzamiento de Hipoteca y Prohibición simultáneamente con el pago de la deuda con vale vista en notaría.'
  },
  {
    id: 'caso-2',
    title: 'Casa en Ñuñoa con Herencia Familiar y 3 Hermanos',
    propertyType: 'Casa aislada de 140 m² útiles en terreno de 320 m²',
    location: 'Sector Parque Juan XXIII, Ñuñoa, RM',
    sellerProfile: 'Herederos de doña Carmen Luz Pinto (fallecida en 2024)',
    cbrJurisdiction: 'Conservador de Bienes Raíces de Santiago (CBRS)',
    difficulty: 'Avanzado',
    overview: 'Uno de los 3 hermanos herederos quiere firmar la orden de venta y la promesa hoy mismo asegurando que "sus hermanos están de acuerdo". El causante falleció en 2024. Al revisar el CBRS, se detecta que el Registro Civil tramitó la posesión efectiva pero falta el trámite registral de disposición.',
    documents: [
      {
        name: 'Auto de Posesión Efectiva (Servicio de Registro Civil)',
        type: 'dominio',
        cbrFojaNumeroAno: 'Resolución Exenta N° 34.901 de fecha 15/03/2025',
        excerpt: 'Se concede la Posesión Efectiva intestada de la causante doña Carmen Luz Pinto a sus 3 hijos: Matías, Sofía y Felipe González Pinto, por iguales partes.',
        hasDefect: false
      },
      {
        name: 'Inscripción Especial de Herencia en el CBRS',
        type: 'dominio',
        cbrFojaNumeroAno: 'INEXISTENTE EN EL REGISTRO DE PROPIEDAD DEL CBR',
        excerpt: 'NO CONSTA inscrita la Inscripción Especial de Herencia que radica el inmueble a nombre de los tres comuneros en el CBRS. El inmueble sigue a nombre exclusivo de la fallecida Carmen Luz Pinto.',
        hasDefect: true,
        defectDetail: 'Infracción al Art. 688 N° 2 del Código Civil: Los herederos no pueden disponer del inmueble en común sin la Inscripción Especial de Herencia previa en el CBR.'
      },
      {
        name: 'Certificado de Pago/Exención de Impuesto a las Herencias (SII)',
        type: 'dominio',
        cbrFojaNumeroAno: 'Formulario 4412 SII Folio N° 981240',
        excerpt: 'Certificado de Impuesto a las Asignaciones Hereditarias (Ley 16.271) acreditado y timbrado por el SII.',
        hasDefect: false
      },
      {
        name: 'Poder Notarial de Representación entre Hermanos',
        type: 'dominio',
        cbrFojaNumeroAno: 'Documento Privado Simple (Sin firma notarial de Sofía ni Felipe)',
        excerpt: 'Matías presenta una carta firmada a mano donde sus hermanos dicen que "autorizan la venta de la casa". Sofía vive en España y no ha otorgado mandato por escritura pública.',
        hasDefect: true,
        defectDetail: 'Para prometer o vender un inmueble en comunidad se requiere comparecencia unánime de todos los comuneros o Mandato Especial por Escritura Pública (o consular legalizado).'
      },
      {
        name: 'Certificado de Hipotecas y Gravámenes',
        type: 'gravamenes',
        cbrFojaNumeroAno: 'Fs. 8.120 N° 6.400 de 1998',
        excerpt: 'Propiedad libre de hipotecas, gravámenes y servidumbres activas o pasivas.',
        hasDefect: false
      }
    ],
    correctDefects: ['def-herencia_sin_inscribir', 'def-falta_poder_notarial_comuneros'],
    allPossibleDefects: [
      { id: 'def-herencia_sin_inscribir', label: 'Falta Inscripción Especial de Herencia en el CBR (Art. 688 N°2 CC)', category: 'Dominio y Tradición', legalBasis: 'Art. 688 Código Civil' },
      { id: 'def-falta_poder_notarial_comuneros', label: 'Falta comparecencia o mandato por escritura pública de todos los comuneros', category: 'Dominio y Tradición', legalBasis: 'Art. 2081 y 2132 del Código Civil' },
      { id: 'def-hipoteca', label: 'Hipoteca bancaria impaga', category: 'Gravámenes e Hipotecas', legalBasis: 'Art. 2407 CC' },
      { id: 'def-embargo', label: 'Embargo en el Registro de Interdicciones', category: 'Prohibiciones y Juicios', legalBasis: 'Art. 1464 N° 3 CC' },
      { id: 'def-expropiacion', label: 'Afecto a expropiación municipal', category: 'Municipal y Urbanístico', legalBasis: 'Art. 59 LGUC' }
    ],
    recommendationType: 'reparacion_herencia',
    resolutionExplanation: 'NO se puede firmar promesa de compraventa definitiva aún sin sanear el título. Acciones requeridas: 1) Inscribir la Posesión Efectiva y la Inscripción Especial de Herencia en el CBRS con el certificado del SII; 2) Tramitar Mandato Especial por Escritura Pública de la hermana en el Consulado de Chile en Madrid; 3) Recién con ambos trámites listos se puede prometer y escriturar.'
  },
  {
    id: 'caso-3',
    title: 'Local Comercial en Santiago Centro con Medida Precautoria Judicial',
    propertyType: 'Local comercial a la calle (95 m²)',
    location: 'Calle San Diego / Santa Isabel, Santiago Centro, RM',
    sellerProfile: 'Inversiones y Rentas San Diego Ltda. (En litigio comercial)',
    cbrJurisdiction: 'Conservador de Bienes Raíces de Santiago (CBRS)',
    difficulty: 'Experto',
    overview: 'El vendedor ofrece un precio 30% bajo el mercado si se firma promesa con pago de pie inmediato en efectivo. Asegura que "el juicio ya terminó y el abogado lo está archivando". El estudio de títulos del CBRS revela una medida precautoria activa.',
    documents: [
      {
        name: 'Inscripción de Dominio',
        type: 'dominio',
        cbrFojaNumeroAno: 'Fs. 12.450 N° 10.100 de 2012',
        excerpt: 'Inversiones y Rentas San Diego Ltda. es dueña del inmueble. Representante legal con facultades vigentes.',
        hasDefect: false
      },
      {
        name: 'Certificado de Interdicciones y Prohibiciones (CBRS)',
        type: 'interdicciones',
        cbrFojaNumeroAno: 'Fs. 3.200 N° 2.150 del año 2024',
        excerpt: 'CONSTA MEDIDA PRECAUTORIA DE PROHIBICIÓN DE CELEBRAR ACTOS Y CONTRATOS decretada por el 17° Juzgado Civil de Santiago en causa Rol C-14250-2023, caratulada "Factoring Global S.A. con Inversiones San Diego Ltda."',
        hasDefect: true,
        defectDetail: 'Objeto Ilícito absoluto (Art. 1464 N° 3 y 4 del Código Civil). Prohibición judicial activa inscrita en el CBR. Cualquier venta otorgada mientras no esté alzada judicialmente adolece de NULIDAD ABSOLUTA.'
      },
      {
        name: 'Certificado de Deuda de Contribuciones (Tesorería General)',
        type: 'serviu',
        cbrFojaNumeroAno: 'Certificado TGR Folio N° 441029',
        excerpt: 'Deuda morosa de 6 cuotas de Contribuciones de Bienes Raíces por un total de $3.450.000 + multas e intereses.',
        hasDefect: true,
        defectDetail: 'Deuda tributaria preferente con TGR. Debe retenerse del precio o pagarse antes de la escritura para obtener el certificado de no deuda de la TGR.'
      }
    ],
    correctDefects: ['def-medida_precautoria', 'def-deuda_contribuciones_tgr'],
    allPossibleDefects: [
      { id: 'def-medida_precautoria', label: 'Medida Precautoria de Prohibición de Celebrar Actos y Contratos (Art. 1464 CC)', category: 'Prohibiciones y Juicios', legalBasis: 'Art. 1464 N° 3 y 4 CC y Art. 297 CPC' },
      { id: 'def-deuda_contribuciones_tgr', label: 'Deuda morosa de Contribuciones con aviso de cobro en TGR', category: 'Gravámenes e Hipotecas', legalBasis: 'Ley 17.235 sobre Impuesto Territorial' },
      { id: 'def-bien_familiar', label: 'Afectación como Bien Familiar', category: 'Dominio y Tradición', legalBasis: 'Art. 141 CC' },
      { id: 'def-falta_recepcion', label: 'Inmueble sin recepción DOM', category: 'Municipal y Urbanístico', legalBasis: 'Art. 145 LGUC' }
    ],
    recommendationType: 'inviable_precautoria',
    resolutionExplanation: 'OPERACIÓN DE ALTO RIESGO / INVIABLE EN EL ESTADO ACTUAL. No se debe entregar ningún pie ni dinero directo al vendedor. Mientras la medida precautoria no sea alzada por resolución judicial firme del 17° Juzgado Civil y se practique la cancelación en el CBRS, cualquier contrato de compraventa es nulo de nulidad absoluta.'
  },
  {
    id: 'caso-4',
    title: 'Parcela en Puerto Varas con Subdivisión SAG y Servidumbre No Inscrita',
    propertyType: 'Parcela de agrado de 5.000 m² en condominio de campo',
    location: 'Camino a Ensenada Km 12, Puerto Varas, Región de Los Lagos',
    sellerProfile: 'Sociedad Agrícola El Volcán SpA (Loteador)',
    cbrJurisdiction: 'Conservador de Bienes Raíces de Puerto Varas',
    difficulty: 'Experto',
    overview: 'Comprador busca construir vivienda y cabañas turísticas. El vendedor entrega plano con timbre del SAG de 2019. Al auditar la cadena de títulos en el CBR de Puerto Varas y la DGA, se revisa la servidumbre de paso y acceso a agua de vertiente.',
    documents: [
      {
        name: 'Certificado de Asignación de Roles y Subdivisión SAG',
        type: 'dominio',
        cbrFojaNumeroAno: 'Certificado SAG Los Lagos N° 441/2019 (DL 3.516)',
        excerpt: 'Subdivisión predial rústica autorizada bajo el Decreto Ley 3.516. Prohibición expresa de destinar los lotes a fines habitacionales urbanos o loteos brujos al margen de la LGUC.',
        hasDefect: false
      },
      {
        name: 'Copia de Inscripción de Dominio CBR Puerto Varas',
        type: 'dominio',
        cbrFojaNumeroAno: 'Fs. 1.250 N° 1.840 del año 2020',
        excerpt: 'Lote N° 14 de 5.000 m². Dominio a nombre de la sociedad vendedora.',
        hasDefect: false
      },
      {
        name: 'Registro de Hipotecas y Gravámenes - Servidumbres',
        type: 'gravamenes',
        cbrFojaNumeroAno: 'NO REGISTRA INSCRIPCIÓN DE SERVIDUMBRE DE TRÁNSITO',
        excerpt: 'El camino de acceso pasa por el Lote 1 (matriz). Dicha servidumbre de tránsito no fue inscrita en el Registro de Hipotecas y Gravámenes del CBR de Puerto Varas.',
        hasDefect: true,
        defectDetail: 'Inexistencia de servidumbre inscrita (Art. 820 y 826 CC). El lote queda legalmente "enclavado" sin derecho real de paso oponible a terceros.'
      },
      {
        name: 'Derechos de Aprovechamiento de Aguas (DGA)',
        type: 'gravamenes',
        cbrFojaNumeroAno: 'Sin inscripción en el Registro de Propiedad de Aguas del CBR',
        excerpt: 'La parcela no cuenta con acciones de agua inscritas ni derechos consuntivos superficiales o subterráneos registrados ante la DGA / CBR.',
        hasDefect: true,
        defectDetail: 'Falta de derechos de agua inscritos. El comprador debe saber que no existen derechos de agua garantizados en la escritura y dependerá de pozo o APR si existe.'
      }
    ],
    correctDefects: ['def-servidumbre_no_inscrita', 'def-sin_derechos_agua_dga'],
    allPossibleDefects: [
      { id: 'def-servidumbre_no_inscrita', label: 'Servidumbre de tránsito y postación no inscrita en el CBR (Lote enclavado)', category: 'Gravámenes e Hipotecas', legalBasis: 'Art. 820 y 847 del Código Civil' },
      { id: 'def-sin_derechos_agua_dga', label: 'Inexistencia de Derechos de Aprovechamiento de Aguas inscritos en el CBR / DGA', category: 'Gravámenes e Hipotecas', legalBasis: 'Código de Aguas y Art. 56 y sgtes.' },
      { id: 'def-embargo', label: 'Embargo tributario TGR', category: 'Prohibiciones y Juicios', legalBasis: 'Código Tributario' },
      { id: 'def-bien_familiar', label: 'Afectación Bien Familiar', category: 'Dominio y Tradición', legalBasis: 'Art. 141 CC' }
    ],
    recommendationType: 'viable_con_alzamiento',
    resolutionExplanation: 'Para proteger al comprador, en la escritura de compraventa se DEBE constituir e inscribir simultáneamente la servidumbre de tránsito activa y perpetua sobre el lote sirviente, y regularizar la fuente hídrica. De lo contrario, un futuro dueño del camino podría prohibir el paso.'
  }
];

interface TitleAuditLabProps {
  onEarnXP?: (xp: number, action: string) => void;
}

export const TitleAuditLab: React.FC<TitleAuditLabProps> = ({ onEarnXP }) => {
  const [selectedCaseId, setSelectedCaseId] = useState<string>('caso-1');
  const [selectedDocIndex, setSelectedDocIndex] = useState<number>(0);
  const [selectedDefects, setSelectedDefects] = useState<string[]>([]);
  const [userRecommendation, setUserRecommendation] = useState<string>('');
  const [isAudited, setIsAudited] = useState<boolean>(false);
  const [copiedReport, setCopiedReport] = useState<boolean>(false);

  const activeCase = AUDIT_CASES.find(c => c.id === selectedCaseId) || AUDIT_CASES[0];
  const activeDoc = activeCase.documents[selectedDocIndex] || activeCase.documents[0];

  const handleCaseChange = (caseId: string) => {
    setSelectedCaseId(caseId);
    setSelectedDocIndex(0);
    setSelectedDefects([]);
    setUserRecommendation('');
    setIsAudited(false);
  };

  const toggleDefect = (defectId: string) => {
    if (isAudited) return;
    setSelectedDefects(prev => 
      prev.includes(defectId) ? prev.filter(d => d !== defectId) : [...prev, defectId]
    );
  };

  const handleRunAuditEvaluation = () => {
    if (!userRecommendation) {
      alert('Por favor selecciona un Dictamen / Diagnóstico Legal antes de emitir el informe.');
      return;
    }
    setIsAudited(true);
    if (onEarnXP) {
      onEarnXP(120, `Auditoría Legal CBR completada: ${activeCase.title}`);
    }
  };

  // Score calculation
  const correctCount = selectedDefects.filter(d => activeCase.correctDefects.includes(d)).length;
  const wrongCount = selectedDefects.filter(d => !activeCase.correctDefects.includes(d)).length;
  const missedCount = activeCase.correctDefects.filter(d => !selectedDefects.includes(d)).length;
  const isRecommendationCorrect = userRecommendation === activeCase.recommendationType;
  const totalScore = Math.max(0, Math.round(((correctCount / (activeCase.correctDefects.length || 1)) * 70) + (isRecommendationCorrect ? 30 : 0) - (wrongCount * 15)));

  const generateReportText = () => {
    return `=====================================================
INFORME DE DIAGNÓSTICO JURÍDICO Y AUDITORÍA DE TÍTULOS
PLATAFORMA CORRETAJE PRO CHILE - CONSERVADOR DE BIENES RAÍCES
=====================================================
CASO AUDITADO: ${activeCase.title}
INMUEBLE: ${activeCase.propertyType}
UBICACIÓN: ${activeCase.location}
JURISDICCIÓN: ${activeCase.cbrJurisdiction}
PROPIETARIO / VENDEDOR: ${activeCase.sellerProfile}

1. RESUMEN DE LA TRAZABILIDAD (10 AÑOS):
${activeCase.documents.map(d => `- [${d.type.toUpperCase()}] ${d.name}: ${d.cbrFojaNumeroAno}`).join('\n')}

2. HALLAZGOS Y VICIOS DETECTADOS:
${activeCase.documents.filter(d => d.hasDefect).map(d => `* ALERTA: ${d.name}\n  Detalle: ${d.defectDetail}`).join('\n\n')}

3. DICTAMEN DE VIABILIDAD LEGAL:
Recomendación Profesional: ${activeCase.recommendationType.toUpperCase()}
Dictamen: ${activeCase.resolutionExplanation}

Informe emitido con fines de formación profesional y blindaje de operaciones inmobiliarias.`;
  };

  const copyReport = () => {
    navigator.clipboard.writeText(generateReportText());
    setCopiedReport(true);
    setTimeout(() => setCopiedReport(false), 2500);
  };

  return (
    <div className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-500/30 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 text-xs font-bold uppercase tracking-wider">
              <Scale className="w-3.5 h-3.5" />
              Laboratorio de Estudio de Títulos & CBR (10 Años)
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Auditor Legal de Títulos & Trazabilidad Inmobiliaria
            </h1>
            <p className="text-slate-300 text-sm max-w-3xl leading-relaxed">
              Entrénate en la detección de <strong>vicios ocultos, hipotecas con garantía general, herencias sin inscribir (Art. 688 CC), medidas precautorias y servidumbres no inscritas</strong> en los registros del Conservador de Bienes Raíces de Chile.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 bg-slate-950/60 border border-indigo-500/30 rounded-xl p-3">
            <ShieldCheck className="w-8 h-8 text-indigo-400 shrink-0" />
            <div>
              <div className="text-[11px] text-slate-400 font-bold uppercase">Blindaje Jurídico</div>
              <div className="text-sm font-black text-white">4 Casos Reales CBR</div>
            </div>
          </div>
        </div>
      </div>

      {/* Case Selector Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {AUDIT_CASES.map((c) => {
          const isSelected = c.id === selectedCaseId;
          return (
            <button
              key={c.id}
              onClick={() => handleCaseChange(c.id)}
              className={`p-4 rounded-xl text-left border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between ${
                isSelected 
                  ? 'bg-indigo-950/70 border-indigo-400 shadow-lg shadow-indigo-950/50 ring-1 ring-indigo-400' 
                  : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md border ${
                    c.difficulty === 'Intermedio' ? 'bg-blue-500/10 text-blue-300 border-blue-500/30' :
                    c.difficulty === 'Avanzado' ? 'bg-amber-500/10 text-amber-300 border-amber-500/30' :
                    'bg-red-500/10 text-red-300 border-red-500/30'
                  }`}>
                    {c.difficulty}
                  </span>
                  <span className="text-[10px] text-slate-500 font-bold">{c.cbrJurisdiction.split(' ')[0]}</span>
                </div>
                <h4 className={`text-sm font-black leading-snug line-clamp-2 ${isSelected ? 'text-white' : 'text-slate-200'}`}>
                  {c.title}
                </h4>
              </div>
              <div className="mt-3 pt-2 border-t border-slate-800/80 text-[11px] text-slate-400 flex items-center gap-1.5">
                <Building className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                <span className="truncate">{c.location}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Workspace Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Case Overview & Document Inspector (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          
          {/* Property Card Info */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Ficha de la Operación</span>
                <h2 className="text-lg font-black text-white">{activeCase.title}</h2>
              </div>
              <div className="text-right">
                <span className="text-[11px] text-slate-400 block">Jurisdicción Registral</span>
                <span className="text-xs font-bold text-amber-300">{activeCase.cbrJurisdiction}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800/80">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Tipo de Inmueble</span>
                <span className="font-bold text-slate-200">{activeCase.propertyType}</span>
              </div>
              <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800/80">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Vendedor / Partes</span>
                <span className="font-bold text-slate-200">{activeCase.sellerProfile}</span>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed bg-indigo-950/30 border border-indigo-500/20 p-3 rounded-xl">
              <strong>Contexto del Caso:</strong> {activeCase.overview}
            </p>
          </div>

          {/* CBR Document Viewer */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
            <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-black text-white">
                <FileText className="w-4 h-4 text-indigo-400" />
                Documentos Registrales & Certificados Oficiales ({activeCase.documents.length})
              </div>
              <span className="text-[10px] text-slate-400 font-bold uppercase">Revisión de 10 Años</span>
            </div>

            {/* Document Tabs */}
            <div className="flex overflow-x-auto p-2 gap-1.5 border-b border-slate-800 bg-slate-900/50">
              {activeCase.documents.map((doc, idx) => {
                const isDocActive = idx === selectedDocIndex;
                return (
                  <button
                    key={idx}
                    onClick={() => setSelectedDocIndex(idx)}
                    className={`px-3 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer ${
                      isDocActive 
                        ? 'bg-indigo-600 text-white shadow-md' 
                        : 'bg-slate-800/70 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    <FileCheck className="w-3.5 h-3.5" />
                    <span className="truncate max-w-[150px]">{doc.name.split(' ')[0]} {doc.name.split(' ')[1]}</span>
                  </button>
                );
              })}
            </div>

            {/* Document Details Sheet */}
            <div className="p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                <div>
                  <h4 className="text-sm font-black text-white">{activeDoc.name}</h4>
                  <div className="text-[11px] font-mono text-amber-400 mt-0.5">{activeDoc.cbrFojaNumeroAno}</div>
                </div>
                <span className="text-[10px] uppercase font-bold px-2 py-1 rounded bg-slate-800 text-slate-300 border border-slate-700 self-start sm:self-auto">
                  {activeDoc.type.toUpperCase()}
                </span>
              </div>

              {/* Simulated Official Excerpt */}
              <div className="font-mono text-xs bg-slate-950 p-4 rounded-xl border border-slate-800/90 text-slate-300 leading-relaxed space-y-2 relative">
                <div className="text-[10px] text-slate-500 uppercase tracking-widest border-b border-slate-800 pb-1 flex items-center justify-between">
                  <span>EXTRACTO DEL REGISTRO PÚBLICO</span>
                  <span className="text-indigo-400 font-sans font-bold">Firma Digital CBR Acreditada</span>
                </div>
                <p className="pt-1 italic text-slate-200">"{activeDoc.excerpt}"</p>
              </div>

              {/* Post-audit review hint */}
              {isAudited && activeDoc.hasDefect && (
                <div className="bg-amber-950/60 border border-amber-500/40 p-3.5 rounded-xl text-xs text-amber-200 space-y-1">
                  <div className="font-bold flex items-center gap-1.5 text-amber-300">
                    <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                    Hallazgo Crítico en este Documento:
                  </div>
                  <p>{activeDoc.defectDetail}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Diagnostic Checklist & Auditor Report (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-5">
            <div className="border-b border-slate-800 pb-3">
              <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Paso 1: Identificación</span>
              <h3 className="text-base font-black text-white">Marca los Vicios o Gravámenes Detectados</h3>
              <p className="text-xs text-slate-400 mt-1">
                Selecciona todas las contingencias legales aplicables según el Código Civil y normas registrales.
              </p>
            </div>

            {/* Checklist items */}
            <div className="space-y-2.5">
              {activeCase.allPossibleDefects.map((defect) => {
                const isChecked = selectedDefects.includes(defect.id);
                const isCorrect = activeCase.correctDefects.includes(defect.id);

                let stateClass = isChecked 
                  ? 'bg-indigo-950/70 border-indigo-400 text-white' 
                  : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700';

                if (isAudited) {
                  if (isChecked && isCorrect) {
                    stateClass = 'bg-emerald-950/80 border-emerald-400 text-emerald-100';
                  } else if (isChecked && !isCorrect) {
                    stateClass = 'bg-red-950/80 border-red-400 text-red-100';
                  } else if (!isChecked && isCorrect) {
                    stateClass = 'bg-amber-950/50 border-amber-500/50 text-amber-200';
                  }
                }

                return (
                  <div
                    key={defect.id}
                    onClick={() => toggleDefect(defect.id)}
                    className={`p-3 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${stateClass}`}
                  >
                    <div className="mt-0.5 shrink-0">
                      <div className={`w-4 h-4 rounded flex items-center justify-center border ${
                        isChecked ? 'bg-indigo-600 border-indigo-400 text-white' : 'border-slate-600'
                      }`}>
                        {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-xs font-bold leading-tight">{defect.label}</div>
                      <div className="flex items-center gap-2 text-[10px] text-slate-400 font-mono">
                        <span className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">{defect.category}</span>
                        <span>{defect.legalBasis}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Step 2: Final Recommendation */}
            <div className="border-t border-slate-800 pt-4 space-y-3">
              <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Paso 2: Dictamen de Viabilidad</span>
              <label className="text-xs font-bold text-slate-200 block">
                ¿Cuál es tu dictamen profesional para el cliente / banco?
              </label>

              <div className="grid grid-cols-1 gap-2">
                {[
                  { id: 'viable_directo', label: '1. Título Limpio: Viable para promesa y firma directa sin condiciones previas', color: 'emerald' },
                  { id: 'viable_con_alzamiento', label: '2. Viable con Condición: Requiere Carta de Resguardo bancario y Minuta de Alzamiento simultánea', color: 'blue' },
                  { id: 'reparacion_herencia', label: '3. Observado / Saneamiento Previo: Inscribir Herencia (Art. 688) y otorgar Mandato por Escritura Pública', color: 'amber' },
                  { id: 'inviable_precautoria', label: '4. Inviable / Alto Riesgo: Medida precautoria activa (Art. 1464 CC) - No prometer hasta alzamiento judicial', color: 'red' }
                ].map((rec) => {
                  const isSelected = userRecommendation === rec.id;
                  return (
                    <button
                      key={rec.id}
                      type="button"
                      disabled={isAudited}
                      onClick={() => setUserRecommendation(rec.id)}
                      className={`p-2.5 rounded-xl text-left text-xs font-bold border transition-all cursor-pointer ${
                        isSelected 
                          ? 'bg-indigo-600 border-indigo-400 text-white shadow-md' 
                          : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      {rec.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Action Buttons */}
            {!isAudited ? (
              <button
                onClick={handleRunAuditEvaluation}
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-black text-sm shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 cursor-pointer active:scale-98 transition-all"
              >
                <ShieldCheck className="w-5 h-5" />
                Emitir Informe de Diagnóstico Jurídico & Evaluar
              </button>
            ) : (
              <div className="space-y-4">
                
                {/* Result Card */}
                <div className={`p-4 rounded-xl border space-y-3 ${
                  totalScore >= 75 
                    ? 'bg-emerald-950/70 border-emerald-500/40 text-emerald-200' 
                    : 'bg-amber-950/70 border-amber-500/40 text-amber-200'
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Award className="w-5 h-5 text-amber-400" />
                      <span className="font-black text-white text-sm">Calificación de la Auditoría: {totalScore} / 100 pts</span>
                    </div>
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-900">
                      {totalScore >= 75 ? 'Excelente Aprobación' : 'Requiere Refuerzo'}
                    </span>
                  </div>

                  <p className="text-xs leading-relaxed text-slate-200">
                    <strong>Dictamen del Abogado Especialista:</strong> {activeCase.resolutionExplanation}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={copyReport}
                    className="flex-1 py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-all"
                  >
                    {copiedReport ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    {copiedReport ? '¡Informe Copiado!' : 'Copiar Informe CBR'}
                  </button>

                  <button
                    onClick={() => setIsAudited(false)}
                    className="py-2.5 px-4 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-300 text-xs font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <RefreshCw className="w-4 h-4" /> Reintentar
                  </button>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
};

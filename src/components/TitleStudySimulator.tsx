import React, { useState } from 'react';
import { 
  Scale, 
  Search, 
  FileSearch, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  FileText, 
  Building2, 
  ShieldCheck, 
  Gavel, 
  Printer, 
  Download, 
  RotateCcw, 
  Eye, 
  Award, 
  Check, 
  ArrowRight, 
  ChevronRight, 
  HelpCircle, 
  BookOpen, 
  FileWarning, 
  Lock, 
  Unlock, 
  Sparkles, 
  MapPin, 
  Landmark, 
  Briefcase 
} from 'lucide-react';

export interface TitleDocument {
  id: string;
  docType: string;
  entity: string;
  date: string;
  excerptHtml: string;
  containsDefect: boolean;
  defectDescription?: string;
  legalArticle?: string;
}

export interface TitleStudyCase {
  id: string;
  title: string;
  propertyType: string;
  commune: string;
  rolSII: string;
  priceUF: number;
  scenarioDescription: string;
  riskLevel: 'Moderado' | 'Alto' | 'Crítico';
  requiredChecklist: string[];
  documents: TitleDocument[];
  possibleDefects: {
    id: string;
    text: string;
    isActualDefect: boolean;
    explanation: string;
    legalArticle: string;
    severity: 'Crítica' | 'Reparable' | 'Informativa';
  }[];
  correctRemediationPlan: {
    step: number;
    action: string;
    entity: string;
    detail: string;
  }[];
  finalVerdictOptions: {
    id: 'conforme' | 'reparable_condicionado' | 'rechazado';
    label: string;
    isCorrect: boolean;
    reasoning: string;
  }[];
}

export const TITLE_STUDY_CASES: TitleStudyCase[] = [
  {
    id: 'case-1',
    title: 'Caso 1: Casa en Ñuñoa con Herencia e Hipoteca Antigua sin Alzar',
    propertyType: 'Casa Habitacional',
    commune: 'Ñuñoa, Santiago',
    rolSII: '1420-15',
    priceUF: 9500,
    scenarioDescription: 'El cliente comprador desea adquirir una casa en Ñuñoa. El vendedor manifiesta ser el único heredero del causante (su padre fallecido en 2020), quien adquirió la propiedad en 1998. Te entrega la carpeta con los certificados recién emitidos para tu auditoría previa a la promesa.',
    riskLevel: 'Alto',
    requiredChecklist: [
      'Copia de Dominio Vigente CBR Santiago',
      'Certificado de Hipotecas y Gravámenes (GP)',
      'Certificado de Posesión Efectiva Registro Civil',
      'Inscripción Especial de Herencia en el CBR (Art. 688 CC)',
      'Certificado de No Deuda de Contribuciones TGR'
    ],
    documents: [
      {
        id: 'doc-1',
        docType: 'Copia de Inscripción de Dominio con Vigencia',
        entity: 'Conservador de Bienes Raíces de Santiago',
        date: '15 de Agosto de 2024 (Hace 12 días)',
        excerptHtml: `<strong>REGISTRO DE PROPIEDAD CBR SANTIAGO:</strong> A fojas 14.520 número 19.880 del Registro de Propiedad del año 1998, don <em>HERNÁN RODRÍGUEZ SILVA</em> es dueño del inmueble ubicado en Calle Los Aromos N° 2450, Comuna de Ñuñoa, Rol SII 1420-15. Adquirió por compraventa a Inmobiliaria Cordillera S.A.<br/><span class="text-amber-400 font-bold block mt-1">⚠️ Nota al margen:</span> Fallecimiento del titular en 2020. No rola anotada inscripción especial de herencia a favor de herederos.`,
        containsDefect: true,
        defectDescription: 'El dominio aún figura inscrito a nombre del padre fallecido. Falta la Inscripción Especial de Herencia en el CBR.',
        legalArticle: 'Art. 688 N° 2 del Código Civil'
      },
      {
        id: 'doc-2',
        docType: 'Certificado de Hipotecas, Gravámenes y Prohibiciones (GP)',
        entity: 'Conservador de Bienes Raíces de Santiago',
        date: '15 de Agosto de 2024',
        excerptHtml: `<strong>REGISTRO DE HIPOTECAS:</strong> A fojas 5.210 número 4.102 del año 1998, rola inscrita <strong>PRIMERA HIPOTECA</strong> a favor de <em>BANCO BILBAO VIZCAYA CHILE</em> en garantía de mutuo hipotecario por 2.500 UF.<br/><strong>REGISTRO DE INTERDICCIONES Y PROHIBICIONES:</strong> A fojas 5.211 número 4.103 del año 1998, rola <em>PROHIBICIÓN VOLUNTARIA DE ENAJENAR</em> a favor de la misma institución. No constan cancelaciones ni notas de alzamiento al margen.`,
        containsDefect: true,
        defectDescription: 'Hipoteca y Prohibición vigentes desde 1998 de un banco fusionado/absorbido (BBVA -> Scotiabank). No consta la escritura de alzamiento en el CBR.',
        legalArticle: 'Art. 2407 y 2434 del Código Civil'
      },
      {
        id: 'doc-3',
        docType: 'Resolución de Posesión Efectiva',
        entity: 'Servicio de Registro Civil e Identificación',
        date: '10 de Marzo de 2021',
        excerptHtml: `Concede la posesión efectiva de la herencia intestada de don Hernán Rodríguez Silva a su cónyuge sobreviviente doña <em>MARTA SOLÍS PÉREZ</em> (50% de gananciales + cuota hereditaria) y a sus 2 hijos: <em>ESTEBAN RODRÍGUEZ SOLÍS</em> y <em>CAROLINA RODRÍGUEZ SOLÍS</em>. Inventario valorizado incluye el inmueble Rol 1420-15. Certificado de Exención de Impuesto a la Herencia emitido por el SII.`,
        containsDefect: true,
        defectDescription: 'El vendedor no es único dueño: existen 3 comuneros hereditarios (cónyuge sobreviviente con gananciales + 2 hijos). El vendedor por sí solo no puede transferir el inmueble.',
        legalArticle: 'Art. 1464 N° 3 y Art. 1812 del Código Civil'
      },
      {
        id: 'doc-4',
        docType: 'Certificado de Deuda de Contribuciones',
        entity: 'Tesorería General de la República (TGR)',
        date: '20 de Agosto de 2024',
        excerptHtml: `Propiedad Rol 1420-15 al día. Sin deudas morosas registradas al 3er trimestre del presente año tributario.`,
        containsDefect: false
      }
    ],
    possibleDefects: [
      {
        id: 'd-1',
        text: 'Falta Inscripción Especial de Herencia en el CBR (Art. 688 N° 2 CC)',
        isActualDefect: true,
        explanation: 'Sin la inscripción especial de herencia en el Registro de Propiedad del CBR, los herederos no pueden disponer por sí mismos del inmueble.',
        legalArticle: 'Art. 688 Código Civil',
        severity: 'Crítica'
      },
      {
        id: 'd-2',
        text: 'Existe pluralidad de herederos (comunidad hereditaria) y el vendedor ofrecía vender solo',
        isActualDefect: true,
        explanation: 'La posesión efectiva acredita que la viuda (cónyuge) y la hermana también son co-propietarias. Se requiere la firma y comparecencia del 100% de los comuneros.',
        legalArticle: 'Art. 1317 y 1812 Código Civil',
        severity: 'Crítica'
      },
      {
        id: 'd-3',
        text: 'Hipoteca y Prohibición de 1998 pendientes a favor de Banco Bilbao Vizcaya sin alzar',
        isActualDefect: true,
        explanation: 'Aunque la deuda esté saldada, la hipoteca y la prohibición siguen vigentes registralmente hasta que Scotiabank emita la minuta de alzamiento y se cancele en el CBR.',
        legalArticle: 'Art. 2434 Código Civil / Ley 20.855',
        severity: 'Reparable'
      },
      {
        id: 'd-4',
        text: 'El certificado de la Tesorería General presenta deuda de aseo domiciliario',
        isActualDefect: false,
        explanation: 'Falso. El certificado de la TGR acredita que la propiedad está 100% al día en sus contribuciones.',
        legalArticle: 'Ley de Impuesto Territorial',
        severity: 'Informativa'
      }
    ],
    correctRemediationPlan: [
      {
        step: 1,
        action: 'Inscribir Posesión Efectiva y Especial de Herencia',
        entity: 'CBR de Santiago',
        detail: 'Inscribir el auto de posesión efectiva en el Registro de Propiedad y obtener la Inscripción Especial de Herencia a nombre de los 3 comuneros.'
      },
      {
        step: 2,
        action: 'Comparecencia o Mandato del 100% de Comuneros',
        entity: 'Notaría Pública',
        detail: 'Incorporar en la Promesa de Compraventa a la cónyuge sobreviviente y a la hermana, o mandato especial facultándolos para vender.'
      },
      {
        step: 3,
        action: 'Alzamiento de Hipoteca Antigua (Ley 20.855)',
        entity: 'Scotiabank Chile (continuador BBVA)',
        detail: 'Solicitar a Scotiabank el certificado de deuda extinguida y la minuta de alzamiento unilateral de hipoteca para ingresarla al CBR junto con la compraventa.'
      }
    ],
    finalVerdictOptions: [
      {
        id: 'conforme',
        label: '🟢 Título 100% Ajustado a Derecho (Firmar Escritura Inmediata)',
        isCorrect: false,
        reasoning: 'Error grave. Firmar la compraventa ahora acarrearía nulidad o rechazo absoluto del CBR por no estar inscrito el dominio a nombre de los herederos y faltar la autorización de los otros comuneros.'
      },
      {
        id: 'reparable_condicionado',
        label: '🟡 Título Reparable: Firmar Promesa con Condiciones Suspensivas',
        isCorrect: true,
        reasoning: 'Excelente dictamen. Los vicios son subsanables: se debe firmar Promesa con todos los herederos fijando un plazo de 60-90 días para inscribir la Especial de Herencia y tramitar el alzamiento de la hipoteca de 1998.'
      },
      {
        id: 'rechazado',
        label: '🔴 Título con Vicio Insubsanable (Recomendar Cancelar Operación)',
        isCorrect: false,
        reasoning: 'Innecesario. Los títulos son perfectamente subsanables siguiendo el procedimiento formal de herencias y alzamientos bancarios.'
      }
    ]
  },
  {
    id: 'case-2',
    title: 'Caso 2: Departamento en Las Condes con Embargo Judicial de Juicio Ejecutivo',
    propertyType: 'Departamento DFL 2',
    commune: 'Las Condes, Santiago',
    rolSII: '884-12',
    priceUF: 6200,
    scenarioDescription: 'Se negocia la venta de un departamento en Las Condes. El propietario casado en sociedad conyugal aporta los títulos para revisión. Al auditar el certificado de Interdicciones y Prohibiciones del CBR, el Conservador certifica una anotación de embargo trabado por un tribunal civil.',
    riskLevel: 'Crítico',
    requiredChecklist: [
      'Copia de Dominio Vigente CBR Santiago',
      'Certificado de Hipotecas y Gravámenes',
      'Certificado de Interdicciones y Prohibiciones (Registro Prohibiciones)',
      'Certificado de Matrimonio con subinscripción de régimen patrimonial',
      'Certificado de Gastos Comunes al Día (Ley 21.442)'
    ],
    documents: [
      {
        id: 'doc-201',
        docType: 'Copia de Dominio Vigente',
        entity: 'Conservador de Bienes Raíces de Santiago',
        date: '02 de Septiembre de 2024',
        excerptHtml: `A fojas 8.920 número 9.210 del Registro de Propiedad del año 2018, don <em>CARLOS FUENZALIDA PEÑA</em> es dueño del departamento N° 604 y bodega N° 12 del Edificio Los Leones, comuna de Las Condes. Adquirió durante la vigencia de la sociedad conyugal con doña Paulina Morales.`,
        containsDefect: false
      },
      {
        id: 'doc-202',
        docType: 'Certificado de Interdicciones y Prohibiciones (GP)',
        entity: 'Conservador de Bienes Raíces de Santiago',
        date: '02 de Septiembre de 2024',
        excerptHtml: `<strong>REGISTRO DE INTERDICCIONES Y PROHIBICIONES DE ENAJENAR:</strong><br/>
        1) A fojas 1.200 N° 980 del año 2018, rola <em>Prohibición Voluntaria de Enajenar</em> a favor de <strong>BANCO DE CHILE</strong>.<br/>
        2) <span class="text-rose-400 font-bold">⚠️ A fojas 4.500 N° 3.820 del año 2023:</span> Rola inscrito <strong>EMBARGO JUDICIAL</strong> decretado por el <em>14° Juzgado Civil de Santiago</em> en causa ejecutiva Rol C-12840-2022, caratulada "Factoring del Sur con Fuenzalida Carlos".`,
        containsDefect: true,
        defectDescription: 'Existe un embargo judicial vigente. La venta de bienes embargados adolece de objeto ilícito y acarrea nulidad absoluta según el Art. 1464 N° 3 del Código Civil.',
        legalArticle: 'Art. 1464 N° 3 Código Civil'
      },
      {
        id: 'doc-203',
        docType: 'Certificado de Matrimonio',
        entity: 'Servicio de Registro Civil e Identificación',
        date: '01 de Septiembre de 2024',
        excerptHtml: `Matrimonio celebrado en 2010. Régimen patrimonial: <strong>SOCIEDAD CONYUGAL</strong>. No constan capitulaciones matrimoniales ni separación total de bienes.`,
        containsDefect: true,
        defectDescription: 'Bajo sociedad conyugal, el marido requiere la autorización expresa de la mujer para enajenar o prometer enajenar bienes raíces sociales (Art. 1749 CC).',
        legalArticle: 'Art. 1749 del Código Civil'
      }
    ],
    possibleDefects: [
      {
        id: 'd-21',
        text: 'Embargo judicial trabado por el 14° Juzgado Civil (Objeto Ilícito Art. 1464 N° 3 CC)',
        isActualDefect: true,
        explanation: 'En Chile no se puede vender un bien embargado por decreto judicial sin previa autorización del juez o consentimiento del acreedor ejecutante.',
        legalArticle: 'Art. 1464 N° 3 Código Civil',
        severity: 'Crítica'
      },
      {
        id: 'd-22',
        text: 'Falta la comparecencia y autorización de la cónyuge bajo Sociedad Conyugal (Art. 1749 CC)',
        isActualDefect: true,
        explanation: 'Si el marido vende o promete vender un bien raíz social sin la firma o autorización solemne de la cónyuge, el acto adolece de nulidad relativa.',
        legalArticle: 'Art. 1749 Código Civil',
        severity: 'Crítica'
      },
      {
        id: 'd-23',
        text: 'La propiedad no puede ser transferida porque los DFL 2 tienen prohibición de venta por 20 años',
        isActualDefect: false,
        explanation: 'Falso. Las viviendas DFL 2 se pueden vender libremente en cualquier momento.',
        legalArticle: 'DFL N° 2 de 1959',
        severity: 'Informativa'
      }
    ],
    correctRemediationPlan: [
      {
        step: 1,
        action: 'Liquidación de Deuda y Alzamiento del Embargo',
        entity: '14° Juzgado Civil de Santiago',
        detail: 'Pagar la deuda al Factoring o consignar los fondos mediante Vale Vista retenido en Notaría condicionado a la emisión del oficio judicial de alzamiento de embargo.'
      },
      {
        step: 2,
        action: 'Autorización Expresa de la Cónyuge',
        entity: 'Notaría Pública',
        detail: 'La cónyuge debe comparecer personalmente en la Promesa y Escritura Definitiva autorizando la venta con arreglo al Art. 1749 CC.'
      },
      {
        step: 3,
        action: 'Instrucción Notarial con Vale Vista',
        entity: 'Notaría de Cierre',
        detail: 'Fijar en la promesa que el precio de venta pagará primero la deuda del factoring y el saldo hipotecario del Banco de Chile.'
      }
    ],
    finalVerdictOptions: [
      {
        id: 'conforme',
        label: '🟢 Título Conforme (Proceder a Escritura Directa)',
        isCorrect: false,
        reasoning: 'Grave error. La escritura sería nula por objeto ilícito (Art. 1464 N° 3) y el CBR rechazaría de plano la inscripción.'
      },
      {
        id: 'reparable_condicionado',
        label: '🟡 Título Reparable con Condiciones Notariales de Alzamiento Judicial',
        isCorrect: true,
        reasoning: 'Correcto. Se debe condicionar el cierre al alzamiento formal del embargo judicial ante el 14° Juzgado Civil y a la comparecencia obligatoria de la cónyuge.'
      },
      {
        id: 'rechazado',
        label: '🔴 Rechazar Propiedad (Imposible de Comercializar)',
        isCorrect: false,
        reasoning: 'Incorrecto. Es una operación muy común en corretaje que se subsana reteniendo fondos del pie o crédito para pagar al acreedor embargante en notaría.'
      }
    ]
  },
  {
    id: 'case-3',
    title: 'Caso 3: Casa en La Florida con 45 m² no Regularizados en la DOM',
    propertyType: 'Casa en Condominio',
    commune: 'La Florida, Santiago',
    rolSII: '4520-88',
    priceUF: 4900,
    scenarioDescription: 'Un cliente comprador con crédito hipotecario preaprobado en Banco Santander quiere comprar una casa. El vendedor construyó un segundo piso completo y una ampliación de cocina, pero al revisar la carpeta municipal no consta la Recepción Final de dichas obras.',
    riskLevel: 'Moderado',
    requiredChecklist: [
      'Certificado de Informaciones Previas (CIP) DOM',
      'Permiso de Edificación y Recepción Definitiva DOM',
      'Certificado de Número y No Expropiación Municipal',
      'Plano aprobado por la DOM archivado'
    ],
    documents: [
      {
        id: 'doc-301',
        docType: 'Certificado de Recepción Definitiva de Obras de Edificación',
        entity: 'Dirección de Obras Municipales (DOM) La Florida',
        date: '10 de Noviembre de 1994',
        excerptHtml: `Certifica la Recepción Definitiva de la vivienda unifamiliar tipo A, con una superficie total edificada de <strong>62,00 m²</strong> en un piso. Permiso de Edificación N° 124 del año 1994.`,
        containsDefect: false
      },
      {
        id: 'doc-302',
        docType: 'Certificado de Avalúo Fiscal Detallado',
        entity: 'Servicio de Impuestos Internos (SII)',
        date: 'Agosto de 2024',
        excerptHtml: `Superficie de terreno: 160 m². Superficie construida registrada: <strong>107,00 m²</strong> (Clase E3 y C4). Avalúo total $58.400.000.`,
        containsDefect: true,
        defectDescription: 'Existe una discrepancia de 45 m² entre la Recepción Final de la DOM (62 m²) y lo construido en terreno/SII (107 m²). La ampliación no cuenta con Recepción Final municipal.',
        legalArticle: 'Art. 116 y 145 Ley General de Urbanismo y Construcciones (LGUC)'
      }
    ],
    possibleDefects: [
      {
        id: 'd-31',
        text: 'Ampliación de 45 m² sin Recepción Final en la DOM (Art. 145 LGUC)',
        isActualDefect: true,
        explanation: 'El tasador del banco rechazará o castigará la tasación al advertir metros cuadrados no recepcionados, frenando el crédito hipotecario del comprador.',
        legalArticle: 'Art. 145 LGUC',
        severity: 'Reparable'
      },
      {
        id: 'd-32',
        text: 'El SII cobrará retroactivamente 20 años de contribuciones con multa penal',
        isActualDefect: false,
        explanation: 'Falso. El SII cobra hasta 3 años de retroactividad en casos ordinarios y los metros ya figuran en el catastro fiscal.',
        legalArticle: 'Código Tributario Art. 200',
        severity: 'Informativa'
      }
    ],
    correctRemediationPlan: [
      {
        step: 1,
        action: 'Regularización Exprés mediante Ley N° 20.898',
        entity: 'DOM La Florida / Arquitecto Patrocinante',
        detail: 'Contratar un arquitecto para ingresar el expediente de regularización simplificada ("Ley del Mono") o regularización ordinaria ante la DOM.'
      },
      {
        step: 2,
        action: 'Cláusula Suspensiva en la Promesa',
        entity: 'Notaría',
        detail: 'Fijar en la promesa que la escrituración definitiva queda sujeta a la obtención del Certificado de Recepción Final por los 107 m² totales.'
      }
    ],
    finalVerdictOptions: [
      {
        id: 'conforme',
        label: '🟢 Título Conforme (El banco tasará sin problemas)',
        isCorrect: false,
        reasoning: 'Error. Los bancos exigen que el 100% de los m² tasados cuenten con Recepción Final de la DOM para otorgar el mutuo hipotecario.'
      },
      {
        id: 'reparable_condicionado',
        label: '🟡 Título Reparable: Exigir Regularización DOM en Promesa',
        isCorrect: true,
        reasoning: 'Dictamen perfecto. Se redacta promesa condicionada a la obtención de la Recepción Final de la ampliación antes de la fecha de tasación bancaria.'
      },
      {
        id: 'rechazado',
        label: '🔴 Rechazar Operación',
        isCorrect: false,
        reasoning: 'Innecesario. Es el defecto constructivo más habitual en Chile y tiene vías claras de regularización municipal.'
      }
    ]
  },
  {
    id: 'case-4',
    title: 'Caso 4: Parcela en Frutillar con Servidumbre de Tránsito No Inscrita',
    propertyType: 'Parcela de Agrado (5.000 m²)',
    commune: 'Frutillar, Región de Los Lagos',
    rolSII: '9931-4',
    priceUF: 2800,
    scenarioDescription: 'Un inversionista busca comprar una parcela de 5.000 m² producto de una subdivisión bajo el D.L. 3.516. El acceso desde la carretera principal cruza por el camino interior del lote matriz.',
    riskLevel: 'Alto',
    requiredChecklist: [
      'Plano de Subdivisión Aprobado por el SAG y archivado en CBR',
      'Certificado de Asignación de Roles del SII',
      'Certificado de Hipotecas, Gravámenes y Servidumbres CBR Puerto Varas',
      'Inscripción de Servidumbre Activa de Tránsito'
    ],
    documents: [
      {
        id: 'doc-401',
        docType: 'Certificado de Subdivisión Predial',
        entity: 'Servicio Agrícola y Ganadero (SAG) Región de Los Lagos',
        date: 'Enero de 2021',
        excerptHtml: `Certifica que el proyecto de subdivisión del Lote A cumple con la superficie mínima de 5.000 m² conforme al D.L. 3.516 de 1980. Prohibición de cambio de destino agrícola sin autorización sectorial.`,
        containsDefect: false
      },
      {
        id: 'doc-402',
        docType: 'Certificado de Gravámenes y Servidumbres',
        entity: 'Conservador de Bienes Raíces de Puerto Varas',
        date: 'Agosto de 2024',
        excerptHtml: `Propiedad Lote 4B. <span class="text-rose-400 font-bold">⚠️ Observación:</span> No rola inscrita <strong>SERVIDUMBRE ACTIVA DE TRÁNSITO</strong> en favor del Lote 4B en el Registro de Hipotecas y Gravámenes, ni gravamen pasivo inscrito sobre el Lote Servidor (Lote Matriz 1A).`,
        containsDefect: true,
        defectDescription: 'La servidumbre de tránsito no fue inscrita en el CBR. Según el Art. 698 del Código Civil, la tradición de servidumbres se efectúa únicamente mediante escritura pública e inscripción en el Registro de Gravámenes del CBR.',
        legalArticle: 'Art. 698 y 820 del Código Civil'
      }
    ],
    possibleDefects: [
      {
        id: 'd-41',
        text: 'Servidumbre de tránsito no inscrita en el CBR (Riesgo de predio sirviente impidiendo el paso)',
        isActualDefect: true,
        explanation: 'Si el lote matriz se vende a un tercero sin servidumbre inscrita, el nuevo dueño podría cerrar el camino de acceso legalmente.',
        legalArticle: 'Art. 698 Código Civil',
        severity: 'Crítica'
      },
      {
        id: 'd-42',
        text: 'Las parcelas de 5.000 m² no pueden tener rol propio en el SII',
        isActualDefect: false,
        explanation: 'Falso. Cada lote de 5.000 m² aprobado por el SAG obtiene su propio ROL de avalúo.',
        legalArticle: 'D.L. 3.516',
        severity: 'Informativa'
      }
    ],
    correctRemediationPlan: [
      {
        step: 1,
        action: 'Escritura Pública de Constitución de Servidumbre de Paso',
        entity: 'Notaría Pública de Puerto Varas',
        detail: 'Redactar escritura pública de constitución de servidumbre perpetua, gratuita o remunerada, de tránsito y postación de servicios básicos.'
      },
      {
        step: 2,
        action: 'Inscripción en Registro de Gravámenes',
        entity: 'CBR Puerto Varas',
        detail: 'Inscribir la servidumbre tanto en la foja del predio dominante (Lote 4B) como en la del predio sirviente (Lote 1A).'
      }
    ],
    finalVerdictOptions: [
      {
        id: 'conforme',
        label: '🟢 Título Conforme',
        isCorrect: false,
        reasoning: 'Error. El comprador corre el riesgo de quedar enclaustrado sin acceso formal a vía pública.'
      },
      {
        id: 'reparable_condicionado',
        label: '🟡 Título Reparable: Exigir Constitución e Inscripción de Servidumbre',
        isCorrect: true,
        reasoning: 'Excelente dictamen. No se debe escriturar hasta que la servidumbre de tránsito esté debidamente inscrita en el CBR.'
      },
      {
        id: 'rechazado',
        label: '🔴 Rechazar Operación',
        isCorrect: false,
        reasoning: 'Innecesario si el vendedor del lote matriz tiene la voluntad de otorgar la escritura de servidumbre.'
      }
    ]
  }
];

export const TitleStudySimulator: React.FC = () => {
  const [activeCaseIdx, setActiveCaseIdx] = useState<number>(0);
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null);
  const [selectedDefects, setSelectedDefects] = useState<string[]>([]);
  const [submittedAnalysis, setSubmittedAnalysis] = useState<boolean>(false);
  const [selectedVerdict, setSelectedVerdict] = useState<'conforme' | 'reparable_condicionado' | 'rechazado' | null>(null);
  const [showFullReport, setShowFullReport] = useState<boolean>(false);

  const currentCase = TITLE_STUDY_CASES[activeCaseIdx];

  const handleSelectCase = (idx: number) => {
    setActiveCaseIdx(idx);
    setSelectedDocId(null);
    setSelectedDefects([]);
    setSubmittedAnalysis(false);
    setSelectedVerdict(null);
    setShowFullReport(false);
  };

  const handleToggleDefect = (defectId: string) => {
    if (submittedAnalysis) return;
    setSelectedDefects(prev => 
      prev.includes(defectId) ? prev.filter(id => id !== defectId) : [...prev, defectId]
    );
  };

  const handleCheckAnalysis = () => {
    if (selectedVerdict === null) {
      alert('Por favor selecciona tu Dictamen Final de Viabilidad antes de verificar.');
      return;
    }
    setSubmittedAnalysis(true);
  };

  const handleResetCase = () => {
    setSelectedDocId(null);
    setSelectedDefects([]);
    setSubmittedAnalysis(false);
    setSelectedVerdict(null);
    setShowFullReport(false);
  };

  // Score calculation
  const actualDefects = currentCase.possibleDefects.filter(d => d.isActualDefect);
  const correctlyIdentifiedDefects = selectedDefects.filter(id => {
    const item = currentCase.possibleDefects.find(d => d.id === id);
    return item?.isActualDefect;
  }).length;
  const falsePositives = selectedDefects.filter(id => {
    const item = currentCase.possibleDefects.find(d => d.id === id);
    return !item?.isActualDefect;
  }).length;

  const isVerdictCorrect = currentCase.finalVerdictOptions.find(v => v.id === selectedVerdict)?.isCorrect || false;
  const caseSuccess = isVerdictCorrect && correctlyIdentifiedDefects === actualDefects.length && falsePositives === 0;

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-indigo-500/30 shadow-2xl relative overflow-hidden">
        <div className="max-w-3xl space-y-2 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-bold uppercase">
            <FileSearch className="w-3.5 h-3.5" />
            Simulador Forense de Títulos Inmobiliarios
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white">
            Laboratorio de Estudio de Títulos & Auditoría CBR
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Examina documentos auténticos del Conservador de Bienes Raíces (CBR), Servicio de Impuestos Internos (SII), Dirección de Obras Municipales (DOM) y Tribunales. Detecta vicios ocultos (banderas rojas), redacta el plan de subsanación y emite el dictamen de viabilidad comercial.
          </p>
        </div>
      </div>

      {/* Case Selector Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {TITLE_STUDY_CASES.map((c, idx) => (
          <button
            key={c.id}
            onClick={() => handleSelectCase(idx)}
            className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
              activeCaseIdx === idx
                ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-500/25 ring-2 ring-indigo-400'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-850 shadow-sm'
            }`}
          >
            <div className="flex items-center justify-between gap-1 mb-1">
              <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                activeCaseIdx === idx 
                  ? 'bg-indigo-950 text-indigo-100' 
                  : 'bg-slate-100 dark:bg-slate-950 text-slate-700 dark:text-slate-400'
              }`}>
                Caso #{idx + 1}
              </span>
              <span className={`text-[10px] font-bold ${
                c.riskLevel === 'Crítico' 
                  ? activeCaseIdx === idx ? 'text-rose-200' : 'text-rose-600 dark:text-rose-400' 
                  : c.riskLevel === 'Alto' 
                    ? activeCaseIdx === idx ? 'text-amber-200' : 'text-amber-600 dark:text-amber-400' 
                    : activeCaseIdx === idx ? 'text-indigo-200' : 'text-blue-600 dark:text-blue-400'
              }`}>
                {c.riskLevel}
              </span>
            </div>
            <h4 className={`text-xs font-bold line-clamp-1 ${activeCaseIdx === idx ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
              {c.commune}
            </h4>
            <p className={`text-[11px] line-clamp-1 ${activeCaseIdx === idx ? 'text-indigo-100' : 'text-slate-500 dark:text-slate-400'}`}>
              {c.propertyType}
            </p>
          </button>
        ))}
      </div>

      {/* Main Case Workspace */}
      <div className="grid lg:grid-cols-12 gap-6">
        
        {/* Left Column: Dossier Viewer & Documents (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          
          {/* Case Header Card */}
          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider block">
                  Expediente en Auditoría
                </span>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">{currentCase.title}</h3>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-mono font-bold text-amber-600 dark:text-amber-400">
                  ROL: {currentCase.rolSII}
                </span>
                <span className="px-2.5 py-1 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-xs font-mono font-black text-emerald-700 dark:text-emerald-300">
                  {currentCase.priceUF.toLocaleString('es-CL')} UF
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-950 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-850">
              <strong className="text-amber-600 dark:text-amber-400">📋 Contexto del Caso: </strong>
              {currentCase.scenarioDescription}
            </p>
          </div>

          {/* Document Inspector Tabs */}
          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h4 className="text-xs font-bold text-slate-800 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>Documentos Oficiales del Expediente ({currentCase.documents.length})</span>
              </h4>
              <span className="text-[10px] text-slate-500 dark:text-slate-400">Haz clic en cada documento para auditarlo</span>
            </div>

            {/* Document Buttons */}
            <div className="grid sm:grid-cols-2 gap-2.5">
              {currentCase.documents.map((doc) => {
                const isSelected = selectedDocId === doc.id;
                return (
                  <button
                    key={doc.id}
                    onClick={() => setSelectedDocId(doc.id)}
                    className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-500/25 ring-2 ring-indigo-400'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 hover:bg-slate-100 dark:hover:bg-slate-850 shadow-sm'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className={`text-[10px] font-bold truncate ${
                        isSelected ? 'text-indigo-100' : 'text-indigo-600 dark:text-indigo-400'
                      }`}>
                        {doc.entity}
                      </span>
                      <Eye className={`w-3.5 h-3.5 shrink-0 ${
                        isSelected ? 'text-white' : 'text-slate-400 dark:text-slate-500'
                      }`} />
                    </div>
                    <h5 className={`text-xs font-extrabold line-clamp-1 ${
                      isSelected ? 'text-white' : 'text-slate-900 dark:text-white'
                    }`}>
                      {doc.docType}
                    </h5>
                    <span className={`text-[10px] block mt-0.5 ${
                      isSelected ? 'text-indigo-200' : 'text-slate-500 dark:text-slate-400'
                    }`}>
                      {doc.date}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Document Viewer */}
            {selectedDocId ? (
              (() => {
                const doc = currentCase.documents.find(d => d.id === selectedDocId);
                if (!doc) return null;
                return (
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3 animate-in fade-in">
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-850 pb-2">
                      <span className="text-xs font-bold text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5">
                        <Scale className="w-3.5 h-3.5" />
                        {doc.docType} — {doc.entity}
                      </span>
                      <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">{doc.date}</span>
                    </div>

                    <div 
                      className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed font-serif bg-white dark:bg-slate-900/90 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-inner"
                      dangerouslySetInnerHTML={{ __html: doc.excerptHtml }}
                    />

                    {submittedAnalysis && doc.containsDefect && (
                      <div className="p-3 rounded-xl bg-rose-500/10 dark:bg-rose-950/50 border border-rose-500/40 text-rose-800 dark:text-rose-300 text-xs space-y-1 animate-in fade-in">
                        <span className="font-black flex items-center gap-1">
                          <AlertTriangle className="w-3.5 h-3.5 text-rose-500" />
                          Observación Forense Detectada:
                        </span>
                        <p>{doc.defectDescription}</p>
                        <span className="text-[10px] font-mono text-amber-600 dark:text-amber-300 font-bold block">
                          Fundamento Legal: {doc.legalArticle}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })()
            ) : (
              <div className="p-8 rounded-2xl bg-slate-50 dark:bg-slate-950/50 border border-dashed border-slate-200 dark:border-slate-800 text-center space-y-2">
                <FileSearch className="w-8 h-8 text-slate-400 dark:text-slate-600 mx-auto" />
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Selecciona uno de los documentos oficiales arriba para auditar su texto y buscar anotaciones marginales o vicios de dominio.
                </p>
              </div>
            )}

          </div>

        </div>

        {/* Right Column: Red Flag Audit & Verdict (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Step 1: Detect Red Flags */}
          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider block">Paso 1: Auditoría de Vicios</span>
                <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">Banderas Rojas & Reparos Jurídicos</h4>
              </div>
              <span className="text-[10px] font-mono bg-slate-100 dark:bg-slate-950 px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400">
                {selectedDefects.length} seleccionados
              </span>
            </div>

            <p className="text-[11px] text-slate-600 dark:text-slate-400">
              Marca los vicios o defectos reales que detectaste en los documentos revisados:
            </p>

            <div className="space-y-2">
              {currentCase.possibleDefects.map((defect) => {
                const isChecked = selectedDefects.includes(defect.id);
                let badgeColor = 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-300';

                if (submittedAnalysis) {
                  if (defect.isActualDefect && isChecked) {
                    badgeColor = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/70 text-emerald-900 dark:text-emerald-200 ring-1 ring-emerald-400';
                  } else if (!defect.isActualDefect && isChecked) {
                    badgeColor = 'border-rose-500 bg-rose-50 dark:bg-rose-950/70 text-rose-900 dark:text-rose-200 ring-1 ring-rose-400';
                  } else if (defect.isActualDefect && !isChecked) {
                    badgeColor = 'border-amber-500 bg-amber-50 dark:bg-amber-950/70 text-amber-900 dark:text-amber-200 border-dashed';
                  }
                } else if (isChecked) {
                  badgeColor = 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-950 dark:text-white ring-1 ring-indigo-400';
                }

                return (
                  <button
                    key={defect.id}
                    disabled={submittedAnalysis}
                    onClick={() => handleToggleDefect(defect.id)}
                    className={`w-full text-left p-3 rounded-2xl border text-xs transition-all flex items-start gap-2.5 cursor-pointer ${badgeColor}`}
                  >
                    <div className={`w-4 h-4 rounded-md border shrink-0 mt-0.5 flex items-center justify-center ${
                      isChecked ? 'bg-indigo-600 border-indigo-400 text-white' : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900'
                    }`}>
                      {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>

                    <div className="space-y-1 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-bold">{defect.text}</span>
                        <span className={`text-[9px] font-black uppercase px-1.5 py-0.2 rounded ${
                          defect.severity === 'Crítica' 
                            ? 'bg-rose-500/20 text-rose-700 dark:text-rose-300' 
                            : defect.severity === 'Reparable' 
                              ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300' 
                              : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-400'
                        }`}>
                          {defect.severity}
                        </span>
                      </div>

                      {submittedAnalysis && (
                        <div className="text-[11px] text-slate-600 dark:text-slate-300 pt-1 border-t border-slate-200 dark:border-slate-800/80">
                          <span className="font-semibold text-amber-600 dark:text-amber-400 block">{defect.legalArticle}:</span>
                          <span>{defect.explanation}</span>
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Final Verdict */}
          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
              <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider block">Paso 2: Dictamen Comercial</span>
              <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">¿Cuál es tu Dictamen de Viabilidad?</h4>
            </div>

            <div className="space-y-2">
              {currentCase.finalVerdictOptions.map((verdict) => {
                const isSelected = selectedVerdict === verdict.id;
                let btnStyle = 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-850';

                if (submittedAnalysis) {
                  if (verdict.isCorrect) {
                    btnStyle = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/80 text-emerald-950 dark:text-emerald-200 font-bold ring-1 ring-emerald-400';
                  } else if (isSelected && !verdict.isCorrect) {
                    btnStyle = 'border-rose-500 bg-rose-50 dark:bg-rose-950/80 text-rose-950 dark:text-rose-200 ring-1 ring-rose-400';
                  } else {
                    btnStyle = 'border-slate-100 dark:border-slate-900 bg-slate-50/50 dark:bg-slate-950/40 text-slate-400 dark:text-slate-600 opacity-40';
                  }
                } else if (isSelected) {
                  btnStyle = 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/70 text-indigo-950 dark:text-white font-bold ring-1 ring-indigo-400';
                }

                return (
                  <button
                    key={verdict.id}
                    disabled={submittedAnalysis}
                    onClick={() => setSelectedVerdict(verdict.id)}
                    className={`w-full text-left p-3.5 rounded-2xl border text-xs transition-all cursor-pointer ${btnStyle}`}
                  >
                    <div className="font-bold">{verdict.label}</div>
                    {submittedAnalysis && (
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-1.5 pt-1.5 border-t border-slate-200 dark:border-slate-800/80 leading-relaxed">
                        {verdict.reasoning}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Bottom Button Action */}
            <div className="pt-2">
              {!submittedAnalysis ? (
                <button
                  onClick={handleCheckAnalysis}
                  className="w-full py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-black text-xs flex items-center justify-center gap-2 shadow-xl shadow-indigo-500/20 transition-all hover:scale-[1.02] cursor-pointer"
                >
                  <Gavel className="w-4 h-4" />
                  <span>Emitir Dictamen & Validar Títulos</span>
                </button>
              ) : (
                <div className="space-y-2">
                  <div className={`p-4 rounded-2xl border flex items-center gap-3 ${
                    caseSuccess 
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500/50 text-emerald-900 dark:text-emerald-300'
                      : 'bg-amber-50 dark:bg-amber-950/60 border-amber-500/50 text-amber-900 dark:text-amber-300'
                  }`}>
                    {caseSuccess ? (
                      <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
                    ) : (
                      <AlertTriangle className="w-6 h-6 text-amber-500 shrink-0" />
                    )}
                    <div>
                      <h5 className="font-black text-xs">
                        {caseSuccess ? '¡Excelente Dictamen Profesional!' : 'Auditoría con Observaciones'}
                      </h5>
                      <p className="text-[11px] leading-tight text-slate-600 dark:text-slate-300">
                        {caseSuccess 
                          ? 'Detectaste todas las banderas rojas y aplicaste la estrategia de blindaje correcta.'
                          : 'Revisa las notas legales en rojo y el plan de subsanación oficial abajo.'}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setShowFullReport(!showFullReport)}
                      className="py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-md shadow-indigo-500/20"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>{showFullReport ? 'Ocultar Informe' : 'Ver Informe Formal'}</span>
                    </button>

                    <button
                      onClick={handleResetCase}
                      className="py-2.5 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reintentar Caso</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>

      </div>

      {/* FULL FORMAL TITLE REPORT (ACCORDION / MODAL PREVIEW) */}
      {(submittedAnalysis || showFullReport) && (
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-indigo-500/40 space-y-6 shadow-2xl animate-in fade-in">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="p-2 rounded-xl bg-indigo-500/20 text-indigo-600 dark:text-indigo-400">
                  <ShieldCheck className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                    Informe Oficial de Estudio de Títulos & Plan de Subsanación
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Documento formal emitido para el comprador, vendedor y notario de cierre.
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={() => window.print()}
              className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-950 hover:bg-slate-200 dark:hover:bg-slate-850 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 text-xs font-bold flex items-center gap-2 cursor-pointer shadow-sm"
            >
              <Printer className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>Imprimir Informe</span>
            </button>
          </div>

          {/* Plan de Subsanación */}
          <div className="space-y-3">
            <h4 className="text-xs font-black text-amber-600 dark:text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Ruta Notarial de Subsanación de Vicios (Paso a Paso)</span>
            </h4>

            <div className="grid sm:grid-cols-3 gap-3">
              {currentCase.correctRemediationPlan.map((step) => (
                <div key={step.step} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1.5 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-700 dark:text-amber-300">
                      Paso {step.step}
                    </span>
                    <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400">{step.entity}</span>
                  </div>
                  <h5 className="text-xs font-bold text-slate-900 dark:text-white">{step.action}</h5>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Checklist de Validez */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
            <span className="text-[10px] font-extrabold uppercase text-slate-600 dark:text-slate-400 block">
              📑 Documentos de Respaldo que deben acompañar la Promesa:
            </span>
            <div className="grid sm:grid-cols-2 gap-2 text-xs">
              {currentCase.requiredChecklist.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
  );
};

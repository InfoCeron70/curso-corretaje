// ======================================================================
// INTERFACES GENERALES PARA EL CENTRO DE ROMPECABEZAS MULTIMODULAR
// ======================================================================

export interface FlowPuzzlePiece {
  id: string;
  correctStep: number;
  phaseName: string;
  shortTitle: string;
  legalAnchor: string;
  deliverable: string;
  keyAction: string;
  catastrophicErrorIfSkipped: string;
  proTip: string;
  iconName: string;
}

export interface GenericCategory {
  id: string;
  name: string;
  subtitle: string;
  badge: string;
  color: string;
  borderColor: string;
  iconName: string;
  description: string;
}

export interface GenericClassifiedPiece {
  id: string;
  correctCategoryId: string;
  name: string;
  validityOrRule: string;
  whyCrucial: string;
  wrongPlacingAlert: string;
}

export interface MatchPairPiece {
  id: string;
  termTitle: string;
  termBadge: string;
  matchTargetId: string;
  conceptTitle: string;
  conceptDetail: string;
  legalCode: string;
}

export interface ModulePuzzleMetadata {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  badge: string;
  color: string;
  description: string;
  iconName: string;
}

// ----------------------------------------------------------------------
// LISTA DE MÓDULOS ACTIVOS EN EL CENTRO DE ROMPECABEZAS
// ----------------------------------------------------------------------
export const PUZZLE_MODULES: ModulePuzzleMetadata[] = [
  {
    id: 'm1',
    number: 1,
    title: 'Módulo 1: Introducción, Formalidades y Flujo de Compraventa',
    shortTitle: 'Módulo 1: Flujo & Formalidades',
    badge: 'Fundamentos',
    color: 'from-amber-500 to-orange-600',
    description: 'Domina los 7 pasos fatales de la compraventa, los 4 cuadrantes de la carpeta de títulos y el blindaje tributario ante el SII y municipios.',
    iconName: 'Target'
  },
  {
    id: 'm2',
    number: 2,
    title: 'Módulo 2: Derechos Reales y Ley de Copropiedad Inmobiliaria (Ley 21.442)',
    shortTitle: 'Módulo 2: Ley 21.442 & Copropiedad',
    badge: 'Copropiedad & Quórums',
    color: 'from-blue-600 to-cyan-600',
    description: 'Ensambla los quórums de asambleas de copropiedad, facultades del Administrador con registro MINVU y los derechos reales del Código Civil.',
    iconName: 'Building'
  },
  {
    id: 'm3',
    number: 3,
    title: 'Módulo 3: Arriendos, Ley 18.101 y Desalojo Express (Ley 21.461)',
    shortTitle: 'Módulo 3: Arriendos & Ley 21.461',
    badge: 'Procedimiento Monitorio',
    color: 'from-rose-500 to-pink-600',
    description: 'Aprende la secuencia exacta de la demanda monitoria para recuperar propiedades en 10 días y las cláusulas blindadas del contrato.',
    iconName: 'Key'
  },
  {
    id: 'm4',
    number: 4,
    title: 'Módulo 4: Estudio de Títulos y Libros del Conservador (CBR)',
    shortTitle: 'Módulo 4: Estudio Títulos & CBR',
    badge: 'Registros Registrales',
    color: 'from-purple-600 to-indigo-700',
    description: 'Clasifica inscripciones en los 4 libros del Conservador y reconstruye la cadena sucesoria de herencia sin errores registrales.',
    iconName: 'Landmark'
  },
  {
    id: 'm5',
    number: 5,
    title: 'Módulo 5: Tasación Inmobiliaria, ACM y Urbanismo (CIP)',
    shortTitle: 'Módulo 5: Tasación ACM & CIP',
    badge: 'Urbanismo & Homologación',
    color: 'from-emerald-500 to-teal-700',
    description: 'Ensambla los coeficientes urbanísticos del Certificado de Informaciones Previas y los factores de homologación del Análisis Comparativo de Mercado.',
    iconName: 'Calculator'
  },
  {
    id: 'm6',
    number: 6,
    title: 'Módulo 6: Alianzas de Canje Inmobiliario 50/50 y Negociación Ética',
    shortTitle: 'Módulo 6: Canje 50/50 & Cierre',
    badge: 'Colaboración Profesional',
    color: 'from-indigo-500 to-violet-700',
    description: 'Secuencia el protocolo de canje entre corredor captador y colocador, y une las conductas éticas sancionadas por ACOP y COPROCH.',
    iconName: 'Award'
  }
];

// ======================================================================
// MÓDULO 1: DATOS DE ROMPECABEZAS
// ======================================================================
export const M1_FLOW_PUZZLE: FlowPuzzlePiece[] = [
  {
    id: 'm1-flow-1',
    correctStep: 1,
    phaseName: 'Fase 1: Formalización de Captación',
    shortTitle: 'Orden de Venta con Mandato Mercantil',
    legalAnchor: 'Código de Comercio Arts. 233 y 241',
    deliverable: 'Orden de Venta en Exclusiva (90-120 días) firmada con comisión 2% + IVA.',
    keyAction: 'Fijar por escrito el mandato del corredor, precio mínimo de venta, vigencia, facultades y cláusula de exclusividad con penalización si el dueño vende directamente al cliente presentado.',
    catastrophicErrorIfSkipped: 'Si comienzas a promocionar la propiedad sin orden firmada, el vendedor puede venderle a tu interesado a tus espaldas sin pagarte un solo peso, y la justicia considerará que actuaste como mero voluntario.',
    proTip: 'Verifica siempre que quien firma sea el dueño acreditado o tenga poder especial por escritura pública con facultad expresa para conferir mandato de venta.',
    iconName: 'FileSignature'
  },
  {
    id: 'm1-flow-2',
    correctStep: 2,
    phaseName: 'Fase 2: Auditoría Jurídica Previa',
    shortTitle: 'Conformación de la Carpeta Legal de Títulos',
    legalAnchor: 'Código Civil Art. 1815 y Reglamento CBR',
    deliverable: 'Expediente con Copia de Dominio Vigente, GP (Hipotecas y Gravámenes), CIP, Recepción Final y Contribuciones.',
    keyAction: 'Revisar la historia registral de los últimos 10 a 30 años antes de publicar el inmueble para detectar embargos, hipotecas impagas, litigios o ampliaciones sin regularizar.',
    catastrophicErrorIfSkipped: 'Si gastas dinero en portales y encuentras un comprador, pero al pedir el crédito el banco descubre un embargo o que la casa no tiene recepción municipal, la venta se caerá estrepitosamente tras meses de trabajo perdido.',
    proTip: 'El Certificado de Dominio Vigente no debe superar los 30 días de emisión para que tenga validez comercial ante los bancos tasadores.',
    iconName: 'FolderCheck'
  },
  {
    id: 'm1-flow-3',
    correctStep: 3,
    phaseName: 'Fase 3: Comercialización & Filtro',
    shortTitle: 'Visitas en Terreno con Orden de Visita',
    legalAnchor: 'Código de Comercio Art. 241 & Ley 19.496',
    deliverable: 'Órdenes de Visita suscritas con RUT y huella digital de cada visitante.',
    keyAction: 'Filtrar previamente la capacidad de pago del interesado (carta de preaprobación bancaria) y hacer firmar la Orden de Visita con cláusula de honorarios antes de ingresar a la propiedad.',
    catastrophicErrorIfSkipped: 'Si muestras la vivienda sin orden de visita, el interesado puede contactar al dueño al día siguiente y cerrar la compraventa directamente, eludiendo tu comisión del 2%.',
    proTip: 'Nunca aceptes un "firmo después de ver la casa". La orden se firma en la puerta o en el lobby.',
    iconName: 'MapPin'
  },
  {
    id: 'm1-flow-4',
    correctStep: 4,
    phaseName: 'Fase 4: Oferta Formal & Cierre',
    shortTitle: 'Carta Oferta Vinculante con Señal de Seriedad',
    legalAnchor: 'Código Civil Art. 1445 & Código de Comercio Arts. 97-105',
    deliverable: 'Documento de Cierre de Negocios con precio propuesto, pie, forma de pago y plazo fatal de aceptación (48-72 hrs).',
    keyAction: 'Formalizar por escrito la voluntad del comprador respaldada con una señal económica (transferencia en retención o cheque de seriedad) para suspender la exhibición del inmueble.',
    catastrophicErrorIfSkipped: 'Aceptar ofertas verbales por WhatsApp genera "arrepentimiento frío": el vendedor rechaza a otros interesados y luego el comprador desaparece sin consecuencia jurídica alguna.',
    proTip: 'La Carta Oferta debe estipular expresamente que, al ser aceptada por el vendedor, ambas partes se obligan a firmar la Promesa de Compraventa en un plazo máximo (ej. 10 días).',
    iconName: 'Award'
  },
  {
    id: 'm1-flow-5',
    correctStep: 5,
    phaseName: 'Fase 5: Promesa Solemne',
    shortTitle: 'Promesa de Compraventa ante Notario con Arras',
    legalAnchor: 'Código Civil Art. 1554 y Arts. 1535-1544 (Cláusula Penal)',
    deliverable: 'Contrato de Promesa firmado en Notaría con cheques de garantía / arras en custodia notarial.',
    keyAction: 'Redactar las condiciones suspensivas (aprobación de títulos bancarios), individualización de fojas/número/año del CBR, plazo fatal de escrituración y multa del 10% en caso de desistimiento culposo.',
    catastrophicErrorIfSkipped: 'Si permites que el pie o las arras se entreguen en efectivo o por transferencia directa a la cuenta del vendedor, si la venta se frustra el comprador jamás recuperará su dinero.',
    proTip: 'Los cheques de garantía deben quedar SIEMPRE bajo "Carta de Instrucciones Notariales", donde el Notario solo los entrega a quien corresponda según se cumpla o no la condición.',
    iconName: 'ScrollText'
  },
  {
    id: 'm1-flow-6',
    correctStep: 6,
    phaseName: 'Fase 6: Escrituración Definitiva',
    shortTitle: 'Escritura Pública de Compraventa & Vales Vista',
    legalAnchor: 'Código Civil Art. 1801 inc. 2 y Art. 1810',
    deliverable: 'Matriz notarial de Compraventa y Carta de Instrucciones Notariales con Vales Vista en custodia.',
    keyAction: 'Firma de la escritura definitiva por comprador, vendedor y banco alzante (si hay hipoteca vigente). El precio se paga mediante Vale Vista dejado en custodia del Notario.',
    catastrophicErrorIfSkipped: 'Si el comprador entrega el Vale Vista al vendedor en la mesa notarial antes de que la propiedad quede inscrita en el CBR, si el vendedor sufre una quiebra o embargo prejudicial al día siguiente, el comprador pierde el dinero y la propiedad.',
    proTip: 'El Vale Vista de la comisión del corredor también se deja en custodia notarial y se cobra junto con la inscripción del comprador.',
    iconName: 'FileCheck'
  },
  {
    id: 'm1-flow-7',
    correctStep: 7,
    phaseName: 'Fase 7: Registro Conservatorio & Entrega',
    shortTitle: 'Inscripción en CBR & Liquidación Notarial',
    legalAnchor: 'Código Civil Arts. 686 y 724 (Tradición del Dominio)',
    deliverable: 'Copia de Inscripción de Dominio a nombre del Comprador, GP limpio, liberación de fondos y Acta de Entrega Material.',
    keyAction: 'El CBR inscribe el título en el Registro de Propiedad. El Notario revisa el certificado de dominio vigente a nombre del nuevo dueño y entrega los Vales Vista al vendedor y al corredor. Se realiza la entrega de llaves y lectura de medidores.',
    catastrophicErrorIfSkipped: 'En Chile la compraventa NO transfiere el dominio por la sola escritura pública; el comprador es legalmente dueño SOLO cuando se inscribe en el Conservador de Bienes Raíces.',
    proTip: 'Levanta siempre un Acta de Entrega Material con el inventario de la propiedad, estado de artefactos y fotografías de medidores de agua, luz y gas con su última boleta cancelada.',
    iconName: 'Building2'
  }
];

export const M1_DOSSIER_CATEGORIES: GenericCategory[] = [
  {
    id: 'cbr',
    name: 'Conservador de Bienes Raíces (CBR)',
    subtitle: 'Registro de Propiedad, Hipotecas y Prohibiciones',
    badge: 'Historial Registral 30 Años',
    color: 'bg-blue-600',
    borderColor: 'border-blue-500',
    iconName: 'Landmark',
    description: 'Documentos oficiales emitidos por el Conservador que acreditan quién es el titular actual y si el inmueble soporta cargas, gravámenes o prohibiciones.'
  },
  {
    id: 'dom',
    name: 'Dirección de Obras Municipales (DOM)',
    subtitle: 'Urbanismo, Permisos y Regularizaciones',
    badge: 'Normativa LGUC / OGUC',
    color: 'bg-amber-600',
    borderColor: 'border-amber-500',
    iconName: 'Building',
    description: 'Certificados emitidos por el municipio que acreditan que la propiedad cuenta con permiso de edificación, recepción legal y no está afecta a afectaciones viales.'
  },
  {
    id: 'fiscal',
    name: 'Tributario y Expropiaciones (SII / TGR / SERVIU)',
    subtitle: 'Avalúo, Impuesto Territorial y Afectaciones Estatales',
    badge: 'Cargas Fiscales',
    color: 'bg-emerald-600',
    borderColor: 'border-emerald-500',
    iconName: 'Receipt',
    description: 'Certificados que acreditan que la propiedad no tiene deudas de contribuciones de bienes raíces ni expropiaciones proyectadas por el MOP o SERVIU.'
  },
  {
    id: 'personal',
    name: 'Persona, Poderes & Copropiedad',
    subtitle: 'Capacidad Legal de las Partes y Ley 21.442',
    badge: 'Identidad y Gastos Comunes',
    color: 'bg-purple-600',
    borderColor: 'border-purple-500',
    iconName: 'UserCheck',
    description: 'Certificados que acreditan la vigencia de mandatos, el régimen conyugal del vendedor (sociedad conyugal vs separación) y solvencia con la comunidad del edificio.'
  }
];

export const M1_DOSSIER_PIECES: GenericClassifiedPiece[] = [
  {
    id: 'm1-doc-1',
    correctCategoryId: 'cbr',
    name: 'Copia de Inscripción de Dominio con Vigencia',
    validityOrRule: 'Máximo 30 a 60 días desde su emisión',
    whyCrucial: 'Demuestra fehacientemente quién es el dueño actual según el Registro de Propiedad del Conservador.',
    wrongPlacingAlert: '¡Alerta! La DOM o el SII no acreditan propiedad legal. Solo el Conservador de Bienes Raíces da fe pública del dominio en Chile.'
  },
  {
    id: 'm1-doc-2',
    correctCategoryId: 'cbr',
    name: 'Certificado de Hipotecas, Gravámenes, Interdicciones y Prohibiciones (GP)',
    validityOrRule: 'Máximo 30 días (estudio a 30 años)',
    whyCrucial: 'Revela si la propiedad tiene hipotecas de bancos, embargos judiciales, servidumbres o prohibiciones de enajenar.',
    wrongPlacingAlert: '¡Error! Las hipotecas y gravámenes solo se inscriben y certifican en el Registro de Hipotecas y Gravámenes del CBR.'
  },
  {
    id: 'm1-doc-3',
    correctCategoryId: 'cbr',
    name: 'Copia de Escritura Anterior con Anotaciones Marginales',
    validityOrRule: 'Copia autorizada con vigencia',
    whyCrucial: 'Permite revisar cómo adquirió el vendedor (compraventa, herencia, donación) y chequear títulos anteriores hasta completar los 10 años mínimos requeridos por prescripción extraordinaria.',
    wrongPlacingAlert: '¡Atención! La copia de título anterior con sus timbres conservatorios se solicita en el Archivo Judicial o en el CBR respectivo.'
  },
  {
    id: 'm1-doc-4',
    correctCategoryId: 'dom',
    name: 'Certificado de Recepción Final Definitiva Total',
    validityOrRule: 'Permanente (salvo ampliaciones posteriores)',
    whyCrucial: 'Sin Recepción Final emitida por el Director de Obras Municipales, ningún banco otorgará un crédito hipotecario para la vivienda.',
    wrongPlacingAlert: '¡Error de novato! El Conservador inscribe títulos, pero NO fiscaliza si una casa tiene permiso de edificación o recepción de obras; eso compete exclusivamente a la DOM.'
  },
  {
    id: 'm1-doc-5',
    correctCategoryId: 'dom',
    name: 'Certificado de Informaciones Previas (CIP)',
    validityOrRule: 'Vigente mientras no cambie el Plan Regulador Comunal (PRC)',
    whyCrucial: 'Detalla la zonificación urbana, coeficientes de constructibilidad, altura máxima permitida y usos de suelo autorizados.',
    wrongPlacingAlert: '¡Cuidado! El CIP lo confecciona el Departamento de Urbanismo de la Dirección de Obras Municipales, no el SII ni el Conservador.'
  },
  {
    id: 'm1-doc-6',
    correctCategoryId: 'dom',
    name: 'Certificado de Número Municipal',
    validityOrRule: 'Permanente',
    whyCrucial: 'Asigna la numeración oficial que debe coincidir con la dirección real y el plano de loteo aprobado.',
    wrongPlacingAlert: '¡Error! La numeración predial oficial es facultad privativa del municipio a través de la DOM.'
  },
  {
    id: 'm1-doc-7',
    correctCategoryId: 'dom',
    name: 'Certificado de No Expropiación Municipal',
    validityOrRule: 'Máximo 60 a 90 días',
    whyCrucial: 'Certifica que el municipio no tiene contemplado ensanchar calles o crear plazas que afecten la superficie del terreno.',
    wrongPlacingAlert: '¡Alerta! Aunque SERVIU emite no expropiación vial mayor, el municipio emite su propio certificado comunal en la DOM.'
  },
  {
    id: 'm1-doc-8',
    correctCategoryId: 'fiscal',
    name: 'Certificado de Deuda de Contribuciones (Impuesto Territorial TGR)',
    validityOrRule: 'Debe acreditar $0 deuda al trimestre en curso',
    whyCrucial: 'Los notarios y conservadores tienen prohibición legal de autorizar e inscribir compraventas si existen cuotas de contribuciones morosas.',
    wrongPlacingAlert: '¡Error! La cobranza de contribuciones y su certificado de deuda lo emite la Tesorería General de la República (TGR).'
  },
  {
    id: 'm1-doc-9',
    correctCategoryId: 'fiscal',
    name: 'Certificado de Avalúo Fiscal Detallado (SII)',
    validityOrRule: 'Semestre tributario vigente',
    whyCrucial: 'Acredita el Rol de Avalúo del inmueble, el valor fiscal del terreno y construcciones, y la exención o afectación al pago de contribuciones.',
    wrongPlacingAlert: '¡Ojo! El Rol y el avalúo fiscal dependen de la Subdirección de Avaluaciones del Servicio de Impuestos Internos (SII).'
  },
  {
    id: 'm1-doc-10',
    correctCategoryId: 'fiscal',
    name: 'Certificado de No Expropiación SERVIU / MOP',
    validityOrRule: 'Máximo 60 días',
    whyCrucial: 'Acredita que el Ministerio de Vivienda y Urbanismo o el MOP no tienen planes de ensanche de autopistas, pasarelas o líneas de Metro que pasen sobre el predio.',
    wrongPlacingAlert: '¡Atención! Este certificado se solicita ante el SERVIU de la región respectiva o en su plataforma digital gubernamental.'
  },
  {
    id: 'm1-doc-11',
    correctCategoryId: 'personal',
    name: 'Certificado de Matrimonio y Régimen Patrimonial del Vendedor',
    validityOrRule: 'Máximo 30 días (Registro Civil)',
    whyCrucial: 'Si el vendedor está casado en Sociedad Conyugal, la cónyuge DEBE comparecer autorizando expresamente la venta (Art. 1749 CC); de lo contrario la venta es rescindible.',
    wrongPlacingAlert: '¡Alerta jurídica! El estado civil se acredita con certificado de matrimonio con subinscripciones del Registro Civil, no en la notaría.'
  },
  {
    id: 'm1-doc-12',
    correctCategoryId: 'personal',
    name: 'Certificado de Deuda de Gastos Comunes (Ley 21.442 de Copropiedad)',
    validityOrRule: 'Emitido por la Administración en los últimos 10 días',
    whyCrucial: 'La nueva Ley de Copropiedad 21.442 estipula que el nuevo adquirente responde solidariamente de los gastos comunes insolutos dejados por el vendedor.',
    wrongPlacingAlert: '¡Cuidado! Este documento lo emite el Administrador del condominio con firma y copia de su inscripción en el Registro Nacional de Administradores.'
  }
];

export const M1_BROKER_PAIRS: MatchPairPiece[] = [
  {
    id: 'm1-p1',
    termTitle: 'SII Segunda Categoría (Código 682000)',
    termBadge: 'Persona Natural',
    matchTargetId: 'm1-c1',
    conceptTitle: 'Boleta de Honorarios Electrónica con Retención Progresiva',
    conceptDetail: 'Habilita al corredor persona natural a operar legalmente tributando bajo la ley de la renta, con retención obligatoria anual destinada a previsión y salud.',
    legalCode: 'DL 824 Ley de Impuesto a la Renta Art. 42 N° 2'
  },
  {
    id: 'm1-p2',
    termTitle: 'SII Primera Categoría (Código 511030)',
    termBadge: 'Sociedad / Empresa',
    matchTargetId: 'm1-c2',
    conceptTitle: 'Factura Electrónica Afecta al 19% de IVA',
    conceptDetail: 'Exigido cuando el corredor opera como SpA, EIRL o Ltda. Todo servicio de intermediación comercial de inmuebles tributa con débito fiscal de IVA.',
    legalCode: 'DL 825 Ley sobre Impuesto a las Ventas y Servicios'
  },
  {
    id: 'm1-p3',
    termTitle: 'Artículos 233 y 241 Código de Comercio',
    termBadge: 'Mandato Mercantil',
    matchTargetId: 'm1-c3',
    conceptTitle: 'Base Jurídica de la Orden de Venta en Exclusiva',
    conceptDetail: 'Confiere al corredor la calidad de mandatario comercial facultado para intermediar, negociar y cobrar sus honorarios devengados en el negocio.',
    legalCode: 'Código de Comercio Libro II Título VI'
  },
  {
    id: 'm1-p4',
    termTitle: 'Instrucciones Notariales con Vales Vista',
    termBadge: 'Seguridad Financiera',
    matchTargetId: 'm1-c4',
    conceptTitle: 'Condición Resolutoria e Inscripción en CBR',
    conceptDetail: 'El dinero del precio de venta y de la comisión no se entrega en mano; queda en la caja fuerte del notario hasta verificar la inscripción del dominio libre de gravámenes.',
    legalCode: 'Práctica Notarial Chilena & Código Orgánico de Tribunales'
  },
  {
    id: 'm1-p5',
    termTitle: 'Patente Municipal Comercial / Profesional',
    termBadge: 'Municipio Domicilio',
    matchTargetId: 'm1-c5',
    conceptTitle: 'Pago Semestral Obligatorio en Rentas Municipales',
    conceptDetail: 'Formalidad ineludible en el municipio donde el corredor fija su oficina o domicilio comercial. Evita multas y clausuras inspectivas.',
    legalCode: 'DL 3.063 de Rentas Municipales'
  }
];

// ======================================================================
// MÓDULO 2: DATOS DE ROMPECABEZAS (LEY 21.442 & DERECHOS REALES)
// ======================================================================
export const M2_QUORUM_CATEGORIES: GenericCategory[] = [
  {
    id: 'ord',
    name: 'Asamblea Ordinaria Anual',
    subtitle: 'Gestión anual ordinaria y rendición de cuentas',
    badge: 'Mayoría de Asistentes',
    color: 'bg-blue-600',
    borderColor: 'border-blue-500',
    iconName: 'Users',
    description: 'Se celebra al menos una vez al año. Trata la cuenta de administración, balance financiero y designación de miembros del Comité.'
  },
  {
    id: 'ext-abs',
    name: 'Asamblea Extraordinaria (Mayoría Absoluta)',
    subtitle: 'Asuntos de relevancia comunitaria no estructurales',
    badge: 'Mayoría Absoluta Derechos',
    color: 'bg-amber-600',
    borderColor: 'border-amber-500',
    iconName: 'Building',
    description: 'Requiere la aprobación de la mayoría absoluta de los derechos del condominio. Modificaciones reglamentarias no sustanciales.'
  },
  {
    id: 'ext-ref',
    name: 'Asamblea Extraordinaria (Quórum Reforzado)',
    subtitle: 'Decisiones críticas: enajenación, demolición o alícuotas',
    badge: 'Quórum Reforzado 66%',
    color: 'bg-rose-600',
    borderColor: 'border-rose-500',
    iconName: 'ShieldAlert',
    description: 'Materias de máxima trascendencia patrimonial que requieren al menos el 66% de los derechos del condominio conforme a la Ley 21.442.'
  },
  {
    id: 'comite',
    name: 'Facultades Exclusivas del Comité / Administrador',
    subtitle: 'Operatividad ejecutiva y aplicación de sanciones',
    badge: 'Atribución Directa',
    color: 'bg-purple-600',
    borderColor: 'border-purple-500',
    iconName: 'FileCheck',
    description: 'Decisiones ejecutivas inmediatas que no requieren votación en asamblea, conferidas por ley para la disciplina y solvencia del edificio.'
  }
];

export const M2_QUORUM_PIECES: GenericClassifiedPiece[] = [
  {
    id: 'm2-q1',
    correctCategoryId: 'ord',
    name: 'Aprobación del Balance Financiero Anual de Ingresos y Egresos',
    validityOrRule: 'Art. 15 Ley 21.442',
    whyCrucial: 'La rendición documentada de cuentas ante los copropietarios se aprueba en asamblea ordinaria por la mayoría de los asistentes.',
    wrongPlacingAlert: '¡Error! La revisión de la cuenta del administrador es la materia por antonomasia de la Asamblea Ordinaria anual.'
  },
  {
    id: 'm2-q2',
    correctCategoryId: 'ord',
    name: 'Fijación del Presupuesto Estimativo de Gastos Comunes para el Ejercicio Siguiente',
    validityOrRule: 'Art. 15 Ley 21.442',
    whyCrucial: 'Establece el monto de las cuotas ordinarias proyectadas para solventar mantenciones, seguros y sueldos del personal.',
    wrongPlacingAlert: '¡Cuidado! El presupuesto ordinario proyectado no requiere quórum reforzado; se vota en la Asamblea Ordinaria.'
  },
  {
    id: 'm2-q3',
    correctCategoryId: 'ext-abs',
    name: 'Remoción de los Miembros del Comité de Administración',
    validityOrRule: 'Art. 15 inc. 2 Ley 21.442',
    whyCrucial: 'Para cesar a los representantes de la comunidad antes de su periodo se exige el voto de la mayoría absoluta de los derechos.',
    wrongPlacingAlert: '¡Alerta! La remoción del Comité no puede decidirse por una minoría casual en asamblea ordinaria; exige mayoría absoluta.'
  },
  {
    id: 'm2-q4',
    correctCategoryId: 'ext-abs',
    name: 'Aprobación de Contrataciones con Inversión Superior a 6 Meses de Gastos Comunes',
    validityOrRule: 'Art. 15 Ley 21.442',
    whyCrucial: 'Contratos de envergadura financiera (ej. cambio total de calderas o ascensores) precisan mayoría absoluta comunitaria.',
    wrongPlacingAlert: '¡Error! Gastos de esta magnitud exceden las facultades del administrador y requieren asamblea extraordinaria con mayoría absoluta.'
  },
  {
    id: 'm2-q5',
    correctCategoryId: 'ext-ref',
    name: 'Modificación de las Alícuotas de Prorrateo de Gastos Comunes',
    validityOrRule: 'Art. 15 inc. 4 Ley 21.442',
    whyCrucial: 'Afecta directamente el porcentaje patrimonial con que cada departamento contribuye al mantenimiento del edificio.',
    wrongPlacingAlert: '¡Catástrofe legal! Cambiar el porcentaje de prorrateo afecta la propiedad individual y exige quórum reforzado del 66%.'
  },
  {
    id: 'm2-q6',
    correctCategoryId: 'ext-ref',
    name: 'Enajenación, Arriendo o Gravamen de Bienes de Dominio Común',
    validityOrRule: 'Art. 15 inc. 4 Ley 21.442',
    whyCrucial: 'Vender o gravar bienes comunes (ej. arriendo de azotea para antenas de telecomunicaciones) requiere aprobación del 66% de derechos.',
    wrongPlacingAlert: '¡Alerta! Gravar o ceder bienes de uso común de todos los dueños requiere quórum reforzado calificado.'
  },
  {
    id: 'm2-q7',
    correctCategoryId: 'ext-ref',
    name: 'Reconstrucción o Demolición Total del Condominio por Daño Estructural',
    validityOrRule: 'Art. 15 inc. 4 Ley 21.442',
    whyCrucial: 'Tras terremotos o siniestros graves, la decisión de demoler o reedificar exige acuerdo del 66% de derechos en asamblea extraordinaria.',
    wrongPlacingAlert: '¡Error! La demolición de un inmueble sometido a copropiedad es de quórum reforzado.'
  },
  {
    id: 'm2-q8',
    correctCategoryId: 'comite',
    name: 'Suspensión del Suministro Eléctrico por No Pago de 3 Cuotas de Gastos Comunes',
    validityOrRule: 'Art. 20 Ley 21.442',
    whyCrucial: 'El administrador, previa autorización del Comité de Administración, puede ordenar el corte de luz a morosos con 3 cuotas impagas.',
    wrongPlacingAlert: '¡Ojo! La ley faculta directamente al Administrador y al Comité para cortar la luz al deudor sin tener que llamar a una asamblea.'
  },
  {
    id: 'm2-q9',
    correctCategoryId: 'comite',
    name: 'Inscripción Obligatoria en el Registro Nacional de Administradores del MINVU',
    validityOrRule: 'Art. 82 Ley 21.442',
    whyCrucial: 'Ningún administrador remunerado puede ejercer legalmente en Chile sin contar con su vigencia en el Registro Nacional oficial del MINVU.',
    wrongPlacingAlert: '¡Atención! Este es un deber legal personal del Administrador ante el MINVU para acreditar idoneidad profesional.'
  }
];

export const M2_REAL_RIGHTS_PAIRS: MatchPairPiece[] = [
  {
    id: 'm2-p1',
    termTitle: 'Derecho Real de Usufructo Vitalicio',
    termBadge: 'Código Civil Art. 764',
    matchTargetId: 'm2-c1',
    conceptTitle: 'Separación entre la Nuda Propiedad y el Goce de Frutos',
    conceptDetail: 'Permite a una persona (usufructuario) habitar o arrendar el inmueble hasta su muerte, mientras el nudo propietario es el dueño registral.',
    legalCode: 'CC Arts. 764 a 810'
  },
  {
    id: 'm2-p2',
    termTitle: 'Servidumbre Predial de Tránsito y Acueducto',
    termBadge: 'Código Civil Art. 820',
    matchTargetId: 'm2-c2',
    conceptTitle: 'Gravamen Impuesto sobre un Predio Sirviente a Favor de un Predio Dominante',
    conceptDetail: 'Permite el paso forzoso o tendido de cañerías sobre un terreno ajeno para acceder a un camino público o red de agua.',
    legalCode: 'CC Arts. 820 a 884'
  },
  {
    id: 'm2-p3',
    termTitle: 'Hipoteca Bancaria con Cláusula de Garantía General',
    termBadge: 'Código Civil Art. 2407',
    matchTargetId: 'm2-c3',
    conceptTitle: 'Derecho Real de Preferencia y Persecución en Manos de Quien Posea',
    conceptDetail: 'Garantiza el pago de un crédito sobre el inmueble sin desposeer al dueño. Si no se paga el dividendo, el banco lo remata con preferencia procesal.',
    legalCode: 'CC Arts. 2407 a 2435'
  },
  {
    id: 'm2-p4',
    termTitle: 'Propiedad Fiduciaria o Fideicomiso',
    termBadge: 'Código Civil Art. 733',
    matchTargetId: 'm2-c4',
    conceptTitle: 'Sujeta al Gravamen de Pasar a Otra Persona al Cumplirse una Condición',
    conceptDetail: 'El propietario fiduciario administra la propiedad pero no puede vender libremente, pues está comprometida en favor del fideicomisario.',
    legalCode: 'CC Arts. 733 a 763'
  },
  {
    id: 'm2-p5',
    termTitle: 'Embargo Judicial y Prohibición de Celebrar Actos y Contratos',
    termBadge: 'Código de Procedimiento Civil Art. 297',
    matchTargetId: 'm2-c5',
    conceptTitle: 'Objeto Ilícito en la Enajenación (Art. 1464 N° 3 CC)',
    conceptDetail: 'Medida cautelar trabada por un juez que impide vender el bien salvo autorización expresa judicial o consentimiento del acreedor ejecutante.',
    legalCode: 'CPC Art. 297 & CC Art. 1464 N° 3'
  }
];

// ======================================================================
// MÓDULO 3: DATOS DE ROMPECABEZAS (ARRIENDOS & LEY 21.461 "DEVUÉLVEME MI CASA")
// ======================================================================
export const M3_EVICTION_FLOW: FlowPuzzlePiece[] = [
  {
    id: 'm3-flow-1',
    correctStep: 1,
    phaseName: 'Paso 1: Requerimiento Previo',
    shortTitle: 'Notificación de Deuda y Carta de Desahucio',
    legalAnchor: 'Ley 18.101 Art. 1977 Código Civil',
    deliverable: 'Carta certificada notarial exigiendo el pago íntegro de rentas morosas y gastos comunes.',
    keyAction: 'Acreditar fehacientemente que el arrendatario está en mora de sus obligaciones contractuales antes de judicializar la acción.',
    catastrophicErrorIfSkipped: 'Si demandas judicialmente sin acreditar la mora contractual, el arrendatario puede alegar falta de notificación formal o prórroga tácita.',
    proTip: 'Conserva el comprobante de envío de Correos de Chile con timbre notarial; será la prueba clave en el tribunal.',
    iconName: 'FileSignature'
  },
  {
    id: 'm3-flow-2',
    correctStep: 2,
    phaseName: 'Paso 2: Acción Judicial Monitoria',
    shortTitle: 'Interposición de Demanda Monitoria Express',
    legalAnchor: 'Ley 21.461 Art. 18-A a 18-K (Ley 18.101)',
    deliverable: 'Demanda de Cobro de Rentas y Restitución Monitoria con copia de contrato e historial de pagos.',
    keyAction: 'Ingresar la demanda ante el Juzgado de Letras competente solicitando expresamente requerimiento de pago bajo apercibimiento de lanzamiento en 10 días.',
    catastrophicErrorIfSkipped: 'Si presentas una demanda ordinaria en lugar de monitoria, el juicio tardará entre 12 y 18 meses en lugar de semanas.',
    proTip: 'Si el contrato fue firmado ante notario o con firma electrónica avanzada, el título tiene mérito probatorio inmediato ante el juez.',
    iconName: 'ScrollText'
  },
  {
    id: 'm3-flow-3',
    correctStep: 3,
    phaseName: 'Paso 3: Notificación y Plazo Fatal',
    shortTitle: 'Requerimiento Judicial con Plazo de 10 Días Corridos',
    legalAnchor: 'Ley 21.461 Art. 18-C',
    deliverable: 'Resolución judicial notificada al arrendatario por Receptor Judicial en el inmueble.',
    keyAction: 'El juez concede al deudor el plazo fatal de 10 días corridos para: 1) Pagar el total adeudado con reajustes, o 2) Formular oposición fundada con documentos.',
    catastrophicErrorIfSkipped: 'Si el receptor judicial comete un vicio de notificación, el arrendatario puede interponer un incidente de nulidad de todo lo obrado paralizando el proceso.',
    proTip: 'Supervisa con el abogado que el receptor notifique en el domicilio del inmueble arrendado conforme al art. 44 del CPC.',
    iconName: 'FolderCheck'
  },
  {
    id: 'm3-flow-4',
    correctStep: 4,
    phaseName: 'Paso 4: Certificación de Rebeldía',
    shortTitle: 'Sentencia Definitiva Inapelable de Desalojo',
    legalAnchor: 'Ley 21.461 Art. 18-D',
    deliverable: 'Resolución que tiene por no formulada oposición y decreta el lanzamiento inmediato.',
    keyAction: 'Vencidos los 10 días sin pago ni oposición fundada, la resolución judicial adquiere mérito de sentencia definitiva firme e inapelable para todos los efectos legales.',
    catastrophicErrorIfSkipped: 'Bajo la ley antigua el deudor podía dilatar meses apelando con orden de no innovar; con la Ley 21.461 la resolución monitoria no admite apelación suspensiva.',
    proTip: 'Pide al actuario del tribunal que certifique el vencimiento del plazo al día 11 hábil a primera hora.',
    iconName: 'Award'
  },
  {
    id: 'm3-flow-5',
    correctStep: 5,
    phaseName: 'Paso 5: Lanzamiento Material',
    shortTitle: 'Lanzamiento con Fuerza Pública y Allanamiento',
    legalAnchor: 'Ley 18.101 Art. 18-E y Art. 6',
    deliverable: 'Acta de Lanzamiento suscrita por Receptor Judicial y Carabineros de Chile con entrega de llaves.',
    keyAction: 'Carabineros acompaña al Receptor para retirar bienes a la vía pública y restituir la posesión material del inmueble al propietario con cambio de cerraduras.',
    catastrophicErrorIfSkipped: 'Jamás intentes cortar la luz o cambiar cerraduras por cuenta propia (autotutela); incurrirías en el delito de usurpación o coacciones tipificado en el Código Penal.',
    proTip: 'Lleva cerrajero profesional y camión de mudanza para inventariar especies dejadas por el ocupante moroso.',
    iconName: 'Building2'
  }
];

export const M3_LEASE_CLAUSE_PAIRS: MatchPairPiece[] = [
  {
    id: 'm3-p1',
    termTitle: 'Mes de Garantía Inmobiliaria',
    termBadge: 'Resguardo de Conservación',
    matchTargetId: 'm3-c1',
    conceptTitle: 'No Imputable a Pago de Rentas y Devolución Reajustada',
    conceptDetail: 'Se destina exclusivamente a reparar daños al inmueble y pagar cuentas impagas de servicios; el arrendatario tiene prohibido usarlo como pago del último mes de arriendo.',
    legalCode: 'Ley 18.101 & Práctica Contractual Notarial'
  },
  {
    id: 'm3-p2',
    termTitle: 'Reajuste Periódico por IPC (INE)',
    termBadge: 'Protección Inflacionaria',
    matchTargetId: 'm3-c2',
    conceptTitle: 'Actualización Semestral o Anual Según Variación del Costo de Vida',
    conceptDetail: 'Protege el valor real del arriendo contra la inflación. Si el IPC es positivo, la renta sube automáticamente según la calculadora oficial del INE.',
    legalCode: 'Ley 18.101 Art. 3'
  },
  {
    id: 'm3-p3',
    termTitle: 'Prohibición Expresa de Subarriendo y Hospedaje Temporal',
    termBadge: 'Control de Ocupantes',
    matchTargetId: 'm3-c3',
    conceptTitle: 'Prohibición de Plataformas tipo Airbnb y Subarriendo Parcial',
    conceptDetail: 'En la Ley 18.101 el subarriendo está permitido a menos que se prohíba expresamente. Esta cláusula faculta a terminar el contrato ipso facto si el arrendatario subarrienda.',
    legalCode: 'Ley 18.101 Art. 5'
  },
  {
    id: 'm3-p4',
    termTitle: 'Codeudor Solidario y Fiador',
    termBadge: 'Aval Financiero',
    matchTargetId: 'm3-c4',
    conceptTitle: 'Renuncia a los Beneficios de Excusión y División',
    conceptDetail: 'El aval responde exactamente igual que el arrendatario principal ante el tribunal; el dueño puede embargar sus bienes y sueldo sin esperar demandar primero al inquilino.',
    legalCode: 'Código Civil Arts. 2335 y 2380'
  },
  {
    id: 'm3-p5',
    termTitle: 'Acta de Inventario Notarial con Fotografías de Entrega',
    termBadge: 'Prueba Objetiva',
    matchTargetId: 'm3-c5',
    conceptTitle: 'Presunción de Entrega en Buen Estado y Lectura de Medidores',
    conceptDetail: 'Acredita el estado exacto de muros, pisos, llaves y artefactos el día 1, evitando disputas judiciales al momento de la restitución del departamento.',
    legalCode: 'Código Civil Art. 1947'
  }
];

// ======================================================================
// MÓDULO 4: DATOS DE ROMPECABEZAS (ESTUDIO DE TÍTULOS & LIBROS CBR)
// ======================================================================
export const M4_CBR_BOOKS_CATEGORIES: GenericCategory[] = [
  {
    id: 'repertorio',
    name: '1. Libro Repertorio',
    subtitle: 'Anotación presuntiva por orden estricto de llegada',
    badge: 'Prioridad Registral por Minuto',
    color: 'bg-amber-600',
    borderColor: 'border-amber-500',
    iconName: 'ScrollText',
    description: 'Es el libro de ingreso del Conservador. Determina la prioridad jurídica cronológica entre dos actos concurrentes (ej. una venta versus un embargo ingresado el mismo día).'
  },
  {
    id: 'propiedad',
    name: '2. Registro de Propiedad',
    subtitle: 'Inscripciones de transferencias de dominio',
    badge: 'Tradición del Dominio',
    color: 'bg-blue-600',
    borderColor: 'border-blue-500',
    iconName: 'Landmark',
    description: 'Inscribe las compraventas, donaciones, permutas, adjudicaciones en partición e inscripciones especiales de herencia que transfieren la propiedad raíz.'
  },
  {
    id: 'hipotecas',
    name: '3. Registro de Hipotecas y Gravámenes',
    subtitle: 'Cargas reales y derechos limitativos del dominio',
    badge: 'Derechos Reales Limitados',
    color: 'bg-rose-600',
    borderColor: 'border-rose-500',
    iconName: 'Receipt',
    description: 'Inscribe hipotecas bancarias, servidumbres de paso, usufructos, censos y condiciones suspensivas que pesan sobre el inmueble.'
  },
  {
    id: 'interdicciones',
    name: '4. Registro de Interdicciones y Prohibiciones',
    subtitle: 'Impedimentos judiciales y voluntarios para enajenar',
    badge: 'Prohibiciones de Enajenar',
    color: 'bg-purple-600',
    borderColor: 'border-purple-500',
    iconName: 'ShieldAlert',
    description: 'Inscribe embargos judiciales, medidas precautorias civiles, quiebras, decretos de interdicción por demencia y prohibiciones voluntarias acordadas con bancos.'
  }
];

export const M4_CBR_BOOKS_PIECES: GenericClassifiedPiece[] = [
  {
    id: 'm4-b1',
    correctCategoryId: 'repertorio',
    name: 'Anotación de Entrada con Fecha, Hora y Minuto Exacto de Presentación',
    validityOrRule: 'Art. 21 a 27 Reglamento CBR',
    whyCrucial: 'Fija el orden de prelación: "Primero en el tiempo, primero en el derecho". Protege el título durante los 2 meses de vigencia del repertorio.',
    wrongPlacingAlert: '¡Error! La constancia horaria de llegada se estampa únicamente en el Libro Repertorio, antes de pasar a los registros definitivos.'
  },
  {
    id: 'm4-b2',
    correctCategoryId: 'propiedad',
    name: 'Inscripción de Compraventa y Tradición de Dominio',
    validityOrRule: 'Arts. 686 Código Civil y 32 Reglamento CBR',
    whyCrucial: 'Consagra que el adquirente es el nuevo dueño legítimo de la propiedad con designación de fojas, número y año.',
    wrongPlacingAlert: '¡Cuidado! El traspaso del derecho de dominio solo pertenece al Registro de Propiedad.'
  },
  {
    id: 'm4-b3',
    correctCategoryId: 'propiedad',
    name: 'Inscripción Especial de Herencia a Nombre de la Comunidad de Herederos',
    validityOrRule: 'Art. 688 N° 2 Código Civil',
    whyCrucial: 'Habilita a los herederos a disponer de consuno del inmueble dejado por el causante.',
    wrongPlacingAlert: '¡Alerta! Las transferencias por causa de muerte se inscriben en el Registro de Propiedad.'
  },
  {
    id: 'm4-b4',
    correctCategoryId: 'hipotecas',
    name: 'Inscripción de Hipoteca Bancaria a Favor del Banco Acreedor',
    validityOrRule: 'Art. 2409 y 2410 Código Civil',
    whyCrucial: 'Sin la inscripción en este registro, la hipoteca bancaria no tiene valor alguno ni confiere preferencia judicial de remate.',
    wrongPlacingAlert: '¡Error! Las hipotecas pertenecen al Registro de Hipotecas y Gravámenes, nunca al de Propiedad.'
  },
  {
    id: 'm4-b5',
    correctCategoryId: 'hipotecas',
    name: 'Inscripción de Servidumbre Activa de Tránsito o Acueducto',
    validityOrRule: 'Art. 698 Código Civil',
    whyCrucial: 'Graba el predio sirviente en favor del predio dominante para garantizar el acceso a calles públicas.',
    wrongPlacingAlert: '¡Atención! Las servidumbres son gravámenes reales y se inscriben en el Registro de Hipotecas y Gravámenes.'
  },
  {
    id: 'm4-b6',
    correctCategoryId: 'interdicciones',
    name: 'Inscripción de Embargo Judicial Decretado por un Tribunal Civil',
    validityOrRule: 'Art. 297 CPC & Art. 1464 N° 3 CC',
    whyCrucial: 'Impide que el deudor venda la propiedad a espaldas de sus acreedores; vender un bien embargado adolece de nulidad absoluta por objeto ilícito.',
    wrongPlacingAlert: '¡Alerta! Los embargos judiciales pertenecen al Registro de Interdicciones y Prohibiciones de Enajenar.'
  },
  {
    id: 'm4-b7',
    correctCategoryId: 'interdicciones',
    name: 'Cláusula de Prohibición Voluntaria de Gravar y Enajenar sin Permiso del Banco',
    validityOrRule: 'Art. 53 N° 3 Reglamento CBR',
    whyCrucial: 'Acordada usualmente con el banco mutuario para que el cliente no venda el inmueble sin antes cancelar el crédito hipotecario.',
    wrongPlacingAlert: '¡Error! Las prohibiciones voluntarias de enajenar se registran en el Libro de Interdicciones y Prohibiciones.'
  },
  {
    id: 'm4-b8',
    correctCategoryId: 'propiedad',
    name: 'Escritura Pública de Adjudicación en Partición de Bienes Raíces',
    validityOrRule: 'Art. 688 N° 3 Código Civil',
    whyCrucial: 'Pone fin a la comunidad hereditaria o conyugal y radica el dominio exclusivo del inmueble en un comunero específico.',
    wrongPlacingAlert: '¡Cuidado! La adjudicación transfiere la titularidad exclusiva y se inscribe en el Registro de Propiedad.'
  }
];

export const M4_HERITAGE_FLOW: FlowPuzzlePiece[] = [
  {
    id: 'm4-flow-1',
    correctStep: 1,
    phaseName: 'Paso 1: Hecho Jurídico Inicial',
    shortTitle: 'Fallecimiento del Causante y Apertura de la Sucesión',
    legalAnchor: 'Código Civil Art. 955',
    deliverable: 'Certificado de Defunción del causante emitido por el Registro Civil.',
    keyAction: 'La sucesión de los bienes de una persona se abre al momento de su muerte en su último domicilio.',
    catastrophicErrorIfSkipped: 'No se puede iniciar ningún trámite sucesorio ni prometer la venta de bienes hereditarios sin certificar oficialmente la defunción.',
    proTip: 'Verifica si el causante dejó testamento solicitando el Certificado de Testamentos en el Registro Civil.',
    iconName: 'ScrollText'
  },
  {
    id: 'm4-flow-2',
    correctStep: 2,
    phaseName: 'Paso 2: Reconocimiento Administrativo',
    shortTitle: 'Posesión Efectiva Intestada ante el Registro Civil',
    legalAnchor: 'Ley 19.903 sobre Posesión Efectiva',
    deliverable: 'Resolución Exenta del Director Regional del Registro Civil que concede la Posesión Efectiva e Inventario Valorado.',
    keyAction: 'Tramitar la solicitud administrativa declarando a todos los herederos legales (hijos, cónyuge sobreviviente) y el inventario de bienes muebles e inmuebles.',
    catastrophicErrorIfSkipped: 'Omitir a un heredero legítimo acarrea vicios insubsanables y acciones de petición de herencia que anulan ventas futuras.',
    proTip: 'Si la sucesión es testada (hubo testamento), debe tramitarse judicialmente ante los Tribunales Civiles y no en el Registro Civil.',
    iconName: 'UserCheck'
  },
  {
    id: 'm4-flow-3',
    correctStep: 3,
    phaseName: 'Paso 3: Cumplimiento Tributario',
    shortTitle: 'Determinación y Pago / Exención del Impuesto a la Herencia (SII)',
    legalAnchor: 'Ley 16.271 sobre Impuesto a las Herencias, Asignaciones y Donaciones',
    deliverable: 'Certificado de Pago o Exención de Impuesto a las Herencias emitido por el SII (Formulario 4412).',
    keyAction: 'Presentar el inventario ante el SII para calcular si los bienes superan las UTM exentas de impuesto según el grado de parentesco.',
    catastrophicErrorIfSkipped: 'El Conservador de Bienes Raíces tiene prohibición penal y civil de inscribir la posesión efectiva si no se adjunta el certificado del SII.',
    proTip: 'Los cónyuges e hijos gozan de una exención tributaria de hasta 50 UTA antes de empezar a tributar.',
    iconName: 'Receipt'
  },
  {
    id: 'm4-flow-4',
    correctStep: 4,
    phaseName: 'Paso 4: Primera Inscripción Conservatoria',
    shortTitle: 'Inscripción de la Resolución de Posesión Efectiva en el CBR',
    legalAnchor: 'Código Civil Art. 688 N° 1',
    deliverable: 'Inscripción de la Posesión Efectiva en el Registro de Propiedad del CBR del territorio jurisdiccional.',
    keyAction: 'Inscribir la resolución en el Registro de Propiedad del Conservador de Bienes Raíces correspondiente a la comuna donde fue otorgada.',
    catastrophicErrorIfSkipped: 'Sin esta primera inscripción no se puede practicar la inscripción especial de herencia de los inmuebles.',
    proTip: 'Verifica que el nombre y RUT del causante y herederos coincidan letra por letra con las partidas registrales.',
    iconName: 'Landmark'
  },
  {
    id: 'm4-flow-5',
    correctStep: 5,
    phaseName: 'Paso 5: Radicación Inmobiliaria',
    shortTitle: 'Inscripción Especial de Herencia a Nombre de Todos los Herederos',
    legalAnchor: 'Código Civil Art. 688 N° 2',
    deliverable: 'Copia de Inscripción de Dominio en el CBR donde el inmueble queda inscrito a nombre de la comunidad hereditaria.',
    keyAction: 'Inscribir el o los inmuebles a nombre de todos los herederos en el Conservador donde se ubica la propiedad raíz.',
    catastrophicErrorIfSkipped: 'La ley prohíbe taxativamente a los herederos disponer de un inmueble individual sin previa inscripción especial de herencia.',
    proTip: 'A partir de este momento, todos los herederos son dueños en comunidad según sus respectivas cuotas hereditarias.',
    iconName: 'FolderCheck'
  },
  {
    id: 'm4-flow-6',
    correctStep: 6,
    phaseName: 'Paso 6: Venta o Partición',
    shortTitle: 'Disposición de Consuno o Escritura de Adjudicación Particional',
    legalAnchor: 'Código Civil Art. 688 N° 3 & Arts. 1317-1344',
    deliverable: 'Escritura Pública de Compraventa firmada por TODOS los herederos o Escritura de Partición con hijuela adjudicada.',
    keyAction: 'Para vender la propiedad a un tercero, deben concurrir la totalidad de los comuneros; o bien otorgar partición y liquidación de la comunidad.',
    catastrophicErrorIfSkipped: 'Si falta la firma de un solo heredero (aunque tenga el 2% de derechos), la compraventa no puede transferir el 100% del dominio al comprador.',
    proTip: 'Si hay herederos menores de edad, se requiere autorización judicial previa con conocimiento de causa para vender sus derechos.',
    iconName: 'FileCheck'
  }
];

// ======================================================================
// MÓDULO 5: DATOS DE ROMPECABEZAS (TASACIÓN INMOBILIARIA & CIP)
// ======================================================================
export const M5_HOMOLOGATION_PAIRS: MatchPairPiece[] = [
  {
    id: 'm5-p1',
    termTitle: 'Factor de Superficie / Escala (Ksup)',
    termBadge: 'Relación Tamaño / Valor',
    matchTargetId: 'm5-c1',
    conceptTitle: 'A Mayor Metraje Cuadrado, Menor Valor Unitario por m²',
    conceptDetail: 'Un departamento de 40 m² tiene un valor UF/m² significativamente superior al de un penthouse de 300 m² en el mismo edificio debido a la ley de rendimientos decrecientes.',
    legalCode: 'Metodología ACM de Tasación Inmobiliaria'
  },
  {
    id: 'm5-p2',
    termTitle: 'Factor de Antigüedad y Conservación (Kcons)',
    termBadge: 'Depreciación Física',
    matchTargetId: 'm5-c2',
    conceptTitle: 'Aplicación de las Tablas de Fitto y Corvini / Ross-Heidecke',
    conceptDetail: 'Calcula la pérdida de valor por edad de la estructura y descuenta o premia según el mantenimiento (Bueno, Regular, Malo) de terminaciones e instalaciones.',
    legalCode: 'Normas de Tasación Internacional IVSC & Chile'
  },
  {
    id: 'm5-p3',
    termTitle: 'Factor de Frente y Fondo Predial (Kforma)',
    termBadge: 'Geometría del Terreno',
    matchTargetId: 'm5-c3',
    conceptTitle: 'Proporción Óptima de Fondo igual a 2 a 3 veces el Frente',
    conceptDetail: 'Un terreno con poco frente hacia la calle y fondo excesivo ("tubo") sufre castigo de valor comercial frente a un predio con frente generoso y regular.',
    legalCode: 'Tasación Urbana de Suelo'
  },
  {
    id: 'm5-p4',
    termTitle: 'Factor de Negociación y Cierre de Oferta (Kneg)',
    termBadge: 'Descuento de Publicación',
    matchTargetId: 'm5-c4',
    conceptTitle: 'Margen de Descuento Habitual de Mercado (5% al 10%)',
    conceptDetail: 'Los valores publicados en portales inmobiliarios son precios aspiracionales de oferta. El tasador debe deflactar el precio para aproximarse al valor real de cierre en notaría.',
    legalCode: 'Práctica Transaccional de Mercado Inmobiliario'
  },
  {
    id: 'm5-p5',
    termTitle: 'Factor de Ubicación e Influencia Vial (Kubi)',
    termBadge: 'Externalidades Urbanas',
    matchTargetId: 'm5-c5',
    conceptTitle: 'Premio por Frente a Parque o Metro vs Castigo por Ruido en Autopistas',
    conceptDetail: 'Ajusta el valor en función de la cercanía a equipamientos de valor (estaciones de Metro, áreas verdes) frente a externalidades negativas (ruido constante o basurales).',
    legalCode: 'Economía Espacial y Urbana'
  }
];

export const M5_CIP_CATEGORIES: GenericCategory[] = [
  {
    id: 'edificabilidad',
    name: 'Edificabilidad y Ocupación',
    subtitle: 'Rendimiento de constructibilidad del suelo',
    badge: 'M² Construibles',
    color: 'bg-emerald-600',
    borderColor: 'border-emerald-500',
    iconName: 'Building',
    description: 'Parámetros del Certificado de Informaciones Previas que fijan la cantidad máxima de metros cuadrados que pueden edificarse sobre el terreno.'
  },
  {
    id: 'volumetria',
    name: 'Volumetría, Altura y Rasantes',
    subtitle: 'Morfología arquitectónica en altura',
    badge: 'Perfiles y Sombras',
    color: 'bg-blue-600',
    borderColor: 'border-blue-500',
    iconName: 'Landmark',
    description: 'Normas de la OGUC que definen la altura máxima de la fachada, el ángulo de la rasante y los distanciamientos hacia los deslindes vecinos.'
  },
  {
    id: 'uso-suelo',
    name: 'Usos de Suelo Permitidos y Prohibidos',
    subtitle: 'Zonificación urbana comunal',
    badge: 'Destino Urbanístico',
    color: 'bg-purple-600',
    borderColor: 'border-purple-500',
    iconName: 'FolderCheck',
    description: 'Determina si el predio puede destinarse a vivienda residencial, comercio, oficinas, equipamiento de salud o si prohíbe actividades molestas.'
  },
  {
    id: 'afectaciones',
    name: 'Afectaciones a Utilidad Pública y Líneas Oficiales',
    subtitle: 'Ensanches viales y gravámenes urbanísticos',
    badge: 'Gravamen Expropiatorio',
    color: 'bg-rose-600',
    borderColor: 'border-rose-500',
    iconName: 'ShieldAlert',
    description: 'Determina la línea oficial de edificación y si parte del terreno debe cederse gratuitamente o bajo expropiación para ensanchar calles comunales.'
  }
];

export const M5_CIP_PIECES: GenericClassifiedPiece[] = [
  {
    id: 'm5-c1',
    correctCategoryId: 'edificabilidad',
    name: 'Coeficiente de Constructibilidad (ej. 2.5)',
    validityOrRule: 'Art. 2.1.25 OGUC',
    whyCrucial: 'Multiplicado por la superficie del terreno, arroja el total máximo de metros cuadrados techados permitidos para el proyecto inmobiliario.',
    wrongPlacingAlert: '¡Error! El Coeficiente de Constructibilidad pertenece al rendimiento de Edificabilidad y Superficie.'
  },
  {
    id: 'm5-c2',
    correctCategoryId: 'edificabilidad',
    name: 'Coeficiente de Ocupación de Suelo (ej. 0.6)',
    validityOrRule: 'Art. 2.1.25 OGUC',
    whyCrucial: 'Fija el porcentaje máximo del terreno que puede ser cubierto por la huella del primer piso (ej. 60% del terreno).',
    wrongPlacingAlert: '¡Cuidado! La Ocupación de Suelo norma la huella en primer nivel y es parte de la Edificabilidad.'
  },
  {
    id: 'm5-c3',
    correctCategoryId: 'volumetria',
    name: 'Rasante de 70° o 60° y Distanciamientos a Deslindes',
    validityOrRule: 'Art. 2.6.3 OGUC',
    whyCrucial: 'Evita que el edificio proyecte sombra indebida sobre las viviendas vecinas colindantes según la latitud geográfica.',
    wrongPlacingAlert: '¡Alerta! Las rasantes y distanciamientos gobiernan la volumetría y forma de la torre en altura.'
  },
  {
    id: 'm5-c4',
    correctCategoryId: 'volumetria',
    name: 'Sistema de Agrupamiento (Aislado, Pareado o Continuo)',
    validityOrRule: 'Art. 2.6.1 OGUC',
    whyCrucial: 'Define si la edificación debe separarse de todos los deslindes (Aislado) o adosarse a las paredes vecinas en línea continua.',
    wrongPlacingAlert: '¡Error! El agrupamiento define la morfología volumétrica y fachada del inmueble.'
  },
  {
    id: 'm5-c5',
    correctCategoryId: 'uso-suelo',
    name: 'Zonificación: Residencial, Equipamiento, Actividades Productivas o Espacio Público',
    validityOrRule: 'Art. 2.1.28 OGUC',
    whyCrucial: 'Si un cliente quiere montar una clínica o un local comercial, el CIP debe autorizar expresamente ese uso de suelo.',
    wrongPlacingAlert: '¡Atención! La tipología de actividades permitidas concierne a la categoría de Usos de Suelo.'
  },
  {
    id: 'm5-c6',
    correctCategoryId: 'afectaciones',
    name: 'Línea Oficial y Declaración de Afectación a Ensanche Vial por PRC',
    validityOrRule: 'Art. 59 LGUC',
    whyCrucial: 'Si el municipio tiene proyectado ensanchar la avenida, esos metros cuadrados no pueden construirse y están congelados para futura expropiación.',
    wrongPlacingAlert: '¡Catástrofe de tasación! Una afectación vial expropiatoria es un gravamen de Afectación a Utilidad Pública.'
  },
  {
    id: 'm5-c7',
    correctCategoryId: 'edificabilidad',
    name: 'Densidad Bruta Máxima Permitida (ej. 800 hab/ha)',
    validityOrRule: 'Art. 2.1.22 OGUC',
    whyCrucial: 'Limita el número máximo de habitantes o departamentos que pueden desarrollarse en el paño inmobiliario.',
    wrongPlacingAlert: '¡Error! La densidad habitacional regula la intensidad constructiva del predio.'
  },
  {
    id: 'm5-c8',
    correctCategoryId: 'afectaciones',
    name: 'Área de Protección de Riesgo Natural (Inundación, Quebrada o Falla Geológica)',
    validityOrRule: 'Art. 2.1.17 OGUC',
    whyCrucial: 'Impide la edificación o exige estudios geotécnicos complejos si el predio está en zona de remoción en masa.',
    wrongPlacingAlert: '¡Alerta! Las áreas de riesgo son gravámenes y afectaciones del Plan Regulador Comunal.'
  }
];

// ======================================================================
// MÓDULO 6: DATOS DE ROMPECABEZAS (CANJE 50/50 & CIERRE ÉTICO)
// ======================================================================
export const M6_CANJE_FLOW: FlowPuzzlePiece[] = [
  {
    id: 'm6-flow-1',
    correctStep: 1,
    phaseName: 'Paso 1: Captación y Blindaje de la Oferta',
    shortTitle: 'Orden de Venta en Exclusiva e Ingreso a Red de Canje',
    legalAnchor: 'Código de Comercio Art. 233 & Protocolo de Red',
    deliverable: 'Propiedad auditada con orden firmada y publicada en la plataforma de canje profesional (ej. Canjeinmobiliario.cl).',
    keyAction: 'El Corredor Captador audita la carpeta legal de títulos y sube la propiedad al sistema de canje comprometiendo el 50% de la comisión.',
    catastrophicErrorIfSkipped: 'Ofrecer canje sobre propiedades que no tienes con orden de venta exclusiva firmada genera conflictos éticos y riesgos de ventas directas a tus espaldas.',
    proTip: 'Aclara desde el inicio si la comisión compartida es del 2% + IVA sobre la venta total (4% total o 2% captador / 2% colocador).',
    iconName: 'FileSignature'
  },
  {
    id: 'm6-flow-2',
    correctStep: 2,
    phaseName: 'Paso 2: Calificación del Comprador',
    shortTitle: 'Precalificación Financiera del Interesado por el Colocador',
    legalAnchor: 'Práctica Profesional de Intermediación',
    deliverable: 'Carta de Preaprobación de Crédito Hipotecario bancaria o fondos propios acreditados del comprador.',
    keyAction: 'El Corredor Colocador filtra a su cliente antes de pedir visita al captador para no hacer perder el tiempo a los propietarios.',
    catastrophicErrorIfSkipped: 'Llevar a un cliente sin crédito aprobado a una propiedad en canje frustra el cierre y desgasta la relación de confianza con la oficina captadora.',
    proTip: 'Verifica la vigencia de la carta de precalificación (generalmente 60 a 90 días).',
    iconName: 'FolderCheck'
  },
  {
    id: 'm6-flow-3',
    correctStep: 3,
    phaseName: 'Paso 3: Blindaje Inter-Corredores',
    shortTitle: 'Firma de Convenio de Canje y Colaboración Mutua',
    legalAnchor: 'Código de Comercio Art. 241 & Contrato Privado',
    deliverable: 'Convenio de Canje firmado por ambos corredores fijando la distribución 50/50 y la prohibición de contacto directo.',
    keyAction: 'Formalizar por escrito que el Corredor Colocador no contactará al dueño directamente, y que el Corredor Captador respetará la comisión de la oficina colocadora.',
    catastrophicErrorIfSkipped: 'Si muestras la propiedad sin convenio firmado, te expones a que la otra oficina cierre el negocio directo y no te pague el 50% acordado.',
    proTip: 'Incluye la cláusula de arbitraje gremial (ACOP o COPROCH) para resolver disputas rápidamente sin juicios civiles eternos.',
    iconName: 'Award'
  },
  {
    id: 'm6-flow-4',
    correctStep: 4,
    phaseName: 'Paso 4: Visita en Terreno Conjunta',
    shortTitle: 'Orden de Visita con Comparecencia de Ambas Oficinas',
    legalAnchor: 'Práctica Gremial Inmobiliaria Chilena',
    deliverable: 'Orden de Visita suscrita por el cliente comprador donde constan los datos de ambos corredores asociados.',
    keyAction: 'Realizar la visita técnica al inmueble en presencia de ambos profesionales; el captador expone los detalles constructivos y el colocador asiste a su cliente.',
    catastrophicErrorIfSkipped: 'Si el comprador asiste solo sin la presencia de su corredor colocador, el vendedor puede considerarlo cliente directo rompiendo el canje.',
    proTip: 'Coordinen de antemano el guion de la visita: quién habla, quién muestra áreas comunes y cómo se responderá a las contraofertas de precio.',
    iconName: 'MapPin'
  },
  {
    id: 'm6-flow-5',
    correctStep: 5,
    phaseName: 'Paso 5: Cierre Notarial y Reparto',
    shortTitle: 'Escrituración con Vales Vista Separados en Custodia',
    legalAnchor: 'Instrucciones Notariales & Liquidación Bancaria',
    deliverable: 'Dos Vales Vista independientes en la Notaría: uno a nombre del Corredor Captador y otro a nombre del Corredor Colocador.',
    keyAction: 'En la Carta de Instrucciones Notariales de la Compraventa se dejan los honorarios divididos en dos cheques o vales vista separados, cobrables tras la inscripción en el CBR.',
    catastrophicErrorIfSkipped: 'Si dejas un solo Vale Vista a nombre de un corredor esperando que luego te transfiera tu 50%, puedes quedar meses cobrando tu dinero o sufrir retenciones indebidas.',
    proTip: 'Cada corredor emite su respectiva Boleta de Honorarios o Factura con IVA a su respectivo cliente.',
    iconName: 'Building2'
  }
];

export const M6_ETHICS_PAIRS: MatchPairPiece[] = [
  {
    id: 'm6-p1',
    termTitle: 'Publicación sin Mandato o Publicidad Engañosa',
    termBadge: 'Falta Grave al Mercado',
    matchTargetId: 'm6-c1',
    conceptTitle: 'Infracción al Código de Ética y Sanción del Tribunal de Honor',
    conceptDetail: 'Publicar una propiedad ajena tomada de otros portales sin contar con orden de venta autorizada por el dueño; sancionado con amonestación pública o expulsión gremial.',
    legalCode: 'Código de Ética ACOP Art. 12 & Ley 19.496'
  },
  {
    id: 'm6-p2',
    termTitle: 'Elusión de Honorarios de Colega en Alianza de Canje',
    termBadge: 'Deslealtad Profesional',
    matchTargetId: 'm6-c2',
    conceptTitle: 'Violación al Principio de Buena Fe Mercantil',
    conceptDetail: 'Contactar directamente al cliente presentado por un colega para eludir el reparto del 50% de la comisión convenida en la operación.',
    legalCode: 'Código de Comercio Art. 241 & Estatuto Gremial'
  },
  {
    id: 'm6-p3',
    termTitle: 'Ocultamiento de Gravámenes o Vicios Ocultos del Inmueble',
    termBadge: 'Dolo Contractual',
    matchTargetId: 'm6-c3',
    conceptTitle: 'Responsabilidad Civil por Daños y Perjuicios e Indemnización',
    conceptDetail: 'Saber que la propiedad no tiene recepción final o tiene un juicio pendiente y ocultarlo al comprador para forzar la firma de la promesa.',
    legalCode: 'Código Civil Art. 1858 (Vicios Redhibitorios)'
  },
  {
    id: 'm6-p4',
    termTitle: 'Retención Indebida de Arras o Fondos de Clientes',
    termBadge: 'Delito Penal',
    matchTargetId: 'm6-c4',
    conceptTitle: 'Tipificación de Apropiación Indebida en el Código Penal',
    conceptDetail: 'Depositar las arras o señales de seriedad de los clientes en la cuenta corriente personal del corredor en lugar de mantenerlas en custodia notarial.',
    legalCode: 'Código Penal Art. 470 N° 1'
  },
  {
    id: 'm6-p5',
    termTitle: 'Fijación de Doble Comisión sin Transparencia',
    termBadge: 'Conflicto de Interés',
    matchTargetId: 'm6-c5',
    conceptTitle: 'Obligación de Notificación y Aceptación de Ambas Partes',
    conceptDetail: 'El corredor debe informar expresamente a comprador y vendedor que intermediará por ambas partes cobrando el 2% a cada una, actuando como componedor neutral.',
    legalCode: 'Código de Comercio Art. 241 & Práctica Notarial'
  }
];

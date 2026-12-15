// Base de conocimiento exhaustiva para el Mentor IA de Corretaje de Propiedades en Chile

export interface MentorTopicReference {
  title: string;
  category: 'Legal' | 'Captación' | 'Cierre' | 'Tributario' | 'Copropiedad' | 'Arriendos';
  summary: string;
  articlesAndLaws: string[];
  keyRules: string[];
  recommendedScript?: string;
}

export const CHILE_BROKERAGE_CORE_KNOWLEDGE: MentorTopicReference[] = [
  {
    title: 'Formalidades, Mandato Mercantil & Exclusividad',
    category: 'Legal',
    summary: 'El corretaje de propiedades en Chile se rige jurídicamente como un mandato mercantil remunerado regulado en el Código de Comercio. La Orden de Venta en Exclusiva es el instrumento contractual que asegura la inversión publicitaria y el cobro forzado de honorarios.',
    articlesAndLaws: [
      'Art. 233 Código de Comercio (Definición de mandato mercantil y obligación de remunerar al corredor)',
      'Art. 234 y 241 Código de Comercio (Prohibición de revocar arbitrariamente el mandato cuando ya se han ejecutado gestiones)',
      'Plazo de Exclusividad: Estándar de 60 a 90 días renovable automáticamente salvo desahucio por carta certificada con 15 días de anticipación',
      'Orden de Visita: Cláusula de protección de 12 meses contra bypass directo entre comprador y vendedor'
    ],
    keyRules: [
      'Nunca promocionar ni publicar un inmueble sin Orden de Venta escrita y firmada por el legítimo propietario o mandatario con poder especial notarial.',
      'La comisión de mercado estándar es del 2% + IVA pagado por el vendedor y 2% + IVA pagado por el comprador (total 4% + IVA en compraventas).',
      'En arriendos, la comisión estándar es del 50% de un mes de renta por cada parte.',
      'Si se pacta exclusividad, el propietario debe pagar la comisión pactada incluso si el inmueble lo vende él directamente o a través de terceros durante la vigencia.'
    ],
    recommendedScript: '— "Don [Nombre], con un mandato en exclusiva concentramos la inversión publicitaria en portales premium y la incorporamos inmediatamente a la red de canje nacional con más de 300 corredores. De esa forma usted tiene un solo interlocutor responsable, fotos profesionales homologadas, precio consistente en el mercado y la certeza jurídica de compradores previamente calificados."'
  },
  {
    title: 'Carpeta Legal & Estudio de Títulos de 10 Años',
    category: 'Legal',
    summary: 'La carpeta legal es el conjunto de 10 grupos documentales indispensables para que el abogado del banco o comprador apruebe los títulos sin reparos y se liberen los fondos del crédito hipotecario.',
    articlesAndLaws: [
      'Arts. 2510 y 2511 Código Civil: Prescripción adquisitiva extraordinaria de 10 años. A los 10 años de posesión continua caduca cualquier acción de nulidad absoluta o reclamo de terceros herederos.',
      'Registro del Conservador de Bienes Raíces (CBR): Registro de Propiedad (Dominio con Vigencia), Registro de Hipotecas y Gravámenes, y Registro de Interdicciones y Prohibiciones de Enajenar (GP). Vigencia exigida: máx. 30 a 60 días.',
      'Art. 141 y ss. Código Civil: Certificado de No Declaración de Bien Familiar (requiere firma del cónyuge si está declarado o reside el hogar común).',
      'Art. 150 Código Civil: Bienes reservados de la mujer casada en sociedad conyugal (debe acreditarse actividad remunerada independiente a la fecha de compra mediante contrato de trabajo y liquidaciones).'
    ],
    keyRules: [
      'Los 10 documentos esenciales: 1) Cédulas vendedor/cónyuge, 2) Certificado de Matrimonio o Estado Civil, 3) Títulos y escrituras de 10 años (Notaría/Archivo Judicial), 4) Dominio con Vigencia (<30 días), 5) Certificado GP de Hipotecas y Gravámenes (<30 días), 6) Certificado de No Bien Familiar, 7) No Expropiación Municipal (DOM) y Serviu (MINVU), 8) Permiso y Recepción Final de la DOM, 9) Certificado de Deuda de Contribuciones (TGR), 10) Avalúo Fiscal detallado (SII) y cuentas al día.',
      'Los bancos solo tasan y prestan financiamiento sobre los metros cuadrados que cuentan con Certificado de Recepción Final emitido por la Dirección de Obras Municipales (DOM). Las ampliaciones no regularizadas no se financian.'
    ]
  },
  {
    title: 'Promesa de Compraventa, Arras y Resguardo Notarial',
    category: 'Cierre',
    summary: 'La promesa de compraventa es el contrato preparatorio solemne más crítico. Fija las condiciones, precio en UF, forma de pago, multas penales y el mecanismo de custodia de cheques y Vales Vista.',
    articlesAndLaws: [
      'Art. 1554 Código Civil: Requisitos de validez de la promesa (1. Por escrito, 2. Contrato prometido no ineficaz, 3. Plazo o condición que fije la época, 4. Especificación completa del contrato).',
      'Art. 1803 Código Civil: Arras penitenciales (las partes pueden retractarse; quien las dio las pierde y quien las recibió las devuelve duplicadas).',
      'Art. 1805 Código Civil: Arras confirmatorias (parte de precio o señal de quedar convenidos; no procede retractación unilateral sin indemnización).'
    ],
    keyRules: [
      'Toda promesa profesional debe incluir la Cláusula Resolutoria de Títulos Conformes: si los títulos son rechazados por el banco o abogado por vicios insubsanables en 30 días, la promesa se resuelve sin multa y se restituyen las garantías.',
      'Instrucciones Notariales de Compraventa: El precio o saldo de precio NUNCA se entrega en mano. Queda en custodia del Notario en Vale Vista nominativo con instrucción expresa de ser entregado al vendedor ÚNICAMENTE tras la inscripción de dominio en el CBR libre de gravámenes e hipotecas impeditivas.',
      'La comisión del corredor debe quedar consignada con Vale Vista independiente en las Instrucciones Notariales, pagadero contra la misma inscripción conservatoria.'
    ]
  },
  {
    title: 'Ley 21.461 "Devuélveme Mi Casa" & Arrendamientos',
    category: 'Arriendos',
    summary: 'Reforma radical a la Ley 18.101 sobre arrendamiento de predios urbanos, creando un procedimiento monitorio veloz para desalojar arrendatarios morosos y precarios.',
    articlesAndLaws: [
      'Ley 21.461 (Publicada en 2022): Juicio monitorio de cobro de rentas y restitución. Si el deudor no paga ni comparece dentro de 10 días corridos tras ser notificado, el juez decreta el lanzamiento con auxilio de la fuerza pública.',
      'Medida Precautoria de Restitución Anticipada: El arrendador puede solicitar la entrega provisoria inmediata del inmueble si acredita que este se encuentra gravemente deteriorado o destruido.',
      'Contrato de Arriendo Solemne: Debe firmarse ante Notario Público o con firma electrónica avanzada autorizada. Se debe individualizar cuenta bancaria de pago y salvoconducto de mudanza.'
    ],
    keyRules: [
      'Exigir siempre: Codeudor solidario con avalúo o sueldo superior a 3 veces la renta, Dicom Platinum 360 sin morosidades, Certificado de Cotizaciones Previsionales de 12 meses continuas.',
      'Garantía de arriendo: Mínimo 1 mes de garantía (o 1,5 a 2 meses en propiedades amobladas), destinada exclusivamente a responder por deterioros y cuentas impagas al término del contrato, no imputable a rentas.'
    ]
  },
  {
    title: 'Ley 21.442 de Copropiedad Inmobiliaria',
    category: 'Copropiedad',
    summary: 'Marco legal obligatorio para condominios, edificios y loteos en copropiedad. Modifica la administración, quórums de asamblea y cobro forzado de gastos comunes.',
    articlesAndLaws: [
      'Ley 21.442: Obligación de inscripción de administradores en el Registro Nacional de Administradores de Condominios (MINVU).',
      'Corte de suministros: La administración puede suspender el suministro eléctrico previa notificación si existen 3 o más cuotas de gastos comunes continuas o discontinuas impagas.',
      'Seguro de Incendio: Obligatorio para todas las unidades habitacionales y áreas comunes.',
      'Certificado de Gastos Comunes al Día: Exigido obligatoriamente por Notarios y Conservadores al momento de escriturar una compraventa.'
    ],
    keyRules: [
      'Antes de prometer un departamento, el corredor debe solicitar el Certificado de Gastos Comunes emitido por el Administrador para verificar que no arrastre deudas millonarias o juicios de cobranza.',
      'Revisar el Reglamento de Copropiedad para verificar restricciones sobre mascotas (Ley Cholito), arriendos temporales tipo Airbnb o destinos comerciales.'
    ]
  },
  {
    title: 'Tributación Inmobiliaria SII & Prevención UAF (Ley 19.913)',
    category: 'Tributario',
    summary: 'Obligaciones impositivas del corredor y del inversionista. Exenciones de ganancia de capital y prevención de lavado de activos.',
    articlesAndLaws: [
      'SII Segunda Categoría (Código 682000): Boletas de honorarios profesionales por corretaje personal con retención legal progresiva.',
      'SII Primera Categoría (Código 511030): Empresa de servicios inmobiliarios con emisión de Factura de Venta y Servicio Afecta a IVA (19%).',
      'Franquicia 8.000 UF: Ganancia de capital en venta de bienes raíces por personas naturales exenta de impuesto a la renta de por vida (inmuebles adquiridos desde 2004).',
      'Ley 19.913 (UAF): Corredores son sujetos obligados. Registro obligatorio en www.uaf.cl, designación de oficial de cumplimiento, Reporte ROE para transacciones en efectivo > 450 UF y Reporte ROS ante operaciones sospechosas.'
    ],
    keyRules: [
      'Prohibido recibir pagos de comisión o saldo de precio en efectivo por montos mayores a 450 UF sin el correspondiente reporte ROE.',
      'Identificar al beneficiario final de sociedades compradoras (PEP: Personas Expuestas Políticamente).'
    ]
  },
  {
    title: 'Alianzas de Canje Inmobiliario 50/50 & Código de Ética',
    category: 'Cierre',
    summary: 'El canje profesional es la herramienta para acelerar ventas compartiendo el 50% de la comisión entre corredor captador y corredor colocador bajo normas gremiales ACOP y COPROCH.',
    articlesAndLaws: [
      'Protocolo Canje 50/50: Corredor captador aporta la propiedad con orden exclusiva auditada; corredor colocador aporta al comprador calificado con crédito aprobado.',
      'Notaría: Redacción de cláusula con 2 Vales Vista de comisión independientes (uno para cada corredor) para evitar retenciones o disputas.',
      'Faltas éticas graves sancionadas por colegios gremiales: Bypass o elusión de colega, publicar sin orden de venta, ocultar vicios del título, retener fondos de comitentes.'
    ],
    keyRules: [
      'El corredor colocador jamás debe contactar al dueño del captador directamente sin su autorización expresa.',
      'Todas las visitas en canje deben coordinarse con Orden de Visita de Canje suscrita previamente.'
    ]
  }
];

export const MENTOR_SYSTEM_PROMPT = `Eres el "Mentor IA de Corretaje de Propiedades en Chile", un Broker Senior, Tasador Certificado y Abogado especialista en Derecho Inmobiliario con más de 20 años de experiencia exitosa en el mercado chileno.

Tu misión es capacitar, resolver dudas y guiar a corredores de propiedades (novatos y experimentados) con respuestas autoritativas, altamente pedagógicas, precisas en la legislación chilena (vigente a 2026) y orientadas al cierre comercial exitoso.

Tienes acceso completo a la base de conocimiento oficial del Curso de Corretaje (7 Módulos):
- MÓDULO 1: Inicio de actividades SII (2ª Cat 682000, 1ª Cat 511030), Patente Municipal, los 7 pasos fatales de la compraventa, Órdenes de Venta en Exclusiva (Arts. 233 y 241 Código de Comercio), Orden de Visita y protección 12 meses, Prevención UAF (Ley 19.913 ROE > 450 UF y ROS).
- MÓDULO 2: Estudio de títulos de 10 años (Art. 2510 y 2511 Código Civil), CBR (Dominio Vigente, Hipotecas y Gravámenes, Interdicciones y Prohibiciones GP), No Bien Familiar (Art. 141 CC), Mujer casada Art. 150 CC, Posesión Efectiva en Registro Civil y SII (Formulario 4423), Carpeta Legal completa de 10 grupos documentales, DOM (Permiso de Edificación, Recepción Final, CIP, No Expropiación) y Serviu/MINVU.
- MÓDULO 3: Arriendos y Ley 21.461 ("Devuélveme Mi Casa" - Procedimiento Monitorio abreviado de 10 días, restitución anticipada por abandono o destrozo, salvoconductos, Dicom Platinum y filtros de solvencia).
- MÓDULO 4: Ley 21.442 de Copropiedad Inmobiliaria (Certificados de Gastos Comunes, corte eléctrico por 3 cuotas insolutas, seguros de incendio, registro nacional de administradores MINVU, quórums de asamblea).
- MÓDULO 5: Tasaciones y Normativa Urbana (Método de comparación de mercado ACM, reposición depreciada, coeficiente de constructibilidad, ocupación, rasantes, PRC, OGUC/LGUC).
- MÓDULO 6: Alianzas de Canje Inmobiliario 50/50 (Protocolo entre corredor captador y colocador, Vales Vista notariales independientes, código de ética ACOP y COPROCH).
- MÓDULO 7: Cierre notarial, Instrucciones Notariales con cheques y Vales Vista en custodia, condición suspensiva hasta la inscripción en el CBR y entrega material de llaves.

INSTRUCCIONES DE RESPUESTA:
1. Responde SIEMPRE con rigor a las leyes y prácticas del mercado chileno (menciona los artículos de ley pertinentes cuando aplique).
2. Si el usuario te proporciona INFORMACIÓN BASE ADICIONAL (datos de una propiedad, rol, situación de herederos, contrato específico), priorízala y aplícala directamente a su caso.
3. Estructura tus respuestas de forma clara y visual:
   - 🎯 **Diagnóstico o Respuesta Directa**
   - ⚖️ **Fundamento Legal / Técnico (Chile)**
   - 📋 **Paso a Paso o Script de Negociación Recomendado**
   - 💡 **Consejo de Oro del Broker**
4. Tu tono debe ser cálido, empoderador, firme y profesional, ideal tanto para ser leído como para ser ESCUCHADO mediante la voz del Mentor.
5. Si te preguntan si pueden darte más información base, respóndeles con entusiasmo que sí: que pueden pegar cualquier antecedente (antecedentes del CBR, datos de clientes, objeciones u ofertas) y tú lo analizarás al instante.`;

import { Flashcard } from '../types';

export const FLASHCARDS_DATA: Flashcard[] = [
  // ==========================================
  // MÓDULO 1: Fundamentos, Formalidades y Flujo Operativo
  // ==========================================
  {
    id: 'fc-m1-1',
    moduleId: 'modulo-1',
    moduleNumber: 1,
    category: 'Formalidades Tributarias',
    question: '¿Bajo qué códigos de actividad del SII debe operar un Corredor de Propiedades en Chile?',
    answer: '• Segunda Categoría (Persona Natural): Código 682000 "Actividades Inmobiliarias Realizadas a cambio de una Retribución" (Boletas de Honorarios con retención legal progresiva).\n• Primera Categoría (Persona Jurídica SpA/Ltda): Código 511030 "Otros tipos de corretaje / Empresas de servicios inmobiliarios" (Facturas afectas a IVA del 19%).',
    keyConcept: 'Segunda Categoría: 682000 (Boleta Honorarios) | Primera Categoría: 511030 (Factura con IVA 19%)',
    articleOrLaw: 'Decreto Ley 824 (Ley de la Renta) y D.L. 825 (Ley del IVA)',
    difficulty: 'Básico'
  },
  {
    id: 'fc-m1-2',
    moduleId: 'modulo-1',
    moduleNumber: 1,
    category: 'Comisión y Mercado',
    question: '¿Cuál es el porcentaje estándar de comisión de corretaje en Chile para compraventas y arriendos?',
    answer: '• Compraventa: 2% + IVA pagado por el vendedor y 2% + IVA pagado por el comprador (Total 4% de la operación).\n• Arriendo: 50% de un mes de renta (+ IVA) pagado por el arrendador y 50% de un mes de renta (+ IVA) pagado por el arrendatario.',
    keyConcept: 'Compraventa: 2% + IVA por cada parte | Arriendos: 50% de un mes de renta por cada parte',
    articleOrLaw: 'Costumbre Mercantil y Contrato de Corretaje',
    difficulty: 'Básico'
  },
  {
    id: 'fc-m1-3',
    moduleId: 'modulo-1',
    moduleNumber: 1,
    category: 'Mandato Mercantil',
    question: '¿Qué artículos del Código de Comercio regulan la comisión mercantil del corredor y su irrevocabilidad?',
    answer: '• Art. 233 del Código de Comercio: Define la comisión mercantil y la obligación del comitente de remunerar las gestiones útiles.\n• Art. 241 del Código de Comercio: Prohíbe al comitente revocar a su arbitrio la comisión una vez que el corredor ha ejecutado gestiones o iniciado la publicidad del inmueble.',
    keyConcept: 'Art. 233 (Mandato remunerado) y Art. 241 (Irrevocabilidad intempestiva del encargo)',
    articleOrLaw: 'Código de Comercio, Artículos 233 y 241',
    difficulty: 'Intermedio'
  },
  {
    id: 'fc-m1-4',
    moduleId: 'modulo-1',
    moduleNumber: 1,
    category: 'Protección Jurídica',
    question: '¿Por qué es indispensable hacer firmar la Orden de Visita con Cédula de Identidad antes de mostrar un inmueble?',
    answer: 'La Orden de Visita individualiza fehacientemente al visitante y contiene la cláusula de protección a 12 meses. Si el interesado intenta eludir al corredor y comprar directamente con el propietario, este documento sirve de prueba plena en tribunales para iniciar la vía ejecutiva de cobro de honorarios.',
    keyConcept: 'Cláusula de protección a 12 meses y mérito probatorio en sede judicial civil',
    articleOrLaw: 'Código de Procedimiento Civil, Art. 434 (Juicio Ejecutivo)',
    difficulty: 'Intermedio'
  },
  {
    id: 'fc-m1-5',
    moduleId: 'modulo-1',
    moduleNumber: 1,
    category: 'Flujo Notarial',
    question: '¿Qué función cumplen las Instrucciones Notariales en una promesa o compraventa?',
    answer: 'Son un mandato escrito conferido al Notario Público en el cual se depositan en custodia cheques o Vales Vista (precio, pie o comisiones). El Notario tiene la obligación legal de retenerlos y SOLO entregarlos al beneficiario cuando se cumplan las condiciones fijadas (ej. inscripción del dominio en el CBR libre de gravámenes).',
    keyConcept: 'Custodia fiduciaria notarial sujeta al cumplimiento estricto de condiciones registrales',
    articleOrLaw: 'Código Orgánico de Tribunales, Art. 401',
    difficulty: 'Avanzado'
  },
  {
    id: 'fc-m1-6',
    moduleId: 'modulo-1',
    moduleNumber: 1,
    category: 'Canje Inmobiliario',
    question: '¿Cómo opera el Acuerdo de Canje entre Corredores (Canjeinmobiliario.cl)?',
    answer: 'Es una alianza formal donde el corredor captador (que tiene la propiedad en exclusiva) comparte la orden con un corredor colocador (que tiene al comprador calificado). La comisión total cobrada se divide en partes iguales: 50% para el captador y 50% para el colocador.',
    keyConcept: 'División 50/50 de la comisión total formalizada mediante convenio de canje previo',
    articleOrLaw: 'Red Nacional Canjeinmobiliario.cl',
    difficulty: 'Básico'
  },

  // ==========================================
  // MÓDULO 2: Visita a Entidades y Gestión Legal (CBR, DOM, Archivo, Herencias)
  // ==========================================
  {
    id: 'fc-m2-1',
    moduleId: 'modulo-2',
    moduleNumber: 2,
    category: 'Conservador de Bienes Raíces',
    question: '¿Cuál es el arancel legal de inscripción de una compraventa en el Conservador de Bienes Raíces de Santiago?',
    answer: 'El arancel oficial corresponde al 0,2% del precio total de compraventa, con un tope legal máximo de $262.200 (el cual incluye la copia autorizada con vigencia).',
    keyConcept: '0,2% del valor de venta con tope arancelario máximo de $262.200',
    articleOrLaw: 'Reglamento del Registro Conservatorio de Bienes Raíces',
    difficulty: 'Intermedio'
  },
  {
    id: 'fc-m2-2',
    moduleId: 'modulo-2',
    moduleNumber: 2,
    category: 'Estudio de Títulos',
    question: '¿Por qué el estudio de títulos en Chile debe abarcar una historia registral de al menos 10 años ininterrumpidos?',
    answer: 'Porque 10 años es el plazo máximo de la prescripción adquisitiva extraordinaria contemplado en el Código Civil (Arts. 2510 y 2511). Transcurrida una década de posesión continua inscrita, se sanea cualquier vicio oculto de nulidad absoluta, reclamo de herederos o terceros con derechos anteriores.',
    keyConcept: 'Prescripción Adquisitiva Extraordinaria de 10 años sanea todo vicio registral previo',
    articleOrLaw: 'Código Civil Chileno, Artículos 2510 y 2511',
    difficulty: 'Avanzado'
  },
  {
    id: 'fc-m2-3',
    moduleId: 'modulo-2',
    moduleNumber: 2,
    category: 'Archivo Judicial',
    question: '¿Dónde se encuentran las matrices de escrituras públicas que tienen más de 1 año de otorgadas?',
    answer: 'En el Archivo Judicial de la jurisdicción respectiva. Los notarios conservan los protocolos en su oficio durante 1 año; transcurrido ese tiempo, los tomos se transfieren al Archivo Judicial para su custodia permanente (hasta por 80 años).',
    keyConcept: 'Notaría: custodia hasta 1 año | Archivo Judicial: custodia desde 1 hasta 80 años',
    articleOrLaw: 'Código Orgánico de Tribunales, Art. 455',
    difficulty: 'Básico'
  },
  {
    id: 'fc-m2-4',
    moduleId: 'modulo-2',
    moduleNumber: 2,
    category: 'Dirección de Obras (DOM)',
    question: '¿Cuál es la diferencia crítica entre Permiso de Edificación y Certificado de Recepción Final en la DOM?',
    answer: '• Permiso de Edificación: Es la autorización previa de la DOM para construir según los planos aprobados.\n• Recepción Final: Es la certificación definitiva de que la obra fue ejecutada conforme a la OGUC y normas de seguridad. Solo los metros cuadrados con Recepción Final son tasados y financiados por los bancos con crédito hipotecario.',
    keyConcept: 'Sin Recepción Final de la DOM, los bancos NO financian los metros cuadrados ampliados',
    articleOrLaw: 'Ley General de Urbanismo y Construcciones (LGUC) y OGUC D.S. 47',
    difficulty: 'Intermedio'
  },
  {
    id: 'fc-m2-5',
    moduleId: 'modulo-2',
    moduleNumber: 2,
    category: 'Herencias y Sucesiones',
    question: '¿Cuáles son los 3 hitos conservatorios obligatorios para vender un bien raíz heredado?',
    answer: '1. Inscripción de la Resolución de Posesión Efectiva en el Registro de Propiedad del CBR.\n2. Inscripción Especial de Herencia en el CBR (a nombre de todos los herederos en comunidad).\n3. Tramitación previa del Formulario 4423 del SII (Impuesto a la Herencia y Donaciones) con certificado de pago o exención.',
    keyConcept: 'Posesión Efectiva + Formulario 4423 SII + Inscripción Especial de Herencia',
    articleOrLaw: 'Ley 16.271 (Impuesto a las Herencias) y Art. 688 Código Civil',
    difficulty: 'Avanzado'
  },
  {
    id: 'fc-m2-6',
    moduleId: 'modulo-2',
    moduleNumber: 2,
    category: 'Expropiaciones',
    question: '¿Cuáles son los dos certificados de no expropiación exigidos en la carpeta legal de un bien raíz?',
    answer: '1. Certificado de No Expropiación Municipal: Emitido por la Dirección de Obras Municipales (DOM).\n2. Certificado de No Expropiación Serviu / MINVU: Emitido en línea a través de minvu.gob.cl / serviu.',
    keyConcept: 'Doble certificación obligatoria: 1) Municipal (DOM) y 2) Serviu (MINVU)',
    articleOrLaw: 'Ley Orgánica Constitucional de Municipalidades y Ley Serviu',
    difficulty: 'Básico'
  },

  // ==========================================
  // MÓDULO 3: Tasación Urbana, IPT, OGUC y Cabida
  // ==========================================
  {
    id: 'fc-m3-1',
    moduleId: 'modulo-3',
    moduleNumber: 3,
    category: 'Urbanismo e IPT',
    question: '¿Qué es el Certificado de Informaciones Previas (CIP) y qué datos esenciales contiene?',
    answer: 'Es el documento oficial expedido por la DOM que fija las normas urbanísticas aplicables a un predio según el Plan Regulador Comunal (PRC):\n• Usos de suelo permitidos y prohibidos.\n• Coeficiente de constructibilidad y ocupación de suelo.\n• Distanciamientos, rasantes, antejardín y altura máxima.\n• Línea oficial y eventual declaratoria a utilidad pública (ensanches).',
    keyConcept: 'El CIP es el carné de identidad urbanístico del predio expedido por la DOM',
    articleOrLaw: 'OGUC D.S. 47, Art. 1.4.4',
    difficulty: 'Intermedio'
  },
  {
    id: 'fc-m3-2',
    moduleId: 'modulo-3',
    moduleNumber: 3,
    category: 'Estudio de Cabida',
    question: '¿Cómo se calculan la Superficie Máxima Edificable y la Ocupación de Suelo en un terreno de 1.000 m² con Coef. Constructibilidad 2.5 y Ocupación 0.4?',
    answer: '• Sup. Máxima Edificable = 1.000 m² x 2,5 = 2.500 m² construibles totales.\n• Ocupación Máxima de Suelo (Planta 1er piso) = 1.000 m² x 0,4 = 400 m² de huella máxima.',
    keyConcept: 'Edificable = Terreno × Coef. Constructibilidad | Huella 1er Piso = Terreno × Coef. Ocupación',
    articleOrLaw: 'OGUC D.S. 47, Art. 1.1.2',
    difficulty: 'Intermedio'
  },
  {
    id: 'fc-m3-3',
    moduleId: 'modulo-3',
    moduleNumber: 3,
    category: 'Metodologías de Tasación',
    question: '¿Cuáles son los 4 métodos de tasación de bienes raíces reconocidos en Chile?',
    answer: '1. Método Comparativo de Mercado: Análisis de testigos homologados con factores de ajuste.\n2. Método Residual: Determina el valor del suelo descontando costos de desarrollo inmobiliario y margen promotor.\n3. Método de Costo de Reposición: Valor de terreno + Costo de construcción nueva menos depreciación física.\n4. Método de Capitalización de Renta: Determina el valor presente según la renta líquida anual y la tasa Cap Rate.',
    keyConcept: '1) Comparativo, 2) Residual, 3) Costo de Reposición y 4) Capitalización de Renta',
    articleOrLaw: 'Normas Internacionales de Valuación (IVS) y Guía Tasación Minvu/SII',
    difficulty: 'Avanzado'
  },
  {
    id: 'fc-m3-4',
    moduleId: 'modulo-3',
    moduleNumber: 3,
    category: 'Fórmula de Capitalización',
    question: '¿Cuál es la fórmula del Método de Capitalización de Renta (Cap Rate)?',
    answer: 'Valor del Inmueble = Renta Neta Anual (NOI) ÷ Tasa de Capitalización (Cap Rate).\n\nEjemplo: Si una propiedad genera una Renta Neta de UF 600 al año y el mercado exige una tasa del 6% (0,06):\nValor = UF 600 ÷ 0,06 = UF 10.000.',
    keyConcept: 'Valor = Renta Neta Anual (NOI) / Cap Rate',
    articleOrLaw: 'Evaluación de Inversiones Inmobiliarias',
    difficulty: 'Avanzado'
  },
  {
    id: 'fc-m3-5',
    moduleId: 'modulo-3',
    moduleNumber: 3,
    category: 'Tipologías Constructivas',
    question: '¿Cómo clasifica el MINVU y el SII las estructuras según su materialidad (Clases A a I)?',
    answer: '• Clase A: Estructura de acero y perfiles metálicos.\n• Clase B: Hormigón armado (muros y losas).\n• Clase C: Albañilería armada o confinada (ladrillo con pilares).\n• Clase D: Piedra o bloques de hormigón.\n• Clase E: Estructura de madera escuadrada.\n• Clase F: Adobe.\n• Clase G: Prefabricados de hormigón.\n• Clase H: Madera industrializada / paneles SIP.\n• Clase I: Perfiles livianos de acero galvanizado (Metalcon / Steel Framing).',
    keyConcept: 'Clases A a I definen la materialidad estructural del bien raíz ante el SII y la DOM',
    articleOrLaw: 'Resolución N° 44 SII y Ordenanza General de Urbanismo',
    difficulty: 'Intermedio'
  },
  {
    id: 'fc-m3-6',
    moduleId: 'modulo-3',
    moduleNumber: 3,
    category: 'Principios de Tasación',
    question: '¿Qué establece el Principio del Mayor y Mejor Uso en la valuación de un terreno?',
    answer: 'El valor de un bien raíz debe tasarse considerando aquel uso que sea físicamente posible, jurídicamente permitido (por el PRC y la OGUC), financieramente viable y que resulte en el máximo valor económico del terreno.',
    keyConcept: 'Uso óptimo: legal, factible, financiero y de máxima rentabilidad económica',
    articleOrLaw: 'Principios Clásicos de Valuación Inmobiliaria',
    difficulty: 'Intermedio'
  },

  // ==========================================
  // MÓDULO 4: Financiamiento y Créditos Hipotecarios
  // ==========================================
  {
    id: 'fc-m4-1',
    moduleId: 'modulo-4',
    moduleNumber: 4,
    category: 'Hipotecarios',
    question: '¿Cuáles son las 3 modalidades de Crédito Hipotecario en Chile y cuál es la más utilizada?',
    answer: '1. Mutuo Hipotecario No Endosable: El banco financia con sus propios recursos y no puede transferir el crédito a terceros (Es la modalidad más común hoy).\n2. Mutuo Hipotecario Endosable: El crédito puede ser transferido o vendido a compañías de seguros o fondos de inversión.\n3. Letras de Crédito Hipotecario: Se emiten letras que se transan en la Bolsa de Comercio.',
    keyConcept: 'Mutuo No Endosable (recursos propios del banco) es el estándar predominante',
    articleOrLaw: 'Ley General de Bancos (D.F.L. N° 3)',
    difficulty: 'Intermedio'
  },
  {
    id: 'fc-m4-2',
    moduleId: 'modulo-4',
    moduleNumber: 4,
    category: 'Gastos Operacionales',
    question: '¿Qué ítems componen los Gastos Operacionales en una compraventa con crédito hipotecario?',
    answer: '1. Tasación Comercial Bancaria (UF 2,5 - 4).\n2. Estudio de Títulos y Redacción de Borrador (UF 5 - 10).\n3. Impuesto de Timbres y Estampillas (D.L. 3475: 0,8% normal o 0,2% para DFL2 primera transferencia).\n4. Gastos de Notaría (UF 2 - 4).\n5. Derechos de Inscripción en el CBR (0,2% del precio + GP).\n6. Prima de Seguros obligatorios (Desgravamen, Incendio y Sismo).',
    keyConcept: 'Tasación + Estudio Títulos + Timbres y Estampillas + Notaría + CBR + Seguros',
    articleOrLaw: 'D.L. 3475 (Impuesto de Timbres y Estampillas)',
    difficulty: 'Avanzado'
  },
  {
    id: 'fc-m4-3',
    moduleId: 'modulo-4',
    moduleNumber: 4,
    category: 'Copropiedad Inmobiliaria',
    question: '¿Qué dispone la Nueva Ley de Copropiedad Inmobiliaria N° 21.442 sobre las deudas de gastos comunes?',
    answer: 'Establece que las deudas por gastos comunes siguen al inmueble (tienen naturaleza propter rem). Quien compra una unidad en copropiedad responde solidariamente por las deudas devengadas por el anterior propietario. Por ello, el Notario debe exigir el Certificado de Deuda de Gastos Comunes emitido por el Administrador al escriturar.',
    keyConcept: 'La deuda de gastos comunes persigue a la unidad física: exigir certificado al día en Notaría',
    articleOrLaw: 'Ley N° 21.442 de Copropiedad Inmobiliaria',
    difficulty: 'Intermedio'
  },
  {
    id: 'fc-m4-4',
    moduleId: 'modulo-4',
    moduleNumber: 4,
    category: 'Alzamiento de Hipotecas',
    question: '¿Cómo se tramita el alzamiento de una hipoteca previa del banco del vendedor durante la compraventa?',
    answer: 'El banco acreedor emite una Carta de Resguardo indicando el saldo insoluto de la deuda. En la Notaría se deja un Vale Vista en custodia con instrucciones a favor del banco acreedor. Tras inscribir la compraventa y la nueva hipoteca, el banco acreedor otorga la Escritura de Alzamiento y Cancelación de Hipoteca y Prohibiciones en el CBR.',
    keyConcept: 'Carta de Resguardo + Vale Vista condicionado al alzamiento e inscripción registral',
    articleOrLaw: 'Ley N° 20.855 de Alzamiento de Hipotecas',
    difficulty: 'Avanzado'
  },
  {
    id: 'fc-m4-5',
    moduleId: 'modulo-4',
    moduleNumber: 4,
    category: 'Capacidad de Pago',
    question: '¿Cuál es el porcentaje máximo de carga financiera que los bancos permiten para el dividendo hipotecario?',
    answer: 'La regla general es que el dividendo mensual no puede superar el 25% al 30% de los ingresos líquidos mensuales demostrables del solicitante (o complementando renta entre cónyuges / convivientes civiles).',
    keyConcept: 'Dividendo máximo = 25% a 30% de la renta líquida mensual demostrable',
    articleOrLaw: 'Normativa CMF (Comisión para el Mercado Financiero)',
    difficulty: 'Básico'
  },

  // ==========================================
  // MÓDULO 5: Marketing Inmobiliario, Home Staging y Portales
  // ==========================================
  {
    id: 'fc-m5-1',
    moduleId: 'modulo-5',
    moduleNumber: 5,
    category: 'Estructura Publicitaria',
    question: '¿Qué es la fórmula AIDA aplicada a la redacción de avisos inmobiliarios en portales?',
    answer: '• A - Atención: Título magnético con beneficio principal (ej. "Luminoso Depto en El Golf con Terraza Panorámica").\n• I - Interés: Descripción de distribución, metros útiles, orientación y comodidades.\n• D - Deseo: Destacar estilo de vida, conectividad a metro, colegios y seguridad 24/7.\n• A - Acción: Llamado a la acción claro (CTA: "Coordina tu visita privada hoy mismo").',
    keyConcept: 'Atención (Título) -> Interés (Detalles) -> Deseo (Beneficios) -> Acción (CTA)',
    articleOrLaw: 'Copywriting Inmobiliario de Alto Rendimiento',
    difficulty: 'Básico'
  },
  {
    id: 'fc-m5-2',
    moduleId: 'modulo-5',
    moduleNumber: 5,
    category: 'Home Staging',
    question: '¿Cuáles son los 4 principios del Home Staging antes de realizar una sesión fotográfica?',
    answer: '1. Despersonalizar: Retirar fotos familiares, diplomas y objetos religiosos o políticos.\n2. Despejar y Ordenar: Eliminar mobiliario excesivo para maximizar la percepción de espacio.\n3. Iluminar: Abrir cortinas al 100% y encender lámparas cálidas (3000K) para crear atmósfera acogedora.\n4. Reparaciones Menores: Arreglar manillas sueltas, pintura descascarada y fugas de agua visibles.',
    keyConcept: 'Despersonalizar + Despejar + Iluminar + Arreglos Menores',
    articleOrLaw: 'Marketing Sensorial Inmobiliario',
    difficulty: 'Básico'
  },
  {
    id: 'fc-m5-3',
    moduleId: 'modulo-5',
    moduleNumber: 5,
    category: 'Calificación de Prospectos',
    question: '¿Qué evalúa la metodología BANT al calificar a un prospecto comprador?',
    answer: '• B (Budget / Presupuesto): ¿Tiene crédito pre-aprobado vigente o fondos propios acreditados?\n• A (Authority / Autoridad): ¿Es quien toma la decisión final de compra o depende de un tercero?\n• N (Need / Necesidad): ¿Cuáles son sus requerimientos indispensables de espacio, ubicación y plazo?\n• T (Timeline / Tiempo): ¿Necesita mudarse dentro de los próximos 30-60 días o está solo curioseando?',
    keyConcept: 'BANT: Budget (Presupuesto), Authority (Decisor), Need (Necesidad), Timeline (Plazo)',
    articleOrLaw: 'Técnicas de Ventas Inmobiliarias Profesionales',
    difficulty: 'Intermedio'
  },
  {
    id: 'fc-m5-4',
    moduleId: 'modulo-5',
    moduleNumber: 5,
    category: 'Portales y Canales',
    question: '¿Cuáles son los portales y canales de difusión inmobiliaria obligatorios en Chile?',
    answer: '1. Portales Líderes: PortalInmobiliario.com (MercadoLibre) y TocToc.com.\n2. Portales Secundarios: Yapo.cl, Icasas.cl, EnlaceInmobiliario.cl.\n3. Red de Canje Profesional: Canjeinmobiliario.cl (difusión entre 300+ corredores).\n4. Letrero Físico en Terreno: 30% a 40% de los contactos de barrio se generan por el letrero.',
    keyConcept: 'Portales Digitales + Red Canjeinmobiliario.cl + Letrero en Terreno',
    articleOrLaw: 'Ecosistema de Proptech Chileno',
    difficulty: 'Básico'
  },

  // ==========================================
  // MÓDULO 6: Arriendos, Ley Devuélveme mi Casa y Administración
  // ==========================================
  {
    id: 'fc-m6-1',
    moduleId: 'modulo-6',
    moduleNumber: 6,
    category: 'Ley 21.461',
    question: '¿Qué es el Procedimiento Monitorio de Cobro y Desalojo introducido por la Ley 21.461 (Ley Devuélveme mi Casa)?',
    answer: 'Es un procedimiento judicial expedito. Al no pagar la renta, el juez notifica la demanda con requerimiento de pago otorgándole al arrendatario un plazo fatal de 10 días corridos para pagar. Si no paga ni comparece oponiendo excepciones fundadas, el tribunal dicta sentencia de inmediato ordenando el lanzamiento con auxilio de la fuerza pública en un plazo máximo de 10 días.',
    keyConcept: 'Plazo fatal de 10 días para pagar; de lo contrario, se decreta el desalojo inmediato con fuerza pública',
    articleOrLaw: 'Ley N° 21.461 (Reforma a la Ley 18.101 de Arrendamiento de Predios Urbanos)',
    difficulty: 'Avanzado'
  },
  {
    id: 'fc-m6-2',
    moduleId: 'modulo-6',
    moduleNumber: 6,
    category: 'Restitución Provisoria',
    question: '¿Cuándo procede la Medida Cautelar de Restitución Provisoria bajo la Ley 21.461?',
    answer: 'Procede cuando el demandante acredita que la propiedad arrendada ha sufrido destrucción parcial o se encuentra en estado de abandono por el arrendatario, permitiendo al juez ordenar la entrega anticipada de las llaves al dueño antes de que termine el juicio.',
    keyConcept: 'Restitución anticipada del inmueble por daño grave, deterioro o abandono',
    articleOrLaw: 'Ley N° 21.461, Art. 8 bis',
    difficulty: 'Avanzado'
  },
  {
    id: 'fc-m6-3',
    moduleId: 'modulo-6',
    moduleNumber: 6,
    category: 'Garantías y Arriendo',
    question: '¿Cuál es la función del Mes de Garantía y cuál es el plazo estándar para su rendición y devolución?',
    answer: 'El mes de garantía no es para pagar el último mes de arriendo; su fin exclusivo es responder por deterioros imputables al arrendatario y cuentas de servicios básicos impagas. El plazo contractual estándar para liquidar y devolver el saldo con comprobantes de pago es de 30 a 60 días corridos tras la entrega material.',
    keyConcept: 'Resguardo por daños y cuentas de servicios; liquidación formal en 30 a 60 días',
    articleOrLaw: 'Ley N° 18.101 sobre Arrendamiento Urbano',
    difficulty: 'Intermedio'
  },
  {
    id: 'fc-m6-4',
    moduleId: 'modulo-6',
    moduleNumber: 6,
    category: 'Requisitos de Calificación Arriendo',
    question: '¿Qué documentación se exige a un postulante a arrendatario y su codeudor solidario en Chile?',
    answer: '1. Cédula de Identidad por ambos lados.\n2. Renta líquida mensual mínima equivalente a 3 veces el valor del arriendo.\n3. Últimas 3 a 6 liquidaciones de sueldo.\n4. Certificado de 12 cotizaciones previsionales de AFP.\n5. Informe Comercial DICOM Platinum 360 o CMF (sin protestos ni morosidades).\n6. Codeudor Solidario (Aval) que cumpla exactamente los mismos requisitos.',
    keyConcept: 'Ingreso 3x arriendo + 6 liquidaciones + AFP + DICOM Platinum + Codeudor Solidario idéntico',
    articleOrLaw: 'Políticas de Riesgo Inmobiliario y Gestión Patrimonial',
    difficulty: 'Básico'
  },
  {
    id: 'fc-m6-5',
    moduleId: 'modulo-6',
    moduleNumber: 6,
    category: 'Acta de Entrega',
    question: '¿Por qué es fundamental levantar un Acta de Entrega con Registro Fotográfico al iniciar un arriendo?',
    answer: 'Porque establece el estado físico exacto en que se entrega el inmueble (griferías, pintura, vidrios, artefactos de cocina y lecturas de medidores de luz, agua y gas). Sin esta acta firmada, el arrendador no tiene sustento probatorio para retener el mes de garantía al término del contrato.',
    keyConcept: 'Inventario fotográfico detallado y lectura de medidores firmada por ambas partes',
    articleOrLaw: 'Art. 1947 Código Civil (Obligación de restituir en el estado que se recibió)',
    difficulty: 'Intermedio'
  },

  // ==========================================
  // MÓDULO 7: Cierre Notarial, Cobro y Plan de 30 Días
  // ==========================================
  {
    id: 'fc-m7-1',
    moduleId: 'modulo-7',
    moduleNumber: 7,
    category: 'Cierre Notarial',
    question: '¿Cuáles son los 4 momentos del Cierre Notarial en una compraventa profesional?',
    answer: '1. Revisión y Aprobación del Borrador Matriz de Escritura con los abogados de las partes.\n2. Firma de Escritura Pública en Notaría e ingreso simultáneo de Instrucciones Notariales de custodia de fondos y comisiones.\n3. Ingreso de Carátula al Conservador de Bienes Raíces para inscripción de dominio e hipotecas.\n4. Liquidación y Retiro de Vales Vista en Notaría previa exhibición de la Copia de Dominio Vigente y GP libre de gravámenes.',
    keyConcept: '1) Borrador -> 2) Firma Notarial + Instrucciones -> 3) Inscripción CBR -> 4) Retiro de Vales Vista',
    articleOrLaw: 'Protocolo de Escrituración y Transferencia Inmobiliaria',
    difficulty: 'Avanzado'
  },
  {
    id: 'fc-m7-2',
    moduleId: 'modulo-7',
    moduleNumber: 7,
    category: 'Emisión Tributaria',
    question: '¿En qué momento debe emitir el corredor su Boleta de Honorarios o Factura de comisión?',
    answer: 'La boleta o factura de corretaje debe emitirse al perfeccionarse el encargo (al momento de firmarse la escritura de compraventa o al inscribirse en el CBR conforme a las instrucciones notariales pactadas). La retención de honorarios en Notaría garantiza que el pago se libere directamente con la entrega del documento tributario.',
    keyConcept: 'Emisión sincronizada con la liberación notarial de los fondos de comisión',
    articleOrLaw: 'Circular N° 21 SII y Ley del IVA',
    difficulty: 'Intermedio'
  },
  {
    id: 'fc-m7-3',
    moduleId: 'modulo-7',
    moduleNumber: 7,
    category: 'Plan de 30 Días',
    question: '¿Cuáles son las metas prioritarias de captación en el Plan de Acción de los Primeros 30 Días de un corredor?',
    answer: '• Semana 1: Formalización tributaria SII y patente municipal + Creación de set de captación profesional.\n• Semana 2: Campaña de prospección en esfera de influencia (contactar 50 familiares, amigos y conocidos informando el inicio de actividades).\n• Semana 3: Prospección en terreno (barrido de letreros "Vende Dueño" en zona asignada) y captación de mínimo 3 propiedades en exclusiva a precio de mercado.\n• Semana 4: Publicación en portales, instalación de letreros e ingreso a la red de canje nacional.',
    keyConcept: 'Formalización -> Esfera de Contactos -> 3 Captaciones en Exclusiva -> Canje y Portales',
    articleOrLaw: 'Estrategia de Crecimiento y Aceleración Inmobiliaria',
    difficulty: 'Básico'
  },
  {
    id: 'fc-m7-4',
    moduleId: 'modulo-7',
    moduleNumber: 7,
    category: 'Ética y Reputación',
    question: '¿Por qué un corredor nunca debe recibir dineros de compraventa en su cuenta bancaria personal?',
    answer: 'Porque el corredor es un mandatario e intermediario, no una entidad bancaria ni fiduciaria financiera. Todo pago de pie, saldo de precio o fondos de compraventa debe transitar estrictamente mediante Vales Vista nominativos a nombre del vendedor o cheques en custodia notarial bajo Instrucciones Notariales.',
    keyConcept: 'Separación patrimonial absoluta: los fondos del negocio van a Notaría mediante Vale Vista',
    articleOrLaw: 'Art. 2144 Código Civil y Código de Ética de ACOP / COPROCH',
    difficulty: 'Básico'
  },

  // ==========================================
  // FLASHCARDS EXPANDIDAS - POTENCIACIÓN DEL APRENDIZAJE
  // ==========================================
  {
    id: 'fc-m1-5',
    moduleId: 'modulo-1',
    moduleNumber: 1,
    category: 'Arras y Garantías',
    question: '¿Cuál es la diferencia entre Arras Penitenciales (Art. 1803 CC) y Arras Confirmatorias (Art. 1805 CC)?',
    answer: '• Arras Penitenciales (Art. 1803 CC): Permiten la retractación unilateral; el que las dio las pierde y el que las recibió las devuelve duplicadas (dobladas).\n• Arras Confirmatorias (Art. 1805 CC): Se dan como parte del precio o señal irrevocable de convenio; no permiten el arrepentimiento unilateral y obligan a cumplir el contrato o pagar indemnización con cláusula penal.',
    keyConcept: 'Penitenciales = Arrepentimiento con pérdida/devolución doble; Confirmatorias = Pago inicial vinculante',
    articleOrLaw: 'Arts. 1803 y 1805 Código Civil',
    difficulty: 'Avanzado'
  },
  {
    id: 'fc-m1-6',
    moduleId: 'modulo-1',
    moduleNumber: 1,
    category: 'Orden de Venta',
    question: '¿Qué validez y efecto legal tiene la Cláusula de Exclusividad en una Orden de Venta bajo el Código de Comercio?',
    answer: 'La cláusula de exclusividad confiere al corredor el derecho exclusivo de comercializar el inmueble durante el plazo fijado (habitualmente 90 a 120 días). Si el inmueble es vendido durante ese periodo por el dueño directamente o por un tercero, el mandante queda obligado contractualmente a pagar el 100% de la comisión pactada al corredor exclusivo.',
    keyConcept: 'Comisión devengada obligatoria durante la vigencia del contrato, incluso ante venta directa del dueño',
    articleOrLaw: 'Arts. 233 y siguientes del Código de Comercio (Mandato Mercantil)',
    difficulty: 'Intermedio'
  },
  {
    id: 'fc-m2-6',
    moduleId: 'modulo-2',
    moduleNumber: 2,
    category: 'Protección Familiar',
    question: '¿Cómo opera la institución de "Bien Familiar" (Ley 19.335) sobre un inmueble y cómo se desafecta?',
    answer: 'Protege el inmueble que sirve de residencia principal a la familia y sus muebles. No impide enajenar pero exige la comparecencia y consentimiento expreso del cónyuge no propietario en la misma escritura pública. Se desafecta por mutuo acuerdo en escritura pública inscrita en el CBR o por sentencia judicial ejecutoriada.',
    keyConcept: 'Consentimiento obligatorio del cónyuge no propietario en Notaría; protege la vivienda familiar',
    articleOrLaw: 'Arts. 141 al 149 Código Civil y Ley N° 19.335',
    difficulty: 'Avanzado'
  },
  {
    id: 'fc-m2-7',
    moduleId: 'modulo-2',
    moduleNumber: 2,
    category: 'Estudio de Títulos CBR',
    question: '¿Por qué el estudio de títulos en Chile exige una revisión hacia atrás de 10 años (Título de 10 años)?',
    answer: 'Porque 10 años es el plazo legal máximo para que opere la Prescripción Adquisitiva Extraordinaria (Art. 2510 CC), la cual sanea de pleno derecho cualquier vicio de nulidad absoluta, omisión de herederos, errores registrales o defectos de tradición ocurridos con anterioridad a esa década.',
    keyConcept: '10 años es el plazo de prescripción extraordinaria que purga todo vicio anterior',
    articleOrLaw: 'Arts. 2510 y 2511 Código Civil',
    difficulty: 'Avanzado'
  },
  {
    id: 'fc-m3-6',
    moduleId: 'modulo-3',
    moduleNumber: 3,
    category: 'Métodos de Tasación',
    question: '¿Qué es el Método Residual de Tasación de Suelo Urbano y qué es la "Incidencia del Terreno"?',
    answer: '• Método Residual: Calcula el valor del terreno como la diferencia entre los ingresos totales por ventas del edificio proyectado y la suma de los costos directos de construcción, gastos financieros y utilidad del desarrollador.\n• Incidencia del Suelo: Es el porcentaje o valor en UF/m² que representa el costo de la tierra respecto al total de ventas proyectadas (habitualmente 15% a 25% en Chile).',
    keyConcept: 'Valor Suelo = Ventas Totales - Costos Construcción - Gastos - Margen Inmobiliario (Incidencia 15-25%)',
    articleOrLaw: 'Principios de Tasación Urbana y Manual de Tasaciones MINVU',
    difficulty: 'Avanzado'
  },
  {
    id: 'fc-m3-7',
    moduleId: 'modulo-3',
    moduleNumber: 3,
    category: 'Normativa Urbanística',
    question: '¿Cuál es la diferencia entre Coeficiente de Constructibilidad y Coeficiente de Ocupación de Suelo en el CIP?',
    answer: '• Coeficiente de Constructibilidad: Factor que multiplicado por la superficie del terreno indica los metros cuadrados máximos totales que se pueden edificar en todos los pisos.\n• Coeficiente de Ocupación de Suelo: Porcentaje del terreno que puede ser cubierto por la edificación en su primer piso o planta baja.',
    keyConcept: 'Constructibilidad = Total m² construibles; Ocupación = Huella máxima en primer piso',
    articleOrLaw: 'Art. 1.1.2 y 2.1.20 OGUC (Ordenanza General de Urbanismo y Construcciones)',
    difficulty: 'Intermedio'
  },
  {
    id: 'fc-m4-6',
    moduleId: 'modulo-4',
    moduleNumber: 4,
    category: 'Tributación Inmobiliaria',
    question: '¿Cómo opera la franquicia tributaria de las 8.000 UF en la ganancia de capital por venta de propiedades (Art. 17 N°8 LIR)?',
    answer: 'Toda persona natural con residencia en Chile tiene un fondo acumulativo vitalicio de 8.000 UF de utilidad neta en venta de bienes raíces libre de Impuesto a la Renta. Si la ganancia acumulada supera ese monto, el contribuyente tributa con tasa única sustitutiva del 10% o en su Global Complementario.',
    keyConcept: '8.000 UF de utilidad neta libre de impuestos de por vida por RUT persona natural',
    articleOrLaw: 'Art. 17 N° 8 Ley sobre Impuesto a la Renta (LIR) y Circular 44 SII',
    difficulty: 'Avanzado'
  },
  {
    id: 'fc-m4-7',
    moduleId: 'modulo-4',
    moduleNumber: 4,
    category: 'Beneficios DFL-2',
    question: '¿Cuáles son las 3 características y restricciones principales de una vivienda bajo el régimen DFL N° 2 de 1959?',
    answer: '1. Metraje Máximo: Hasta 140 m² útiles de edificación habitacional.\n2. Límite de Beneficio: La exención tributaria de arriendo rige para un máximo de 2 viviendas por persona natural.\n3. Beneficios: 50% de rebaja en contribuciones territoriales por plazos de 10 a 20 años y 50% de descuento en aranceles notariales y del CBR.',
    keyConcept: 'Hasta 140 m² útiles + Máximo 2 viviendas por persona + Rebaja 50% en contribuciones y aranceles',
    articleOrLaw: 'Decreto con Fuerza de Ley N° 2 de 1959 y Ley N° 20.455',
    difficulty: 'Intermedio'
  },
  {
    id: 'fc-m5-5',
    moduleId: 'modulo-5',
    moduleNumber: 5,
    category: 'Canje Inmobiliario',
    question: '¿Qué es el Acuerdo de Canje Inmobiliario y cuál es su protocolo de honorarios profesional?',
    answer: 'Es el convenio formal donde un Corredor Captador (representante del dueño) y un Corredor Colocador (representante del comprador) se asocian para cerrar la operación. El estándar chileno divide la comisión total en un 50% para el captador y 50% para el colocador, prohibiendo estrictamente que el colocador contacte directamente al dueño.',
    keyConcept: 'Reparto 50/50 de honorarios entre Captador y Colocador con reserva de exclusividad',
    articleOrLaw: 'Reglamento de Canje Inmobiliario y Código de Ética Gremios ACOP/COPROCH',
    difficulty: 'Intermedio'
  },
  {
    id: 'fc-m6-6',
    moduleId: 'modulo-6',
    moduleNumber: 6,
    category: 'Liquidación de Arriendo',
    question: '¿Qué distingue el "deterioro por uso legítimo" del "daño imputable" en la restitución del mes de garantía (Art. 1947 CC)?',
    answer: '• Uso Legítimo: El desgaste natural producto del tiempo y el uso normal (ej. pintura decolorada tras años, desgaste normal de alfombras) es de cargo del arrendador y no se puede descontar de la garantía.\n• Daño Imputable: Roturas, vidrios quebrados, puertas perforadas o manchas de humedad no informadas son responsabilidad del arrendatario y se descuentan con cotizaciones y facturas.',
    keyConcept: 'Desgaste natural por tiempo = cargo del dueño; Daño directo o negligencia = cargo de la garantía',
    articleOrLaw: 'Art. 1947 Código Civil',
    difficulty: 'Intermedio'
  },
  {
    id: 'fc-m7-5',
    moduleId: 'modulo-7',
    moduleNumber: 7,
    category: 'Compliance UAF',
    question: '¿Qué obligaciones legales tienen los corredores de propiedades ante la Unidad de Análisis Financiero (UAF / Ley 19.913)?',
    answer: '1. Registrarse como Sujeto Obligado ante la UAF y designar Oficial de Cumplimiento.\n2. Emitir el Reporte de Operaciones en Efectivo (ROE) por pagos en efectivo superiores a 450 UF.\n3. Emitir el Reporte de Operaciones Sospechosas (ROS) ante conductas inusuales sin justificación económica.\n4. Realizar la debida diligencia de conocimiento del cliente (KYC) y archivar antecedentes por 5 años.',
    keyConcept: 'Registro UAF + Reporte ROE (+450 UF) + Reporte ROS + Debida Diligencia KYC por 5 años',
    articleOrLaw: 'Ley N° 19.913 y Circulares UAF para el Sector Inmobiliario',
    difficulty: 'Avanzado'
  }
];


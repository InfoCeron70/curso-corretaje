import { QuizQuestion, GlossaryTerm } from '../types';

export const FINAL_EXAM_QUESTIONS: QuizQuestion[] = [
  {
    id: 'fe-1',
    question: '¿Qué documento del Conservador de Bienes Raíces acredita que el vendedor no tiene hipotecas, embargos ni prohibiciones de enajenar sobre el inmueble?',
    options: [
      'Certificado de Número Municipal',
      'Certificado de Hipotecas, Gravámenes, Interdicciones y Prohibiciones (GP de 30 años)',
      'Certificado de Avalúo Fiscal del SII',
      'Certificado de Copropiedad Inmobiliaria'
    ],
    correctIndex: 1,
    explanation: 'El Certificado GP de 30 años emitido por el CBR es el documento maestro que certifica que el inmueble está libre de gravámenes, litigios, hipotecas o embargos judiciales.'
  },
  {
    id: 'fe-2',
    question: 'En una operación de compraventa residencial, ¿cuál es el porcentaje de honorarios estándar cobrado por el corredor en el mercado?',
    options: [
      '10% al comprador únicamente',
      '2% + IVA al vendedor y 2% + IVA al comprador (4% + IVA total sobre el precio final)',
      '1 mes de arriendo al comprador',
      'No se puede cobrar comisión por ley'
    ],
    correctIndex: 1,
    explanation: 'El estándar profesional en compraventas es del 2% + IVA por cada parte interviniente (vendedor y comprador), formalizado mediante contrato de corretaje y orden de visita.'
  },
  {
    id: 'fe-3',
    question: 'Si un vendedor está casado bajo el régimen de Sociedad Conyugal y la propiedad fue adquirida durante el matrimonio a título oneroso, ¿quién debe firmar la escritura de compraventa?',
    options: [
      'Solo el marido sin necesidad de avisarle a nadie',
      'Solo la mujer con autorización del banco',
      'Ambos cónyuges obligatoriamente (el marido como administrador y la mujer prestando su autorización expresa según el Art. 1749 del Código Civil)',
      'Cualquier pariente mayor de edad'
    ],
    correctIndex: 2,
    explanation: 'En sociedad conyugal, para enajenar o gravar bienes raíces sociales se requiere imperativamente la autorización expresa o comparecencia de la mujer casada.'
  },
  {
    id: 'fe-4',
    question: '¿Cuál es la diferencia fundamental entre Arras Confirmatorias y Arras Penitenciales en una Promesa de Compraventa?',
    options: [
      'Las confirmatorias son en dólares y las penitenciales en pesos.',
      'Las confirmatorias constituyen parte del precio y ratifican el contrato (sin derecho a retractarse); las penitenciales permiten arrepentirse perdiendo las arras o devolviéndolas dobladas.',
      'Las arras penitenciales solo se pagan en notaría después de 5 años.',
      'No existe ninguna diferencia en la práctica jurídica.'
    ],
    correctIndex: 1,
    explanation: 'Las arras confirmatorias ratifican el negocio y no dan derecho a desistirse; las penitenciales otorgan a las partes la facultad legal de retractarse asumiendo la pérdida o restitución duplicada de las mismas.'
  },
  {
    id: 'fe-5',
    question: '¿Por cuántos años hacia atrás es imperativo realizar el Estudio de Títulos de una propiedad inmobiliaria?',
    options: [
      '1 año',
      '3 años',
      'Al menos 10 años (plazo de prescripción adquisitiva extraordinaria del Código Civil)',
      '50 años siempre'
    ],
    correctIndex: 2,
    explanation: 'Se revisa la cadena de dominio por 10 años consecutivos porque es el plazo máximo contemplado para consolidar el dominio y sanear vicios o nulidades anteriores por prescripción extraordinaria.'
  },
  {
    id: 'fe-6',
    question: '¿Por qué se aconseja incluir la Cláusula de Condición Resolutoria referida al Crédito Hipotecario en la Promesa de Compraventa?',
    options: [
      'Para obligar al banco a bajar la tasa de interés.',
      'Para que si el banco del comprador rechaza el financiamiento por causas no imputables a su dolo o culpa, la promesa se rescilie sin cobro de multas ni pérdida de arras.',
      'Para que el vendedor se quede con el 100% de la propiedad sin devolver nada.',
      'Para evitar que el tasador visite la casa.'
    ],
    correctIndex: 1,
    explanation: 'Esta cláusula protege al comprador y la fluidez del negocio: si una entidad bancaria rechaza la operación por factores ajenos al comprador, las partes quedan liberadas sin sanción.'
  },
  {
    id: 'fe-7',
    question: '¿Cuál es el beneficio de formalizar la orden de venta bajo modalidad de EXCLUSIVIDAD con el propietario?',
    options: [
      'Permite al corredor no trabajar y esperar a que lleguen clientes.',
      'Otorga control de precio e imagen, incentiva la inversión en marketing profesional pagado, garantiza un filtro de seguridad y permite compartir en canje con toda la red inmobiliaria.',
      'Prohíbe que los bancos financien la propiedad.',
      'Obliga al comprador a pagar el triple de comisión.'
    ],
    correctIndex: 1,
    explanation: 'La exclusiva profesionaliza la comercialización, evita anuncios duplicados con precios contradictorios y permite al corredor invertir presupuesto real en difusión.'
  },
  {
    id: 'fe-8',
    question: 'En la redacción de fichas inmobiliarias mediante la técnica AIDA, ¿qué significan sus siglas?',
    options: [
      'Avalúo, Impuesto, Dominio, Arriendo',
      'Atención, Interés, Deseo, Acción',
      'Arras, Inscripción, Deuda, Abogado',
      'Administración, Inmueble, Dinero, Agente'
    ],
    correctIndex: 1,
    explanation: 'AIDA: Captar Atención (titular gancho), despertar Interés (características únicas), generar Deseo (storytelling de estilo de vida) y llamar a la Acción (CTA de visita o WhatsApp).'
  },
  {
    id: 'fe-9',
    question: '¿Qué altura y ángulo de cámara es el estándar técnico para fotografía de interiores de bienes raíces?',
    options: [
      'A 50 cm del suelo con lente ojo de pez curvo.',
      'A 1.20m - 1.40m de altura (altura del pecho) manteniendo las líneas verticales perfectamente paralelas y disparando desde las esquinas.',
      'A ras de techo mirando en picada hacia abajo.',
      'Con celular en vertical y flash directo.'
    ],
    correctIndex: 1,
    explanation: 'Mantener la cámara a 1.20-1.40m con nivel de burbuja asegura que las paredes no parezcan inclinadas ni el techo aplastado, transmitiendo orden y amplitud natural.'
  },
  {
    id: 'fe-10',
    question: '¿Qué es el "Home Staging" y cuál es su objetivo comercial?',
    options: [
      'Construir un segundo piso en la propiedad antes de vender.',
      'Despersonalizar, ordenar, iluminar y decorar estratégicamente el inmueble para que el mayor número de compradores se visualice viviendo allí.',
      'Pintar toda la casa de negro para ahorrar luz.',
      'Vender la propiedad con todos los habitantes adentro.'
    ],
    correctIndex: 1,
    explanation: 'El Home Staging retira objetos personales íntimos, maximiza la iluminación y optimiza la disposición del mobiliario para crear un ambiente neutro y acogedor que acelera la venta.'
  },
  {
    id: 'fe-11',
    question: 'En un contrato de arrendamiento, ¿por qué es indispensable que el aval firme como "Codeudor Solidario"?',
    options: [
      'Porque solo así puede pagar con tarjeta de crédito.',
      'Porque renuncia al beneficio de excusión, permitiendo al arrendador exigirle el pago del 100% de las rentas y perjuicios de inmediato sin necesidad de demandar primero al arrendatario.',
      'Porque queda obligado a vivir en el departamento.',
      'Porque el Conservador lo exige para inscribir el contrato.'
    ],
    correctIndex: 1,
    explanation: 'La solidaridad pasiva elimina el beneficio de excusión y faculta al acreedor a dirigir la acción de cobro o demanda directamente contra el codeudor solvente.'
  },
  {
    id: 'fe-12',
    question: '¿Cuál es el mecanismo más seguro para garantizar el cobro de la comisión de corretaje el día del cierre notarial?',
    options: [
      'Esperar que el comprador haga una transferencia 3 meses después de mudarse.',
      'Dejar Vales Vista nominativos a nombre del corredor en custodia notarial bajo Instrucciones Notariales vinculadas a la inscripción en el Conservador.',
      'Pedir dinero en efectivo en una bolsa durante la visita.',
      'Hacer que el notario firme como aval del corredor.'
    ],
    correctIndex: 1,
    explanation: 'Las instrucciones notariales con vale vista en custodia aseguran que cuando el Conservador inscriba el dominio a nombre del comprador, el notario libere automáticamente los honorarios al corredor.'
  },
  {
    id: 'fe-13',
    question: '¿Qué es el ACM (Análisis Comparativo de Mercado) y en qué datos debe sustentarse?',
    options: [
      'Un cálculo basado en lo que el dueño quiere ganar para comprarse otra casa.',
      'Un estudio técnico fundamentado en propiedades similares en oferta activa y en transacciones efectivamente cerradas en el sector en los últimos 3 a 6 meses.',
      'El avalúo fiscal que publica el Servicio de Impuestos Internos.',
      'Una encuesta a los vecinos del pasaje.'
    ],
    correctIndex: 1,
    explanation: 'El ACM cruza la oferta competidora actual con los precios reales de cierre del sector para determinar el rango de precio competitivo de salida.'
  },
  {
    id: 'fe-14',
    question: 'Si una vivienda tiene 70 m² por escritura pero 140 m² construidos con ampliaciones no recepcionadas por la Dirección de Obras Municipales (DOM), ¿qué problema surgirá con el crédito bancario del comprador?',
    options: [
      'El banco le prestará el doble de dinero inmediatamente.',
      'El tasador del banco tasará únicamente los metros cuadrados formalmente regularizados con recepción final, pudiendo generar un déficit de financiamiento.',
      'La municipalidad demolerá la casa en 24 horas.',
      'No afecta en nada a los bancos.'
    ],
    correctIndex: 1,
    explanation: 'Los tasadores bancarios solo reconocen la superficie con Recepción Definitiva Municipal. Los metros sin regularizar no entran en la garantía hipotecaria.'
  },
  {
    id: 'fe-15',
    question: '¿Qué es la "Orden de Visita" y cuál es su relevancia jurídica para el corredor?',
    options: [
      'Un folleto publicitario con fotos de la propiedad.',
      'Un documento firmado por el interesado que acredita que conoció el inmueble a través de la gestión del corredor, reconociendo el pago de honorarios y prohibiendo la elusión directa con el dueño.',
      'El comprobante de pago de la cuenta de luz.',
      'La autorización de la municipalidad para circular por la calle.'
    ],
    correctIndex: 1,
    explanation: 'La orden de visita es la prueba fehaciente en tribunales de que el corredor generó el nexo causal entre el comprador y el inmueble, protegiendo su derecho a cobro de honorarios.'
  }
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: 'ACM (Análisis Comparativo de Mercado)',
    category: 'Captación',
    definition: 'Metodología de tasación comercial que evalúa propiedades comparables en venta y transacciones reales recientes en el mismo cuadrante geográfico.',
    practicalExample: 'Presentar un ACM con 3 departamentos vendidos en los últimos 90 días para justificar un valor de 5.200 UF ante un propietario que pedía 6.000 UF.'
  },
  {
    term: 'Arras',
    category: 'Legal',
    definition: 'Suma de dinero o cosa mueble que una parte entrega a otra como señal de confirmación de un contrato (arras confirmatorias) o como garantía con derecho a retractación (arras penitenciales).',
    practicalExample: 'El comprador entrega el 10% del valor en la Promesa de Compraventa a título de arras confirmatorias.'
  },
  {
    term: 'Conservador de Bienes Raíces (CBR)',
    category: 'Legal',
    definition: 'Ministro de fe y oficina pública encargada de llevar los registros de propiedad, hipotecas, gravámenes, interdicciones y prohibiciones del territorio jurisdiccional.',
    practicalExample: 'Inscribir la escritura de compraventa en el Registro de Propiedad del CBR para perfeccionar la transferencia del dominio.'
  },
  {
    term: 'Certificado de GP (Hipotecas y Gravámenes)',
    category: 'Legal',
    definition: 'Certificado que acredita si un bien raíz posee hipotecas, embargos judiciales, litigios o prohibiciones de celebrar actos y contratos en los últimos 30 años.',
    practicalExample: 'Solicitar el GP antes de firmar cualquier promesa para asegurar que el inmueble no tenga un embargo de un acreedor.'
  },
  {
    term: 'Cap Rate (Tasa de Capitalización)',
    category: 'Financiero',
    definition: 'Métrica financiera que mide el rendimiento porcentual anual generado por una propiedad en arriendo respecto a su valor de adquisición: (Ingreso Operacional Neto Anual / Valor Propiedad) x 100.',
    practicalExample: 'Un departamento que renta $6.000.000 netos al año y cuesta $100.000.000 tiene un Cap Rate del 6.0% anual.'
  },
  {
    term: 'Recepción Definitiva (DOM)',
    category: 'Legal',
    definition: 'Certificado oficial emitido por la Dirección de Obras Municipales que acredita que una construcción fue ejecutada conforme a los planos aprobados y normas urbanísticas.',
    practicalExample: 'Verificar la recepción final para garantizar que el banco apruebe el crédito hipotecario del comprador.'
  },
  {
    term: 'Instrucciones Notariales',
    category: 'Legal',
    definition: 'Mandato irrevocable conferido al Notario Público para que custodie instrumentos de pago (vales vista, cheques) y los entregue a los beneficiarios solo cuando se cumplan condiciones copulativas (inscripción en CBR).',
    practicalExample: 'Dejar el vale vista con la comisión del corredor en custodia del notario hasta que la propiedad quede inscrita a nombre del comprador.'
  },
  {
    term: 'Farming Geográfico',
    category: 'Captación',
    definition: 'Estrategia de prospección sistemática donde el corredor se especializa intensivamente en un barrio o conjunto de condominios específico para captar todas las propiedades de la zona.',
    practicalExample: 'Enviar boletines inmobiliarios mensuales con precios y ventas del sector a 800 casas de un mismo condominio.'
  },
  {
    term: 'Home Staging',
    category: 'Marketing',
    definition: 'Técnica de marketing inmobiliario enfocada en preparar visualmente una propiedad para la venta mediante despersonalización, optimización de iluminación, neutralidad cromática y orden estético.',
    practicalExample: 'Reemplazar cuadros personales y despejar mesones de cocina antes de la sesión fotográfica profesional.'
  },
  {
    term: 'Canje Inmobiliario (Cobroking)',
    category: 'Marketing',
    definition: 'Alianza entre dos corredores donde el que tiene la captación exclusiva comparte el 50% de la comisión total con el corredor que aporta al comprador calificado.',
    practicalExample: 'Un corredor capta al 2% y comparte 1% con el colega que trajo al cliente comprador, cerrando la venta en la mitad del tiempo.'
  }
];

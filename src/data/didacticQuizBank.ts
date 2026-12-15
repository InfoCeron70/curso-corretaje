import { PdfGeneratedQuizQuestion } from '../types';

export interface ModuleDidacticBank {
  moduleId: string;
  moduleName: string;
  questions: PdfGeneratedQuizQuestion[];
}

export const DIDACTIC_QUIZ_BANK: Record<string, PdfGeneratedQuizQuestion[]> = {
  'modulo-1': [
    {
      id: 'm1-q1',
      question: 'Bajo la normativa tributaria del Servicio de Impuestos Internos (SII) de Chile, ¿cuál es la formalidad correcta para un corredor persona natural que inicia actividades profesionales de corretaje?',
      options: [
        'Segunda Categoría bajo el Código de Actividad 682000 emitiendo Boletas de Honorarios electrónicas con retención legal progresiva.',
        'Tercera Categoría emitiendo facturas exentas sin pago de patente municipal.',
        'No requiere inicio de actividades si realiza menos de 3 cierres de negocios al año.',
        'Cuarta Categoría con declaración jurada simple ante Notario Público.'
      ],
      correctIndex: 0,
      didacticAnswer: 'El corredor persona natural debe iniciar actividades en Segunda Categoría (Código SII 682000: Actividades inmobiliarias a cambio de retribución), emitiendo Boletas de Honorarios con la retención legal que establece la Ley de la Renta.',
      explanation: 'En Chile no existe una colegiatura obligatoria para ejercer el corretaje, pero sí una exigencia tributaria formal. La persona natural debe registrarse en Segunda Categoría en el SII (código 682000) y pagar su Patente Municipal en la comuna donde fije su domicilio. Si opera como empresa (SpA, EIRL o Ltda.), debe operar en Primera Categoría (código 511030) emitiendo Facturas afectas a IVA.',
      legalBasis: 'Ley sobre Impuesto a la Renta Art. 42 N° 2 / Código Tributario / Ley de Rentas Municipales',
      sourceManualRef: 'Módulo 1: Lección 1.1 - Formalidades Legales y Tributarias',
      practicalTip: 'Abre siempre una cuenta bancaria exclusiva para el corretaje, separando tus finanzas familiares de los cobros de honorarios y gastos notariales de clientes.',
      difficulty: 'Básico'
    },
    {
      id: 'm1-q2',
      question: '¿Cuál es la tasa de comisión estándar y legalmente reconocida en el mercado chileno para una operación de compraventa de inmuebles?',
      options: [
        '2% + IVA pagado por el vendedor y 2% + IVA pagado por el comprador (total 4% + IVA de la operación).',
        '10% fijo descontado únicamente del precio pagado por el comprador.',
        '5% bruto exento de impuestos pagado en efectivo el día de la primera visita.',
        '1 UF por cada metro cuadrado útil construido según la Dirección de Obras Municipales.'
      ],
      correctIndex: 0,
      didacticAnswer: 'La costumbre mercantil consolidada en Chile fija la comisión en un 2% más IVA por la parte vendedora y un 2% más IVA por la parte compradora, sumando un 4% más IVA sobre el precio final de venta.',
      explanation: 'El corretaje es un mandato mercantil remunerado. El porcentaje de costumbre es 2% neto para cada parte (+ 19% de IVA si se emite factura, o la retención de honorarios si es boleta de 2ª categoría). Este porcentaje debe estar expresamente pactado en la Orden de Venta y en la Orden de Visita para tener mérito ejecutivo de cobro.',
      legalBasis: 'Código de Comercio Arts. 233 y 241 / DL 825 sobre Impuesto a las Ventas y Servicios',
      sourceManualRef: 'Módulo 1: Lección 1.1 y 1.2 - Honorarios y Flujo Operativo',
      practicalTip: 'Nunca inicies la gestión comercial de un inmueble sin tener la Orden de Venta firmada con la cláusula expresa del 2% + IVA. Los acuerdos de palabra no son prueba suficiente en tribunales.',
      difficulty: 'Básico'
    },
    {
      id: 'm1-q3',
      question: 'En el flujo secuencial de compraventa en 7 pasos, ¿cuál es el momento jurídico idóneo para efectuar la entrega material de las llaves al comprador?',
      options: [
        'Únicamente una vez que la propiedad se encuentra legalmente inscrita a nombre del comprador en el Conservador de Bienes Raíces (CBR) y los fondos del precio han sido liberados.',
        'El mismo día en que se firma la Promesa de Compraventa en la Notaría.',
        'Cuando el comprador recibe la carta de pre-aprobación del crédito hipotecario por parte del banco.',
        'El día en que el tasador visita el inmueble para tomar las fotografías periciales.'
      ],
      correctIndex: 0,
      didacticAnswer: 'La entrega de llaves solo debe realizarse tras la inscripción definitiva del dominio en el CBR a favor del comprador y la liquidación y pago del precio de venta al vendedor.',
      explanation: 'En Chile, la transferencia de dominio de un inmueble no opera por la firma de la escritura, sino por la inscripción en el Registro de Propiedad del Conservador de Bienes Raíces (modo de adquirir: tradición, Art. 686 Código Civil). Si se entregan las llaves antes y la inscripción es rechazada o reparada por el CBR, el comprador queda en posesión material sin ser dueño, generándose un grave conflicto legal.',
      legalBasis: 'Código Civil Chileno Arts. 686, 724 y 1801',
      sourceManualRef: 'Módulo 1: Lección 1.2 - Flujo Secuencial de la Compraventa',
      practicalTip: 'Firma siempre un Acta de Entrega Material con inventario fotográfico del estado del inmueble, lecturas de medidores de agua, luz y gas, y comprobantes de cuentas al día.',
      difficulty: 'Intermedio'
    },
    {
      id: 'm1-q4',
      question: '¿Qué función cumple la Orden de Visita firmada por el potencial comprador antes de conocer la propiedad?',
      options: [
        'Acredita la intermediación del corredor, reconoce los honorarios pactados (2% + IVA) y protege la comisión impidiendo que el comprador contacte al vendedor a espaldas del corredor.',
        'Transfiere el dominio provisional de la propiedad por 48 horas al visitante.',
        'Exime al vendedor del pago de contribuciones de bienes raíces en la Tesorería General.',
        'Otorga un crédito hipotecario automático garantizado por el Estado de Chile.'
      ],
      correctIndex: 0,
      didacticAnswer: 'La Orden de Visita es el instrumento probatorio que certifica que el cliente conoció la propiedad a través de la gestión del corredor, obligándolo contractualmente a pagar sus honorarios y prohibiéndole negociar directamente con el dueño.',
      explanation: 'La Orden de Visita es una de las herramientas de defensa legal más importantes del corredor de propiedades. Contiene individualización completa del cliente (RUT, nombre, domicilio), fecha, dirección del inmueble y una cláusula penal que sanciona el cierre directo entre las partes sin la intervención del intermediario.',
      legalBasis: 'Código de Comercio Art. 241 / Código Civil Art. 1545 (Ley del Contrato)',
      sourceManualRef: 'Módulo 1: Lección 1.3 - Documentación y Carpetas Legales',
      practicalTip: 'Haz que el visitante firme la Orden de Visita antes de ingresar al inmueble. Si se niega a firmar, no le muestres la propiedad.',
      difficulty: 'Intermedio'
    },
    {
      id: 'm1-q5',
      question: '¿Cuáles son los 3 certificados básicos del Conservador de Bienes Raíces que deben conformar la carpeta legal inicial antes de publicar un inmueble?',
      options: [
        'Copia de Inscripción de Dominio con Vigencia, Certificado de Hipotecas y Gravámenes (GP) y Certificado de Interdicciones y Prohibiciones de Enajenar.',
        'Certificado de Nacimiento del dueño, Certificado de Antecedentes y Pase de Movilidad.',
        'Permiso de Circulación vehicular, Boleta de Garantía bancaria y Certificado de Título Universitario.',
        'Certificado de Residencia de la Junta de Vecinos y Liquidación de Sueldo.'
      ],
      correctIndex: 0,
      didacticAnswer: 'La carpeta legal básica exige: 1) Dominio con Vigencia, 2) Hipotecas y Gravámenes, y 3) Interdicciones y Prohibiciones de Enajenar (con una vigencia no mayor a 30 o 60 días).',
      explanation: 'Estos tres certificados del Conservador de Bienes Raíces (CBR) acreditan quién es el legítimo propietario actual (Dominio Vigente) y si el inmueble está afectado por hipotecas, servidumbres, usufructos, embargos judiciales o prohibiciones voluntarias o legales de vender.',
      legalBasis: 'Reglamento del Conservador de Bienes Raíces Arts. 31, 32 y 53',
      sourceManualRef: 'Módulo 1: Lección 1.4 - Conformación de la Carpeta Legal',
      practicalTip: 'Solicita estos certificados en el CBR online antes de invertir dinero en avisos o publicidad. Si la propiedad tiene un embargo o una medida precautoria, no se podrá firmar promesa válida.',
      difficulty: 'Básico'
    }
  ],
  'modulo-2': [
    {
      id: 'm2-q1',
      question: '¿Por qué en Chile el Estudio de Títulos inmobiliario debe abarcar un período mínimo de 10 años continuos de inscripciones en el Conservador de Bienes Raíces?',
      options: [
        'Porque en 10 años opera la prescripción adquisitiva extraordinaria del Código Civil (Art. 2510), que sanea cualquier vicio o defecto de títulos anteriores.',
        'Porque los Conservadores de Bienes Raíces destruyen los libros notariales cada década.',
        'Porque el Servicio de Impuestos Internos anula los RUTs de los propietarios cada diez años.',
        'Por una norma de la Dirección de Obras Municipales para calcular el permiso de edificación.'
      ],
      correctIndex: 0,
      didacticAnswer: 'El plazo de 10 años se fundamenta en la prescripción adquisitiva extraordinaria (Art. 2510 del Código Civil), que sanea de pleno derecho los posibles vicios de nulidad de enajenaciones anteriores.',
      explanation: 'En el derecho inmobiliario chileno, el plazo máximo de prescripción para consolidar el dominio indiscutible es de 10 años. Si durante 10 años sucesivos ha existido posesión inscrita y pacífica, cualquier nulidad o defecto previo queda jurídicamente saneado frente a terceros.',
      legalBasis: 'Código Civil Chileno Arts. 2510, 2511 y 2515',
      sourceManualRef: 'Módulo 2: Lección 2.1 - Estudio de Títulos y Due Diligence',
      practicalTip: 'Verifica que la cadena de títulos de los 10 años no tenga saltos de dominio y que en todas las escrituras comparezcan los cónyuges correspondientes si estaban casados en sociedad conyugal.',
      difficulty: 'Intermedio'
    },
    {
      id: 'm2-q2',
      question: 'En un contrato de Promesa de Compraventa de bien raíz, ¿cuál de los siguientes requisitos NO es exigido por el artículo 1554 del Código Civil para su validez?',
      options: [
        'Que se inscriba obligatoriamente en el Registro de Hipotecas del Conservador de Bienes Raíces.',
        'Que la promesa conste por escrito.',
        'Que el contrato prometido no sea de aquellos que las leyes declaran ineficaces.',
        'Que la promesa contenga un plazo o condición que fije la época de la celebración del contrato.'
      ],
      correctIndex: 0,
      didacticAnswer: 'La promesa de compraventa NO requiere ser inscrita en el Conservador de Bienes Raíces para ser válida entre las partes.',
      explanation: 'El Art. 1554 del Código Civil fija taxativamente 4 requisitos de la promesa: 1) Constancia por escrito, 2) Eficacia legal del contrato prometido, 3) Plazo o condición determinada que fije la época de celebración, y 4) Especificación completa del contrato prometido (precio, inmueble y condiciones). La inscripción en el CBR no es requisito de validez.',
      legalBasis: 'Código Civil Chileno Art. 1554',
      sourceManualRef: 'Módulo 2: Lección 2.2 - La Promesa de Compraventa y sus Requisitos',
      practicalTip: 'Firma siempre la promesa por Escritura Pública o privada con firmas autorizadas ante Notario, incluyendo cláusula penal e instrucciones notariales de resguardo.',
      difficulty: 'Avanzado'
    },
    {
      id: 'm2-q3',
      question: '¿Qué es la Cláusula Penal en una Promesa de Compraventa y cuál es su beneficio procesal práctico?',
      options: [
        'Es la avaluación anticipada y convencional de los perjuicios que una parte debe pagar a la otra si desiste o incumple injustificadamente el contrato, sin necesidad de probar daño en juicio.',
        'Es una pena de cárcel automática para quien no pague la comisión del corredor.',
        'Es el cobro de intereses bancarios que realiza la Tesorería de la República.',
        'Es una multa que aplica la Municipalidad por pintar la fachada sin permiso.'
      ],
      correctIndex: 0,
      didacticAnswer: 'La Cláusula Penal es una avaluación convencional y anticipada de perjuicios (Art. 1535 Código Civil), que permite cobrar el monto pactado (usualmente 10% del precio) sin tener que demostrar daños patrimoniales ante un tribunal.',
      explanation: 'Sin cláusula penal, si una parte se arrepiente, la parte afectada tendría que demandar en un juicio ordinario de lato conocimiento y probar los perjuicios exactos sufridos, lo que puede demorar años. Con la cláusula penal y la garantía en notaría, el cobro es expedito.',
      legalBasis: 'Código Civil Chileno Arts. 1535 a 1544',
      sourceManualRef: 'Módulo 2: Lección 2.3 - Cláusula Penal e Instrucciones Notariales',
      practicalTip: 'La garantía de la cláusula penal (cheque o vale vista por el 10% del precio) debe quedar bajo custodia del Notario Público con Instrucciones Notariales que señalen causales exactas de entrega o devolución.',
      difficulty: 'Intermedio'
    },
    {
      id: 'm2-q4',
      question: 'Si un propietario adquirió una propiedad estando casado bajo el régimen de Sociedad Conyugal, ¿qué comparecencia es indispensable para venderla válidamente?',
      options: [
        'La autorización expresa de la cónyuge mediante comparecencia en la escritura o poder notarial específico (Art. 1749 Código Civil).',
        'Únicamente la firma del marido, sin que la mujer tenga derecho a ser informada.',
        'La firma del presidente de la junta de vecinos del barrio.',
        'Un permiso emitido por la Cámara de Diputados de Chile.'
      ],
      correctIndex: 0,
      didacticAnswer: 'Es obligatoria la autorización expresa de la mujer (Art. 1749 Código Civil), ya sea compareciendo directamente en la escritura de promesa/compraventa o mediante mandato especial notarial.',
      explanation: 'Si el marido vende un bien raíz social o propio sin la autorización de la mujer, el acto adolece de nulidad relativa. La mujer o sus herederos pueden pedir la rescisión de la venta hasta 4 años después de disuelta la sociedad conyugal.',
      legalBasis: 'Código Civil Chileno Arts. 1749 y 1757',
      sourceManualRef: 'Módulo 2: Lección 2.4 - Regímenes Patrimoniales del Matrimonio',
      practicalTip: 'Revisa siempre el Certificado de Matrimonio actualizado con subinscripciones antes de redactar la promesa para confirmar si hay separación total de bienes o sociedad conyugal.',
      difficulty: 'Intermedio'
    },
    {
      id: 'm2-q5',
      question: '¿Qué documento municipal acredita que una propiedad cuenta con recepción final de obras y no tiene edificaciones clandestinas no regularizadas?',
      options: [
        'Certificado de Recepción Definitiva de Obras emitido por la Dirección de Obras Municipales (DOM).',
        'Permiso de Circulación vehicular del año en curso.',
        'Ficha de Protección Social de la Municipalidad.',
        'Certificado de Deuda de Aseo Domiciliario.'
      ],
      correctIndex: 0,
      didacticAnswer: 'El Certificado de Recepción Definitiva de Obras expedido por la Dirección de Obras Municipales (DOM) es el único documento legal que acredita que la construcción cumple con la Ley General de Urbanismo y Construcciones.',
      explanation: 'Si una casa tiene ampliaciones sin recepción municipal, los tasadores de los bancos castigarán el valor de tasación, el banco del comprador podría rechazar el crédito hipotecario o el comprador podría desistir por falta de regularización legal.',
      legalBasis: 'Ley General de Urbanismo y Construcciones (LGUC) Arts. 144 y 145',
      sourceManualRef: 'Módulo 2: Lección 2.5 - Documentación Municipal y DOM',
      practicalTip: 'Compara los metros cuadrados que aparecen en la Recepción Final de la DOM con los metros cuadrados que figuran en el Certificado de Avalúo Fiscal del SII y lo que ves en terreno.',
      difficulty: 'Básico'
    }
  ],
  'modulo-3': [
    {
      id: 'm3-q1',
      question: 'En el Análisis Comparativo de Mercado (ACM), ¿cuál es el motivo fundamental por el que no se debe utilizar el promedio directo de precios publicados en portales inmobiliarios?',
      options: [
        'Porque los precios de oferta en portales contienen un sobreprecio de expectativa emocional del vendedor (5% a 15% por sobre el valor real de cierre en notaría).',
        'Porque los portales web cobran comisiones ocultas al calcular el metro cuadrado.',
        'Porque el Conservador de Bienes Raíces prohíbe mirar avisos en internet.',
        'Porque los valores de internet están expresados exclusivamente en dólares australianos.'
      ],
      correctIndex: 0,
      didacticAnswer: 'Los precios de lista en portales inmobiliarios reflejan pretensiones de venta con margen de regateo, no valores reales de transacción. El corredor debe aplicar coeficientes de negociación (0.90 a 0.95) y homologación.',
      explanation: 'El valor de oferta es una hipótesis; el valor de cierre es una realidad jurídica. En el mercado chileno, la brecha de negociación promedio oscila entre el 5% y el 12%. El corredor debe buscar testigos reales y homologar m², antigüedad, orientación, piso y estado de conservación.',
      legalBasis: 'Normas Chilenas de Tasación Inmobiliaria (NCh 3658) / Práctica de Mercado',
      sourceManualRef: 'Módulo 3: Lección 3.1 - Métodos de Tasación y ACM',
      practicalTip: 'Revisa las inscripciones de transferencias reales en el Conservador de Bienes Raíces para conocer el precio exacto en que se escrituraron propiedades similares del mismo edificio o sector.',
      difficulty: 'Intermedio'
    },
    {
      id: 'm3-q2',
      question: 'Al tasar un departamento mediante homologación de atributos, ¿qué coeficiente se aplica habitualmente a las terrazas no cerradas en relación a los metros cuadrados útiles?',
      options: [
        'Un factor de ponderación de 0.50 (las terrazas se valoran habitualmente al 50% del valor del metro cuadrado útil interior).',
        'Un factor de 2.0 (se valoran al doble del metro cuadrado interior).',
        'Un factor de 0.0 (las terrazas no tienen valor económico en el mercado inmobiliario).',
        'Un valor fijo de 500 UF independiente del tamaño de la terraza.'
      ],
      correctIndex: 0,
      didacticAnswer: 'En la práctica de tasación chilena y bancaria, las superficies descubiertas o semicubiertas como terrazas y balcones se homologan comúnmente al 50% (factor 0.5) del metro cuadrado útil.',
      explanation: 'Para calcular los metros totales homogéneos: Superficie Homogénea = m² Útiles + (m² Terraza × 0.50). Si se calcularan al 100%, se sobreestimaría gravemente el valor del departamento, provocando rechazo de tasación bancaria.',
      legalBasis: 'Criterios de Homologación de Tasación Inmobiliaria / NCh 3658',
      sourceManualRef: 'Módulo 3: Lección 3.2 - Ponderación de Superficies y Coeficientes',
      practicalTip: 'Separa con absoluta claridad en tu informe de ACM: m² útiles interiores, m² de terraza y si incluye bodega o estacionamiento individualizado con rol propio.',
      difficulty: 'Intermedio'
    },
    {
      id: 'm3-q3',
      question: '¿Qué es el Certificado de Informaciones Previas (CIP) emitido por la Dirección de Obras Municipales y por qué es clave en la tasación de terrenos?',
      options: [
        'Es el documento que establece las normas urbanísticas aplicables al predio: uso de suelo, coeficientes de constructibilidad y ocupación de suelo, altura máxima y densidad.',
        'Es un certificado de antecedentes penales del propietario del terreno.',
        'Es la cuenta del agua potable emitida por la empresa sanitaria.',
        'Es el título de propiedad definitivo inscrito en el Conservador.'
      ],
      correctIndex: 0,
      didacticAnswer: 'El CIP define la cabida y potencial inmobiliario del predio: qué se puede construir, cuántos pisos de altura, cuánto metraje total (constructibilidad) y qué actividades comerciales o habitacionales se permiten.',
      explanation: 'El valor de un terreno no depende solo de sus metros cuadrados de superficie, sino de su capacidad edificatoria según el Plan Regulador Comunal (PRC). Dos terrenos iguales de 1.000 m² pueden tener valores radicalmente distintos si uno permite edificios de 15 pisos y el otro solo casas de 2 pisos.',
      legalBasis: 'Ley General de Urbanismo y Construcciones Art. 116 / OGUC Art. 1.4.4',
      sourceManualRef: 'Módulo 3: Lección 3.3 - Estudio de Cabida y CIP',
      practicalTip: 'Pide siempre el CIP antes de tasar un terreno o casa antigua con potencial inmobiliario para constructoras.',
      difficulty: 'Avanzado'
    },
    {
      id: 'm3-q4',
      question: '¿Qué diferencia existe entre el Avalúo Fiscal del Servicio de Impuestos Internos (SII) y el Valor Comercial de un inmueble?',
      options: [
        'El Avalúo Fiscal es una tasación masiva con fines tributarios (para calcular contribuciones) que suele ser inferior al Valor Comercial, que es el precio real que el mercado está dispuesto a pagar.',
        'El Avalúo Fiscal es siempre el doble del Valor Comercial por disposición del Banco Central.',
        'No existe diferencia, ambos valores son exactamente idénticos en todas las escrituras.',
        'El Avalúo Fiscal se fija en dólares y el Comercial exclusivamente en pesos sin UF.'
      ],
      correctIndex: 0,
      didacticAnswer: 'El Avalúo Fiscal es un valor administrativo fijado por el SII para el cálculo del Impuesto Territorial (contribuciones), mientras que el Valor Comercial es el precio de intercambio libre de mercado entre comprador y vendedor.',
      explanation: 'El Avalúo Fiscal se calcula con tablas genéricas del SII por zonas homogéneas y materialidad de construcción. Generalmente representa entre el 40% y el 70% del valor comercial real, por lo que nunca debe usarse como precio de venta.',
      legalBasis: 'Ley N° 17.235 sobre Impuesto Territorial',
      sourceManualRef: 'Módulo 3: Lección 3.4 - Avalúo Fiscal vs Valor Comercial',
      practicalTip: 'Explícale al cliente vendedor que las contribuciones se pagan sobre el avalúo fiscal, pero la venta se negocia en base al valor comercial real de mercado en UF.',
      difficulty: 'Básico'
    },
    {
      id: 'm3-q5',
      question: '¿Cuál de las siguientes orientaciones geográficas en la zona central de Chile suele tener mayor demanda y mejor valoración de mercado por luminosidad y eficiencia térmica?',
      options: [
        'Orientación Nororiente (sol de mañana en dormitorios y sol de mediodía en living/estar, sin sobrecalentamiento de tarde).',
        'Orientación Sur estricto (completamente sombría y fría durante todo el invierno).',
        'Orientación Poniente puro sin quiebrasoles (recibe todo el calor del verano de 14:00 a 19:00 hrs).',
        'Orientación Subterránea sin iluminación natural.'
      ],
      correctIndex: 0,
      didacticAnswer: 'La orientación Nororiente es la más apetecida en la zona centro y sur de Chile, ya que ofrece sol suave por las mañanas, excelente luminosidad invernal y evita el calor sofocante de la tarde estival.',
      explanation: 'En el hemisferio sur, el sol se desplaza por el norte. Las propiedades con frente norte y oriente maximizan el confort térmico, reducen el consumo de calefacción en invierno y aire acondicionado en verano. Suelen transarse con un premio del 3% al 7% respecto a las unidades sur o poniente.',
      legalBasis: 'Estándares de Confort Ambiental y Tasación Homologada',
      sourceManualRef: 'Módulo 3: Lección 3.5 - Atributos de Valor y Orientaciones',
      practicalTip: 'Muestra los departamentos con orientación Nororiente en la mañana para resaltar la luz natural y el agrado térmico.',
      difficulty: 'Básico'
    }
  ],
  'modulo-4': [
    {
      id: 'm4-q1',
      question: '¿Cuál es el porcentaje máximo habitual de financiamiento (LTV) que la banca chilena otorga mediante crédito hipotecario para una primera vivienda a personas naturales?',
      options: [
        'Hasta el 80% del valor de tasación comercial (o hasta el 90% en programas especiales o con subsidio/Fogaes), requiriendo un pie mínimo del 10% al 20%.',
        'El 100% más un 20% adicional de libre disposición para comprar automóviles.',
        'Máximo el 30% del valor de la propiedad, debiendo pagarse el 70% restante al contado.',
        'El 0%, ya que los bancos chilenos no pueden prestar dinero para compra de viviendas.'
      ],
      correctIndex: 0,
      didacticAnswer: 'La banca chilena financia habitualmente hasta el 80% del menor valor entre la tasación bancaria y el precio de compraventa, requiriendo que el comprador aporte al menos un 20% de pie.',
      explanation: 'Las regulaciones de la CMF (Comisión para el Mercado Financiero) exigen provisiones de riesgo más altas si se supera el 80% LTV (Loan-to-Value). Sin embargo, existen garantías estatales como el Fondo de Garantías Especiales (FOGAES) que permiten llegar hasta el 90% para primeras viviendas.',
      legalBasis: 'Normativa Bancaria CMF / Ley N° 21.543 (Fondo de Garantías Especiales FOGAES)',
      sourceManualRef: 'Módulo 4: Lección 4.1 - Créditos Hipotecarios y Sistema Financiero',
      practicalTip: 'Antes de firmar cualquier promesa, solicita la Carta de Aprobación Bancaria vigente del comprador. Una simple "pre-evaluación web" no garantiza el otorgamiento del crédito.',
      difficulty: 'Intermedio'
    },
    {
      id: 'm4-q2',
      question: '¿Qué relación cuota-ingreso máxima (carga financiera) exige generalmente la banca en Chile para calificar a un deudor hipotecario?',
      options: [
        'El dividendo mensual no debe superar entre el 25% y el 30% de los ingresos líquidos demostrables del solicitante o codeudores.',
        'El dividendo puede llegar hasta el 95% del sueldo bruto sin importar otras deudas.',
        'No existe límite de ingresos, solo se requiere tener cédula de identidad vigente.',
        'La cuota debe ser equivalente al 100% de la pensión de jubilación.'
      ],
      correctIndex: 0,
      didacticAnswer: 'La cuota mensual del dividendo no debe exceder del 25% al 30% de los ingresos líquidos mensuales demostrables, para asegurar la capacidad de pago sostenible del deudor.',
      explanation: 'Los departamentos de riesgo crediticio evalúan que la persona destine máximo un tercio de su renta a la vivienda. Si la persona gana $1.500.000 líquidos, su dividendo máximo tolerable será de unos $400.000 a $450.000 mensuales, siempre que no tenga otras deudas de consumo o tarjetas copadas.',
      legalBasis: 'Normas de Gestión de Riesgo Crediticio CMF',
      sourceManualRef: 'Módulo 4: Lección 4.2 - Calificación Financiera y Capacidad de Endeudamiento',
      practicalTip: 'Si el cliente comprador no califica por sí solo, asesóralo sobre la figura de complementar renta con su cónyuge, conviviente civil o familiar directo.',
      difficulty: 'Intermedio'
    },
    {
      id: 'm4-q3',
      question: '¿Cuáles son los 3 seguros obligatorios que exige la ley chilena al contratar un crédito hipotecario con una institución financiera?',
      options: [
        'Seguro de Desgravamen, Seguro de Incendio y Seguro de Sismo.',
        'Seguro Obligatorio SOAP vehicular, Seguro de Cesantía y Seguro de Vida con Ahorro.',
        'Seguro contra Robos de Computadores, Seguro Escolar y Seguro de Salud Fonasa.',
        'Seguro de Responsabilidad Notarial y Seguro de Cancelación de Viajes.'
      ],
      correctIndex: 0,
      didacticAnswer: 'Los seguros legalmente obligatorios asociados a un crédito hipotecario son el Seguro de Desgravamen (cubre el saldo de la deuda por fallecimiento del deudor) y el Seguro de Incendio (y adicionalmente Sismo).',
      explanation: 'El Seguro de Desgravamen extingue la deuda hipotecaria si el titular fallece, liberando a sus herederos. El Seguro de Incendio y Sismo resguarda la garantía real (el inmueble hipotecado). El cliente tiene derecho legal a cotizar y contratar estos seguros en forma externa si la póliza ofrece mejores condiciones que la del banco licitante.',
      legalBasis: 'Ley N° 20.552 / DFL N° 251 sobre Compañías de Seguros',
      sourceManualRef: 'Módulo 4: Lección 4.3 - Seguros Obligatorios y Licitación Hipotecaria',
      practicalTip: 'Recuérdale al comprador que el Seguro de Cesantía no es legalmente obligatorio, aunque los bancos suelen ofrecer tasas preferenciales si se incluye voluntariamente.',
      difficulty: 'Intermedio'
    },
    {
      id: 'm4-q4',
      question: '¿Qué es el subsidio habitacional DS1 del Ministerio de Vivienda y Urbanismo (MINVU) y cómo interactúa con la labor del corredor de propiedades?',
      options: [
        'Es un subsidio estatal para sectores medios que permite comprar viviendas nuevas o usadas de hasta 2.200 o 2.600 UF, complementándose con ahorro previo y crédito hipotecario.',
        'Es un crédito que entrega dinero en efectivo de libre disposición para viajar al extranjero.',
        'Es un decreto que exime al corredor de pagar impuestos por 5 años.',
        'Es un bono de arriendo exclusivo para oficinas comerciales.'
      ],
      correctIndex: 0,
      didacticAnswer: 'El DS1 es un subsidio para familias de clase media con capacidad de ahorro que permite adquirir una vivienda nueva o usada de hasta 2.200 o 2.600 UF (según tramo y zona geográfica), sumando subsidio + ahorro + crédito hipotecario.',
      explanation: 'El corredor debe conocer el DS1 (Tramos 1, 2 y 3) porque el subsidio se paga al vendedor a través del SERVIU mediante un Certificado de Subsidio endosado y liquidado una vez inscrita la propiedad en el CBR libre de gravámenes no autorizados.',
      legalBasis: 'Decreto Supremo N° 1 del MINVU (Reglamento del Sistema Integrado de Subsidio Habitacional)',
      sourceManualRef: 'Módulo 4: Lección 4.4 - Subsidios Habitacionales DS1 y DS19',
      practicalTip: 'Al operar con DS1 en propiedades usadas, asegúrate de que la vivienda no tenga ampliaciones irregulares, ya que el SERVIU envía inspectores a verificar la habitabilidad y recepción final antes de liberar el dinero.',
      difficulty: 'Avanzado'
    },
    {
      id: 'm4-q5',
      question: '¿Qué ocurre con el precio de una compraventa pactada en UF (Unidades de Fomento) durante los 90 días que transcurre el trámite notarial y conservatorio?',
      options: [
        'Se mantiene fijo en UF, por lo que el monto equivalente en pesos chilenos se reajusta automáticamente según la inflación oficial diaria calculada por el Banco Central.',
        'El precio baja a la mitad porque la propiedad sufre depreciación física.',
        'El precio se congela en pesos chilenos al valor del dólar del día de la promesa.',
        'El comprador puede descontar el 19% del IVA de la UF.'
      ],
      correctIndex: 0,
      didacticAnswer: 'Al pactarse en UF, el valor real de la propiedad se mantiene protegido contra la inflación, reajustándose diariamente en pesos conforme a la variación del IPC que publica el Banco Central.',
      explanation: 'En Chile, prácticamente el 99% de las operaciones inmobiliarias se pactan en Unidades de Fomento (UF) precisamente para evitar que la inflación perjudique al vendedor durante los 2 a 4 meses que dura el estudio de títulos, la firma de escrituras y la inscripción en el Conservador.',
      legalBasis: 'Decreto Supremo N° 40 de Hacienda de 1967 / Normativa Banco Central de Chile',
      sourceManualRef: 'Módulo 4: Lección 4.5 - La UF y Gestión Financiera Inmobiliaria',
      practicalTip: 'En las instrucciones notariales, estipula siempre que los vales vista de saldo de precio deben liquidarse al valor de la UF del día de la suscripción de la escritura o del cobro efectivo.',
      difficulty: 'Básico'
    }
  ],
  'modulo-5': [
    {
      id: 'm5-q1',
      question: '¿Cuál es la diferencia legal y operativa entre una Orden de Venta en "Exclusiva" y una Orden de Venta "Sin Exclusiva" (Simple)?',
      options: [
        'En la Exclusiva, el propietario se compromete a que solo ese corredor comercialice el inmueble y se garantiza el cobro de la comisión si la propiedad se vende en el plazo pactado, mientras que en la Simple compiten varios corredores y el propio dueño.',
        'En la Exclusiva, el corredor debe pagarle un sueldo fijo mensual al propietario mientras dure la venta.',
        'En la Simple, la comisión es del 50% y en la Exclusiva es del 0.5%.',
        'La ley chilena prohíbe las órdenes exclusivas por atentar contra la libre competencia.'
      ],
      correctIndex: 0,
      didacticAnswer: 'La Orden de Venta en Exclusiva otorga el mandato único de comercialización a un corredor por un plazo definido (ej: 90 a 120 días), protegiendo la inversión en publicidad y asegurando honorarios aunque venda un tercero durante dicho plazo.',
      explanation: 'Las órdenes sin exclusiva suelen devaluar la propiedad: aparece con distintos precios y fotos de mala calidad en los portales por varios corredores, generando desconfianza en los compradores. Con la exclusiva, el corredor invierte en fotografía pro, tours virtuales y destina presupuesto de marketing prioritario.',
      legalBasis: 'Código de Comercio Arts. 233 a 250 (Del Mandato Comercial)',
      sourceManualRef: 'Módulo 5: Lección 5.1 - Tipos de Mandato de Captación Inmobiliaria',
      practicalTip: 'Para lograr la exclusiva, preséntale al propietario un Plan de Marketing Personalizado con fechas de publicación, inversión en destacados y reportes semanales de métricas de visitas.',
      difficulty: 'Intermedio'
    },
    {
      id: 'm5-q2',
      question: 'En la redacción de un aviso inmobiliario en portales web, ¿cuál de las siguientes prácticas vulnera la Ley del Consumidor (Ley 19.496) sobre publicidad engañosa?',
      options: [
        'Publicar metros cuadrados útiles inferiores o inventar dormitorios y estacionamientos que no existen en los planos aprobados por la DOM.',
        'Indicar la orientación del departamento y el piso en el que se ubica.',
        'Publicar el valor de los gastos comunes informados por la administración del edificio.',
        'Detallar la cercanía a estaciones de Metro y colegios del sector.'
      ],
      correctIndex: 0,
      didacticAnswer: 'Falsear los metros cuadrados, omitir gravámenes o publicitar estacionamientos/bodegas inexistentes constituye infracción a la Ley del Consumidor por publicidad engañosa e induce a error al comprador.',
      explanation: 'El corredor profesional es responsable de la veracidad de la información que comunica. Indicar "120 m²" cuando la recepción municipal solo registra 80 m² útiles genera responsabilidades civiles e infraccionales ante el SERNAC y tribunales.',
      legalBasis: 'Ley N° 19.496 sobre Protección de los Derechos de los Consumidores Arts. 28 y 33',
      sourceManualRef: 'Módulo 5: Lección 5.2 - Marketing Ético y Responsabilidad Publicitaria',
      practicalTip: 'Verifica siempre la superficie en el Certificado de Avalúo Fiscal del SII y en los planos de copropiedad antes de redactar el texto del aviso.',
      difficulty: 'Básico'
    },
    {
      id: 'm5-q3',
      question: '¿Qué es el "Canje Inmobiliario" entre corredores de propiedades y cómo se distribuyen habitualmente las comisiones?',
      options: [
        'Es una alianza en que un corredor aporta la propiedad captada (corredor captador) y otro aporta al comprador calificado (corredor colocador), repartiéndose el total de comisiones en un 50% para cada uno.',
        'Es el intercambio de escrituras de propiedades sin pago de dinero entre parientes.',
        'Es una rifa ilegal de departamentos organizada por redes sociales.',
        'Es un descuento tributario que otorga el Servicio de Impuestos Internos.'
      ],
      correctIndex: 0,
      didacticAnswer: 'El canje es la colaboración profesional entre dos corredores: el corredor del vendedor y el corredor del comprador comparten la operación y dividen los honorarios al 50% (o cada uno cobra a su respectivo cliente).',
      explanation: 'El canje multiplica por diez la velocidad de cierre de una venta. El corredor profesional moderno trabaja en red con asociaciones gremiales o plataformas colaborativas. Es obligatorio formalizar el Acuerdo de Canje por escrito antes de presentar al cliente.',
      legalBasis: 'Código de Comercio / Usos y Costumbres Mercantiles del Corretaje',
      sourceManualRef: 'Módulo 5: Lección 5.3 - Redes de Colaboración y Canje Inmobiliario',
      practicalTip: 'Firma siempre la Ficha de Canje con el colega antes de la visita, acordando explícitamente el porcentaje de participación y la confidencialidad de los datos del cliente.',
      difficulty: 'Intermedio'
    },
    {
      id: 'm5-q4',
      question: '¿Cuál es el horario más efectivo para realizar llamadas de prospección telefónica (Cold Calling) a propietarios que venden por su cuenta (Dueño Vende)?',
      options: [
        'De martes a jueves entre las 09:30 - 11:30 hrs y en la tarde de 16:30 - 18:30 hrs.',
        'Los domingos a las 06:00 de la mañana.',
        'Los viernes a las 23:00 hrs para aprovechar el fin de semana.',
        'Cualquier hora de la madrugada mientras el propietario duerme.'
      ],
      correctIndex: 0,
      didacticAnswer: 'Los estudios de prospección inmobiliaria en Chile demuestran que las mañanas de media semana (09:30 a 11:30) y las tardes (16:30 a 18:30) tienen las tasas más altas de contacto efectivo y receptividad.',
      explanation: 'Los lunes los propietarios están resolviendo urgencias laborales y los viernes por la tarde su mente está en el descanso de fin de semana. Llamar en horarios óptimos aumenta la probabilidad de agendar una reunión de captación presencial.',
      legalBasis: 'Buenas Prácticas Comerciales y Ley No Molestar del SERNAC',
      sourceManualRef: 'Módulo 5: Lección 5.4 - Técnicas de Prospección y Cold Calling',
      practicalTip: 'En la llamada inicial, no intentes vender la exclusiva de inmediato; tu único objetivo es vender la reunión presencial para entregarle una valorización gratuita de su inmueble.',
      difficulty: 'Básico'
    },
    {
      id: 'm5-q5',
      question: '¿Qué es el "Home Staging" y qué impacto cuantitativo tiene en el proceso de venta de una propiedad?',
      options: [
        'Es la técnica de despersonalización, orden, iluminación y decoración estética de la propiedad para hacerla atractiva a la mayor cantidad de compradores, reduciendo el tiempo de venta hasta en un 60%.',
        'Es la demolición completa de los muros de carga de un edificio.',
        'Es una demanda judicial contra los arrendatarios morosos.',
        'Es el pago de las deudas de contribuciones atrasadas en la Tesorería.'
      ],
      correctIndex: 0,
      didacticAnswer: 'El Home Staging consiste en preparar y ambientar el inmueble (despejar espacios, reparar detalles visibles, iluminar y neutralizar) para que el visitante se imagine viviendo allí desde el primer segundo.',
      explanation: 'Una propiedad sobrecargada de fotos familiares, desorden o pintura descuidada genera en el comprador una sensación de gasto y deterioro, provocando ofertas a la baja o rechazo. El Home Staging defiende el precio de salida al mercado.',
      legalBasis: 'Técnicas de Comercialización Inmobiliaria Internacional',
      sourceManualRef: 'Módulo 5: Lección 5.5 - Preparación del Inmueble y Presentación Visual',
      practicalTip: 'Antes de tomar fotos o recibir visitas, asesora al dueño para ventilar los ambientes, abrir todas las cortinas para maximizar luz y retirar objetos personales excesivos.',
      difficulty: 'Básico'
    }
  ],
  'modulo-6': [
    {
      id: 'm6-q1',
      question: 'Bajo la Ley N° 21.461 ("Devuélveme mi Casa"), ¿cuál es el plazo perentorio que tiene el arrendatario moroso notificado judicialmente para pagar lo adeudado o formular oposición antes de decretarse el lanzamiento inmediato?',
      options: [
        '10 días corridos fatales desde la notificación del requerimiento de pago.',
        '6 meses calendario con derecho a tres apelaciones sucesivas.',
        '90 días hábiles prorrogables por el tribunal.',
        '24 horas contadas desde el envío de un correo electrónico por el corredor.'
      ],
      correctIndex: 0,
      didacticAnswer: 'La Ley 21.461 establece un procedimiento monitorio donde el deudor tiene un plazo fatal de 10 días corridos para pagar la totalidad de las rentas y cuentas adeudadas o formular oposición legítima; si no lo hace, se decreta orden de desalojo.',
      explanation: 'La Ley "Devuélveme mi Casa" revolucionó los juicios de arrendamiento en Chile al incorporar el procedimiento monitorio. Si el arrendatario no paga ni se opone dentro de los 10 días, la resolución judicial adquiere fuerza de sentencia ejecutiva y el juez ordena el lanzamiento con auxilio de la fuerza pública.',
      legalBasis: 'Ley N° 21.461 que modifica la Ley N° 18.101 sobre Arrendamiento de Predios Urbanos Art. 18-A',
      sourceManualRef: 'Módulo 6: Lección 6.1 - Ley 21.461 Devuélveme mi Casa y Procedimiento Monitorio',
      practicalTip: 'Formaliza siempre los contratos de arriendo ante Notario Público con cláusula de renuncia a prórrogas tácitas y autorización expresa de notificación digital para acelerar el trámite judicial.',
      difficulty: 'Intermedio'
    },
    {
      id: 'm6-q2',
      question: '¿Cuál es el destino legal de la Garantía de Arriendo (mes de garantía) según la Ley 18.101 de Arrendamiento de Predios Urbanos?',
      options: [
        'Garantizar los posibles daños materiales causados al inmueble o consumos básicos impagos, debiendo restituirse reajustada dentro de los 60 días siguientes a la restitución de la propiedad.',
        'Servir como pago del último mes de renta a elección arbitraria del arrendatario sin revisar el estado de la casa.',
        'Quedar a beneficio exclusivo del corredor de propiedades como propina.',
        'Donarse a la Municipalidad correspondiente para obras viales.'
      ],
      correctIndex: 0,
      didacticAnswer: 'La garantía tiene por único fin responder por deterioros atribuibles al mal uso y deudas de suministros básicos. El arrendatario no puede imputarla unilateralmente al último mes de renta.',
      explanation: 'El Art. 1978 del Código Civil y la jurisprudencia de la Ley 18.101 determinan que la garantía no es renta anticipada. Debe liquidarse una vez recibida la propiedad con inventario firmado, descontando con boletas las reparaciones justificadas y restituyendo el remanente en el plazo pactado.',
      legalBasis: 'Ley N° 18.101 Art. 4 / Código Civil Art. 1978',
      sourceManualRef: 'Módulo 6: Lección 6.2 - Garantías, Desahucio y Restitución del Inmueble',
      practicalTip: 'Escribe explícitamente en el contrato: "El mes de garantía en ningún caso podrá imputarse al pago de rentas mensuales de arrendamiento".',
      difficulty: 'Básico'
    },
    {
      id: 'm6-q3',
      question: 'Bajo la nueva Ley de Copropiedad Inmobiliaria (Ley N° 21.442), ¿qué sanción puede aplicar la administración de un edificio a una unidad habitacional morosa en sus gastos comunes?',
      options: [
        'Suspender o requerir el corte del suministro eléctrico, de telecomunicaciones o calefacción tras 3 o más cuotas continuas o discontinuas de gastos comunes adeudadas.',
        'Impedir físicamente el acceso del propietario o arrendatario a su departamento.',
        'Quitarle la propiedad del inmueble sin pasar por un juicio.',
        'Cortar el suministro de agua potable sin autorización judicial.'
      ],
      correctIndex: 0,
      didacticAnswer: 'La Ley 21.442 faculta al administrador a suspender el servicio eléctrico (y calefacción/telecomunicaciones) con acuerdo del Comité de Administración cuando se adeudan 3 o más periodos de gastos comunes.',
      explanation: 'La Ley 21.442 modernizó las sanciones para proteger a las comunidades de edificios. No se puede cortar el agua potable de manera arbitraria por tratarse de un derecho sanitario básico, pero sí la electricidad y servicios conexos previa notificación formal.',
      legalBasis: 'Ley N° 21.442 sobre Copropiedad Inmobiliaria Arts. 6 y 20',
      sourceManualRef: 'Módulo 6: Lección 6.3 - Ley 21.442 de Copropiedad y Gastos Comunes',
      practicalTip: 'Al filtrar arrendatarios, solicita un Certificado de Deuda de Gastos Comunes del departamento anterior para evaluar su historial de cumplimiento en comunidades.',
      difficulty: 'Intermedio'
    },
    {
      id: 'm6-q4',
      question: '¿Cuáles son los filtros mínimos de calificación financiera y antecedentes que debe exigir un corredor a un postulante a arrendatario en Chile?',
      options: [
        'Ingresos líquidos demostrables equivalentes a 3 veces el valor del arriendo, informe comercial Dicom Platinum/Equifax 360 sin morosidades, 3 últimas liquidaciones de sueldo, cotizaciones AFP y Codeudor Solidario con similares requisitos.',
        'Únicamente una fotocopia de la cédula de identidad sin revisar antecedentes financieros.',
        'Una foto de su mascota y carta de recomendación de un amigo personal.',
        'El pago de 12 meses de arriendo por adelantado exclusivamente en billetes de 1.000 pesos.'
      ],
      correctIndex: 0,
      didacticAnswer: 'El estándar profesional exige: Renta de 3 veces el arriendo, Dicom Platinum o CMF limpio, liquidaciones de sueldo, certificado de 12 cotizaciones previsionales y un Aval / Codeudor Solidario con idéntico respaldo.',
      explanation: 'El 80% de los problemas de no pago en arriendos se originan en una mala calificación inicial. El corredor profesional audita la autenticidad de los documentos tributarios (revisión con clave SII o código QR) y confirma la estabilidad laboral antes de recomendar al candidato.',
      legalBasis: 'Prácticas de Gestión de Riesgo en Corretaje de Arriendos',
      sourceManualRef: 'Módulo 6: Lección 6.4 - Evaluación de Riesgo y Selección del Arrendatario',
      practicalTip: 'Verifica los certificados de cotizaciones AFP directamente en los sitios web de las AFP mediante el código de verificación digital para evitar falsificaciones de liquidaciones en PDF.',
      difficulty: 'Básico'
    },
    {
      id: 'm6-q5',
      question: 'En un arriendo a plazo indefinido o mes a mes, ¿con cuánta anticipación debe el arrendador comunicar el Desahucio (término de contrato) según el artículo 3 de la Ley 18.101?',
      options: [
        'Un plazo base de dos meses, el cual aumenta en un mes por cada año completo de arriendo, sin exceder en total de seis meses.',
        '24 horas antes de solicitar las llaves.',
        '5 años ininterrumpidos en todos los casos.',
        'No se puede desahuciar nunca a un arrendatario si tiene hijos menores de edad.'
      ],
      correctIndex: 0,
      didacticAnswer: 'El desahucio legal exige una notificación judicial o notarial con un plazo mínimo de 2 meses, aumentado en 1 mes por cada año de permanencia del arrendatario, con un tope máximo de 6 meses.',
      explanation: 'El desahucio es la noticia anticipada que una parte da a la otra de poner término al arriendo. Si el contrato tiene 3 años de vigencia, el plazo de desahucio será de 2 meses base + 3 meses por los años = 5 meses para restituir.',
      legalBasis: 'Ley N° 18.101 Art. 3',
      sourceManualRef: 'Módulo 6: Lección 6.5 - Término de Contrato, Desahucio y Restitución',
      practicalTip: 'Notifica el desahucio mediante Notario Público o a través del juzgado de letras civil correspondiente para tener constancia fehaciente de la fecha de inicio del cómputo.',
      difficulty: 'Avanzado'
    }
  ],
  'modulo-7': [
    {
      id: 'm7-q1',
      question: '¿En qué consiste el beneficio tributario del Artículo 17 N° 8 de la Ley de la Renta en la venta de bienes raíces por personas naturales domiciliadas en Chile?',
      options: [
        'Otorga una exención de hasta 8.000 UF acumuladas de por vida en la ganancia de capital (mayor valor) obtenida en la enajenación de inmuebles adquiridos a contar del 1 de enero de 2004.',
        'Exime al corredor de emitir boletas de honorarios si vende más de 8.000 UF al año.',
        'Elimina el pago del IVA en la venta de departamentos nuevos construidos por empresas inmobiliarias.',
        'Otorga un bono estatal de 8.000 UF para remodelar casas antiguas.'
      ],
      correctIndex: 0,
      didacticAnswer: 'Toda persona natural cuenta con un cupo acumulado de 8.000 UF de por vida de ganancia de capital libre de impuestos (ingreso no constitutivo de renta) al vender propiedades raíces situadas en Chile.',
      explanation: 'La ganancia de capital es la diferencia entre el precio de venta y el costo tributario de adquisición (reajustado por IPC más mejoras útiles acreditadas en el SII). Mientras el total de ganancias obtenidas en distintas ventas no supere 8.000 UF, la persona no tributa impuesto a la renta ni global complementario.',
      legalBasis: 'Ley sobre Impuesto a la Renta Art. 17 N° 8 letra b)',
      sourceManualRef: 'Módulo 7: Lección 7.1 - Tributación Inmobiliaria y Exención de 8.000 UF',
      practicalTip: 'Antes de fijar el precio de venta con el cliente, pregúntale si ya ha vendido propiedades desde el 2014 a la fecha para consultar en el portal del SII cuánto saldo de las 8.000 UF le queda disponible.',
      difficulty: 'Avanzado'
    },
    {
      id: 'm7-q2',
      question: '¿Cuándo se encuentra gravada con Impuesto al Valor Agregado (IVA del 19%) la venta de un bien inmueble en Chile según el DL 825?',
      options: [
        'Cuando el vendedor es considerado un "vendedor habitual" (habitualidad tributaria), o cuando se trata de la venta de inmuebles construidos por una empresa inmobiliaria o constructora.',
        'En todas las ventas de casas usadas entre particulares sin importar el giro de las partes.',
        'Únicamente cuando el comprador paga al contado en billetes de 20.000 pesos.',
        'El IVA en inmuebles fue derogado totalmente en el año 1980.'
      ],
      correctIndex: 0,
      didacticAnswer: 'El IVA (19%) grava la venta de inmuebles nuevos efectuadas por constructoras o inmobiliarias, o cuando el SII presume la "habitualidad" en la compra y reventa con ánimo de lucro.',
      explanation: 'La venta ocasional de una vivienda usada efectuada por una persona natural que la adquirió para vivir o arrendar no devenga IVA. Si una sociedad o persona compra para remodelar y revender en menos de un año, el SII presume habitualidad mercantil y aplica IVA sobre el mayor valor.',
      legalBasis: 'Decreto Ley N° 825 sobre Impuesto a las Ventas y Servicios Arts. 2 y 8',
      sourceManualRef: 'Módulo 7: Lección 7.2 - Aplicación de IVA en la Compraventa Inmobiliaria',
      practicalTip: 'Si vendes una propiedad de una sociedad, revisa con el contador de la empresa si el activo califica como activo fijo o inventario para saber si debe facturarse con IVA.',
      difficulty: 'Avanzado'
    },
    {
      id: 'm7-q3',
      question: '¿Cuáles son las obligaciones preventivas del Corredor de Propiedades ante la Unidad de Análisis Financiero (UAF) bajo la Ley N° 19.913?',
      options: [
        'Inscribirse en el Registro de Entidades Reportantes (ROE), designar un Oficial de Cumplimiento y reportar Operaciones Sospechosas (ROS) y en Efectivo (ROE-Efectivo) para prevenir el lavado de activos y financiamiento del terrorismo.',
        'Cobrar un impuesto extra del 10% en cada promesa para financiar a la UAF.',
        'Pedir la clave única y las claves bancarias de todos los compradores.',
        'Denunciar ante la policía a cualquier persona que regatee el precio de una casa.'
      ],
      correctIndex: 0,
      didacticAnswer: 'Los corredores de propiedades son sujetos obligados ante la UAF por ley: deben registrarse en el portal UAF, aplicar debida diligencia de conocimiento del cliente (KYC) y reportar operaciones sospechosas o pagos en efectivo sobre 450 UF.',
      explanation: 'El sector inmobiliario es de alto riesgo para el lavado de activos. Los corredores que no se inscriban en la UAF o no reporten operaciones ilícitas se exponen a multas millonarias de la CMF y sanciones penales graves.',
      legalBasis: 'Ley N° 19.913 que crea la Unidad de Análisis Financiero (UAF) Art. 3',
      sourceManualRef: 'Módulo 7: Lección 7.3 - Prevención de Lavado de Activos y Deberes UAF',
      practicalTip: 'Desconfía de clientes que ofrezcan pagar montos altos en efectivo o que utilicen sociedades en paraísos fiscales sin beneficiario final transparente.',
      difficulty: 'Intermedio'
    },
    {
      id: 'm7-q4',
      question: 'En una negociación de cierre, el comprador ofrece un 8% por debajo del precio de lista y el vendedor se muestra inflexible. ¿Qué técnica didáctica de negociación basada en el Método Harvard debe aplicar el corredor?',
      options: [
        'Separar a las personas del problema, enfocar la discusión en intereses reales (plazos, forma de pago, mantención de artefactos) en lugar de posiciones rígidas, e inventar opciones de beneficio mutuo.',
        'Gritarle a ambas partes para obligarlas a firmar la escritura de inmediato.',
        'Renunciar a la comisión para regalarle el dinero al comprador.',
        'Cancelar la operación y no contestarle el teléfono a ninguno de los clientes.'
      ],
      correctIndex: 0,
      didacticAnswer: 'El Método Harvard enseña a negociar sobre intereses y no sobre posiciones: explorar plazos de entrega, inclusión de bodegas o pagos diferidos que satisfagan las necesidades de ambas partes sin destruir el valor.',
      explanation: 'Cuando las partes se atrincheran en un número ("no bajo un peso" vs "no pago más"), el corredor actúa como facilitador neutral explorando alternativas: por ejemplo, mantener el precio pero adelantar la entrega material, o incluir el mobiliario existente.',
      legalBasis: 'Principios de Negociación Colaborativa (Fisher & Ury, Harvard Law School)',
      sourceManualRef: 'Módulo 7: Lección 7.4 - Técnicas de Negociación y Cierre de Acuerdos',
      practicalTip: 'Pregúntale al vendedor: "¿Cuál es su prioridad en este momento: cerrar rápido para reinvertir o esperar 6 meses más arriesgando el pago de contribuciones y dividendos?".',
      difficulty: 'Intermedio'
    },
    {
      id: 'm7-q5',
      question: '¿Qué es una Carta de Instrucciones Notariales y por qué es el instrumento cumbre para garantizar el cobro de la comisión del corredor de propiedades?',
      options: [
        'Es un mandato irrevocable suscrito por las partes ante Notario donde se depositan los vales vista de honorarios y precio, facultando al Notario a entregarlos únicamente contra la presentación del Certificado de Dominio Vigente a nombre del comprador libre de hipotecas.',
        'Es una carta informal enviada por WhatsApp al Notario pidiéndole un favor.',
        'Es una resolución del Servicio de Impuestos Internos que anula las promesas de compraventa.',
        'Es un comprobante de pago de la cuenta de electricidad.'
      ],
      correctIndex: 0,
      didacticAnswer: 'Las Instrucciones Notariales constituyen el resguardo más seguro de la plaza chilena: los vales vista quedan en custodia notarial bajo condiciones objetivas estrictas, asegurando el cobro simultáneo del precio y de los honorarios del corredor tras la inscripción en el CBR.',
      explanation: 'Sin instrucciones notariales, el vendedor podría cobrar su dinero y negarse a transferir los honorarios del corredor. Con las instrucciones suscritas por escritura pública o privada autorizada, el Notario solo entrega los cheques cuando el corredor exhibe la inscripción conservatoria conforme.',
      legalBasis: 'Código Orgánico de Tribunales Arts. 401 y 403 / Usos y Costumbres Notariales',
      sourceManualRef: 'Módulo 7: Lección 7.5 - Instrucciones Notariales y Cierre Definitivo',
      practicalTip: 'Redacta siempre las instrucciones notariales tú mismo, especificando tu RUT, nombre y la entrega del vale vista de comisión de forma separada del precio del vendedor.',
      difficulty: 'Intermedio'
    }
  ]
};

// Helper to get questions for module or full course
export function getDidacticQuestions(moduleId?: string, count: number = 5): PdfGeneratedQuizQuestion[] {
  let pool: PdfGeneratedQuizQuestion[] = [];
  
  if (moduleId && DIDACTIC_QUIZ_BANK[moduleId]) {
    pool = [...DIDACTIC_QUIZ_BANK[moduleId]];
  } else {
    // Collect from all modules
    Object.values(DIDACTIC_QUIZ_BANK).forEach(list => {
      pool.push(...list);
    });
  }

  // Shuffle slightly
  const shuffled = [...pool].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

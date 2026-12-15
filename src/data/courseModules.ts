import { Module } from '../types';

export const COURSE_MODULES: Module[] = [
  {
    id: 'modulo-1',
    number: 1,
    title: 'Módulo 1: Introducción, Formalidades y Flujo Operativo en Compraventa',
    subtitle: 'Marco operativo, inicio de actividades SII, documentos de captación y carpeta legal',
    badge: 'Módulo 1 • Fundamentos',
    color: 'from-amber-500 to-orange-600',
    iconName: 'Target',
    description: 'Comprende el rol profesional del corredor en Chile, inicio de actividades tributarias en SII (2ª y 1ª Categoría), patente municipal, flujo secuencial de compraventa en 7 pasos y conformación de la carpeta legal de títulos.',
    lessons: [
      {
        id: 'm1-l1',
        moduleId: 'modulo-1',
        title: '1.1 Interrogantes Iniciales y Formalidades Legales/Tributarias del Corredor',
        durationMinutes: 25,
        description: 'Marco regulatorio para operar legalmente en Chile: SII Segunda Categoría (682000), Primera Categoría (511030) y Patente Municipal.',
        summaryKeyPoints: [
          'En Chile no se exige una colegiatura obligatoria por ley para ejercer el corretaje, pero sí formalización tributaria estricta ante el SII y la Municipalidad.',
          'SII 2ª Categoría (Código 682000): Actividades Inmobiliarias Realizadas a cambio de una Retribución (Boletas de Honorarios electrónicas con retención legal progresiva).',
          'SII 1ª Categoría (Código 511030): Otros tipos de corretaje / Empresas de servicios inmobiliarios y corretaje con Facturación de IVA (19%).',
          'Patente Municipal: Obligatoria (Comercial o Profesional) en el municipio donde se fija el domicilio tributario.'
        ],
        contentSections: [
          {
            heading: 'Formalización Tributaria y Municipal',
            body: 'El ejercicio profesional del corretaje requiere cumplimiento de las siguientes formalidades ante los organismos del Estado:',
            bulletPoints: [
              '1. Inicio de Actividades en SII: Como Persona Natural en Segunda Categoría (Código 682000) o como Persona Jurídica (SpA / EIRL / Ltda) en Primera Categoría (Código 511030).',
              '2. Emisión de Documentos Tributarios: Boleta de Honorarios (con retención legal progresiva) o Factura Afecta a IVA por comisión de intermediación.',
              '3. Patente Municipal: Pago semestral o anual de patente profesional o comercial en la Dirección de Rentas Municipales correspondiente.',
              '4. Cuenta Corriente o Bancaria Exclusiva: Separación tajante entre las finanzas personales y los fondos operacionales de corretaje.'
            ]
          },
          {
            heading: '¿Cuánto gana y cómo se forma un Corredor Profesional?',
            body: 'En Chile la comisión de mercado estándar es del 2% + IVA pagada por la parte vendedora y 2% + IVA pagada por la parte compradora en compraventas (total 4%), y 50% de un mes de renta por cada parte en arriendos. Un corredor profesional se diferencia del aficionado por su dominio integral de: 1) Estudio de títulos y gestión legal CBR, 2) Técnicas de tasación y cabida urbana, y 3) Marketing digital y negociación de cierre.',
            highlight: 'Clave del éxito: El corredor novato espera pasivamente negocios en su escritorio; el corredor profesional genera oportunidades activas en terreno y mediante redes de alianzas (Canjeinmobiliario.cl).'
          }
        ],
        scripts: [
          {
            id: 'scr-m1-1',
            title: 'Presentación Profesional ante Propietario Vendedor',
            situation: 'El propietario consulta por qué contratar a un corredor formal en lugar de vender por su cuenta.',
            script: '— "Don [Nombre], vender una propiedad hoy involucra más de 10 entidades: Conservador de Bienes Raíces, Notaría, DOM, Archivo Judicial, Tesorería y Bancos. Mi labor como corredor no es solo publicar un aviso, sino auditar los títulos jurídicos antes de salir al mercado, calificar a los compradores con crédito pre-aprobado y resguardar su dinero bajo Instrucciones Notariales hasta la inscripción final libre de gravámenes."',
            tips: [
              'Enfócate en la seguridad jurídica y el ahorro de tiempo para el cliente.',
              'Muestra conocimiento de los plazos y costos notariales/conservatorios.'
            ]
          }
        ],
        caseStudy: {
          title: 'El error de operar en la informalidad',
          scenario: 'Un corredor sin inicio de actividades ni orden de venta firmada coordinó una venta verbalmente. Al momento de escriturar, el comprador y vendedor se pusieron de acuerdo directamente y no le pagaron sus honorarios.',
          errorCometido: 'No formalizó el encargo mediante Orden de Venta por escrito con mandato mercantil ni emitió orden de visita con reconocimiento de firma.',
          solucionProfesional: 'Todo encargo debe respaldarse con Orden de Venta en Exclusiva basada en los arts. 233 y 241 del Código de Comercio y Orden de Visita firmada por cada interesado.',
          leccionClave: 'En bienes raíces, los acuerdos verbales no tienen fuerza ejecutiva probatoria. El papel firmado manda.'
        },
        quiz: [
          {
            id: 'q-m1-1',
            question: '¿Cuál es el código de actividad del SII para corretaje en Segunda Categoría (Actividades Inmobiliarias a cambio de retribución)?',
            options: ['Código 682000', 'Código 123456', 'Código 999000', 'Código 511030'],
            correctIndex: 0,
            explanation: 'El código 682000 corresponde a Actividades Inmobiliarias Realizadas a cambio de una Retribución en Segunda Categoría del SII.'
          }
        ],
        practicalFeedback: [
          {
            id: 'fb-m1-1',
            prompt: 'Un cliente te pregunta: "¿Por qué debería contratar tu empresa y pagarte el 2% de comisión si puedo publicar gratis en un portal de internet?". ¿Cómo estructurarías tu respuesta profesional?',
            rubricCriteria: [
              'Mencionar el blindaje jurídico y auditoría preventiva de los 10 años de títulos en el CBR.',
              'Destacar la calificación de solvencia financiera (crédito hipotecario pre-aprobado).',
              'Explicar el resguardo de fondos mediante Instrucciones Notariales y custodia de Vales Vista.',
              'Presentar el plan de marketing multicanal y la red de canje nacional con más de 300 corredores.'
            ],
            sampleModelAnswer: '— "Don [Nombre], el 90% de los compradores que buscan por portales no tienen crédito calificado o pretenden negociar a la baja sin respaldo. Mi servicio integral incluye: 1) Auditoría preventiva de títulos en el CBRS para asegurar que la propiedad sea apta para crédito bancario sin rechazos, 2) Calificación estricta de prospectos con aprobación crediticia vigente, 3) Redacción de contratos blindados con resguardo notarial de fondos, y 4) Cobertura inmediata en la red nacional de canje con más de 300 corredores que tienen compradores activos en este minuto."',
            expertTips: 'Evita sonar a la defensiva; traslada el foco desde el "costo de la comisión" hacia el "riesgo patrimonial y pérdida de tiempo" que asume un propietario sin asesoría profesional.'
          }
        ]
      },
      {
        id: 'm1-l2',
        moduleId: 'modulo-1',
        title: '1.2 El Flujo Operativo Secuencial en Compraventa y Documentos Operativos',
        durationMinutes: 30,
        description: 'Mapa de ruta paso a paso: Orden de Venta, Acuerdo de Canje, Orden de Visita, Oferta de Compra, Promesa de Compraventa, Escritura Pública e Inscripción en CBRS.',
        summaryKeyPoints: [
          'Paso 1: Orden de Venta (Mandato comercial firmado con el comitente vendedor).',
          'Paso 2: Acuerdo de Canje entre Corredores (Canjeinmobiliario.cl) para ampliar la difusión con 300+ colegas.',
          'Paso 3: Orden de Visita firmada por el prospecto comprador antes de ingresar al inmueble.',
          'Paso 4: Oferta de Compra o Cierre de Negocios formal con 30 días de vigencia.',
          'Paso 5: Promesa de Compraventa e Instrucciones Notariales en Promesa con custodia de cheques de garantía.',
          'Paso 6: Escritura Pública de Compraventa e Instrucciones Notariales con depósito de Vales Vista.',
          'Paso 7: Proceso de Inscripción de Dominio, Hipotecas y Prohibiciones en el Conservador de Bienes Raíces (CBR).'
        ],
        contentSections: [
          {
            heading: 'Los 7 Hitos Operativos del Corredor',
            body: 'El proceso de compraventa en Chile sigue una secuencia rigurosa donde cada documento protege una etapa:',
            bulletPoints: [
              '1. Orden de Venta: Fija el precio, plazo (90 días), comisión (2% + IVA) y exclusividad bajo Art. 233 y 241 Código de Comercio.',
              '2. Canje Inmobiliario: Alianza con otros corredores donde se comparte el 50% de la comisión total formalizada.',
              '3. Orden de Visita: Identifica al visitante y previene que intente negociar directamente con el dueño por 12 meses.',
              '4. Oferta de Compra: Formaliza el precio ofrecido, pie y forma de pago con plazo fatal de 30 días hábiles.',
              '5. Promesa de Compraventa: Contrato notarial que sujeta el negocio a la condición de títulos conformes y aprueba la cláusula penal con cheques en custodia.',
              '6. Escritura de Compraventa: Título traslaticio de dominio firmado en notaría junto a instrucciones notariales de resguardo de Vales Vista.',
              '7. Inscripción en el CBR: Trámite constitutivo donde el comprador adquiere efectivamente el dominio del bien raíz.'
            ]
          },
          {
            heading: 'El Set de Presentación y Captación',
            body: 'Al reunirse con el dueño, el corredor profesional lleva una carpeta física/digital con 6 elementos:',
            bulletPoints: [
              '• Carta de Presentación de la Corredora (trayectoria y equipo multidisciplinario).',
              '• Presentación de Servicios en detalle (alcance del servicio y valor agregado).',
              '• Orden de Venta en 2 copias.',
              '• Ficha de Especificaciones de la Propiedad (M² terreno/construidos, año, deslindes).',
              '• Lista de Documentos Carpeta Legal.',
              '• Formulario Control de Cuentas (lecturas de medidores de agua, luz, gas y gastos comunes).'
            ]
          }
        ],
        scripts: [
          {
            id: 'scr-m1-2',
            title: 'Explicación del Flujo Notarial de Resguardo al Comprador',
            situation: 'El comprador tiene temor de entregar el dinero del pie antes de que la casa esté a su nombre.',
            script: '— "Tranquilo, Don [Nombre]. En Chile el pago nunca se entrega directamente al vendedor en mano. Se deja en custodia del Notario Público mediante un Vale Vista con Instrucciones Notariales escritas. El Notario solo entregará ese dinero al vendedor una vez que el Conservador de Bienes Raíces emita la copia de inscripción demostrando que la propiedad ya está a su nombre y 100% libre de hipotecas y embargos."',
            tips: [
              'Transmite serenidad explicando el mecanismo notarial chileno.',
              'Menciona el concepto de Instrucciones Notariales en Compraventa.'
            ]
          }
        ],
        caseStudy: {
          title: 'El drama de mostrar propiedades sin Orden de Visita',
          scenario: 'Un corredor publicó una casa y recibió a un interesado en la puerta sin hacerle firmar ningún documento. Dos semanas después descubrió que el interesado contactó al dueño por el timbre y firmaron promesa directa en notaría.',
          errorCometido: 'No exigió la firma de la Orden de Visita con cédula de identidad antes de ingresar al inmueble.',
          solucionProfesional: 'Exigir siempre la firma de la Orden de Visita en el hall de acceso o por vía digital anticipada. La Orden de Visita estipula que si el visitante compra dentro de los 12 meses siguientes, debe pagar el 2% de comisión.',
          leccionClave: 'Sin Orden de Visita firmada, el corredor carece de prueba jurídica para cobrar judicialmente sus honorarios.'
        },
        quiz: [
          {
            id: 'q-m1-2',
            question: '¿En qué momento entrega el Notario el Vale Vista del saldo de precio al vendedor en una compraventa profesional?',
            options: [
              'El mismo día en que firman la escritura en Notaría.',
              'Cuando el Conservador de Bienes Raíces inscribe la propiedad a nombre del comprador libre de gravámenes.',
              'Cuando el corredor de propiedades lo autoriza verbalmente.',
              'A los 3 días de entregadas las llaves.'
            ],
            correctIndex: 1,
            explanation: 'Las Instrucciones Notariales obligan al Notario a retener los Vales Vista hasta que se acredite con certificado del CBR que el dominio fue inscrito libre de embargos e hipotecas.'
          }
        ],
        practicalFeedback: [
          {
            id: 'fb-m1-2',
            prompt: '¿Cuáles son los 3 momentos críticos donde se deben formalizar documentos de resguardo de honorarios del corredor y qué documento corresponde a cada uno?',
            rubricCriteria: [
              'Momento 1: Al captar el inmueble con el propietario (Orden de Venta / Mandato Mercantil).',
              'Momento 2: Antes de ingresar a mostrar el inmueble al interesado (Orden de Visita).',
              'Momento 3: Al celebrar el acuerdo formal (Instrucciones Notariales de Promesa y Escritura con custodia de Vales Vista).'
            ],
            sampleModelAnswer: '1) Captación: Orden de Venta firmada por el dueño que establece el 2% + IVA y plazo de exclusividad. 2) Visita en Terreno: Orden de Visita firmada por el comprador con su RUT antes de ingresar a la propiedad. 3) Cierre Notarial: Cláusula de honorarios en la Promesa de Compraventa y depósito de los cheques o Vales Vista de comisión bajo Instrucciones Notariales.',
            expertTips: 'Si omites las Instrucciones Notariales de comisión en la firma de la escritura definitiva, dependes de la buena fe del cliente para el pago de tu factura o boleta.'
          }
        ]
      },
      {
        id: 'm1-l3',
        moduleId: 'modulo-1',
        title: '1.3 Mandatos Mercantiles, Cláusulas de Exclusividad y Cobro Judicial de Honorarios',
        durationMinutes: 30,
        description: 'Fundamentación en el Código de Comercio (Arts. 233 y 241) y Código Civil. Cómo redactar mandatos invulnerables y litigar en tribunales ordinarios en caso de no pago.',
        summaryKeyPoints: [
          'El corretaje es un mandato mercantil remunerado regulado en los artículos 233 y siguientes del Código de Comercio.',
          'La cláusula de exclusividad obliga al propietario a canalizar toda negociación a través del corredor y le asegura el cobro de honorarios aunque el inmueble se venda por intermedio de terceros.',
          'Plazo de protección posterior (12 meses): La Orden de Visita protege al corredor frente a compras directas entre cliente y propietario durante 1 año.',
          'Vía judicial ejecutiva: La firma notarial de la Orden de Venta permite preparar la vía ejecutiva mediante citación a confesar deuda ante el Juzgado de Letras en lo Civil.'
        ],
        contentSections: [
          {
            heading: 'Marco Legal del Mandato en el Código de Comercio',
            body: 'El mandato de corretaje es de carácter consensual en su origen, pero su eficacia probatoria en juicio exige escrituración rigurosa:',
            bulletPoints: [
              '• Art. 233 Código de Comercio: Define la comisión mercantil y la obligación del comitente de indemnizar y pagar honorarios pactados.',
              '• Art. 241 Código de Comercio: El comitente no puede revocar a su arbitrio la comisión aceptada cuando el corredor ya ha ejecutado gestiones útiles o publicidad.',
              '• Cláusula Penal Moratoria: Se estipula un recargo del 1,5% de interés mensual sobre honorarios impagos tras la inscripción en el CBR.',
              '• Prórroga Automática: Si ninguna de las partes notifica desahucio por carta certificada con 15 días de anticipación al vencimiento de los 90 días, el mandato se renueva tácitamente.'
            ]
          },
          {
            heading: 'Estrategia de Cobro ante Incumplimiento',
            body: 'Si un cliente intenta eludir el pago de la comisión tras cerrarse la operación, el protocolo legal consiste en:',
            bulletPoints: [
              '1. Carta Notarial de Requerimiento de Pago adjuntando copia de la Orden de Visita y certificado de dominio vigente del CBR.',
              '2. Emisión y notificación de la Boleta Electrónica de Honorarios o Factura en el portal del SII.',
              '3. Gestión Preparatoria de la Vía Ejecutiva: Notificación judicial de la factura o citación a confesar deuda en el Juzgado Civil.',
              '4. Demanda Ejecutiva de Cobro de Pesos con embargo precautorio de bienes.'
            ]
          }
        ],
        scripts: [
          {
            id: 'scr-m1-3',
            title: 'Respuesta ante Propietario que Solicita Trabajar "Sin Exclusividad"',
            situation: 'El dueño dice: "Déjame la propiedad sin exclusiva para que la ofrezcan varias corredoras a ver quién la vende primero".',
            script: '— "Don [Nombre], cuando una propiedad está en 5 corredoras al mismo tiempo, los portales muestran fotos distintas y a veces precios contradictorios, lo que genera desconfianza en los compradores y deprecia el valor del inmueble. Con mi mandato en exclusiva, yo asumo el 100% de la inversión publicitaria y la comparto de inmediato en la red de canje nacional con más de 300 corredores. Usted tiene un solo interlocutor responsable y la máxima difusión del mercado."',
            tips: [
              'Demuestra que la exclusiva no limita la difusión, sino que la profesionaliza.',
              'Menciona el riesgo de que compradores oportunistas jueguen con precios dispares entre corredores.'
            ]
          }
        ],
        caseStudy: {
          title: 'Cobro exitoso de comisión tras intento de bypass',
          scenario: 'Un comprador visitó una casa de UF 6.500 firmando la Orden de Visita. Tres meses después, el corredor revisó el CBR y descubrió que el comprador adquirió la casa directamente con el vendedor.',
          errorCometido: 'El comprador y vendedor creyeron que por no haber firmado promesa con el corredor quedaban exentos de pagar honorarios.',
          solucionProfesional: 'El abogado del corredor presentó la Orden de Visita y la inscripción del CBR al tribunal civil en gestión preparatoria de la vía ejecutiva. Ambos demandados tuvieron que pagar el 2% respectivo más costas procesales.',
          leccionClave: 'La Orden de Visita con cláusula de protección a 12 meses tiene pleno valor probatorio en los tribunales chilenos.'
        },
        quiz: [
          {
            id: 'q-m1-3',
            question: '¿Por qué la cláusula de exclusividad en la Orden de Venta beneficia directamente al propietario vendedor?',
            options: [
              'Porque evita duplicidad de anuncios con precios contradictorios y permite al corredor invertir en campañas destacadas y canje formal.',
              'Porque le impide al propietario vender su casa por siempre.',
              'Porque le permite al banco cobrar más intereses.',
              'Porque elimina el pago de contribuciones en Tesorería.'
            ],
            correctIndex: 0,
            explanation: 'La exclusividad concentra la estrategia publicitaria, protege el precio de venta en el mercado y habilita la inversión publicitaria integral del corredor.'
          }
        ],
        practicalFeedback: [
          {
            id: 'fb-m1-3',
            prompt: 'Un propietario que firmó Orden de Venta en Exclusiva por 90 días te llama al día 35 diciendo que su sobrino quiere comprarle la casa directamente y que no te pagará comisión. ¿Cuál es tu postura legal y comercial?',
            rubricCriteria: [
              'Recordar amablemente la vigencia del contrato de corretaje en exclusiva firmado bajo el Código de Comercio.',
              'Ofrecer encargarse de toda la tramitación del crédito del sobrino, estudio de títulos y notaría para asegurar el éxito de la venta familiar.',
              'Explicar que la cláusula de exclusividad devenga la comisión pactada por cualquier transferencia durante el plazo acordado.'
            ],
            sampleModelAnswer: '— "Comprendo perfectamente la situación, Don [Nombre]. Dado que mantenemos una Orden de Venta en Exclusiva vigente conforme al Art. 233 del Código de Comercio, con gusto me encargaré de gestionar toda la carpeta legal, la tasación del banco de su sobrino y la redacción de la escritura con instrucciones notariales para que la operación familiar resulte jurídicamente blindada y sin demoras, devengándose los honorarios de asesoría pactados."',
            expertTips: 'Convierte el conflicto en una oportunidad de servicio: la mayoría de los tratos entre familiares fracasan por errores en el estudio de títulos o demoras notariales.'
          }
        ]
      },
      {
        id: 'm1-l4',
        moduleId: 'modulo-1',
        title: '1.4 La Oferta de Compra, Cierre de Negocios y Retención de Arras',
        durationMinutes: 30,
        description: 'Estructuración jurídica de la Oferta de Compra formal: Plazo de vigencia (30 días), cheques de garantía o arras de retractación (Art. 1803 CC) y condiciones resolutorias de títulos.',
        summaryKeyPoints: [
          'La Oferta de Compra formaliza la intención seria del comprador fijando precio, forma de pago (crédito/contado), plazo y garantía de seriedad.',
          'Diferencia clave entre Garantía de Seriedad y Arras de Retractación (Art. 1803 Código Civil): Si se pactan arras, el comprador que se retracta pierde las arras y el vendedor que desiste debe devolverlas dobladas.',
          'Condiciones Resolutorias Esenciales: La oferta siempre debe quedar sujeta a "Títulos Conformes y Aprobación Bancaria del Crédito Hipotecario".',
          'Vigencia estándar: Se otorga un plazo de 30 a 45 días para la redacción y firma de la Promesa de Compraventa notarial.'
        ],
        contentSections: [
          {
            heading: 'Estructura de una Oferta de Compra Blindada',
            body: 'Para evitar que el comprador o vendedor desconozcan el acuerdo mientras se elabora la promesa, la oferta debe consignar:',
            bulletPoints: [
              '1. Individualización de las partes: Nombre completo, RUT, estado civil, profesión y domicilio de comprador y vendedor.',
              '2. Individualización precisa del inmueble: Dirección completa, comuna, Rol de Avalúo SII y datos del CBR (Fojas, Número y Año).',
              '3. Precio de compraventa y forma de pago: Monto total expresado en UF (o pesos con conversión a UF a la fecha de firma), porcentaje de pie (10-20%) y saldo financiado con crédito o fondos propios.',
              '4. Depósito de Seriedad / Arras: Entrega de cheque nominativo o Vale Vista en custodia de la corredora o Notaría.',
              '5. Cláusula de Títulos Conformes: La oferta queda nula sin penalización si el estudio de títulos del banco arroja reparos no subsanables en 30 días.',
              '6. Honorarios del Corredor: Ratificación expresa del 2% + IVA por cada una de las partes al momento de la firma de la escritura definitiva.'
            ]
          },
          {
            heading: 'Arras Penitenciales vs Arras Confirmatorias (Código Civil)',
            body: 'El corredor debe dominar la distinción del Código Civil chileno:',
            bulletPoints: [
              '• Arras Penitenciales (Art. 1803 CC): Dan a las partes el derecho de retractarse perdiendo lo dado o restituyéndolo doblado.',
              '• Arras Confirmatorias (Art. 1805 CC): Se dan como parte del precio o señal de quedar convenidos; ninguna parte puede retractarse unilateralmente sin indemnizar perjuicios.',
              '• Cláusula Penal Contractual: Fija por anticipado el monto de la indemnización si una parte desiste sin causa justificada (habitualmente el 10% del precio total).'
            ]
          }
        ],
        scripts: [
          {
            id: 'scr-m1-4',
            title: 'Presentación de la Oferta de Compra al Propietario Vendedor',
            situation: 'El corredor presenta una oferta que viene con un 5% de rebaja pero con comprador pre-aprobado y cheque en mano.',
            script: '— "Don [Nombre], le traigo una excelente noticia. Tenemos una Oferta de Compra formal con cheque de seriedad en garantía por UF 4.950. Aunque está un 4% bajo el valor de lista, el comprador ya cuenta con carta de aprobación bancaria al 80% en el Banco Santander y está listo para firmar la promesa este viernes con entrega en 60 días. Le recomiendo aceptarla para asegurar el negocio de inmediato."',
            tips: [
              'Destaca la solidez del comprador (crédito aprobado) por sobre ofertas verbales más altas pero sin respaldo.',
              'Fija un plazo perentorio de 48 a 72 horas para que el vendedor acepte o contraoferte por escrito.'
            ]
          }
        ],
        caseStudy: {
          title: 'El comprador que se arrepintió sin dejar garantía de seriedad',
          scenario: 'Un corredor acordó un precio verbalmente entre comprador y vendedor. El vendedor retiró el letrero y rechazó a otros 2 interesados. Dos semanas después, el comprador dijo que encontró otra casa y que no firmaría promesa.',
          errorCometido: 'No exigir la firma de una Oferta de Compra por escrito con cheque de garantía en custodia notarial.',
          solucionProfesional: 'Toda oferta verbal debe plasmarse de inmediato en la Carta Oferta con depósito de garantía de seriedad (1% a 2% del precio).',
          leccionClave: 'Hasta que no haya Oferta de Compra firmada con cheque en custodia, la propiedad continúa disponible para el mercado.'
        },
        quiz: [
          {
            id: 'q-m1-4',
            question: 'Según el Artículo 1803 del Código Civil chileno, si se pactan arras de retractación en una oferta de compraventa, ¿qué ocurre si el vendedor se retracta del negocio?',
            options: [
              'No pasa nada y solo devuelve el monto original recibido.',
              'Debe restituir las arras dobladas a la parte compradora.',
              'Queda obligado a ceder el inmueble gratuitamente.',
              'Debe pagar una multa municipal a la DOM.'
            ],
            correctIndex: 1,
            explanation: 'Conforme al Art. 1803 CC, la parte que dio las arras las pierde si se retracta, y la parte que las recibió debe devolverlas duplicadas (dobladas).'
          }
        ],
        practicalFeedback: [
          {
            id: 'fb-m1-4',
            prompt: 'Un comprador envía una oferta escrita ofreciendo pagar al contado pero exige que se entreguen las llaves antes de la inscripción en el CBR. ¿Cómo redactas la contrapropuesta y proteges al vendedor?',
            rubricCriteria: [
              'Explicar que la entrega material en compraventas profesionales se efectúa contra la inscripción de dominio en el CBR y liberación de fondos.',
              'Si el vendedor acepta entrega anticipada, exigir la firma de un Contrato de Comodato Precario Notarial o Arrendamiento Provisorio con garantía.',
              'Garantizar que el 100% del precio quede retenido en Notaría bajo Vale Vista nominativo con Instrucciones Notariales irrevocables.'
            ],
            sampleModelAnswer: '— "Estimado [Comprador], el vendedor acepta con entusiasmo el valor de su oferta al contado. Respecto a la entrega de llaves, nuestro protocolo notarial establece que la entrega material se realiza una vez inscrita la propiedad en el CBR y acreditado el dominio libre de gravámenes. En caso de requerir acceso anticipado para remodelaciones menores, se puede suscribir un Comodato Notarial Provisorio bajo condición resolutoria expresa una vez suscrita la escritura y depositados los Vales Vista en Notaría."',
            expertTips: 'Nunca entregues las llaves definitivas antes de la inscripción conservatoria; si el comprador se instala y la escritura es observada o rechazada en el CBR, desalojarlo puede tardar meses.'
          }
        ]
      },
      {
        id: 'm1-l5',
        moduleId: 'modulo-1',
        title: '1.5 Prevención de Lavado de Activos (UAF Ley 19.913) & Registro de Operaciones Sospechosas',
        durationMinutes: 30,
        description: 'Obligaciones legales del corredor ante la Unidad de Análisis Financiero (UAF): Sujetos obligados, Registro en el Portal UAF, Reporte de Operaciones en Efectivo (ROE > 450 UF) y Reporte de Operaciones Sospechosas (ROS).',
        summaryKeyPoints: [
          'En Chile, los corredores de propiedades y empresas de gestión inmobiliaria son Sujetos Obligados por ley ante la Unidad de Análisis Financiero (Ley N° 19.913).',
          'Obligación de Registro y Oficial de Cumplimiento: Todo corredor o empresa debe inscribirse en el portal www.uaf.cl y designar un Oficial o Encargado de Cumplimiento.',
          'Reporte de Operaciones en Efectivo (ROE): Obligatorio reportar trimestralmente toda transacción en efectivo o documento al portador superior a 450 UF (aprox. $17.000.000+ CLP).',
          'Reporte de Operaciones Sospechosas (ROS): Deber reservado y confidencial de informar operaciones inusuales sin justificación económica o jurídica aparente.'
        ],
        contentSections: [
          {
            heading: 'Marco Normativo de la UAF para Corredores de Propiedades',
            body: 'El sector inmobiliario es altamente vulnerable al blanqueo de capitales procedentes del narcotráfico, corrupción o fraude fiscal. La Ley N° 19.913 impone 4 pilares obligatorios:',
            bulletPoints: [
              '1. Debida Diligencia del Cliente (KYC - Know Your Customer): Identificar fehacientemente a compradores, vendedores, arrendatarios y beneficiarios finales (dueños del 10% o más de sociedades).',
              '2. Verificación de Personas Expuestas Políticamente (PEP): Identificar si el cliente ejerce o ejerció cargos públicos relevantes en los últimos 2 años.',
              '3. Formulario de Declaración de Origen de Fondos: Exigir respaldo bancario o documental de la procedencia del dinero antes de firmar promesa.',
              '4. Manual de Prevención y Registro de Transacciones: Mantener un archivo digital y físico de todas las operaciones intermediadas por al menos 5 años.'
            ]
          },
          {
            heading: 'Señales de Alerta Críticas en el Negocio Inmobiliario',
            body: 'Un corredor profesional debe detectar y reportar las siguientes situaciones de alto riesgo:',
            bulletPoints: [
              '• Clientes que insisten en pagar en efectivo fajos de billetes por sobre el valor de mercado o sin justificación bancaria.',
              '• Solicitud de subvalorar el precio en la escritura pública ("escriturar por el avalúo fiscal y pagar el saldo por fuera en efectivo"). Esta práctica constituye delito tributario y lavado.',
              '• Estructuras societarias pantalla en paraísos fiscales con apoderados que se niegan a revelar quién es la persona natural beneficiaria final.',
              '• Compraventas sucesivas de un mismo inmueble en plazos muy cortos (menos de 6 meses) con incrementos injustificados de valor del 200% o 300%.'
            ]
          }
        ],
        scripts: [
          {
            id: 'scr-m1-5',
            title: 'Respuesta ante Solicitud de Escriturar por un Valor Menor en Efectivo',
            situation: 'El comprador propone: "Para ahorrarnos impuestos, escrituremos la casa en 2.000 UF y te entrego 3.000 UF en efectivo en un sobre".',
            script: '— "Don [Nombre], como corredora sujeta a la estricta fiscalización del SII, Notarías y la Unidad de Análisis Financiero (UAF - Ley 19.913), la ley exige que el 100% del precio real de venta conste en la escritura pública mediante transferencias bancarias o Vales Vista nominativos. Escriturar por un valor inferior constituye un delito tributario penado con multas del 300% y penas privativas de libertad, además de anular la validez de las instrucciones notariales que protegen su dinero."',
            tips: [
              'Fija una postura ética y legal inamovible de inmediato.',
              'Explica que las Notarías exigen el Formulario UAF y rechazan escrituras con discrepancias notorias de fondos.'
            ]
          }
        ],
        caseStudy: {
          title: 'Multa de la UAF a corredora por omitir Reporte de Operaciones en Efectivo (ROE)',
          scenario: 'Una corredora intermedió la venta de un terreno por 800 UF pagado con un fajo de billetes en efectivo en Notaría sin reportar a la UAF. Dos años después, la UAF auditó a la corredora y le cursó una multa de 200 UTM por infracción a la Ley 19.913.',
          errorCometido: 'No estar inscrita en el portal de la UAF y no emitir el Reporte de Operaciones en Efectivo (ROE) por montos superiores a 450 UF.',
          solucionProfesional: 'Inscribirse oportunamente en www.uaf.cl, designar Oficial de Cumplimiento y aplicar siempre transferencias electrónicas o Vales Vista bancarios nominativos.',
          leccionClave: 'El cumplimiento ante la UAF es obligatorio para todo corredor en Chile; la ignorancia de la ley no exime de millonarias sanciones patrimoniales.'
        },
        quiz: [
          {
            id: 'q-m1-5',
            question: 'En Chile, ¿cuál es el umbral a partir del cual un corredor de propiedades está obligado a enviar el Reporte de Operaciones en Efectivo (ROE) a la UAF?',
            options: [
              'Operaciones en efectivo o documentos al portador superiores a 450 UF.',
              'Operaciones sobre 100.000 UF exclusivamente.',
              'Solo cuando el cliente tenga antecedentes penales vigentes.',
              'No existe obligación de reportar operaciones en efectivo.'
            ],
            correctIndex: 0,
            explanation: 'La Ley 19.913 fija en 450 UF (o su equivalente en pesos) el monto obligatorio para emitir el Reporte de Operaciones en Efectivo (ROE).'
          }
        ],
        practicalFeedback: [
          {
            id: 'fb-m1-5',
            prompt: 'Un cliente extranjero sin RUT chileno ni cuenta bancaria nacional quiere reservar un departamento en Santiago pagando $25.000.000 en billetes en tu oficina. ¿Cuál es el protocolo estricto que debes aplicar?',
            rubricCriteria: [
              'Rechazar la recepción material de dinero en efectivo en la oficina.',
              'Exigir la tramitación del RUT de Inversionista Extranjero ante el SII (F-4415).',
              'Exigir que los fondos ingresen formalmente a Chile a través de transferencia bancaria internacional swift vía Banco Central / Banco Comercial formal.',
              'Llenar la Ficha de Identificación de Cliente Extranjero (KYC) y consultar origen lícito de fondos.'
            ],
            sampleModelAnswer: '— "Estimado cliente, por normativas de seguridad y cumplimiento legal de la Unidad de Análisis Financiero (Ley 19.913), nuestra oficina no recibe pagos en efectivo. Para concretar la compra, le guiaremos en la obtención de su RUT provisorio de inversionista extranjero ante el SII y la apertura de cuenta o ingreso de divisas vía transferencia SWIFT bancaria formal, garantizando la total trazabilidad y blindaje de su inversión en Chile."',
            expertTips: 'Bancarizar el 100% de los flujos protege tanto tu negocio como los títulos del comprador frente a cualquier reparo legal o conservatorio.'
          }
        ]
      }
    ]
  },
  {
    id: 'modulo-2',
    number: 2,
    title: 'Módulo 2: Visita a Entidades y Trabajo en Terreno (Visita Virtual)',
    subtitle: 'El engranaje del CBR, Notarías, Archivo Judicial, DOM, MINVU, TGR y Registro Civil',
    badge: 'Módulo 2 • Gestión Legal',
    color: 'from-blue-600 to-indigo-700',
    iconName: 'Scale',
    description: 'Aprende a navegar el engranaje del Conservador de Bienes Raíces de Santiago y regionales, seguimiento de carátulas, tramitación en Archivo Judicial (hasta 80 años), DOM (recepciones y afectaciones) y plataformas de internet (CBRS, minvu.cl, tesoreria.cl, sii.cl).',
    lessons: [
      {
        id: 'm2-l1',
        moduleId: 'modulo-2',
        title: '2.1 El Engranaje del Conservador de Bienes Raíces (CBRS) y Carátulas de Seguimiento',
        durationMinutes: 30,
        description: 'Cómo opera internamente el CBR: Ingreso por Caja, Repertorio, Sala Estudiantes, Estudio de Hipotecas, Matricería y Firma. Plazos y costos arancelarios.',
        summaryKeyPoints: [
          'El proceso del CBR: Llega la escritura, se le asigna Carátula, pasa al Departamento de Estudios (revisa la historia registral), luego a Matricería (transcripción) y firma del Conservador.',
          'Plazo estándar: Si no tiene hipotecas o prohibiciones complejas, la inscripción demora un promedio de 7 días hábiles (CBR Santiago).',
          'Aranceles CBR: Los derechos de inscripción de compraventa corresponden al 0,2% del precio con un tope legal de $262.200 (incluida copia con vigencia).',
          'Documentos clave del CBR: Copia con Vigencia ($4.600) y Certificado de Hipotecas y Gravámenes - GP ($6.600, demora 4 días hábiles, vigencia 30 días para bancos).'
        ],
        contentSections: [
          {
            heading: 'Fases del Trámite en el CBRS',
            body: 'Al ingresar un requerimiento de inscripción o solicitud de certificados en el portal cbrsantiago.cl, el expediente recorre las siguientes secciones:',
            bulletPoints: [
              '1. Caja / Ingreso Electrónico: Se asigna el número único de Carátula.',
              '2. Repertorio de Propiedades: Registro cronológico de presentación con hora y fecha exacta (prioridad registral).',
              '3. Estudio de Propiedades / Hipotecas: Los abogados revisores analizan la legalidad del título y la concordancia de deslindes.',
              '4. Borradores & Matricería: Transcripción oficial en los libros de Registro de Propiedad, Hipotecas o Prohibiciones.',
              '5. Firma del Conservador: Emisión del documento con firma electrónica avanzada Ley 19.799.'
            ]
          },
          {
            heading: 'Requisitos para Inscripción Electrónica de Escrituras',
            body: 'Para inscribir una escritura pública firmada electrónicamente por el Notario se requiere:',
            bulletPoints: [
              '• Nombre del Notario titular ante quien se otorgó la escritura.',
              '• Código de verificación de la copia autorizada firmada electrónicamente.',
              '• Formulario 2890 del SII (emitido en Notaría).',
              '• Certificado de deuda de contribuciones al día (TGR) y última cuota pagada.',
              '• Certificado de número municipal y certificado de matrimonio/estado civil.',
              '• Pago de los derechos arancelarios correspondientes (0,2% del valor de venta).'
            ]
          }
        ],
        scripts: [
          {
            id: 'scr-m2-1',
            title: 'Explicación del Tiempo de Tramitación en el CBR al Vendedor',
            situation: 'El vendedor pregunta por qué no se puede pagar al día siguiente de la firma notarial.',
            script: '— "Estimado Don [Nombre], la compraventa consta de dos etapas: la firma de la escritura en Notaría (el contrato) y la inscripción en el Conservador de Bienes Raíces (la transferencia real del dominio). El Conservador debe revisar la carátula en estudios y matricería, lo que tarda habitualmente entre 7 y 15 días hábiles. En cuanto el CBR emite la inscripción libre de gravámenes, se liberan los fondos de inmediato."',
            tips: [
              'Muestra el comprobante de carátula con el número de seguimiento en línea.',
              'Monitorea el estado día por medio en cbrsantiago.cl.'
            ]
          }
        ],
        caseStudy: {
          title: 'Carátula observada por deslindes contradictorios',
          scenario: 'Una escritura de compraventa ingresó al CBR pero fue rechazada en la sección Estudios porque el deslinde Norte citado en la escritura no coincidía exactamente con la inscripción anterior de fojas 1969.',
          errorCometido: 'El redactor de la escritura copió los deslindes de un borrador preliminar sin cotejarlos con la Copia de Dominio Vigente histórica.',
          solucionProfesional: 'Se debió otorgar una Escritura Pública de Rectificación o Complementación en Notaría para subsanar el deslinde y reingresar la carátula al CBR.',
          leccionClave: 'Los deslindes de la escritura deben transcribirse al pie de la letra desde la inscripción de dominio vigente matriz.'
        },
        quiz: [
          {
            id: 'q-m2-1',
            question: '¿Cuál es el arancel de inscripción de una compraventa en el Conservador de Bienes Raíces de Santiago?',
            options: [
              '1% del valor total de venta sin tope.',
              '0,2% del precio de compraventa con tope arancelario máximo de $262.200 (incluye copia).',
              'Una tarifa fija única de $10.000.',
              '5% del avalúo fiscal.'
            ],
            correctIndex: 1,
            explanation: 'Conforme al arancel del CBRS, la inscripción equivale al 0,2% del precio con un tope legal de $262.200 incluida la copia de inscripción.'
          }
        ],
        practicalFeedback: [
          {
            id: 'fb-m2-1',
            prompt: 'Si al hacer seguimiento de una carátula en cbrsantiago.cl aparece en estado "OBSERVADA EN ESTUDIOS", ¿cuáles son los pasos inmediatos que debe ejecutar el corredor?',
            rubricCriteria: [
              'Descargar el detalle de la observación técnica emitida por el abogado revisor.',
              'Cotejar si el reparo corresponde a un error de digitación notarial, deslindes o falta de documento anexo (Formulario 2890 SII / Contribuciones TGR).',
              'Coordinar con la Notaría la emisión de una Minuta o Escritura Rectificatoria de ser necesario.',
              'Reingresar la carátula al CBR haciendo referencia al número de reparo para que no pierda prioridad registral.'
            ],
            sampleModelAnswer: '1) Descargar de inmediato el informe de reparo en la plataforma del CBR. 2) Comunicarse con el abogado redactor o Notaría para evaluar si basta con un reingreso de documento omitido (ej. comprobante de contribuciones) o si se requiere una escritura complementaria de rectificación de fojas o deslindes. 3) Ingresar la subsanación bajo el mismo número de carátula para conservar la fecha del repertorio.',
            expertTips: 'Nunca dejes pasar más de 48 horas sin gestionar una carátula observada; el CBR puede rechazarla y obligar a pagar nuevos aranceles de ingreso.'
          }
        ]
      },
      {
        id: 'm2-l2',
        moduleId: 'modulo-2',
        title: '2.2 Tramitación en Archivo Judicial, DOM, MINVU, TGR y Registro Civil',
        durationMinutes: 35,
        description: 'Cómo tramitar copias de escrituras de más de 1 año (Archivo Judicial), permisos y recepciones en la DOM, certificados de expropiación (minvu.cl) y deuda fiscal (tesoreria.cl).',
        summaryKeyPoints: [
          'Archivo Judicial: Las escrituras públicas permanecen 1 año en la Notaría matriz; luego son transferidas al Archivo Judicial (hasta por 80 años) para completar el estudio de 10 años.',
          'Dirección de Obras Municipales (DOM): Permiso de Edificación, Certificado de Recepción Final (regularizaciones), Certificado de Número y Certificado de Informaciones Previas (CIP).',
          'Certificado de No Expropiación: Doble trámite obligatorio: 1) Municipal en la DOM, y 2) Serviu a través del portal www.minvu.gob.cl.',
          'Tesorería General de la República (tgr.cl): Certificado de Deuda de Contribuciones con N° de Rol.',
          'Registro Civil (registrocivil.cl): Certificado de Matrimonio para verificar régimen (Sociedad Conyugal, Separación de Bienes, Gananciales) o Informe de No Matrimonio.'
        ],
        contentSections: [
          {
            heading: 'Carpeta Legal Completa de 10 Años',
            body: 'La carpeta legal indispensable para que el abogado del banco o comprador apruebe los títulos contiene 10 carpetas documentales:',
            bulletPoints: [
              '1. Fotocopia de cédula de identidad del vendedor y su cónyuge.',
              '2. Certificado de Matrimonio o Declaración Jurada Notarial de Estado Civil (< 30 días).',
              '3. Títulos de dominio anteriores hasta completar mínimo 10 años (Notaría o Archivo Judicial).',
              '4. Copia de Inscripción de Dominio con Vigencia (< 30 días) del CBR.',
              '5. Certificado de Hipotecas, Gravámenes, Interdicciones y Prohibiciones (GP) del CBR.',
              '6. Certificado de No Declaración de Bien Familiar (CBR).',
              '7. Certificado de Expropiación Municipal (DOM) y Serviu (MINVU).',
              '8. Permiso de Edificación y Certificado de Recepción Final (DOM).',
              '9. Certificado de Deuda de Tesorería (TGR) y último comprobante de pago de contribuciones.',
              '10. Certificado de Avalúo Fiscal Detallado (SII), Certificado de Deuda de Aseo y cuentas básicas al día.'
            ]
          }
        ],
        scripts: [
          {
            id: 'scr-m2-2',
            title: 'Solicitud de Escrituras Históricas en el Archivo Judicial',
            situation: 'El corredor necesita rescatar la escritura de compraventa del año 2017 que ya no está en la notaría.',
            script: '— "Buenos días. Vengo a solicitar copia autorizada de la escritura pública otorgada con fecha 15 de mayo de 2017 ante el Notario Iván Torrealba, Repertorio N° 1234. Como tiene más de 1 año de antigüedad, vengo con los datos de carátula para su desarchivo y emisión con firma autorizada."',
            tips: [
              'Lleva siempre: Nombre del notario, fecha exacta y número de repertorio.',
              'En Santiago el Archivo Judicial se ubica en calle Matucana.'
            ]
          }
        ],
        caseStudy: {
          title: 'Ampliación no regularizada que botó el crédito hipotecario',
          scenario: 'Se prometió una casa que anunciaba 140 m². Al llegar el tasador del banco, constató que la Recepción Final de la DOM era solo de 70 m² y los otros 70 m² eran ampliaciones en segundo piso sin permiso ni recepción.',
          errorCometido: 'El corredor publicó la propiedad sin revisar previamente el Permiso y Recepción Final de la DOM.',
          solucionProfesional: 'El tasador solo valorizó los 70 m² recepcionados, el banco rebajó el crédito a la mitad y el comprador no pudo completar el pie, cayéndose la venta.',
          leccionClave: 'Los bancos en Chile solo tasan y financian los metros cuadrados que cuenten con Recepción Final municipal de la DOM.'
        },
        quiz: [
          {
            id: 'q-m2-2',
            question: '¿Dónde se deben solicitar las copias autorizadas de escrituras públicas que tienen más de 1 año de otorgadas?',
            options: [
              'En la Municipalidad de la comuna.',
              'En el Archivo Judicial (custodia hasta 80 años).',
              'En el Servicio de Impuestos Internos.',
              'En el Ministerio de Obras Públicas.'
            ],
            correctIndex: 1,
            explanation: 'Las notarías conservan los protocolos durante 1 año calendario; transcurrido ese lapso, los tomos pasan al Archivo Judicial para su custodia por 80 años.'
          }
        ],
        practicalFeedback: [
          {
            id: 'fb-m2-2',
            prompt: '¿Por qué en Chile se exige que el estudio de títulos abarque una historia registral de al menos 10 años ininterrumpidos?',
            rubricCriteria: [
              'Citar la prescripción adquisitiva extraordinaria de 10 años del Código Civil (Art. 2510 y 2511).',
              'Explicar que a los 10 años queda saneado cualquier vicio oculto de nulidad absoluta o reclamo de terceros herederos.',
              'Mencionar que los bancos y mutuarias no emiten financiamiento si la carpeta legal no completa los 10 años de escrituras matrices.'
            ],
            sampleModelAnswer: 'El plazo de 10 años responde al plazo máximo de prescripción adquisitiva extraordinaria contemplado en el Código Civil chileno. Transcurridos 10 años de posesión e inscripciones continuas, caduca cualquier eventual acción de nulidad o reclamo de terceros con derechos anteriores, quedando los títulos 100% saneados y seguros para el banco y el comprador.',
            expertTips: 'Si en los últimos 10 años hubo 3 transferencias o una posesión efectiva, debes incluir las 3 escrituras y sus respectivas inscripciones conservatorias.'
          }
        ]
      },
      {
        id: 'm2-l3',
        moduleId: 'modulo-2',
        title: '2.3 Tramitación de Posesión Efectiva, Herencias y Vicios Ocultos en Títulos',
        durationMinutes: 30,
        description: 'Cómo sanear propiedades heredadas ante el Registro Civil, SII (Impuesto a la Herencia F-4423) y CBR (Inscripción Especial de Herencia). Identificación de embargos y litigios.',
        summaryKeyPoints: [
          'Posesión Efectiva Intestada (sin testamento): Se tramita gratuitamente en el Servicio de Registro Civil e Identificación.',
          'Formulario 4423 SII: Declaración jurada y cálculo de impuesto a las herencias, asignaciones y donaciones (Ley 16.271).',
          'El triple hito conservatorio en herencias: 1) Inscripción del Auto de Posesión Efectiva en el Registro de Propiedad, 2) Inscripción Especial de Herencia a nombre de los herederos, 3) Inscripción de Adjudicación en caso de partición.',
          'Regla de oro: Ningún heredero puede vender individualmente una cuota de la propiedad sin el consentimiento de todos los demás comuneros o autorización judicial.'
        ],
        contentSections: [
          {
            heading: 'Flujo Legal para Vender una Propiedad Heredada',
            body: 'Para que una propiedad heredada pueda ser prometida y vendida sin objeción de los bancos, debe cumplir la siguiente secuencia:',
            bulletPoints: [
              '1. Resolución Exenta de Posesión Efectiva emitida por la Dirección Regional del Registro Civil.',
              '2. Tramitación del Formulario 4423 en el SII: Obtención del Certificado de Exención o Pago del Impuesto a la Herencia.',
              '3. Inscripción de la Posesión Efectiva en el Registro de Propiedad del CBR donde se ubica el bien raíz.',
              '4. Inscripción Especial de Herencia en el CBR: El dominio queda inscrito a nombre de la totalidad de los herederos en comunidad.',
              '5. Comparecencia Unánime: Todos los herederos (o apoderado con mandato especial por escritura pública) deben firmar la Promesa y la Escritura de Compraventa.'
            ]
          }
        ],
        scripts: [
          {
            id: 'scr-m2-3',
            title: 'Asesoría a Herederos que Quieren Vender Rápido',
            situation: 'Dos de tres hermanos quieren vender la casa de sus padres fallecidos, pero el tercer hermano vive en el extranjero.',
            script: '— "Estimados, para poder vender la propiedad conforme a la ley chilena, necesitamos que su hermano otorgue un Mandato Especial de Venta por Escritura Pública en el Consulado de Chile en su país de residencia. Con ese mandato legalizado ante el Ministerio de Relaciones Exteriores en Santiago, podremos firmar la promesa y la escritura sin que él deba viajar."',
            tips: [
              'El mandato consular debe individualizar la propiedad con rol, dirección, fojas, número y año del CBR.',
              'Debe facultar expresamente para percibir el precio de venta.'
            ]
          }
        ],
        caseStudy: {
          title: 'Promesa firmada con 1 solo heredero que terminó en juicio',
          scenario: 'Un corredor tomó la venta de una casa firmando promesa solo con el hermano mayor que vivía en ella. Al momento de escriturar, los otros dos hermanos se negaron a vender por no estar conformes con el precio.',
          errorCometido: 'No solicitar la Inscripción Especial de Herencia del CBR para verificar quiénes eran los copropietarios legales.',
          solucionProfesional: 'En propiedades heredadas, la Orden de Venta y la Promesa deben ser suscritas por el 100% de los comuneros que figuran en la Inscripción Especial de Herencia.',
          leccionClave: 'La posesión material de una casa no otorga la facultad de disponer del dominio sin los demás coherederos.'
        },
        quiz: [
          {
            id: 'q-m2-3',
            question: '¿Qué documento del SII es indispensable tramitar antes de inscribir la Posesión Efectiva de un bien raíz en el Conservador de Bienes Raíces?',
            options: [
              'Formulario 4423 de Impuesto a las Herencias y Donaciones.',
              'Formulario 29 de IVA mensual.',
              'Declaración jurada de renta anual Formulario 22.',
              'Certificado de iniciación de actividades de 1ª categoría.'
            ],
            correctIndex: 0,
            explanation: 'El Formulario 4423 del SII certifica el pago o exención legal del impuesto a las herencias, requisito que el CBR exige por ley para inscribir el dominio hereditario.'
          }
        ],
        practicalFeedback: [
          {
            id: 'fb-m2-3',
            prompt: 'Un cliente heredero llega con el certificado de Posesión Efectiva del Registro Civil y te pide publicar la casa hoy mismo. ¿Qué pasos previos de regularización debes indicarle antes de publicar?',
            rubricCriteria: [
              'Explicar que la resolución del Registro Civil es solo el primer paso administrativo.',
              'Verificar el ingreso del Formulario 4423 en el SII para certificar el pago/exención tributaria.',
              'Tramitar la Inscripción Especial de Herencia en el Registro de Propiedad del CBR.',
              'Hacer firmar la Orden de Venta a todos los herederos o recabar mandatos consulares/notariales con facultades de venta y cobro.'
            ],
            sampleModelAnswer: '— "Don [Nombre], antes de publicarla y comprometer visitas, debemos completar el ciclo registral: 1) Presentar el Formulario 4423 al SII para obtener el certificado de exención del impuesto a la herencia, 2) Inscribir la Posesión Efectiva y la Inscripción Especial de Herencia en el CBR respectivo, y 3) Que todos los coherederos firmen la Orden de Venta. Con estos 3 pasos, la venta ante cualquier banco saldrá aprobada en tiempo récord sin observaciones."',
            expertTips: 'Ofrecer este servicio de tramitación de herencias y saneamiento posiciona al corredor como un especialista de alto valor y justifica el cobro del 2% en exclusiva.'
          }
        ]
      },
      {
        id: 'm2-l4',
        moduleId: 'modulo-2',
        title: '2.4 Auditoría de Gravámenes, Prohibiciones, Litigios y Declaración de Bien Familiar',
        durationMinutes: 35,
        description: 'Cómo leer y desglosar el Certificado de Hipotecas, Gravámenes, Interdicciones y Prohibiciones (GP) del CBR. Detección de medidas precautorias, embargos por juicios ejecutivos y el impacto de la afectación a Bien Familiar.',
        summaryKeyPoints: [
          'El Certificado de Hipotecas y Gravámenes (GP) reúne información de dos registros conservatorios: Registro de Hipotecas y Gravámenes, y Registro de Interdicciones y Prohibiciones de Enajenar.',
          'Diferencia entre Gravamen (Hipotecas bancarias, servidumbres de paso o acueducto) y Prohibición (Embargos judiciales, medidas precautorias, prohibición legal o voluntaria de enajenar).',
          'Afectación a Bien Familiar (Ley 19.335 / Arts. 141 y ss. Código Civil): Protege el inmueble que sirve de residencia principal a la familia. No impide la venta pero exige la autorización expresa de ambos cónyuges ante Notario.',
          'Proceso de Alzamiento Judicial: Para levantar un embargo civil, se requiere consignar la deuda en el tribunal y obtener el Oficio de Cancelación dirigido al Conservador de Bienes Raíces.'
        ],
        contentSections: [
          {
            heading: 'Lectura Forense del Certificado de Hipotecas y Gravámenes (GP)',
            body: 'Al auditar un certificado GP emitido por el CBR, el corredor debe revisar 4 secciones críticas:',
            bulletPoints: [
              '1. Registro de Hipotecas: Anotaciones de hipotecas específicas o con cláusula de garantía general a favor de bancos o personas naturales, individualizando fojas, número y año.',
              '2. Registro de Gravámenes y Servidumbres: Servidumbres activas o pasivas (eléctricas, de tránsito, de vista) o usufructos vitalicios inscritos.',
              '3. Registro de Prohibiciones e Interdicciones: Medidas precautorias de prohibición de celebrar actos y contratos (Art. 290 CPC), embargos trabados por juicios ejecutivos y quiebras/liquidaciones.',
              '4. Litigios y Demandas Notificadas: Anotaciones marginales del Art. 297 CPC que dan publicidad a juicios de nulidad de contrato o resolución de compraventa.'
            ]
          },
          {
            heading: 'El Bien Familiar en la Práctica Inmobiliaria',
            body: 'La institución del Bien Familiar busca la protección habitacional del núcleo conyugal:',
            bulletPoints: [
              '• Declaración Provisoria: Basta la presentación de la demanda en el Tribunal de Familia y la notificación al CBR para que opere la prohibición de enajenar provisoria.',
              '• Comparecencia Obligatoria: Si el bien es familiar, la escritura pública de compraventa debe ser firmada por el cónyuge propietario y por el cónyuge no propietario autorizando la venta expresa e irrevocablemente.',
              '• Desafectación: Procede por acuerdo mutuo por escritura pública inscrita en el CBR o por sentencia judicial ejecutoriada en caso de disolución del matrimonio o cese de la convivencia.'
            ]
          }
        ],
        scripts: [
          {
            id: 'scr-m2-4',
            title: 'Manejo de Objección ante Hipoteca con Cláusula de Garantía General Vigente',
            situation: 'El comprador descubre que el vendedor tiene una hipoteca con "Garantía General" en el Banco de Chile y teme que cubra otras deudas comerciales.',
            script: '— "Don [Comprador], es habitual que los bancos inscriban hipotecas con cláusula de garantía general. Para garantizar su total seguridad, exigiremos al banco del vendedor el Certificado de Liquidación Total de Deuda con saldo a una fecha determinada. El pago de ese saldo se efectuará directamente mediante Vale Vista con Instrucción Notarial al banco alzante, de modo que la hipoteca se cancele simultáneamente con su inscripción."',
            tips: [
              'Solicita el certificado de deuda hipotecaria y de líneas de crédito garantizadas.',
              'Asegura que el banco alzante firme la matriz antes de enviar la carátula al CBR.'
            ]
          }
        ],
        caseStudy: {
          title: 'Compraventa cancelada por no revisar el Registro de Prohibiciones',
          scenario: 'Un comprador pagó un pie directo al vendedor confiando en su palabra. Dos semanas después, al ingresar la escritura al CBR, la carátula fue rechazada porque existía una medida precautoria de prohibición de gravar y enajenar decretada por el 24° Juzgado Civil de Santiago.',
          errorCometido: 'No solicitar el Certificado GP actualizado con menos de 30 días de vigencia antes de transferir dinero.',
          solucionProfesional: 'Auditar siempre el Certificado de Hipotecas y Prohibiciones del CBR y su respectivo Certificado de No Declaración de Bien Familiar.',
          leccionClave: 'Ningún inmueble debe ser reservado ni prometido sin tener a la vista el certificado GP con vigencia al día.'
        },
        quiz: [
          {
            id: 'q-m2-4',
            question: 'Si una propiedad fue declarada "Bien Familiar" en el Conservador de Bienes Raíces, ¿qué requisito legal es imprescindible para que el cónyuge propietario pueda venderla?',
            options: [
              'Venderla a un precio mayor al avalúo fiscal.',
              'Contar con la autorización expresa y por escrito del cónyuge no propietario en la misma escritura pública.',
              'Pedir autorización al Ministerio de Vivienda y Urbanismo.',
              'Esperar 10 años de prescripción adquisitiva.'
            ],
            correctIndex: 1,
            explanation: 'Conforme a los Arts. 141 y siguientes del Código Civil, para enajenar o gravar un bien familiar se requiere el consentimiento expreso del cónyuge no propietario.'
          }
        ],
        practicalFeedback: [
          {
            id: 'fb-m2-4',
            prompt: 'Encuentras un usufructo vitalicio inscrito en el Registro de Hipotecas y Gravámenes a favor de la abuela del vendedor (de 88 años). El vendedor dice: "Ella ya no vive ahí y está de acuerdo en vender". ¿Cómo procedes jurídicamente?',
            rubricCriteria: [
              'Explicar que el usufructo vitalicio es un derecho real que no se extingue por el solo hecho de no habitar el inmueble.',
              'Requerir que la usufructuaria comparezca en la escritura pública de compraventa renunciando expresamente y cancelando el usufructo vitalicio.',
              'Inscribir la cancelación del usufructo en el CBR en conjunto con la transferencia del dominio pleno.',
              'Si la usufructuaria fallece antes de la venta, presentar el Certificado de Defunción ante el CBR para cancelar la anotación.'
            ],
            sampleModelAnswer: '— "Don [Vendedor], el usufructo vitalicio otorga a su abuela el uso y goce legal de la propiedad. Para transferir el dominio pleno y libre al comprador, su abuela debe comparecer personalmente ante Notario en la Escritura Pública de Compraventa para firmar la Renuncia y Cancelación del Usufructo. En caso de imposibilidad de traslado, coordinaremos una visita del Notario a su domicilio o tramitaremos un Mandato Especial por Escritura Pública."',
            expertTips: 'Un banco jamás aprobará un crédito hipotecario sobre un inmueble gravado con usufructo activo a favor de un tercero.'
          }
        ]
      },
      {
        id: 'm2-l5',
        moduleId: 'modulo-2',
        title: '2.5 Regularizaciones DOM (Ley del Mono 20.898), Permisos de Obra Menor y Copropiedad Inmobiliaria',
        durationMinutes: 30,
        description: 'Trámites ante la Dirección de Obras Municipales (DOM): Permisos de Edificación, Recepción Definitiva, Ley N° 20.898 ("Ley del Mono"), Regularización de ampliaciones no declaradas y exigencias de la Ley 21.442 de Copropiedad.',
        summaryKeyPoints: [
          'Toda ampliación o modificación estructural no declarada ante la DOM genera "metraje no recepcionado", lo que reduce el valor de tasación bancaria hasta en un 40%.',
          'Leyes de Regularización Abreviada ("Ley del Mono"): Permiten regularizar viviendas de autoconstrucción o ampliaciones residenciales con informe favorable de arquitecto.',
          'Certificado de Número, Afectación a Utilidad Pública y No Expropiación (SERVIU y Municipal): Documentos obligatorios para la carpeta de títulos bancaria.',
          'Ley N° 21.442 de Copropiedad Inmobiliaria: Obligación de exigir el Certificado de Deudas de Gastos Comunes emitido por el Administrador antes de firmar la promesa.'
        ],
        contentSections: [
          {
            heading: 'Impacto Bancario de las Ampliaciones Irregulares',
            body: 'Cuando el tasador bancario visita la propiedad y detecta recintos construidos sin Recepción Final de la DOM, aplica el siguiente criterio:',
            bulletPoints: [
              '1. Descuento en la Tasación Comercial: Los bancos suelen tasar los m² no recepcionados a valor de demolición o con un castigo de hasta el 50% de su costo.',
              '2. Riesgo de Rechazo Hipotecario: Si la ampliación invade el distanciamiento mínimo a los deslindes (OGUC) o excede el coeficiente de ocupación de suelo, el banco puede rechazar la operación.',
              '3. Regularización Previa o Venta al Contado: El corredor debe asesorar al vendedor sobre si conviene contratar un arquitecto para tramitar la regularización o sincera el precio de venta.'
            ]
          },
          {
            heading: 'Certificados Críticos de la DOM y la Ley de Copropiedad',
            body: 'La carpeta legal del Módulo 2 debe completarse con los siguientes documentos municipales y de copropiedad:',
            bulletPoints: [
              '• Certificado de Recepción Definitiva Total o Parcial de la DOM.',
              '• Certificado de Informaciones Previas (CIP) con las normas urbanísticas vigentes.',
              '• Plano de Copropiedad Inmobiliaria y Reglamento de Copropiedad inscrito en el Registro de Hipotecas del CBR.',
              '• Certificado de Gastos Comunes al Día (Ley 21.442): Responsabilidad solidaria del comprador si no se exige el certificado firmado por el administrador con fecha reciente.'
            ]
          }
        ],
        scripts: [
          {
            id: 'scr-m2-5',
            title: 'Manejo de Ampliación no Regularizada ante Comprador con Crédito Hipotecario',
            situation: 'La casa tiene 120 m² en terreno pero solo 80 m² recepcionados en la DOM. El comprador pregunta si el banco le prestará dinero por el total.',
            script: '— "Estimado [Comprador], la casa cuenta con 80 m² formalmente recepcionados por la DOM y 40 m² de una excelente ampliación construida en tabiquería y losa. El banco tasará con certeza los 80 m² oficiales y asignará un valor prudente a la ampliación. Para su total tranquilidad, ya revisamos con nuestro arquitecto que la ampliación cumple con los distanciamientos de la OGUC y califica para regularización abreviada bajo la Ley 20.898, trámite que podemos gestionar paralelamente."',
            tips: [
              'Sé 100% transparente sobre los m² recepcionados para evitar que la operación caiga en la tasación bancaria.',
              'Verifica que el precio de venta refleje razonablemente la condición normativa de la propiedad.'
            ]
          }
        ],
        caseStudy: {
          title: 'Caída de compraventa por deuda de $4.500.000 en Gastos Comunes',
          scenario: 'Un comprador firmó promesa de compraventa de un departamento en Las Condes. Al solicitar la liquidación para la firma de la escritura, el administrador del edificio informó una deuda acumulada de gastos comunes de $4.500.000 que el vendedor no tenía cómo pagar.',
          errorCometido: 'No solicitar el Certificado de Gastos Comunes emitido por la administración al momento de la promesa.',
          solucionProfesional: 'Bajo la Ley 21.442, el corredor debió estipular en la promesa la retención notarial de fondos del precio de venta para el pago directo a la cuenta del condominio.',
          leccionClave: 'Las deudas de gastos comunes siguen a la unidad y gozan de privilegio legal conforme a la Ley 21.442.'
        },
        quiz: [
          {
            id: 'q-m2-5',
            question: 'Según la Ley N° 21.442 de Copropiedad Inmobiliaria, ¿qué documento es exigible ante Notario para acreditar que una unidad no tiene deudas pendientes con la comunidad?',
            options: [
              'Certificado de Deudas de Gastos Comunes emitido por el Administrador del condominio.',
              'Una declaración jurada simple del conserje.',
              'Certificado de Dominio Vigente del CBR.',
              'Certificado de Avalúo Fiscal del SII.'
            ],
            correctIndex: 0,
            explanation: 'La Ley 21.442 establece que el administrador del condominio debe emitir el Certificado de Gastos Comunes para ser inserto o presentado en la Notaría al escriturar.'
          }
        ],
        practicalFeedback: [
          {
            id: 'fb-m2-5',
            prompt: 'Al captar una casa, el propietario te muestra un quincho y segundo piso de 50 m² sin permiso municipal. ¿Cómo incorporas este dato en la Ficha Técnica y en la estrategia de precio?',
            rubricCriteria: [
              'Informar detalladamente en la Ficha Técnica: "m² útiles construidos: X m² recepcionados DOM + Y m² ampliación sin recepción".',
              'Explicar al propietario que los compradores con crédito hipotecario dependerán del criterio del perito tasador.',
              'Evaluar la factibilidad de regularización previa mediante la Ley del Mono (Ley 20.898) para maximizar el valor de tasación.',
              'Blindar la cláusula de tasación en la promesa de compraventa.'
            ],
            sampleModelAnswer: '— "Don [Propietario], para garantizar un proceso transparente y evitar caídas en la tasación del banco, consignaremos en la ficha técnica los 90 m² recepcionados y los 50 m² de la ampliación. Le propongo consultar con nuestro arquitecto revisor la factibilidad de ingresar la regularización por Ley 20.898; de esta manera el perito del banco podrá validar el 100% de la superficie construida, protegiendo el precio acordado."',
            expertTips: 'Un corredor profesional que sabe calcular la regularización municipal gana la confianza de vendedores e inmobiliarias.'
          }
        ]
      }
    ]
  },
  {
    id: 'modulo-3',
    number: 3,
    title: 'Módulo 3: Cómo Valorar una Propiedad y Realizar Tasación de un Bien Raíz Urbano',
    subtitle: 'Estatus Normativo y Físico: IPT, OGUC, Estudio de Cabida, Métodos de Tasación, Clases A-I y Categorías 1-6',
    badge: 'Módulo 3 • Tasaciones & Urbanismo',
    color: 'from-emerald-600 to-teal-700',
    iconName: 'Sparkles',
    description: 'Domina los Instrumentos de Planificación Territorial (IPT), Ordenanza General de Urbanismo y Construcciones (OGUC), Estudio de Cabida Simplificado, Principios de Tasación (Sustitución, Mayor y Mejor Uso, Anticipación), Métodos Comparativo, Residual, Costo de Reposición y Capitalización de Renta, y la tabla de Clases A a I del MINVU/SII.',
    lessons: [
      {
        id: 'm3-l1',
        moduleId: 'modulo-3',
        title: '3.1 Instrumentos de Planificación Territorial (IPT) y Estudio de Cabida Simplificado',
        durationMinutes: 35,
        description: 'Jerarquía normativa: Plan Nacional, Regional, PRMS, Plan Regulador Comunal (PRC), Plan Seccional y OGUC. Variables de cabida predial.',
        summaryKeyPoints: [
          'Jerarquía de los IPT: 1) Plan Nacional, 2) Plan Regional de Desarrollo Urbano, 3) Plan Regulador Intercomunal o Metropolitano (PRMS Santiago, Valparaíso, Concepción), 4) Plan Regulador Comunal (PRC), 5) Plan Seccional.',
          'Ordenanza General de Urbanismo y Construcciones (OGUC, D.S. 47 MINVU 1992): Fija los estándares técnicos a nivel nacional.',
          'Certificado de Informaciones Previas (CIP): Documento oficial de la DOM que define las normas urbanísticas aplicables al predio.',
          'Variables de Cabida: Coeficiente de Constructibilidad, Coeficiente de Ocupación de Suelo, Superficie Predial Mínima, Frente Mínimo, Distanciamientos, Rasante, Altura Máxima, Adosamientos y Sistemas de Agrupamiento (Aislado, Pareado, Fachada Continua).'
        ],
        contentSections: [
          {
            heading: 'Ejemplo Práctico de Estudio de Cabida Simplificado (Diapositiva 54)',
            body: 'Supongamos un terreno urbano de 1.250 m² (50m de fondo x 25m de frente) con los siguientes parámetros del PRC / CIP:',
            bulletPoints: [
              '• Superficie Predial Mínima: 1.000 m² (Cumple con 1.250 m²).',
              '• Frente Predial Mínimo: 20 m (Cumple con 25 m).',
              '• Coeficiente Máximo de Constructibilidad: 4,0 -> Superficie máxima edificable = 1.250 m² x 4,0 = 5.000 m² construibles totales.',
              '• Coeficiente Máximo de Ocupación de Suelo: 0,5 -> Huella máxima en 1er piso = 1.250 m² x 0,5 = 625 m².',
              '• Distanciamientos: Antejardín 5m, Medianeros 5m.',
              '• Sistema de Agrupamiento: Aislado (Adosamiento: 0%).',
              '• Uso de Suelo Permitido: Residencial.'
            ]
          }
        ],
        scripts: [
          {
            id: 'scr-m3-1',
            title: 'Presentación de Potencial de Cabida a un Inversionista o Inmobiliaria',
            situation: 'El corredor ofrece un terreno urbano para desarrollo habitacional en altura o casas.',
            script: '— "Estimado [Inversionista], este terreno de 1.250 m² cuenta con CIP vigente en Zona Residencial Mixta. Con su coeficiente de constructibilidad de 4.0 y ocupación de 0.5, permite desarrollar hasta 5.000 m² construidos con una huella de 625 m² en primer piso. La rasante y distanciamientos de 5m permiten optimizar una rentabilidad de proyecto superior al 18% anual."',
            tips: [
              'Adjunta siempre el CIP de la DOM oficial.',
              'Calcula la repercusión de suelo por m² útil edificable.'
            ]
          }
        ],
        caseStudy: {
          title: 'Venta de terreno sin verificar el coeficiente de ocupación',
          scenario: 'Un comprador adquirió un terreno de 500 m² pensando que podía techar 450 m² en primer piso para un taller comercial. Al solicitar permiso en la DOM, descubrió que la zona solo permitía uso residencial con ocupación de suelo máxima de 0.4 (200 m²).',
          errorCometido: 'No se solicitó el CIP antes de firmar la promesa ni se incluyó condición de uso de suelo.',
          solucionProfesional: 'Siempre solicitar el CIP en la DOM previo a ofertar para verificar uso permitido y coeficientes de constructibilidad/ocupación.',
          leccionClave: 'El valor de un terreno no radica en sus metros cuadrados de suelo, sino en lo que el PRC permite construir sobre él.'
        },
        quiz: [
          {
            id: 'q-m3-1',
            question: 'Si un terreno tiene 1.000 m² y el CIP establece un Coeficiente de Constructibilidad de 3,0 y Ocupación de Suelo de 0,4, ¿cuál es el total construible y la huella en primer piso?',
            options: [
              '3.000 m² totales construibles y 400 m² de ocupación en primer piso.',
              '1.000 m² totales y 300 m² en primer piso.',
              '4.000 m² totales y 500 m² en primer piso.',
              '300 m² totales y 40 m² en primer piso.'
            ],
            correctIndex: 0,
            explanation: 'Constructibilidad = 1.000 m² x 3,0 = 3.000 m² totales. Ocupación de Suelo = 1.000 m² x 0,4 = 400 m² máximos en la planta del primer piso.'
          }
        ],
        practicalFeedback: [
          {
            id: 'fb-m3-1',
            prompt: 'Si un cliente desea comprar una casa esquina para instalar una clínica odontológica o un café, ¿qué 3 variables del Certificado de Informaciones Previas (CIP) debes auditar obligatoriamente?',
            rubricCriteria: [
              'Uso de Suelo Permitido: Verificar si la zona admite equipamiento de salud o comercio/servicios según el PRC.',
              'Línea Oficial y Afectación a Utilidad Pública: Comprobar que no exista expropiación o ensanche vial pendiente.',
              'Exigencia de Estacionamientos: Revisar la cantidad de estacionamientos vehiculares y de bicicletas requeridos por m² según la OGUC y el PRC.'
            ],
            sampleModelAnswer: 'Debes revisar: 1) Usos de Suelo Permitidos y Prohibidos (confirmar que la zona permita Equipamiento Comercial o de Salud), 2) Declaratoria a Utilidad Pública (verificar que no esté afecta a expropiación por ensanche de calles en la DOM o Serviu), y 3) Dotación de Estacionamientos normativos exigidos por la ordenanza comunal.',
            expertTips: 'Nunca permitas que un cliente firme una promesa comercial sin una cláusula resolutoria sujeta a la obtención del Permiso de Edificación y Cambio de Destino en la DOM.'
          }
        ]
      },
      {
        id: 'm3-l2',
        moduleId: 'modulo-3',
        title: '3.2 Principios, Metodologías de Tasación, Clases A-I y Categorías 1-6',
        durationMinutes: 40,
        description: 'Principios de Sustitución, Mayor y Mejor Uso, Anticipación, Temporalidad. Los 4 métodos de tasación. Clasificación de estructuras según MINVU/SII.',
        summaryKeyPoints: [
          'Los 6 Principios de Tasación: 1) Sustitución (bienes equivalentes), 2) Mayor y Mejor Uso (uso legal y financieramente óptimo), 3) Contribución (un m² extra no siempre aporta valor proporcional), 4) Anticipación (valor presente de flujos futuros), 5) Temporalidad (valor vigente a la fecha), 6) Finalidad.',
          'Los 4 Métodos de Tasación: Método Comparativo / Valor de Mercado, Método de Valor Residual (terrenos edificables), Método de Costo de Reposición (físico + depreciación), y Método de Capitalización de Renta.',
          'Fórmula de Capitalización de Renta (Diapositiva 65): Valor = Renta Neta Anual / Tasa de Capitalización (Cap Rate). Ejemplo: Valor $141.500.000 x 5% (0,05) = $7.116.000 anual ($593.000 x 12 meses).',
          'Clases de Edificación: Clase A (Acero), Clase B (Hormigón armado), Clase C (Albañilería ladrillo confinado), Clase D (Bloques/piedra), Clase E (Madera), Clase F (Adobe), Clase G (Prefabricada metálica), Clase H (Prefabricada madera), Clase I (Paneles/poliestireno con mortero).',
          'Categorías de Edificación: 1. Superior/Lujo, 2. Buena, 3. Corriente/Media, 4. Regular/Media-Inferior, 5. Inferior, 6. Deficiente.'
        ],
        contentSections: [
          {
            heading: 'Tabla de Clases de Edificación MINVU / SII',
            body: 'Todo informe de tasación oficial en Chile clasifica la estructura soportante en las siguientes categorías técnicas:',
            bulletPoints: [
              '• CLASE A: Estructura soportante de acero. Entrepisos de perfiles de acero o losas de hormigón armado.',
              '• CLASE B: Estructura soportante de hormigón armado o mixta de acero con hormigón. Losas de hormigón armado.',
              '• CLASE C: Muros soportantes de albañilería de ladrillo confinado entre pilares y cadenas de hormigón armado.',
              '• CLASE D: Muros soportantes de albañilería de bloques de hormigón o piedra confinados.',
              '• CLASE E: Estructura soportante de madera. Paneles de fibrocemento, yeso-cartón o tabiquería.',
              '• CLASE F: Construcciones de adobe, tierra-cemento u otros materiales livianos aglomerados.',
              '• CLASE G: Prefabricadas con estructura metálica.',
              '• CLASE H: Prefabricadas de madera.',
              '• CLASE I: Placas o paneles prefabricados (hormigón liviano o poliestireno con malla de acero y mortero proyectado).'
            ]
          }
        ],
        scripts: [
          {
            id: 'scr-m3-2',
            title: 'Defensa del Precio de Tasación ante un Comprador que Oferta a la Baja',
            situation: 'El comprador ofrece 20% menos argumentando que hay casas publicadas más baratas en la comuna.',
            script: '— "Don [Nombre], las propiedades que usted menciona son Clase E de madera de autoconstrucción. Esta propiedad es una edificación Clase C de albañilería confinada con losa de hormigón armado y Categoría 2 (Buena), con recepción final de la DOM de 110 m². El costo de reposición y los testigos comparables del sector validan plenamente el valor de UF 4.100. Con gusto podemos revisar la planilla técnica de tasación."',
            tips: [
              'Utiliza argumentos técnicos fundamentados en la clase de edificación.',
              'Muestra la diferencia entre publicaciones emocionales y tasación real.'
            ]
          }
        ],
        caseStudy: {
          title: 'Error de cálculo en la tasa de capitalización (Cap Rate)',
          scenario: 'Un corredor le vendió a un inversionista un departamento prometiéndole un retorno del 10% anual, calculando únicamente el arriendo bruto sin descontar contribuciones, vacancia (5%), gastos comunes de administración y mantenciones.',
          errorCometido: 'Confundir rentabilidad bruta con el Cap Rate neto real.',
          solucionProfesional: 'El cálculo profesional de Capitalización de Rentas descuenta el 10-15% de gastos operacionales e impuestos territoriales sobre la renta bruta anual para obtener el ingreso operacional neto (NOI).',
          leccionClave: 'La tasación por renta profesional siempre se calcula sobre el Ingreso Operacional Neto (NOI), no sobre el ingreso bruto teórico.'
        },
        quiz: [
          {
            id: 'q-m3-2',
            question: 'Según la clasificación técnica del MINVU/SII, ¿qué clase de edificación corresponde a muros de albañilería de ladrillo confinado entre pilares y cadenas de hormigón?',
            options: ['Clase A', 'Clase C', 'Clase E', 'Clase F'],
            correctIndex: 1,
            explanation: 'La Clase C corresponde a construcciones con muros soportantes de albañilería de ladrillo confinado entre pilares y cadenas de hormigón armado.'
          }
        ],
        practicalFeedback: [
          {
            id: 'fb-m3-2',
            prompt: 'Un propietario sobrevalora su casa en un 40% porque dice que le tiene "mucho cariño" y que gastó dinero en remodelaciones estéticas. ¿Cómo le explicas el Principio de Contribución y el Método Comparativo de Mercado?',
            rubricCriteria: [
              'Explicar el Principio de Contribución: el costo de una mejora no siempre agrega el mismo valor económico de reventa.',
              'Mostrar una muestra de 5 a 8 testigos de propiedades vendidas (no solo publicadas) en el mismo cuadrante urbano.',
              'Calcular el precio justo por m² útil recepcionado para evitar que el inmueble se queme y pase meses estancado en el mercado.'
            ],
            sampleModelAnswer: '— "Don [Nombre], entiendo el gran valor afectivo y la calidad de sus terminaciones. Sin embargo, en tasación profesional rige el Principio de Contribución y Sustitución: los compradores y los tasadores bancarios comparan el valor por m² construido Clase C con las casas similares vendidas en su misma manzana. Si salimos un 40% sobre el mercado, ayudaremos a que se vendan las casas de los vecinos mientras la suya pierde vigencia."',
            expertTips: 'Presenta siempre un Informe de Análisis Comparativo de Mercado (ACM) visual con gráficos de precios reales de cierre.'
          }
        ]
      },
      {
        id: 'm3-l3',
        moduleId: 'modulo-3',
        title: '3.3 Elaboración Profesional del Informe de Tasación Urbana (ACM) y Métricas de Rendimiento',
        durationMinutes: 30,
        description: 'Estructura formal del Informe de Tasación: Identificación, Antecedentes de Dominio, Características del Sector, Descripción Edificatoria, Homogeneización de Muestras y Conclusión de Valor.',
        summaryKeyPoints: [
          'Estructura del Informe de Tasación: 1) Solicitante y objetivo, 2) Ubicación y datos CBR/SII, 3) Entorno urbano y equipamiento, 4) Terreno y cabida, 5) Construcciones (Clase y Categoría), 6) Planilla de Homogeneización de Testigos, 7) Conclusión y Valor de Liquidación.',
          'Factores de Homogeneización: Ajuste por superficie, frente predial, estado de conservación, ubicación en la cuadra y factor de negociación (descuento del 5% al 8% sobre avisos publicados).',
          'Métricas de Inversión Inmobiliaria: Cap Rate Neto (Renta Neta / Precio Compra), Rentabilidad Bruta, Payback Period (Años de recuperación) y Relación Precio/Arriendo (PER Inmobiliario).'
        ],
        contentSections: [
          {
            heading: 'Estructura Estándar de un Informe de Tasación Profesional',
            body: 'Un informe técnico de tasación para clientes e instituciones bancarias debe contener 6 capítulos obligatorios:',
            bulletPoints: [
              '1. Ficha General: Dirección, Rol de Avalúo SII, Comuna, Fojas/Número/Año en el CBR.',
              '2. Estatus Normativo: Zona del Plan Regulador Comunal, CIP, coeficientes de constructibilidad y ocupación.',
              '3. Descripción Física: Clase de estructura (A a I), Categoría (1 a 6), edad cronológica y estado de conservación.',
              '4. Cuadro de Superficies: M² de terreno, M² útiles recepcionados en DOM, M² de ampliaciones y terrazas.',
              '5. Muestra de Mercado: Mínimo 5 testigos comparables ajustados por factores de tiempo, superficie y negociación.',
              '6. Determinación de Valores: Valor de Mercado Comercial en UF y Valor de Venta Rápida / Liquidación (descuento del 10%).'
            ]
          }
        ],
        scripts: [
          {
            id: 'scr-m3-3',
            title: 'Presentación del ACM al Propietario en la Captación',
            situation: 'Entrega del dossier de tasación en la reunión presencial de fijación de precio.',
            script: '— "Don [Nombre], le hago entrega del Estudio de Mercado y Tasación Técnica de su inmueble. Tras analizar 6 propiedades comparables en un radio de 500 metros y aplicar la tabla de depreciación por antigüedad y clase constructiva C-3, el valor óptimo de colocación es de UF 5.200, permitiendo un tiempo estimado de venta de 45 a 60 días."',
            tips: [
              'Entrega el informe anillado o en PDF con alta calidad gráfica.',
              'Destaca la diferencia entre el valor de tasación comercial y el valor de liquidación bancaria.'
            ]
          }
        ],
        caseStudy: {
          title: 'El error de tasar un departamento considerando el precio de lista de portales',
          scenario: 'Un corredor tasó un departamento en UF 4.800 basándose exclusivamente en los precios publicados en portales web. Tras 4 meses sin ofertas, constató que los precios reales de cierre en el conservador eran de UF 4.100.',
          errorCometido: 'No aplicar factor de corrección por negociación (5-10%) ni verificar inscripciones reales en el CBR.',
          solucionProfesional: 'Aplicar siempre un factor de ajuste del 5% al 10% sobre los precios de oferta inicial en portales.',
          leccionClave: 'El precio publicado en internet es la aspiración del vendedor; el precio de tasación real es el valor de transacción con dinero en mano.'
        },
        quiz: [
          {
            id: 'q-m3-3',
            question: '¿Por qué se aplica un factor de descuento por negociación (5% a 10%) a los testigos de portales inmobiliarios en un informe de tasación?',
            options: [
              'Porque los precios publicados en portales corresponden a valores de oferta que casi siempre sufren rebajas en la negociación de cierre.',
              'Para pagar menos impuestos en el SII.',
              'Porque los corredores cobran el 10% de comisión.',
              'Por ordenanza de la Dirección de Obras Municipales.'
            ],
            correctIndex: 0,
            explanation: 'Los precios de aviso en portales web son expectativas iniciales de venta; en la práctica chilena existe un margen habitual de rebaja del 5% al 10% al cerrar la promesa.'
          }
        ],
        practicalFeedback: [
          {
            id: 'fb-m3-3',
            prompt: 'Un inversionista te pide calcular si le conviene comprar un departamento en UF 2.400 que genera un arriendo mensual de $420.000 con gastos de contribuciones y vacancia de $50.000 mensuales. ¿Cómo calculas su Cap Rate neto?',
            rubricCriteria: [
              'Calcular el Ingreso Operacional Neto (NOI) anual: ($420.000 - $50.000) x 12 = $4.440.000.',
              'Convertir el valor de compra de UF a pesos o el arriendo a UF.',
              'Aplicar la fórmula: Cap Rate = NOI Anual / Valor Total de Compra.',
              'Interpretar si una tasa del 5% al 6% es competitiva en el mercado chileno actual.'
            ],
            sampleModelAnswer: '1) Ingreso Neto Mensual: $420.000 - $50.000 = $370.000. 2) NOI Anual: $370.000 x 12 = $4.440.000. 3) Valor Inmueble (a UF $38.000 aprox): UF 2.400 x $38.000 = $91.200.000. 4) Cap Rate Neto = $4.440.000 / $91.200.000 = 4,87% anual neto. Representa una rentabilidad equilibrada y defensiva en zonas consolidadas.',
            expertTips: 'Un Cap Rate neto superior al 5,5% en departamentos residenciales en Chile es considerado de alto rendimiento; tasas inferiores al 3,5% indican propiedades sobrevaloradas respecto a su canon de arriendo.'
          }
        ]
      },
      {
        id: 'm3-l4',
        moduleId: 'modulo-3',
        title: '3.4 Tasación de Terrenos Urbanos y Método Residual Dinámico',
        durationMinutes: 35,
        description: 'Cómo calcular el valor máximo admisible del suelo urbano a través del Método Residual: Incidencia del suelo (15-25%), costos directos de construcción, margen inmobiliario y velocidad de absorción.',
        summaryKeyPoints: [
          'El suelo urbano no tiene un valor intrínseco por sí mismo, sino que su valor es derivado de la capacidad constructiva autorizada por el Plan Regulador Comunal (PRC).',
          'Fórmula del Método Residual: Valor del Suelo = Ingreso Total por Ventas de Inmuebles Terminados (Ventas) - [Costos de Construcción + Costos Indirectos/Permisos + Gastos Financieros + Margen de Utilidad del Desarrollador].',
          'Incidencia del Suelo: En el mercado inmobiliario chileno, el costo del terreno representa habitualmente entre el 15% y el 25% del total de las ventas proyectadas del edificio.',
          'Factores de Castigo en Terrenos: Forma irregular (factor fondo/frente), servidumbres de paso, napas freáticas altas (costos de socalzado/muros pantalla) y declaratorias de ensanche vial.'
        ],
        contentSections: [
          {
            heading: 'El Método Residual Paso a Paso',
            body: 'Para tasar un paño inmobiliario apto para edificación en altura:',
            bulletPoints: [
              '1. Determinar la Superficie Edificable Máxima: Aplicar el Coeficiente de Constructibilidad del CIP descontando áreas no computables (estacionamientos subterráneos, bodegas y terrazas).',
              '2. Proyectar las Ventas Totales (Inflow): Estimar el valor de venta promedio por m² útil terminado basado en un ACM de proyectos nuevos en verde/blanco del cuadrante.',
              '3. Calcular los Costos Directos (Outflow): Estimar el costo de construcción por m² según la clase MINVU (habitualmente 25 a 35 UF/m² para Clase B hormigón armado).',
              '4. Incorporar Costos Indirectos y Margen: Aportes al Espacio Público (Ley 20.958), derechos municipales DOM, marketing (2,5%), costos financieros del crédito enlace/construcción y utilidad de la inmobiliaria (12% a 18%).',
              '5. Despejar el Valor Residual del Terreno: La diferencia resultante fija el precio máximo que una constructora puede pagar por el paño sin comprometer su rentabilidad.'
            ]
          },
          {
            heading: 'Repercusión e Incidencia de Suelo por M² Construible',
            body: 'El indicador clave de negociación entre el corredor y la inmobiliaria es la incidencia:',
            bulletPoints: [
              '• Incidencia = Valor del Terreno / M² Útiles Vendibles Totales.',
              '• Rangos de Mercado en Santiago: Santiago Centro (7 a 10 UF/m² de incidencia), Ñuñoa/San Miguel (10 a 16 UF/m²), Providencia/Las Condes (18 a 30 UF/m²).',
              '• Si un dueño pide un valor de suelo que genera una incidencia del 35%, ningún desarrollador comprará el paño por inviabilidad financiera.'
            ]
          }
        ],
        scripts: [
          {
            id: 'scr-m3-4',
            title: 'Negociación de Terreno Urbano con Desarrollador Inmobiliario',
            situation: 'El corredor ofrece un paño de 1.800 m² a la gerencia de adquisiciones de una inmobiliaria.',
            script: '— "Estimado [Gerente de Desarrollo], le presento este paño de 1.800 m² en Zona R3 con constructibilidad 3.5. Permite desarrollar un proyecto de 6.300 m² vendibles. Al precio de venta solicitado de UF 75.000, la incidencia de suelo se sitúa en 11,9 UF/m², lo que permite un margen neto de proyecto del 16,5% considerando ventas a 68 UF/m² en el sector. Adjunto CIP y estudio preliminar de cabida."',
            tips: [
              'Habla en términos de incidencia por m² vendible y TIR del proyecto.',
              'Acompaña siempre la propuesta con el CIP de la DOM y certificado de no expropiación.'
            ]
          }
        ],
        caseStudy: {
          title: 'Terreno invendible por fijar precio en m² de superficie en vez de cabida',
          scenario: 'Un propietario de un terreno de 2.000 m² exigía UF 50/m² ($100.000 UF) porque un vecino comercial vendió a ese valor. Sin embargo, el PRC de su manzana limitaba la altura a solo 3 pisos (constructibilidad 1.2), haciendo inviable un edificio.',
          errorCometido: 'Tasar el terreno por superficie bruta sin aplicar el Método Residual basado en el PRC.',
          solucionProfesional: 'El corredor demostró mediante la planilla residual que con constructibilidad 1.2 el valor óptimo de compra para casas en condominio era de UF 22/m².',
          leccionClave: 'El valor del suelo lo determina la norma urbanística de edificación del CIP, no los metros cuadrados de tierra plana.'
        },
        quiz: [
          {
            id: 'q-m3-4',
            question: 'En la tasación inmobiliaria chilena, ¿qué porcentaje de las ventas totales proyectadas de un edificio residencial suele representar habitualmente la incidencia del costo del terreno?',
            options: [
              'Entre el 15% y el 25% del valor total de ventas.',
              'El 80% del valor de ventas.',
              'El 2% del valor de ventas.',
              'El 50% exacto por ley.'
            ],
            correctIndex: 0,
            explanation: 'La incidencia estándar del suelo en proyectos inmobiliarios urbanos en Chile fluctúa entre el 15% y el 25% de la facturación total esperada del desarrollo.'
          }
        ],
        practicalFeedback: [
          {
            id: 'fb-m3-4',
            prompt: 'Un propietario tiene una casa antigua en un terreno de 800 m² en una zona con constructibilidad 4.0 y altura libre. ¿Cómo le fundamentas que su casa vale por el potencial del terreno y no por los metros construidos de adobe?',
            rubricCriteria: [
              'Explicar el Principio de Mayor y Mejor Uso: el valor del inmueble está dado por el uso más rentable y normativamente permitido.',
              'Calcular el potencial de edificación (800 m² x 4.0 = 3.200 m² construibles) para una inmobiliaria.',
              'Deducir el costo de demolición y retiro de escombros de la estructura de adobe sin valor residual.',
              'Presentar una propuesta de venta a desarrolladores o constructoras con estudio de cabida.'
            ],
            sampleModelAnswer: '— "Don [Nombre], conforme al Principio de Mayor y Mejor Uso, su propiedad no se debe vender como vivienda unifamiliar de adobe, sino como paño de desarrollo inmobiliario. Su terreno permite construir hasta 3.200 m² en altura según el CIP. Una inmobiliaria pagará mucho más por la cabida de suelo que lo que pagaría una familia particular por remodelar la casa antigua, deduciendo únicamente los costos de demolición."',
            expertTips: 'Unir dos o tres casas contiguas para armar un paño inmobiliario permite captar comisiones del 2% sobre valores de venta mucho más altos.'
          }
        ]
      },
      {
        id: 'm3-l5',
        moduleId: 'modulo-3',
        title: '3.5 Homologación de Muestras ACM, Coeficientes de Ajuste & Valoración Pericial',
        durationMinutes: 30,
        description: 'Técnicas avanzadas de homogenización en el Análisis Comparativo de Mercado (ACM): Factores de ajuste por superficie (raíz cuadrada), piso/altura, orientación (Nororiente vs Poniente), estado de conservación y tipología.',
        summaryKeyPoints: [
          'Un ACM profesional no es un simple promedio aritmético de avisos en portales, sino una homologación matemática con factores de ponderación.',
          'Factor de Superficie (Efecto Escala): A mayor metraje, menor es el valor por m² unitario. Se aplica coeficiente de escala para nivelar comparables.',
          'Factor de Orientación y Luminosidad: En el hemisferio sur (Chile), la orientación Nororiente (NO/NE) tiene una prima de mercado de hasta +8% sobre la orientación Poniente/Sur.',
          'Factor de Piso y Altura: En edificios residenciales, cada piso superior suele incrementar el valor entre un 0,5% y 1% debido a la vista despejada y menor ruido acústico.'
        ],
        contentSections: [
          {
            heading: 'Matriz de Factores de Homologación en Tasación Urbana',
            body: 'Para ajustar el precio por m² de cada propiedad comparable respecto al inmueble objeto:',
            bulletPoints: [
              '1. Coeficiente de Negociación (Kn): Factor de 0,90 a 0,95 para descontar la expectativa inicial del aviso en portal y llegar al precio real de cierre en notaría.',
              '2. Coeficiente de Superficie (Ks): Ks = (Sup. Sujeto / Sup. Comparable)^0.12 para compensar la diferencia de metraje.',
              '3. Coeficiente de Conservación y Antigüedad (Kc): Basado en la tabla de Ross-Heidecke según el estado físico (Excelente, Bueno, Regular, Malo).',
              '4. Coeficiente de Equipamiento y Estacionamientos (Ke): Adición del valor de mercado de bodegas (50 a 100 UF) y estacionamientos subterráneos (300 a 500 UF en comunas céntricas).'
            ]
          },
          {
            heading: 'Presentación de la Curva de Tasación al Propietario',
            body: 'El corredor debe entregar un rango justificado compuesto por:',
            bulletPoints: [
              '• Precio de Liquidación Rápida (Venta en menos de 30 días): Ajustado al piso del ACM para inversionistas con fondos inmediatos.',
              '• Precio Óptimo de Mercado (Venta entre 45 y 90 días): Punto de equilibrio donde la propiedad recibe visitas continuas y ofertas serias.',
              '• Precio Fuera de Mercado (Riesgo de Quema Inmobiliaria): Valores superiores al 10% del óptimo que generan estancamiento y pérdida de tracción en portales.'
            ]
          }
        ],
        scripts: [
          {
            id: 'scr-m3-5',
            title: 'Defensa del Informe ACM ante Propietario con Expectativa Desmedida',
            situation: 'El dueño dice: "Vi que en mi mismo piso publicaron un depto en UF 5.000, así que el mío no lo vendo por menos de UF 5.200".',
            script: '— "Don [Nombre], ese departamento lleva 7 meses publicado en el portal sin venderse porque su precio está un 18% sobre el promedio transaccional real del Conservador de Bienes Raíces. Nuestro informe de tasación homologó 6 ventas efectivas recientes en su misma torre ajustando piso, orientación nororiente y estado de conservación, arrojando un valor de cierre óptimo de UF 4.450. Salir a UF 5.200 solo servirá para que los departamentos vecinos a precio de mercado se vendan más rápido gracias al suyo."',
            tips: [
              'Muestra el tiempo de publicación de los comparables desfasados de precio.',
              'Explica el concepto del "Efecto Quema": una propiedad que pasa 6 meses en portales genera la sospecha de tener fallas ocultas.'
            ]
          }
        ],
        caseStudy: {
          title: 'Venta récord en 21 días aplicando homogenización pericial',
          scenario: 'Una casa en Providencia con orientación sur estuvo 9 meses estancada en UF 12.000 con otra corredora. El nuevo corredor aplicó homogenización pericial corrigiendo el factor de luz natural y tasando en UF 10.400.',
          errorCometido: 'La corredora anterior fijó el precio comparando con casas con amplio jardín al norte sin aplicar factor de corrección de luminosidad.',
          solucionProfesional: 'Al ajustar a UF 10.400, se recibieron 4 ofertas en 2 semanas y se cerró la venta en UF 10.200 al contado.',
          leccionClave: 'La tasación técnica con factores de ajuste objetivos acorta drásticamente los tiempos de venta.'
        },
        quiz: [
          {
            id: 'q-m3-5',
            question: 'En la tasación inmobiliaria chilena, ¿qué orientación geográfica suele recibir una prima de valor más alta debido a su asoleamiento equilibrado?',
            options: [
              'Orientación Nororiente (sol de mañana en dormitorios y luminosidad continua sin calor excesivo).',
              'Orientación Sur estricta (sin luz solar directa en todo el año).',
              'Orientación Poniente baja (fuerte sobrecalentamiento en tardes de verano).',
              'Todas las orientaciones tienen exactamente el mismo valor matemático.'
            ],
            correctIndex: 0,
            explanation: 'En Chile (hemisferio sur), la orientación Nororiente es la más cotizada por recibir luz suave matinal y evitar el calor extremo de la tarde.'
          }
        ],
        practicalFeedback: [
          {
            id: 'fb-m3-5',
            prompt: 'Tienes dos departamentos idénticos en metraje en el mismo edificio: uno en piso 2 con vista al estacionamiento y otro en piso 15 con vista despejada a la cordillera. ¿Cómo justificas matemáticamente la diferencia de precio al tasarlos?',
            rubricCriteria: [
              'Aplicar el Factor de Piso / Vista (aprox. 0,5% a 1% adicional por piso).',
              'Evaluar el impacto acústico y privacidad del piso 2 respecto al piso 15.',
              'Calcular el precio de lista diferencial en el ACM respetando la realidad del mercado.',
              'Explicar el argumento de venta diferenciado para cada perfil de comprador (arriendo vs usuario final).'
            ],
            sampleModelAnswer: '— "En la metodología de tasación urbana, se aplica un factor de ajuste por altura y vista panorámica. El departamento en piso 15 goza de vista despejada a la cordillera y menor contaminación acústica, lo que representa una prima de mercado de aproximadamente un 8% a 10% sobre la unidad de piso 2. Tasamos la unidad baja en UF 3.200 (ideal para inversionista de renta) y la unidad alta en UF 3.500 (orientada a comprador final patrimonial)."',
            expertTips: 'Segmentar tipologías por piso y vista permite colocar propiedades más rápido satisfaciendo distintos bolsillos.'
          }
        ]
      }
    ]
  },
  {
    id: 'modulo-4',
    number: 4,
    title: 'Módulo 4: Financiamiento Inmobiliario y Marco Legal del Corredor',
    subtitle: 'Condiciones de Crédito, Gastos Operacionales, Proceso de 16 Pasos (60-75 días) y Legislación Aplicable',
    badge: 'Módulo 4 • Financiamiento & Leyes',
    color: 'from-purple-600 to-indigo-800',
    iconName: 'Building2',
    description: 'Conoce las entidades financieras (Bancos CMF, Mutuarias, Cooperativas, Cajas), composición del dividendo, gastos operacionales detallados, los 16 pasos cronológicos de una compraventa con crédito hipotecario (60 a 75 días), y las leyes fundamentales: DFL 458 (LGUC), Ley 21.442 (Copropiedad), Ley 18.101 (Arriendos), Art. 150 Código Civil, Posesión Efectiva y Bien Familiar.',
    lessons: [
      {
        id: 'm4-l1',
        moduleId: 'modulo-4',
        title: '4.1 Condiciones de Créditos Hipotecarios, Gastos Operacionales y Entidades Financieras',
        durationMinutes: 35,
        description: 'Tipos de entidades (Bancos CMF, Mutuarias SVS/CMF, Cooperativas, Cajas). Composición del dividendo, seguros, aporte/pie (10-20%) y desglose de gastos operacionales.',
        summaryKeyPoints: [
          'Entidades Financieras: Bancos (regulados por CMF), Cooperativas de Ahorro y Crédito, Agentes Administradores / Mutuarias (SVS-CMF), Cajas de Compensación (SUSESO-CMF).',
          'Condiciones: Plazo de 5 a 30 años, en UF o pesos, garantía hipotecaria inscrita a favor del banco libre de gravámenes, seguros obligatorios (Desgravamen con DPS y Sismo/Incendio).',
          'Dividendo vs Renta Líquida: El dividendo no debe superar el 25% a 30% de la renta líquida mensual demostrable (posibilidad de complementar renta con codeudores solidarios).',
          'Gastos Operacionales Típicos: Tasación (2,5 UF), Estudio de Títulos (3,5 UF), Redacción de Escritura (2,5 UF), Gastos Notariales ($100.000 + Instrucción $70.000), Impuesto Timbres y Estampillas (DL 3.475 art. 1 - 0,8% del crédito o 0,2% DFL2), e Inscripción en el CBR (0,2%).'
        ],
        contentSections: [
          {
            heading: 'Desglose Oficial de Gastos Operacionales Hipotecarios (Diapositiva 72)',
            body: 'Al presupuestar una operación con crédito hipotecario, el corredor debe informar con precisión estos ítems:',
            bulletPoints: [
              '1. Tasación Bancaria del Inmueble: Aprox. 2,5 UF (pagada por el comprador al banco).',
              '2. Estudio de Títulos de los Abogados del Banco: Aprox. 3,5 UF.',
              '3. Redacción de Escritura Pública Matriz: Aprox. 2,5 UF.',
              '4. Gastos Notariales: Aprox. $100.000 de escrituración + $70.000 por redacción y custodia de Instrucciones Notariales.',
              '5. Impuesto de Timbres y Estampillas (DL 3.475): 0,8% sobre el monto total del crédito otorgado (tasa preferencial para viviendas DFL2).',
              '6. Derechos Registrales de Inscripción en CBR: 0,2% del precio con tope legal de $262.200.'
            ]
          }
        ],
        scripts: [
          {
            id: 'scr-m4-1',
            title: 'Asesoría al Comprador sobre Capacidad de Dividendo y Gastos Operacionales',
            situation: 'El comprador quiere saber cuánto necesita tener ahorrado además del pie del 10% o 20%.',
            script: '— "Don [Nombre], además del 10% o 20% de pie acordado, debe presupuestar entre 30 y 45 UF para los Gastos Operacionales del banco (tasación, estudio de títulos, notaría, timbres e inscripción en el Conservador). Asimismo, recuerde que los bancos exigen que el dividendo mensual no supere el 25% o 30% de su sueldo líquido demostrado."',
            tips: [
              'Entrega una simulación escrita antes de la promesa.',
              'Verifica si el comprador califica a tasa reducida de timbres por vivienda DFL2.'
            ]
          }
        ],
        caseStudy: {
          title: 'El comprador que no consideró los gastos operacionales ni el impuesto de timbres',
          scenario: 'Un comprador tenía exactamente el 10% del pie ahorrado. Al momento de la escrituración, el banco le exigió $1.800.000 adicionales por concepto de gastos operacionales e impuesto de timbres y estampillas.',
          errorCometido: 'El corredor no le explicó la provisión de fondos obligatoria que retiene el banco al firmar.',
          solucionProfesional: 'El corredor debe entregar desde la carta oferta una planilla con el presupuesto total: Pie + Gastos Operacionales + Honorarios de Corretaje.',
          leccionClave: 'La transparencia financiera previene el colapso de la operación en el mes final de escrituración.'
        },
        quiz: [
          {
            id: 'q-m4-1',
            question: '¿Cuál es el porcentaje máximo de dividendo hipotecario mensual recomendado respecto a la renta líquida demostrable del solicitante?',
            options: ['50% a 60%', '25% a 30%', '70%', '10%'],
            correctIndex: 1,
            explanation: 'La normativa bancaria y la CMF exigen que la carga financiera del dividendo no sobrepase el 25% al 30% del ingreso líquido familiar demostrable.'
          }
        ],
        practicalFeedback: [
          {
            id: 'fb-m4-1',
            prompt: 'Un comprador desea adquirir una vivienda de UF 3.000 con un crédito hipotecario del 80% (UF 2.400) a 25 años. ¿Qué monto aproximado de pie, gastos operacionales y honorarios debe tener disponible al momento de la promesa?',
            rubricCriteria: [
              'Pie (20%): UF 600.',
              'Gastos Operacionales bancarios estimados: Aprox. 30 a 40 UF ($1.100.000 a $1.500.000).',
              'Honorarios de corretaje (2% + IVA): UF 60 + IVA = UF 71,4.',
              'Total de capital de reserva necesario: Alrededor de UF 700 a 715.'
            ],
            sampleModelAnswer: 'El comprador necesita: 1) Pie del 20%: UF 600. 2) Gastos Operacionales (tasación, estudio de títulos, timbres DFL2, notaría y CBR): aprox. UF 35. 3) Honorarios de corretaje (2% + IVA): UF 71,4. Total requerido de capital líquido: UF 706,4 (aprox. $27.000.000).',
            expertTips: 'Presentar este desglose en una sola hoja membretada de la corredora fideliza al comprador y evita cancelaciones de promesas por falta de liquidez en notaría.'
          }
        ]
      },
      {
        id: 'm4-l2',
        moduleId: 'modulo-4',
        title: '4.2 El Proceso de Compraventa con Crédito Hipotecario en 16 Pasos y Marco Legal',
        durationMinutes: 40,
        description: 'Cronología completa de 60 a 75 días desde la pre-aprobación hasta la entrega de fondos. Marco legal chileno: Leyes 21.442, 18.101, Art. 150 CC, Bien Familiar y Posesión Efectiva.',
        summaryKeyPoints: [
          'La línea de tiempo con crédito hipotecario tarda entre 60 y 75 días en Santiago.',
          'Los 16 pasos cronológicos: Pre-aprobación (24-48 hrs), DPS / Exámenes médicos, Aprobación de monto máximo, Cierre comercial, Coordinación de Tasación bancaria + Promesa + Entrega de Carpeta Legal, Informe de tasación OK, Firma de Promesa e Instrucciones, Entrega de carpeta a abogados del banco, Estudio de títulos y subsanación de reparos, Cierre de condiciones y borrador de escritura, Firma de partes en Notaría con Instrucciones por el pie, Firma de banco alzante y banco financista, Notario cierra escritura, Inscripción en CBR (7-15 días), Verificación de inscripciones y emisión de orden de pago al vendedor, Activación de instrucciones notariales y entrega de llaves.',
          'Marco Legal: DFL 458 (Ley General de Urbanismo y Construcciones), Ley 21.442 (Nueva Ley de Copropiedad Inmobiliaria), Ley 18.101 (Arrendamientos urbanos), DL 2.186 (Expropiaciones), Leyes 19.932 y 20.007 (Ventas en verde/blanco con póliza).',
          'Casos Legales Críticos: Patrimonio reservado de la mujer casada (Art. 150 Código Civil), Posesión Efectiva Intestada con pago de impuesto a la herencia en SII, Certificado de No Declaración de Bien Familiar (CBR) e Interdicciones judiciales.'
        ],
        contentSections: [
          {
            heading: 'Los 16 Pasos Cronológicos de la Compraventa Hipotecaria (Diapositivas 75 a 79)',
            body: 'El corredor debe liderar y monitorear cada uno de estos hitos:',
            bulletPoints: [
              '1. Pre-aprobación bancaria (24 a 48 hrs con ejecutivo presencial).',
              '2. Entrega de estado de situación y antecedentes de renta.',
              '3. Declaración Personal de Salud (DPS) y exámenes para seguro de desgravamen.',
              '4. Banco emite Carta de Aprobación definitiva de monto máximo.',
              '5. Solicitante elige la propiedad y el corredor inicia cierre de negocio.',
              '6. Los 3 pasos inmediatos del corredor: A) Coordinar tasación, B) Preparar Promesa e Instrucciones Notariales, C) Entregar Carpeta Legal.',
              '7. Informe de tasación OK favorable.',
              '8. Firma de Promesa e Instrucciones Notariales en Notaría.',
              '9. Estudio de Títulos por abogados del banco y subsanación de observaciones.',
              '10. Cierre de Condiciones y Borrador de Escritura Pública.',
              '11. Firma de comprador y vendedor en Notaría designada + depósito de Vale Vista del pie en Instrucciones.',
              '12. Comparecencia y firma de cónyuges según régimen matrimonial.',
              '13. Firma de banco alzante (si vendedor tenía deuda) y banco comprador + Notario autoriza y cierra.',
              '14. Empresa de gestión legal inscribe compraventa e hipoteca en el CBR respectivo.',
              '15. Verificación de inscripción en CBR -> Banco emite Orden de Pago al vendedor.',
              '16. Vendedor recibe su dinero, corredor cobra su Vale Vista en Notaría y se realiza la entrega material de la propiedad.'
            ]
          },
          {
            heading: 'Marco Legal y Casos Reales del Corredor',
            body: 'Aspectos jurídicos indispensables de verificar:',
            bulletPoints: [
              '• Artículo 150 Código Civil: Bienes adquiridos por la mujer casada con su trabajo o profesión separada de su marido forman su patrimonio reservado y puede venderlos por sí sola.',
              '• Posesión Efectiva Intestada: Requiere resolución exenta del Registro Civil, Formulario 4423 del SII (pago o exención del impuesto a las herencias) e Inscripción Especial de Herencia en el CBR.',
              '• Bien Familiar: Si una propiedad fue declarada judicialmente Bien Familiar por el Tribunal de Familia, no se puede enajenar ni gravar sin la autorización expresa del cónyuge no propietario (verificar con Certificado del CBR).'
            ]
          }
        ],
        scripts: [
          {
            id: 'scr-m4-2',
            title: 'Verificación Legal de Vendedora Casada bajo el Artículo 150 CC',
            situation: 'Una propietaria casada en sociedad conyugal desea vender un departamento adquirido con sus propios ingresos.',
            script: '— "Estimada [Cliente], para acreditar ante el banco y la Notaría que la propiedad pertenece a su patrimonio reservado bajo el Artículo 150 del Código Civil, debemos adjuntar a la carpeta legal su contrato de trabajo de la época de adquisición, las liquidaciones de sueldo de ese período y la constancia expresa en la escritura de compraventa original."',
            tips: [
              'Verifica que en la escritura de adquisición conste expresamente la comparecencia del Art. 150 CC.',
              'Adjunta certificado de matrimonio actualizado del Registro Civil.'
            ]
          }
        ],
        caseStudy: {
          title: 'Venta frustrada por herederos sin Inscripción Especial de Herencia',
          scenario: 'Cuatro hermanos prometieron vender la casa de sus padres fallecidos. Al llegar al estudio de títulos bancario, se constató que tenían la posesión efectiva del Registro Civil pero nunca inscribieron la posesión efectiva ni la Inscripción Especial de Herencia en el Registro de Propiedad del CBR.',
          errorCometido: 'Pensar que la resolución del Registro Civil transfiere automáticamente el dominio registral.',
          solucionProfesional: 'El corredor debe tramitar previamente la inscripción de la Posesión Efectiva en el Registro de Propiedad del CBR y la Inscripción Especial de Herencia a nombre de todos los comuneros.',
          leccionClave: 'Nadie puede disponer de un inmueble hereditario sin tener inscrita la Posesión Efectiva y la Inscripción Especial de Herencia en el CBR respectivo.'
        },
        quiz: [
          {
            id: 'q-m4-2',
            question: '¿Qué dispone el Artículo 150 del Código Civil respecto a la mujer casada en Sociedad Conyugal que ejerce un trabajo o profesión separada?',
            options: [
              'No puede comprar ni vender ningún bien sin autorización de su marido.',
              'Se considera separada de bienes respecto a los bienes adquiridos con el fruto de su trabajo, pudiendo administrarlos y disponer de ellos libremente.',
              'Todos los bienes pasan automáticamente a nombre de sus hijos.',
              'Debe pagar el doble de contribuciones en la Tesorería.'
            ],
            correctIndex: 1,
            explanation: 'El Artículo 150 del Código Civil establece el Patrimonio Reservado de la mujer casada que trabaja, permitiéndole adquirir, administrar y enajenar bienes libremente.'
          }
        ],
        practicalFeedback: [
          {
            id: 'fb-m4-2',
            prompt: 'En el paso 13 del flujo de compraventa hipotecaria, el banco alzante del vendedor demora 3 semanas en firmar el alzamiento de hipoteca. ¿Cómo debe gestionar el corredor esta demora para evitar que venza el plazo de la promesa?',
            rubricCriteria: [
              'Redactar de inmediato un Anexo Modificatorio de Prórroga de Promesa de Compraventa en Notaría.',
              'Solicitar al ejecutivo hipotecario el número de carátula o minuta de alzamiento enviada a la fiscalía del banco acreedor.',
              'Mantener informadas a ambas partes por escrito para que ninguna active la cláusula penal por retraso imputable a terceros bancarios.'
            ],
            sampleModelAnswer: '1) Contactar al área de alzamientos del banco acreedor con el comprobante de liquidación de deuda al día. 2) Redactar y hacer firmar a comprador y vendedor un Anexo Notarial de Prórroga de la Promesa por 30 días adicionales, fundamentado en la demora de firma del banco alzante como causal de fuerza mayor. 3) Custodiar los cheques de garantía bajo la misma prórroga.',
            expertTips: 'Estipula siempre en la Promesa matriz que las demoras operativas imputables a bancos, conservadores o notarías no constituyen incumplimiento culpable de las partes y prorrogan el plazo automáticamente por 30 días.'
          }
        ]
      },
      {
        id: 'm4-l3',
        moduleId: 'modulo-4',
        title: '4.3 Nueva Ley de Copropiedad Inmobiliaria (Ley 21.442) y Auditoría de Gastos Comunes',
        durationMinutes: 30,
        description: 'Obligaciones en condominios Tipo A y B, Fondo de Reserva, Comité de Administración, cortes de suministro por morosidad y Certificado de Deudas del Administrador.',
        summaryKeyPoints: [
          'La Ley 21.442 reemplaza a la antigua Ley 19.537, modernizando la gobernanza, las asambleas telemáticas y la resolución de conflictos en condominios.',
          'Certificado de Gastos Comunes al Día: Es requisito legal para escriturar; debe ser emitido por el Administrador con firma autorizada o personería vigente.',
          'Obligación solidaria: El nuevo adquirente responde de las deudas de gastos comunes devengadas por la unidad que compra, por lo que una deuda impaga puede convertirse en su responsabilidad.',
          'Cortes de suministros: El administrador puede suspender el servicio eléctrico o telecomunicaciones tras 3 períodos continuos o discontinuos de mora.'
        ],
        contentSections: [
          {
            heading: 'Aspectos Clave de la Ley 21.442 para el Corredor',
            body: 'Al intermediar departamentos o casas en condominio, el corredor debe verificar:',
            bulletPoints: [
              '• Reglamento de Copropiedad: Inscripción vigente en el Registro de Hipotecas y Gravámenes del CBR.',
              '• Certificado de Deuda de Gastos Comunes: Monto de deuda líquida, multas aplicadas y saldo de Fondo de Reserva.',
              '• Derechos de Estacionamientos y Bodegas: Verificar si son unidades independientes con Rol de Avalúo propio o si son bienes comunes de uso y goce exclusivo.',
              '• Restricciones de Mascotas o Arriendos Temporales (Airbnb): Revisar si el reglamento de copropiedad prohíbe el destino turístico de corta estancia.'
            ]
          }
        ],
        scripts: [
          {
            id: 'scr-m4-3',
            title: 'Verificación de Estacionamiento en Uso y Goce vs Rol Propio',
            situation: 'El comprador pregunta si el estacionamiento del departamento tiene su propia escritura.',
            script: '— "Don [Nombre], en este edificio los estacionamientos fueron asignados como Bien Común de Uso y Goce Exclusivo según el plano de copropiedad Ley 21.442 archivado en el CBR. No pagan una contribución separada, sino que quedan vinculados jurídicamente a la unidad principal del departamento en la misma escritura de compraventa."',
            tips: [
              'Verifica en el archivo de planos de copropiedad del CBR el número asignado a la unidad.',
              'Coteja que en la escritura matriz se incluya la cláusula de cesión de derechos de uso y goce.'
            ]
          }
        ],
        caseStudy: {
          title: 'Comprador demandado por $2.500.000 de gastos comunes del dueño anterior',
          scenario: 'Un corredor cerró la venta de un departamento sin solicitar el Certificado de Deuda de Gastos Comunes firmado por el administrador. A los 2 meses de mudarse, la administración le cortó la luz al nuevo dueño por una deuda histórica de 8 meses.',
          errorCometido: 'No exigir el certificado de gastos comunes al día antes de la firma de la escritura de compraventa.',
          solucionProfesional: 'Exigir el Certificado de Gastos Comunes al día emitido por el administrador y retener el monto de consumos en Notaría bajo Instrucciones Notariales.',
          leccionClave: 'Bajo la Ley de Copropiedad, la deuda de gastos comunes persigue a la unidad raíz sin importar quién la causó.'
        },
        quiz: [
          {
            id: 'q-m4-3',
            question: 'Bajo la Nueva Ley de Copropiedad Inmobiliaria (Ley 21.442), ¿quién es responsable frente a la administración de las deudas de gastos comunes históricas impagas tras la venta?',
            options: [
              'El nuevo comprador responde con el inmueble de las deudas devengadas, por lo que debe exigirse el certificado de deuda antes de escriturar.',
              'La municipalidad de la comuna.',
              'El corredor de propiedades con su propio patrimonio.',
              'El Conservador de Bienes Raíces.'
            ],
            correctIndex: 0,
            explanation: 'La obligación de pago de gastos comunes es "propter rem" (sigue al bien raíz), por lo que el nuevo propietario puede ser embargado si no exigió el certificado de deuda al día.'
          }
        ],
        practicalFeedback: [
          {
            id: 'fb-m4-3',
            prompt: 'Al tomar la captación de un departamento en un edificio, ¿cuáles son los 3 documentos de copropiedad que debes solicitar al administrador?',
            rubricCriteria: [
              'Certificado de Gastos Comunes al Día (o liquidación detallada con saldo de fondo de reserva).',
              'Copia del Reglamento de Copropiedad inscrito en el CBR.',
              'Última acta de asamblea de copropietarios (para verificar si hay juicios pendientes o cuotas extraordinarias de reparación de ascensores/fachadas).'
            ],
            sampleModelAnswer: 'Debes solicitar: 1) Certificado oficial de Gastos Comunes al Día emitido por el Administrador con firma autorizada, 2) Copia del Reglamento de Copropiedad vigente para conocer normas de convivencia y mascotas, y 3) Acta de la última asamblea ordinaria/extraordinaria para descartar cobros de cuotas extraordinarias millonarias por mantención de calderas o ascensores.',
            expertTips: 'Un edificio con más del 20% de morosidad en gastos comunes suele tener deficiencias de mantenimiento que influyen negativamente en la tasación bancaria.'
          }
        ]
      },
      {
        id: 'm4-l4',
        moduleId: 'modulo-4',
        title: '4.4 Tributación Inmobiliaria: Impuesto a la Ganancia de Capital, 8.000 UF y Ley del IVA',
        durationMinutes: 35,
        description: 'Marco tributario de la compraventa: Franquicia de 8.000 UF de ganancia no gravada (Art. 17 N°8 LIR), IVA a la venta de inmuebles nuevos (Art. 2 Ley del IVA) e Impuesto Territorial (Contribuciones y Exenciones DFL-2).',
        summaryKeyPoints: [
          'Franquicia de las 8.000 UF (Art. 17 N°8 Ley sobre Impuesto a la Renta): Las personas naturales con domicilio o residencia en Chile cuentan con un tope acumulado de 8.000 UF de utilidad por mayor valor en enajenación de bienes raíces libre de impuesto a la renta de por vida.',
          'Si la ganancia acumulada supera las 8.000 UF, el contribuyente puede optar por tributar con Impuesto de Primera Categoría con tasa sustitutiva única del 10% o reliquidar en el Impuesto Global Complementario.',
          'IVA Inmobiliario (Ley N° 20.780 y 20.899): Las ventas de viviendas efectuadas por un vendedor habitual (inmobiliarias y constructoras) están gravadas con IVA del 19%, descontando el valor de adquisición del terreno.',
          'Impuesto Territorial (Contribuciones): Se calcula sobre el avalúo fiscal determinado por el SII. Las viviendas DFL-2 gozan de un 50% de exención de contribuciones según su metraje (hasta 140 m² útiles) y antigüedad.'
        ],
        contentSections: [
          {
            heading: 'Cálculo del Mayor Valor en la Venta de Inmuebles Usados',
            body: 'Para determinar si una venta de propiedad usada tributa impuesto a la renta:',
            bulletPoints: [
              '1. Valor de Enajenación: Precio real de venta consignado en la escritura de compraventa expresado en UF a la fecha de firma.',
              '2. Costo de Adquisición Reajustado: Precio de compra original expresado en UF a la fecha en que se adquirió el inmueble.',
              '3. Mejoras Útiles y Necesarias: Se pueden sumar los costos de ampliaciones o remodelaciones que cuenten con Recepción Final DOM e informadas oportunamente al SII.',
              '4. Ganancia de Capital Neta = Precio de Venta (UF) - Costo de Compra Corregido (UF).',
              '5. Descuento del Fondo de 8.000 UF: El SII mantiene una cuenta acumulativa por RUT. Si el contribuyente tiene disponible saldo dentro de sus 8.000 UF, la ganancia califica como Ingreso No Renta.'
            ]
          },
          {
            heading: 'Beneficios Tributarios del DFL N° 2 de 1959',
            body: 'Las viviendas económicas DFL-2 (hasta 140 m² útiles de superficie edificada):',
            bulletPoints: [
              '• Límite de 2 viviendas: El beneficio tributario de exención de impuesto a la renta por cánones de arriendo rige solo para las primeras 2 viviendas DFL-2 adquiridas por personas naturales.',
              '• Exención de Contribuciones: Reducción del 50% del impuesto territorial por 20 años (hasta 70 m²), 15 años (71 a 100 m²) o 10 años (101 a 140 m²).',
              '• Aranceles Notariales y CBR Reducidos: 50% de descuento en aranceles de escrituración e inscripción de dominio e hipotecas.'
            ]
          }
        ],
        scripts: [
          {
            id: 'scr-m4-4',
            title: 'Asesoría Tributaria sobre la Franquicia de 8.000 UF al Vendedor',
            situation: 'El vendedor teme tener que pagar altos impuestos al SII porque compró su casa en 2.000 UF y hoy la venderá en 5.500 UF.',
            script: '— "Don [Vendedor], analicemos su situación tributaria. La ganancia bruta es de 3.500 UF (5.500 UF de venta menos 2.000 UF de costo de compra). Como usted es persona natural y no ha utilizado su franquicia legal del Artículo 17 N°8 de la Ley de la Renta, esta ganancia se imputa directamente a su fondo exento de 8.000 UF de por vida, por lo que esta operación constituye un Ingreso No Constitutivo de Renta y no pagará un solo peso de impuesto al SII."',
            tips: [
              'Verifica en el portal del SII si el cliente ya utilizó parte del saldo de las 8.000 UF en ventas anteriores.',
              'Aconseja siempre formalizar la declaración anual de renta Formulario 22 aunque esté exento.'
            ]
          }
        ],
        caseStudy: {
          title: 'Sorpresa tributaria por vender 3 departamentos DFL-2 en arriendo',
          scenario: 'Un inversionista tenía 4 departamentos DFL-2 en arriendo creyendo que todos estaban 100% libres de impuestos. Al ser fiscalizado por el SII, le cobraron impuestos retroactivos con multas e intereses por las rentas de arriendo del 3er y 4to departamento.',
          errorCometido: 'Desconocer la reforma del DFL-2 que limita la exención de impuesto a la renta por arriendos a un máximo de 2 propiedades por contribuyente.',
          solucionProfesional: 'El corredor planificó tributariamente la venta escalonada de las unidades excedentes utilizando la franquicia de mayor valor de las 8.000 UF.',
          leccionClave: 'La exención de impuestos del DFL-2 está limitada estrictamente a 2 viviendas por persona natural.'
        },
        quiz: [
          {
            id: 'q-m4-4',
            question: 'En Chile, ¿cuál es el monto máximo acumulado de ganancia de capital por venta de bienes raíces que una persona natural puede obtener libre de Impuesto a la Renta de por vida?',
            options: [
              '8.000 UF según el Art. 17 N° 8 de la Ley de la Renta.',
              '1.000 UF anuales.',
              'No hay límite, todas las ventas son siempre exentas.',
              '500 UTM por cada año de tenencia.'
            ],
            correctIndex: 0,
            explanation: 'La Ley sobre Impuesto a la Renta establece una franquicia acumulada vitalicia de 8.000 UF de ganancia no tributable para personas naturales.'
          }
        ],
        practicalFeedback: [
          {
            id: 'fb-m4-4',
            prompt: 'Un cliente heredó una propiedad tasada fiscalmente en $40.000.000 pero con valor comercial de $120.000.000. Desea venderla de inmediato. ¿Cómo se determina el costo de adquisición tributario para calcular si paga impuesto a la ganancia?',
            rubricCriteria: [
              'Explicar que en inmuebles adquiridos por herencia, el costo de adquisición tributario para el SII es el valor asignado en la Posesión Efectiva (o avalúo fiscal vigente al momento del fallecimiento).',
              'Calcular la ganancia en UF a la fecha de la venta.',
              'Imputar la diferencia al tramo exento de las 8.000 UF del heredero.',
              'Acreditar el pago o exención del Impuesto a las Herencias mediante el Formulario 4423 del SII.'
            ],
            sampleModelAnswer: '— "Don [Heredero], el costo de adquisición que reconoce el SII para inmuebles heredados es el valor asignado en la Posesión Efectiva (Formulario 4423). La diferencia entre el precio de venta comercial ($120.000.000) y el valor de posesión efectiva se convierte a UF y se descuenta de su fondo personal exento de 8.000 UF. Al estar dentro del límite, no pagará impuesto a la ganancia de capital."',
            expertTips: 'Asegurar que la posesión efectiva esté debidamente inscrita en el CBR antes de firmar cualquier promesa para fijar el costo de adquisición sin contingencias.'
          }
        ]
      },
      {
        id: 'm4-l5',
        moduleId: 'modulo-4',
        title: '4.5 Mutuarias, Portabilidad Financiera (Ley 21.236) y Alianzas Bancarias del Corredor',
        durationMinutes: 30,
        description: 'Estructuración de créditos no bancarios vía Mutuarias (sin registro CMF de deuda consolidada), Portabilidad Financiera para refinanciamiento y convenios de comisiones de gestión hipotecaria para corredores.',
        summaryKeyPoints: [
          'Diferencia entre Bancos CMF y Mutuarias: Las mutuarias no informan la deuda al Sistema de Deuda Consolidada de la CMF, permitiendo a los inversionistas apalancarse en múltiples propiedades sin copar su capacidad bancaria.',
          'Ley N° 21.236 de Portabilidad Financiera: Mecanismo legal para trasladar créditos hipotecarios entre instituciones reduciendo hasta un 60% los costos operacionales notariales y conservatorios.',
          'Subrogación Real y Cláusula de Garantía General: Cómo cancelar hipotecas anteriores e inscribir las nuevas sin suspender la vigencia del gravamen.',
          'Convenios de Derivación Hipotecaria: El corredor profesional puede percibir comisiones adicionales (0,5% a 1% del monto del crédito cursado) derivando prospectos a brokers hipotecarios o ejecutivos bancarios aliados.'
        ],
        contentSections: [
          {
            heading: 'Estrategia de Mutuarias para Inversionistas Inmobiliarios',
            body: 'Para clientes que desean armar una cartera de departamentos de renta pero ya tienen su capacidad bancaria al límite:',
            bulletPoints: [
              '1. Mecanismo de las Mutuarias: Son filiales de Compañías de Seguros de Vida (MetLife, Principal, Bice Vida, Security, EuroAmerica) autorizadas para otorgar préstamos hipotecarios endosables.',
              '2. Deuda "Invisible" en la CMF: Al no ser bancos comerciales, las mutuarias no reportan la deuda en el boletín comercial consolidado de la CMF (salvo en caso de mora o juicio ejecutivo).',
              '3. Tasa Fija a 20 o 30 Años: Otorgan previsibilidad financiera protegiendo al inversionista de variaciones en la TPM.',
              '4. Gastos de Prepago y Seguros: Analizar las comisiones por prepago de dividendos y la prima de seguros de desgravamen e incendio/sismo.'
            ]
          },
          {
            heading: 'Flujo de la Portabilidad Financiera (Ley 21.236)',
            body: 'El corredor puede asesorar a propietarios para rebajar su dividendo o liberar fondos:',
            bulletPoints: [
              '• Solicitud de Portabilidad: El cliente solicita oferta en una nueva entidad con su certificado de liquidación de deuda.',
              '• Oferta de Portabilidad Vinculante: La nueva entidad emite las condiciones definitivas válidas por 7 días hábiles.',
              '• Escritura de Subrogación y Cancelación: Se extingue la hipoteca antigua y se inscribe la nueva en el CBR con aranceles notariales rebajados a la mitad por ley.'
            ]
          }
        ],
        scripts: [
          {
            id: 'scr-m4-5',
            title: 'Asesoría a Inversionista para Comprar su Segundo y Tercer Departamento vía Mutuaria',
            situation: 'El comprador tiene un crédito hipotecario vigente en el Banco de Chile por su casa y teme que el banco le niegue un nuevo crédito para un departamento de inversión.',
            script: '— "Estimado [Inversionista], para este segundo y tercer departamento trabajaremos con una Mutuaria Hipotecaria aliada (como MetLife o Principal). La gran ventaja es que la mutuaria no reporta la deuda al sistema consolidado CMF de los bancos, manteniendo intacta su capacidad crediticia comercial para futuros negocios. Además, gestionamos una tasa fija a 25 años para que el arriendo cubra el 100% del dividendo con flujo positivo mensual."',
            tips: [
              'Trabaja con brokers hipotecarios que manejen la parrilla completa de bancos y mutuarias.',
              'Calcula siempre la cuota mensual con seguros incluidos para asegurar el calce con el canon de arriendo.'
            ]
          }
        ],
        caseStudy: {
          title: 'Ahorro de $18.000.000 en dividendos aplicando Portabilidad Financiera',
          scenario: 'Un cliente pagaba un dividendo de 28 UF mensuales contratado al 5,2% en 2022. El corredor le gestionó la portabilidad a una nueva entidad al 4,1% a 20 años.',
          errorCometido: 'Mantener un crédito antiguo sin renegociar las condiciones ni aprovechar la Ley 21.236.',
          solucionProfesional: 'Se tramitó la portabilidad con subrogación legal, reduciendo el dividendo a 23,2 UF mensuales y ahorrando $18.000.000 en el plazo residual.',
          leccionClave: 'El corredor que asesora financieramente fideliza clientes de por vida y genera nuevas oportunidades de inversión.'
        },
        quiz: [
          {
            id: 'q-m4-5',
            question: '¿Cuál es la principal ventaja estratégica que ofrecen las Mutuarias Hipotecarias a los inversionistas inmobiliarios en Chile respecto a los bancos tradicionales?',
            options: [
              'No informan la deuda al Sistema de Deuda Consolidada de la CMF, protegiendo la capacidad crediticia bancaria del cliente.',
              'Prestan dinero sin exigir ningún tipo de garantía hipotecaria.',
              'Regalan el 50% del valor de la propiedad al comprador.',
              'No cobran seguros de desgravamen ni sismo obligatorios.'
            ],
            correctIndex: 0,
            explanation: 'Las mutuarias (empresas de seguros de vida) no reportan las deudas hipotecarias al boletín consolidado bancario de la CMF, facilitando el apalancamiento múltiple.'
          }
        ],
        practicalFeedback: [
          {
            id: 'fb-m4-5',
            prompt: 'Un cliente comprador te consulta si le conviene tramitar el crédito hipotecario con su banco de siempre o a través del broker hipotecario con el que tienes convenio. ¿Cómo le presentas la propuesta de valor?',
            rubricCriteria: [
              'Explicar que el broker cotiza simultáneamente en 8 bancos y 4 mutuarias sin costo para el comprador.',
              'Destacar que el broker busca la mejor tasa, menor Costo Total del Crédito (CTC) y mayores opciones de aprobación.',
              'Garantizar que el corredor supervisa todo el estudio de títulos con los abogados del banco asignado.',
              'Aclarar la total transparencia y confidencialidad en el tratamiento de sus antecedentes financieros.'
            ],
            sampleModelAnswer: '— "Estimado [Cliente], su banco de siempre le ofrecerá una sola alternativa según sus políticas internas. A través de nuestra alianza con el broker hipotecario, ingresamos su carpeta a 8 bancos y 4 mutuarias simultáneamente sin ningún costo adicional para usted. Esto genera competencia entre las instituciones para ofrecerle la tasa más baja y el menor CAE, además de acelerar la tasación y el estudio de títulos para no retrasar la compraventa."',
            expertTips: 'Una alianza sólida con un broker hipotecario aumenta tu tasa de cierre en más de un 35% al rescatar operaciones con bancos tradicionales.'
          }
        ]
      }
    ]
  },
  {
    id: 'modulo-5',
    number: 5,
    title: 'Módulo 5: Marketing Inmobiliario Digital',
    subtitle: 'El Corredor 2.0, las 7 Estrategias Digitales, Google Perfil de Empresa, Portales, Canva y Redes de Canje',
    badge: 'Módulo 5 • Marketing Digital',
    color: 'from-pink-600 to-rose-700',
    iconName: 'Sparkles',
    description: 'Transformación del mercado chileno, Corredor Tradicional vs Corredor 2.0. Las 7 Estrategias de Marketing Inmobiliario: 1. Buscadores (SEO/SEM Google Ads, nic.cl, hosting), 2. Google Perfil de Empresa (Google My Business), 3. Marketing de Contenidos y Embudos Inbound (Extraño -> Visitante -> Lead -> Cliente -> Prescriptor), 4. Social Media Marketing, 5. Email Marketing, 6. Estrategia de Portales Inmobiliarios chilenos, y 7. Redes de Corredores y Canjeinmobiliario.cl. Herramientas clave (Canva, letreros) y bibliografía recomendada.',
    lessons: [
      {
        id: 'm5-l1',
        moduleId: 'modulo-5',
        title: '5.1 El Corredor Nueva Economía 2.0 y las 7 Estrategias de Marketing Inmobiliario',
        durationMinutes: 35,
        description: 'Comparativa del corredor tradicional vs digital. Desglose integral de las 7 estrategias para captar y colocar propiedades a máxima velocidad.',
        summaryKeyPoints: [
          'Corredor Vieja Escuela (Pasivo, trabaja de escritorio, teme a la competencia, aislado, reacciona) vs Corredor Nueva Economía 2.0 (Activo, trabajo en terreno, se anticipa, crea redes y alianzas de cobertura nacional en Canjeinmobiliario.cl, se capacita permanentemente).',
          'Las 7 Estrategias de Marketing Inmobiliario: 1) Marketing de Buscadores (Dominio nic.cl, hosting, cPanel, SEO orgánico y Google Ads), 2) Perfil de Empresa en Google (Búsqueda local gratuita en Google Maps), 3) Marketing de Contenido (Embudos: Extraño -> Visitante -> Lead -> Cliente -> Prescriptor), 4) Social Media Marketing (Instagram, Facebook Fanpage, LinkedIn, Video vertical), 5) Email Marketing (Mailchimp, nutrición y seguimiento de bases de datos), 6) Portales Inmobiliarios especializados, 7) Redes de Corredores y Alianzas.',
          'Portales Inmobiliarios en Chile: Portalinmobiliario.com, Yapo.cl, TocToc.com, GoPlaceIt.com, ZoomInmobiliario.com, MercadoLibre.cl, Trovit, Doomos, Dueñodirecto.cl.',
          'Herramientas Claves: Canva (diseño de fichas y letreros "SE VENDE" de alta visibilidad con WhatsApp), Libros recomendados (Manual de Corretaje, Tasación de Bienes Raíces Urbanos, Los Secretos de la Inversión Inmobiliaria, Derecho Urbanístico Chileno, Código Civil).'
        ],
        contentSections: [
          {
            heading: 'Las 7 Estrategias de Marketing Inmobiliario (Diapositivas 87 a 95)',
            body: 'El plan de marketing multicanal de una corredora moderna se estructura en 7 pilares:',
            bulletPoints: [
              '1. Buscadores & Web Propia: Registro de dominio .cl en NIC Chile ($10.950 anual), hosting profesional con cPanel y correo corporativo, más campañas SEM en Google Ads para búsquedas como "vender departamento en Providencia".',
              '2. Google Perfil de Empresa (Google My Business): Ficha local optimizada con reseñas 5 estrellas, fotos de oficina, horario y geolocalización en Google Maps para captar dueños de tu sector.',
              '3. Marketing de Contenidos (Inbound): Creación de guías de tasación gratuita, artículos sobre cómo vender más rápido y calculadoras que atraigan visitantes y los conviertan en leads calificados.',
              '4. Social Media: Campañas de Meta Ads (Facebook e Instagram) con videos de recorrido en 60 segundos y segmentación por intereses de inversión.',
              '5. Email Marketing: Boletín quincenal a la base de datos de inversionistas con nuevas oportunidades y propiedades recién rebajadas.',
              '6. Portales Inmobiliarios: Publicación optimizada con títulos AIDA, fotos HDR y plano 2D en los principales portales de Chile.',
              '7. Redes de Canje (Canjeinmobiliario.cl): Compartir la captación en exclusiva con una red de más de 300 corredores asociados para multiplicar por 10 la velocidad de colocación.'
            ]
          }
        ],
        scripts: [
          {
            id: 'scr-m5-1',
            title: 'Propuesta de Plan de Marketing 360° al Propietario en la Captación',
            situation: 'El dueño pregunta qué acciones concretas hará la corredora para justificar la exclusividad.',
            script: '— "Don [Nombre], nuestro plan de marketing no es solo poner un aviso. Implementamos 7 acciones simultáneas: 1) Ficha destacada en los 5 portales líderes de Chile, 2) Campaña pagada en Meta Ads segmentada a compradores con pre-aprobación en su comuna, 3) Letrero de alta reflectancia con QR y WhatsApp, 4) Envío a nuestra base de 1.200 inversionistas activos, y 5) Publicación en la red nacional de canje con más de 300 corredores asociados."',
            tips: [
              'Entrega el plan de marketing impreso en el Set de Presentación.',
              'Enfatiza la inversión económica que la corredora asume por cuenta propia.'
            ]
          }
        ],
        caseStudy: {
          title: 'El corredor que dependía únicamente de 1 portal gratuito',
          scenario: 'Un corredor publicó una propiedad en un solo portal secundario sin fotos de calidad ni red de canje. La propiedad estuvo 6 meses sin una sola visita y el dueño le canceló la orden molesto por la pérdida de tiempo.',
          errorCometido: 'Falta de estrategia multicanal y ausencia de alianzas con la red de corredores.',
          solucionProfesional: 'Aplicar la estrategia de las 7 ramas del marketing digital y compartir la propiedad mediante Canjeinmobiliario.cl.',
          leccionClave: 'La exposición multicanal y el canje formalizado son la clave para vender propiedades en menos de 45 días.'
        },
        quiz: [
          {
            id: 'q-m5-1',
            question: '¿Cuál es el beneficio principal de formar parte de una red de canje inmobiliario como Canjeinmobiliario.cl?',
            options: [
              'Evitar publicar la propiedad en portales de internet.',
              'Multiplicar la fuerza de ventas conectando la captación con cientos de corredores que ya tienen compradores con crédito pre-aprobado.',
              'No tener que revisar los títulos de dominio.',
              'Cobrar el triple de comisión al vendedor.'
            ],
            correctIndex: 1,
            explanation: 'El sistema de canje formalizado permite que cientos de corredores ofrezcan tu propiedad a sus carteras de clientes, compartiendo la comisión al 50% y acelerando el cierre.'
          }
        ],
        practicalFeedback: [
          {
            id: 'fb-m5-1',
            prompt: 'Diseña la estructura de un anuncio inmobiliario bajo la fórmula AIDA (Atención, Interés, Deseo, Acción) para un departamento de 2D/2B con terraza y vista despejada.',
            rubricCriteria: [
              'Atención (Título magnético): Incluir beneficio principal, tipología y comuna (ej. "¡Luminoso 2D/2B con terraza panorámica en el corazón de Providencia!").',
              'Interés: Datos duros de conectividad, orientación nororiente y metros útiles.',
              'Deseo: Destacar estilo de vida (quincho, piscina, cocina con isla de granito, bajos gastos comunes).',
              'Acción (CTA): Llamado claro a agendar visita por WhatsApp con tour virtual disponible.'
            ],
            sampleModelAnswer: '• ATENCIÓN: "Exclusivo 2D/2B con Gran Terraza y Vista a la Cordillera a pasos de Metro Inés de Suárez". • INTERÉS: "72 m² útiles en piso 8, orientación Nororiente, dormitorio principal en suite con walk-in closet y estacionamiento subterráneo". • DESEO: "Cocina integrada con cubierta de cuarzo, edificio pet friendly con piscina panorámica, gimnasio y conserjería 24/7 con solo $95.000 de gastos comunes". • ACCIÓN: "¡Agenda tu visita hoy mismo por WhatsApp y recibe el dossier legal completo con tasación bancaria!".',
            expertTips: 'Los anuncios con títulos AIDA y tour virtual reciben 4 veces más consultas calificadas que los avisos genéricos con descripción telegráfica.'
          }
        ]
      },
      {
        id: 'm5-l2',
        moduleId: 'modulo-5',
        title: '5.2 Home Staging, Fotografía Inmobiliaria Profesional y Redes Sociales de Alto Impacto',
        durationMinutes: 30,
        description: 'Técnicas de despersonalización, iluminación natural, fotografía con lente gran angular (16-35mm), recorridos en video vertical (Reels/TikTok) y embudos de captación en Meta Ads.',
        summaryKeyPoints: [
          'Home Staging: Técnica de despersonalizar, desclutterizar, ordenar e iluminar el inmueble para generar conexión emocional en los primeros 7 segundos de visita.',
          'Fotografía Inmobiliaria: Uso de cámara con trípode a 1,20m de altura, lente gran angular no deformante, disparo HDR con ventanas expuestas y luces cálidas encendidas.',
          'Video Marketing: Recorridos en Reels y TikTok de 45 a 60 segundos mostrando los 3 mejores espacios con audio en tendencia y gancho inicial.',
          'Letreros en Terreno: Letreros de PVC corrugado de alta reflectancia con tipografía limpia, teléfono legible a 20 metros y código QR directo a WhatsApp.'
        ],
        contentSections: [
          {
            heading: 'Protocolo de Preparación del Inmueble (Home Staging)',
            body: 'Antes de la sesión de fotos y de cada visita presencial, el corredor debe instruir al propietario:',
            bulletPoints: [
              '1. Despersonalización: Guardar fotografías familiares, diplomas, objetos religiosos o colecciones personales.',
              '2. Iluminación Total: Abrir todas las cortinas, persianas y encender todas las lámparas de luz cálida del inmueble.',
              '3. Cocina y Baños Impecables: Mesones 100% despejados, tapas de inodoros abajo y toallas blancas nuevas.',
              '4. Neutralización de Olores: Ventilar 30 minutos antes y colocar aromatizadores sutiles de vainilla, lavanda o café recién molido.',
              '5. Mascotas: Retirar platos de comida, camas de mascotas y pasear a los animales durante la visita.'
            ]
          }
        ],
        scripts: [
          {
            id: 'scr-m5-2',
            title: 'Instrucciones de Home Staging al Propietario antes de la Sesión Fotográfica',
            situation: 'El corredor necesita que el dueño ordene y despeje la casa para que las fotos luzcan de nivel profesional.',
            script: '— "Don [Nombre], las fotografías profesionales son la primera visita del comprador en internet. Para que su casa destaque sobre las demás, le envié un checklist de 5 puntos: despersonalizar muros, retirar imanes del refrigerador y dejar la cocina 100% despejada con buena luz. Esto aumentará las visitas en un 50%."',
            tips: [
              'Envía el checklist visual en PDF por WhatsApp 24 horas antes.',
              'Llega 15 minutos antes de la sesión para afinar detalles de escenografía.'
            ]
          }
        ],
        caseStudy: {
          title: 'Departamento estancado que se vendió en 10 días tras aplicar Home Staging',
          scenario: 'Un departamento en Las Condes estuvo 5 meses publicado con fotos oscuras, camas deshechas y juguetes en el piso. El nuevo corredor aplicó Home Staging, pintó un muro blanco, contrató fotógrafo profesional y produjo un reel en Instagram.',
          errorCometido: 'Publicar sin preparación visual previa.',
          solucionProfesional: 'Despersonalizar, iluminar con luces cálidas y generar video marketing con tomas fluidas.',
          leccionClave: 'Los compradores no compran metros cuadrados de concreto; compran la emoción y el estilo de vida que proyecta la imagen.'
        },
        quiz: [
          {
            id: 'q-m5-2',
            question: '¿A qué altura promedio se debe posicionar la cámara en el trípode para lograr fotografías inmobiliarias de interiores proporcionadas y profesionales?',
            options: ['A la altura del pecho o cintura (aprox. 1,20m a 1,40m).', 'Pegada al techo a 2,50m.', 'En el suelo.', 'A 3 metros de distancia con flash directo.'],
            correctIndex: 0,
            explanation: 'La altura de 1,20m a 1,40m mantiene las líneas verticales rectas y ofrece una perspectiva equilibrada entre cielo y piso.'
          }
        ],
        practicalFeedback: [
          {
            id: 'fb-m5-2',
            prompt: 'Vas a grabar un video de 60 segundos en formato vertical (Reel de Instagram) para una casa en venta. ¿Cuál debe ser el gancho inicial (primeros 3 segundos), el desarrollo y el llamado a la acción final?',
            rubricCriteria: [
              'Gancho (0-3s): Pregunta impactante o recorrido dinámico abriendo la puerta principal ("¿Vivirías en esta casa con jardín privado y quincho en Providencia?").',
              'Desarrollo (3-45s): Recorrido fluido por los 3 puntos fuertes (cocina americana, suite con walk-in closet y terraza).',
              'Cierre (45-60s): Datos de precio, ubicación y llamado a la acción a comentar "INFO" para enviar la ficha técnica por mensaje directo.'
            ],
            sampleModelAnswer: '• Gancho (0-3s): "¡Si buscas espacio y luz natural en Ñuñoa, tienes que ver esta terraza!". • Desarrollo (3-45s): Recorrido mostrando la cocina integrada, el living iluminado y el dormitorio principal con vista a los árboles, con texto en pantalla destacando "75 m² + 2 Estacionamientos". • Cierre (45-60s): "Valor UF 4.900. Escribe \'CASA\' en los comentarios y te envío de inmediato la ficha con el tour virtual 360°".',
            expertTips: 'Usa subtítulos automáticos en todos los videos; más del 70% de los usuarios en redes sociales ven los videos sin audio.'
          }
        ]
      },
      {
        id: 'm5-l3',
        moduleId: 'modulo-5',
        title: '5.3 Red de Canje Inmobiliario Profesional, Copropiedad y Alianzas Estratégicas',
        durationMinutes: 30,
        description: 'Cómo operar con éxito en redes de canje colaborativo (Canjeinmobiliario.cl y asociaciones): Reparto 50/50 de honorarios, reglas éticas de respeto al cliente captador y aceleración de colocación.',
        summaryKeyPoints: [
          'El Canje Inmobiliario consiste en la colaboración formal entre dos corredores: el Corredor Captador (representa al propietario) y el Corredor Colocador (representa al comprador/arrendatario).',
          'Reparto Estándar de Honorarios: 50% de la comisión total para el captador y 50% para el colocador, cada uno facturando a su respectivo cliente o mediante cruce formal.',
          'Regla de Oro Ética: El corredor colocador jamás debe contactar directamente al propietario vendedor ni entregar tarjetas personales al dueño durante las visitas coordinadas.',
          'Plataformas de Canje en Chile: Canjeinmobiliario.cl, gremios ACOP / COPROCH, y grupos privados de WhatsApp certificados por zonas geográficas.'
        ],
        contentSections: [
          {
            heading: 'Protocolo Operativo de Canje Inmobiliario',
            body: 'Para evitar malentendidos y proteger las comisiones de ambas partes:',
            bulletPoints: [
              '1. Firma del Acuerdo de Canje Previo: Antes de enviar la ficha con dirección exacta o realizar la visita, ambos corredores suscriben la Ficha de Canje indicando datos de las partes y porcentaje pactado (habitualmente 50/50).',
              '2. Registro del Cliente Interesado: El colocador registra el nombre y RUT de su cliente comprador en el correo de solicitud de visita.',
              '3. Coordinación de Visita Presencial: El captador asiste a la visita para abrir el inmueble y presentar al colega, mientras el colocador guía a su cliente interesado.',
              '4. Cierre Notarial y Facturación: En las Instrucciones Notariales se consignan los cheques/Vales Vista separados para cada corredor o se instruye la transferencia directa según el acuerdo pactado.'
            ]
          },
          {
            heading: 'Ventajas del Canje para Acelerar Negocios',
            body: 'El modelo de canje multiplica la eficiencia del corredor 2.0:',
            bulletPoints: [
              '• Reducción del Tiempo de Venta: Una propiedad captada en exclusiva y compartida en red se vende un 60% más rápido que en gestión solitaria.',
              '• Inventario Ilimitado: Permite a un corredor recién iniciado ofrecer una cartera de más de 500 propiedades a sus clientes compradores sin haberlas captado personalmente.',
              '• Mayor Satisfacción del Propietario: El dueño ve que cientos de agentes trabajan activamente su inmueble manteniendo un solo interlocutor responsable.'
            ]
          }
        ],
        scripts: [
          {
            id: 'scr-m5-3',
            title: 'Propuesta de Canje Colaborativo a un Colega Corredor',
            situation: 'Tienes un cliente calificado con crédito aprobado buscando casa en La Reina y contactas al colega captador.',
            script: '— "Hola [Colega], te escribo de [Tu Corredora]. Tengo un cliente con aprobación hipotecaria en el Banco Santander por UF 6.000 buscando en La Reina Alta. Vi tu propiedad en exclusiva en [Portal/Canje]. ¿Haces canje 50/50 para coordinar visita este jueves a las 16:00 hrs? Te envío de inmediato el acuerdo de canje firmado con la individualización de mi cliente."',
            tips: [
              'Envía el RUT y nombre de tu cliente para blindar la autoría del lead.',
              'Confirma siempre que la propiedad esté vigente y disponible antes de llevar a tu cliente.'
            ]
          }
        ],
        caseStudy: {
          title: 'Conflicto por "puenteo" en un canje informal',
          scenario: 'Un corredor llevó a un interesado a una propiedad en canje sin firmar acuerdo previo. Tres semanas después, el comprador contactó directamente al dueño y compró la casa sin pagar comisión al corredor que lo llevó.',
          errorCometido: 'No firmar el Acuerdo de Canje Inmobiliario ni hacer firmar la Orden de Visita con cláusula de protección al comprador.',
          solucionProfesional: 'Exigir siempre Orden de Visita firmada por el cliente comprador y Convenio de Canje suscrito con el colega antes de ingresar al inmueble.',
          leccionClave: 'La confianza profesional se respalda siempre con documentos formales de canje y órdenes de visita firmadas.'
        },
        quiz: [
          {
            id: 'q-m5-3',
            question: 'En un acuerdo estándar de canje inmobiliario entre un corredor captador y un corredor colocador en Chile, ¿cómo se distribuyen habitualmente los honorarios del negocio?',
            options: [
              '50% para el captador y 50% para el colocador.',
              '90% para el captador y 10% para el colocador.',
              '100% para el que tenga más años de experiencia.',
              'El 100% va a la Notaría y nada a los corredores.'
            ],
            correctIndex: 0,
            explanation: 'La convención y estándar gremial del canje inmobiliario profesional en Chile divide los honorarios en un 50% para el captador de la propiedad y un 50% para el colocador del comprador.'
          }
        ],
        practicalFeedback: [
          {
            id: 'fb-m5-3',
            prompt: 'El dueño de una casa en exclusiva te dice: "No quiero que otros corredores vengan a mi casa, solo quiero que la vendas tú". ¿Cómo le explicas el valor del canje inmobiliario para su beneficio?',
            rubricCriteria: [
              'Aclarar que mantienes la exclusividad y eres su único interlocutor y filtro de seguridad.',
              'Explicar que el canje permite que 300+ corredores ofrezcan la casa a sus compradores calificados sin que el dueño pague un peso extra de comisión.',
              'Asegurar que todas las visitas son acompañadas personalmente por ti.',
              'Destacar que el canje acorta el tiempo de venta de 6 meses a menos de 45 días.'
            ],
            sampleModelAnswer: '— "Don [Propietario], entiendo su inquietud por la privacidad. La exclusividad sigue estando 100% a mi cargo: yo filtro a cada interesado, yo lo acompaño en cada visita y usted trata únicamente conmigo. El canje inmobiliario significa que pongo a trabajar a una red de 300 corredores asociados buscando compradores para su casa, compartiendo yo mi propia comisión con el colega que traiga al comprador final. Esto multiplica por diez las posibilidades de venta sin ningún costo adicional para usted."',
            expertTips: 'Presentar el canje como una red de distribución privada eleva tu imagen de corredor conectado y líder del mercado.'
          }
        ]
      },
      {
        id: 'm5-l4',
        moduleId: 'modulo-5',
        title: '5.4 Publicidad de Pago Meta & Google Ads, Embudos de Captación y Automatización CRM',
        durationMinutes: 30,
        description: 'Campañas de generación de leads en Meta Ads (Facebook/Instagram) y Google Search: Segmentación geográfica por radio, pixel de seguimiento, formularios instantáneos, automatización por WhatsApp API y software CRM inmobiliario.',
        summaryKeyPoints: [
          'La publicidad orgánica en redes sociales tiene un alcance limitado (<5%); el corredor pro domina Meta Ads Manager para captar prospectos con costo por lead (CPL) medible.',
          'Estrategia Google Search vs Meta Ads: Google Ads captura demanda activa ("comprar departamento en Providencia"), mientras que Meta Ads genera descubrimiento visual de propiedades.',
          'Automatización de Contacto en Menos de 5 Minutos: Un lead inmobiliario contactado dentro de los primeros 5 minutos tiene un 80% más de probabilidad de agendar visita presencial.',
          'Uso de CRM Inmobiliario (EasyBroker, Tokko Broker, Wasi o HubSpot): Gestión del pipeline comercial, seguimiento de visitas y envío masivo de fichas técnicas en PDF.'
        ],
        contentSections: [
          {
            heading: 'Estructura de una Campaña de Captación en Meta Ads',
            body: 'Para captar propietarios vendedores o compradores calificados:',
            bulletPoints: [
              '1. Segmentación Geográfica de Alta Precisión: Fijar radio de 2 a 5 km alrededor de la propiedad en comunas específicas excluyendo zonas no afines.',
              '2. Formulario de Clientes Potenciales (Instant Forms): Solicitar Nombre, Teléfono/WhatsApp, Correo y pregunta filtro: "¿Cuentas con crédito hipotecario pre-aprobado o compras al contado?".',
              '3. Copywriting Persuasivo y Directo: Titular con beneficio tangible + características clave (ej: "Vive a pasos del Metro Colón: 3D/2B con terraza panorámica").',
              '4. Creatividad Visual: Galería en formato carrusel mostrando fachada, living iluminado, cocina equipada y plano de distribución.'
            ]
          },
          {
            heading: 'Embudos de Automatización y Tasa de Conversión',
            body: 'El flujo óptimo del lead digital:',
            bulletPoints: [
              '• Webhook o Integración Zapier / Make: Envío instantáneo de mensaje de WhatsApp con enlace al brochure digital 360° y botón de agendamiento.',
              '• Calificación Telefónica en 2 Horas: Confirmación de capacidad financiera y agendamiento en bloques de visita (Open House).',
              '• Secuencia de Remarketing: Mostrar testimonios de clientes satisfechos a quienes visitaron la página web del inmueble.'
            ]
          }
        ],
        scripts: [
          {
            id: 'scr-m5-4',
            title: 'Primer Contacto Rápido por WhatsApp ante un Lead de Meta Ads',
            situation: 'Un usuario llenó el formulario de Facebook solicitando información por un departamento en venta.',
            script: '— "¡Hola [Nombre]! Te saluda [Tu Nombre] de [Tu Corredora]. Vi que te interesó nuestro departamento en Providencia (UF 4.800). Te comparto la ficha técnica completa con fotos en alta resolución y tour virtual aquí: [Enlace]. ¿Te gustaría coordinar una visita para este sábado a las 11:30 hrs o prefieres día de semana?"',
            tips: [
              'Escribe en los primeros 5 minutos desde que entra el lead.',
              'Ofrece dos opciones cerradas de horario para facilitar la confirmación.'
            ]
          }
        ],
        caseStudy: {
          title: '36 leads calificados y venta cerrada en 18 días con presupuesto de $45.000 CLP en Meta Ads',
          scenario: 'Un corredor invirtió $45.000 en una campaña de anuncios en Instagram para un departamento en Ñuñoa. Generó 36 consultas, coordinó 9 visitas en un Open House y recibió 2 ofertas formales al valor de lista.',
          errorCometido: 'El corredor anterior dependía solo de colocar un letrero en la ventana que nadie veía por dar a un patio interior.',
          solucionProfesional: 'Diseño de campaña en Meta Ads con video vertical tipo reel y formulario de precalificación hipotecaria.',
          leccionClave: 'La pauta digital bien segmentada multiplica por diez la exposición de cualquier inmueble frente al comprador ideal.'
        },
        quiz: [
          {
            id: 'q-m5-4',
            question: 'En el marketing inmobiliario digital, ¿por qué es crítico contactar a un lead dentro de los primeros 5 minutos de haber completado un formulario?',
            options: [
              'Porque la probabilidad de contactar y calificar positivamente al interesado disminuye drásticamente a medida que pasan las horas.',
              'Porque los portales borran los datos del cliente a los 10 minutos.',
              'Porque la ley del consumidor lo exige obligatoriamente.',
              'Porque los bancos cancelan las aprobaciones hipotecarias de inmediato.'
            ],
            correctIndex: 0,
            explanation: 'La velocidad de respuesta inmediata aprovecha el interés activo del comprador antes de que continúe cotizando otras propiedades de la competencia.'
          }
        ],
        practicalFeedback: [
          {
            id: 'fb-m5-4',
            prompt: 'Diseña el texto publicitario (Copywriting) para un anuncio de Facebook e Instagram para una casa familiar de 4D/3B en Peñalolén con piscina y quincho, destacando seguridad y conectividad.',
            rubricCriteria: [
              'Gancho atractivo orientado a familias buscando espacio y tranquilidad.',
              'Descripción de los 3 atributos clave (quincho/piscina, condominio cerrado con seguridad 24/7 y cercanía a colegios).',
              'Llamado a la acción claro (CTA) para descargar la ficha o agendar visita.',
              'Información de precio en UF y metraje total.'
            ],
            sampleModelAnswer: '🏡 ¿Buscas la casa definitiva para tu familia en Peñalolén?\n\n✨ Descubre esta hermosa propiedad de 140 m² construidos en condominio cerrado con seguridad 24/7:\n• 4 Dormitorios amplios (principal en suite con walk-in closet)\n• Gran quincho techado y piscina temperada\n• A pasos de colegios Dunalastair y Pumahue\n\n💰 Valor: UF 7.900\n\n📲 Haz clic en "Más Información" para ver el tour virtual y agendar tu visita privada este fin de semana.',
            expertTips: 'Los emojis bien usados y los saltos de línea mejoran la legibilidad y duplican el CTR en dispositivos móviles.'
          }
        ]
      }
    ]
  },
  {
    id: 'modulo-6',
    number: 6,
    title: 'Módulo 6: Arriendo y Administración de Propiedades',
    subtitle: 'Flujo Operativo en 7 Pasos, Ficha de Evaluación Comercial, Contrato Notarial, Ley 18.101 y Juicio de Lanzamiento',
    badge: 'Módulo 6 • Arriendos & Administración',
    color: 'from-teal-600 to-cyan-800',
    iconName: 'TrendingUp',
    description: 'Flujo operativo completo del arriendo en 7 pasos: 1. Orden de arriendo o contrato de administración, 2. Acuerdo de canje, 3. Ficha de requisitos para evaluación comercial (DICOM Platinum, 3 liquidaciones, AFP), 4. Orden de visita, 5. Selección rigurosa de candidato, 6. Contrato de arrendamiento con inventario fotográfico, 7. Finiquito de término y acta de entrega. Marco legal del Art. 1915 CC, Ley 18.101 de Arrendamiento de Predios Urbanos y procedimiento judicial de cobro y lanzamiento (Juicio Declarativo y Juicio Ejecutivo).',
    lessons: [
      {
        id: 'm6-l1',
        moduleId: 'modulo-6',
        title: '6.1 Flujo Operativo del Arriendo, Ficha de Requisitos Comerciales e Inventario Fotográfico',
        durationMinutes: 35,
        description: 'Los 7 pasos operativos del arriendo profesional. Filtro de solvencia económica del arrendatario y codeudor solidario. Protocolo de inventario fotográfico de entrega.',
        summaryKeyPoints: [
          'El Flujo en 7 Pasos: 1) Orden de Arriendo / Mandato de Administración, 2) Acuerdo de Canje entre Corredores, 3) Ficha de Requisitos Comerciales y Seguros de Arriendo, 4) Orden de Visita, 5) Selección y Calificación de Candidatos, 6) Contrato de Arriendo con Inventario Fotográfico ante Notario, 7) Finiquito de Término de Contrato y Acta de Entrega.',
          'Requisitos Mínimos para Arrendatario y Codeudor Solidario: Renta líquida mínima equivalente a 3 veces el valor del arriendo, 3 últimas liquidaciones de sueldo, Certificado de Cotizaciones AFP (12 meses continuos), Informe Comercial DICOM Platinum 360 sin morosidades y Cédula de Identidad por ambos lados.',
          'Inventario Fotográfico: Anexo obligatorio con fotografías de muros, artefactos, grifería, llaves, calefont y lecturas de medidores para evitar disputas en la restitución de la garantía.',
          'Comisión de Arriendo: 50% de un mes de renta (+ IVA) pagado por el propietario y 50% (+ IVA) pagado por el arrendatario. Honorario de administración mensual: 7% a 10% de la renta.'
        ],
        contentSections: [
          {
            heading: 'Evaluación y Calificación de Solvencia',
            body: 'El filtro del arrendatario es la responsabilidad más crítica del corredor para evitar juicios de cobranza:',
            bulletPoints: [
              '• Regla del 3 a 1: El ingreso líquido demostrable del titular o complementado con su codeudor debe triplicar el valor del arriendo mensual.',
              '• Codeudor Solidario Indispensable: Todo arrendatario debe presentar un codeudor que cumpla los mismos requisitos de renta y solvencia comercial intachable.',
              '• Verificación Telefónica Cruzada: Llamar al empleador para confirmar antigüedad laboral y al arrendador anterior para conocer su comportamiento de pago y cuidado del inmueble.',
              '• Mes de Garantía y Mes Anticipado: Cobro del mes por adelantado y 1 a 2 meses de garantía previa a la entrega de llaves.'
            ]
          }
        ],
        scripts: [
          {
            id: 'scr-m6-1',
            title: 'Explicación del Filtro Comercial y Codeudor Solidario al Interesado en Arrendar',
            situation: 'El interesado en arrendar no quiere presentar codeudor solidario ni informe DICOM.',
            script: '— "Estimado [Postulante], para garantizar la seguridad de ambas partes y cumplir con el protocolo de nuestro mandato de administración, la entrega de la carpeta con las 3 últimas liquidaciones, certificado de cotizaciones AFP, Dicom Platinum y codeudor solidario es un requisito indispensable previo a la reserva. Esto protege al propietario y acredita su condición de arrendatario de primera categoría."',
            tips: [
              'Mantén un estándar estricto; nunca rebajes los requisitos por apuro.',
              'Ofrece la opción de complementar renta si se trata de cónyuges o familiares directos.'
            ]
          }
        ],
        caseStudy: {
          title: 'Arrendatario sin codeudor solidario que dejó de pagar al 3er mes',
          scenario: 'Un corredor aceptó a un arrendatario que no tenía codeudor solidario porque pagó 2 meses por adelantado. Al tercer mes dejó de pagar y subarrendó las habitaciones a terceros sin autorización.',
          errorCometido: 'Flexibilizar los requisitos de evaluación comercial y no incluir codeudor solidario ni prohibición expresa de subarriendo.',
          solucionProfesional: 'Exigir siempre codeudor solidario con renuncia al beneficio de excusión y contrato notarial con cláusula penal de término ipso facto.',
          leccionClave: 'La calidad del arrendatario se define en la evaluación documental previa, nunca en promesas verbales de pago.'
        },
        quiz: [
          {
            id: 'q-m6-1',
            question: '¿Cuál es la proporción de ingresos mínimos recomendada para calificar a un arrendatario habitacional?',
            options: [
              'Renta líquida demostrable de al menos 3 veces el valor del arriendo mensual.',
              'Renta igual al valor del arriendo.',
              'Tener una cuenta de ahorros con $50.000.',
              'Presentar solo el certificado de antecedentes penales.'
            ],
            correctIndex: 0,
            explanation: 'El estándar del corretaje profesional exige que la renta líquida del arrendatario (o complementada con su codeudor) sea de al menos 3 veces el canon de arriendo.'
          }
        ],
        practicalFeedback: [
          {
            id: 'fb-m6-1',
            prompt: 'Un postulante extranjero recién contratado en Chile desea arrendar un departamento de $500.000. Tiene contrato de trabajo indefinido con sueldo de $1.800.000 pero solo 2 meses de cotizaciones AFP y no tiene familiares en Chile. ¿Cómo aseguras la operación para el dueño?',
            rubricCriteria: [
              'Solicitar certificado de antigüedad laboral y carta de recomendación de la gerencia de la empresa empleadora.',
              'Solicitar 2 meses de garantía en lugar de 1 mes.',
              'Contratar una póliza de seguro de arriendo o exigir que la empresa empleadora figure como codeudora solidaria.',
              'Revisar antecedentes en su país de origen o pasaporte vigente con visa en trámite regular.'
            ],
            sampleModelAnswer: '1) Verificar la vigencia del contrato laboral directamente con Recursos Humanos de su empresa. 2) Proponer que la empresa empleadora comparezca en el contrato como Codeudora Solidaria o contratar un Seguro de Arriendo con cobertura de no pago y juicio de desalojo. 3) Solicitar 2 meses de garantía en custodia notarial.',
            expertTips: 'Los seguros de arriendo brindan tranquilidad total al propietario cubriendo hasta 6 meses de rentas impagas y costas judiciales de abogados.'
          }
        ]
      },
      {
        id: 'm6-l2',
        moduleId: 'modulo-6',
        title: '6.2 Marco Legal del Arrendamiento (Ley 18.101 y Art. 1915 CC) y Juicio de Lanzamiento',
        durationMinutes: 35,
        description: 'Definición del Art. 1915 CC, formas del contrato, Ley 18.101 de Predios Urbanos, Decreto Ley 993 de Predios Rústicos y las etapas del Juicio Declarativo y Juicio Ejecutivo de Lanzamiento.',
        summaryKeyPoints: [
          'Definición Legal (Art. 1915 Código Civil): El arrendamiento es un contrato en que las 2 partes se obligan recíprocamente, la una a conceder el goce de una cosa y la otra a pagar por este goce un precio determinado. Elementos esenciales: Una cosa, un precio y el consentimiento recíproco.',
          'Formas del Contrato de Arriendo: 1) Verbal (consensual - no recomendado), 2) Escrito y firmado, 3) Escrito y con firmas autorizadas ante Notario Público (estándar profesional), 4) Escrito y protocolizado, 5) Por Escritura Pública, 6) Por Escritura Pública e inscrito en el CBR (otorga oponibilidad a terceros acreedores hipotecarios).',
          'Leyes aplicables: Ley 18.101 (Predios urbanos y modificaciones de la Ley Devuélveme mi Casa), D.L. 993 (Predios rústicos) y Art. 1.915 a 2.021 del Código Civil.',
          'Procedimiento Judicial de Cobranza y Desalojo: Juicio Declarativo (Demanda -> Notificación por Receptor Judicial -> Audiencia al 5° día hábil -> Sentencia notificada por cédula firme y ejecutoriada) y Juicio Ejecutivo / Incidental con objetivo final de Lanzamiento con auxilio de la fuerza pública.'
        ],
        contentSections: [
          {
            heading: 'Procedimiento Judicial de Cobranza y Lanzamiento (Diapositiva 99)',
            body: 'Cuando un arrendatario incurre en mora y se niega a restituir voluntariamente el inmueble, el procedimiento legal contempla dos fases:',
            bulletPoints: [
              'I. JUICIO DECLARATIVO (Ley 18.101):',
              '  1. Presentación de Demanda de término de contrato por no pago de rentas y cobro de consumos.',
              '  2. Notificación personal efectuada por Receptor Judicial.',
              '  3. Audiencia de contestación, conciliación y prueba al 5° día hábil posterior a la notificación.',
              '  4. Dictación de Sentencia judicial que ordena el término del contrato y la restitución.',
              '  5. Notificación por cédula de la Sentencia, quedando Firme y Ejecutoriada.',
              'II. JUICIO EJECUTIVO / CUMPLIMIENTO INCIDENTAL:',
              '  1. Solicitud de cumplimiento incidental del fallo con apercibimiento de lanzamiento.',
              '  2. Decreto de Lanzamiento con Auxilio de la Fuerza Pública (Carabineros de Chile) y descerrajamiento para la recuperación material del inmueble.'
            ]
          }
        ],
        scripts: [
          {
            id: 'scr-m6-2',
            title: 'Asesoría Jurídica al Propietario ante Mora del Arrendatario',
            situation: 'El arrendatario lleva 15 días de atraso en el pago de la renta y no contesta los mensajes.',
            script: '— "Don [Propietario], conforme a la cláusula de nuestro contrato notarial y la Ley 18.101, enviaremos hoy una carta de cobro prejudicial vía correo certificado. Si en el plazo de 5 días hábiles no regulariza las rentas y gastos comunes, activaremos de inmediato la demanda ejecutiva bajo el procedimiento monitorio de la Ley Devuélveme mi Casa para solicitar la restitución judicial en plazo abreviado."',
            tips: [
              'No ingreses a la propiedad sin orden judicial para evitar denuncias por violación de morada.',
              'Mantén un registro fehaciente de todas las comunicaciones y comprobantes de deuda.'
            ]
          }
        ],
        caseStudy: {
          title: 'El contrato verbal de arriendo que demoró 2 años en desalojarse',
          scenario: 'Un dueño arrendó un departamento a un conocido con un acuerdo verbal y recibos informales en papel. Cuando el arrendatario dejó de pagar, no había forma de probar la fecha de inicio, el monto pactado ni las condiciones de término.',
          errorCometido: 'Celebrar contrato de arrendamiento verbal sin firma notarial.',
          solucionProfesional: 'Todo contrato debe constar por escrito con firmas autorizadas ante Notario Público, con inventario fotográfico anexo y codeudor solidario.',
          leccionClave: 'La autorización notarial del contrato de arriendo es la prueba fundamental requerida por los tribunales para dictar el lanzamiento expedito.'
        },
        quiz: [
          {
            id: 'q-m6-2',
            question: '¿A los cuántos días hábiles de notificada la demanda de arriendo por el receptor judicial se celebra la audiencia de conciliación y prueba?',
            options: ['Al 5° día hábil posterior a la notificación.', 'A los 6 meses.', 'A los 30 días corridos.', 'Al año siguiente.'],
            correctIndex: 0,
            explanation: 'Conforme a la Ley 18.101, la audiencia judicial de contestación, conciliación y prueba se celebra al 5° día hábil tras la notificación legal por el receptor judicial.'
          }
        ],
        practicalFeedback: [
          {
            id: 'fb-m6-2',
            prompt: '¿Cuáles son las 3 cláusulas blindadas que todo contrato de arriendo profesional debe contener para proteger al dueño según la Ley 18.101 y la Ley Devuélveme mi Casa (Ley 21.461)?',
            rubricCriteria: [
              'Cláusula de Terminación Ipso Facto por no pago o retardo superior a X días.',
              'Cláusula de Procedimiento Monitorio de Cobro y Restitución (Ley 21.461) con renuncia al beneficio de excusión del codeudor solidario.',
              'Cláusula de Prohibición Absoluta de Subarriendo, Cesión y destino habitacional exclusivo.'
            ],
            sampleModelAnswer: '1) Cláusula de Procedimiento Monitorio (Ley 21.461): Faculta a exigir la restitución judicial en 10 días si no paga o no entrega el inmueble. 2) Cláusula de Codeudor Solidario y Codeudor Principal Pagador con renuncia expresa al beneficio de excusión. 3) Prohibición tajante de subarrendar total o parcialmente la propiedad o destinarla a fines comerciales o de hospedaje informal.',
            expertTips: 'Incluye siempre una cláusula donde el arrendatario autorice expresamente el envío de sus datos comerciales a boletines de morosidad (DICOM) en caso de mora superior a 30 días.'
          }
        ]
      },
      {
        id: 'm6-l3',
        moduleId: 'modulo-6',
        title: '6.3 Procedimiento Monitorio de la Ley Devuélveme mi Casa (Ley 21.461) y Restitución Provisoria',
        durationMinutes: 30,
        description: 'La reforma a la Ley 18.101: Requerimiento de pago en 10 días, Medida Cautelar de Restitución Provisoria por destrucción del inmueble y Acta de Finiquito Notarial.',
        summaryKeyPoints: [
          'La Ley 21.461 ("Devuélveme mi Casa") creó un Procedimiento Monitorio ágil para el cobro de rentas impagas y restitución de bienes raíces urbanos.',
          'Requerimiento de Pago: Notificado el arrendatario por el receptor judicial, tiene un plazo fatal de 10 días corridos para pagar íntegramente las rentas adeudadas o desalojar.',
          'Si no paga ni comparece: El juez dicta de inmediato resolución que tiene fuerza de sentencia ejecutoria y ordena el lanzamiento con fuerza pública.',
          'Medida Cautelar de Restitución Provisoria (Art. 8 bis): El juez puede ordenar la entrega provisoria anticipada de la propiedad si el arrendatario la está destruyendo o dañando gravemente durante el juicio.'
        ],
        contentSections: [
          {
            heading: 'El Procedimiento Monitorio de la Ley 21.461 Paso a Paso',
            body: 'El nuevo mecanismo legal simplifica radicalmente los tiempos de desalojo en Chile:',
            bulletPoints: [
              '1. Presentación de Demanda Monitoria individualizando el contrato escrito con firma notarial.',
              '2. Requerimiento Judicial por Receptor: El deudor es requerido formalmente de pago.',
              '3. Plazo de 10 Días: El deudor puede pagar la deuda total o formular oposición fundada con abogado.',
              '4. Si el arrendatario no paga ni formula oposición: Se dicta sentencia condenatoria inmediata y se decreta el lanzamiento con carabineros en plazo de 10 días hábiles.',
              '5. Descerrajamiento y Retiro de Bienes: El receptor judicial ingresa con auxilio de la fuerza pública para restituir las llaves al propietario.'
            ]
          }
        ],
        scripts: [
          {
            id: 'scr-m6-3',
            title: 'Notificación Prejudicial de Activación de Ley 21.461 al Arrendatario Moroso',
            situation: 'El arrendatario lleva 2 meses sin pagar y promete fechas falsas de transferencia.',
            script: '— "Estimado [Arrendatario], le informamos que al registrar 60 días de morosidad y conforme a la cláusula décima de nuestro contrato notarial, el propietario ha instruido a nuestro equipo legal ingresar la demanda bajo el Procedimiento Monitorio de la Ley 21.461 (Devuélveme mi Casa). Para evitar costas judiciales, receptor y lanzamiento con fuerza pública, le solicitamos restituir voluntariamente las llaves este viernes."',
            tips: [
              'Envía la comunicación por carta certificada y correo electrónico.',
              'Ofrece un acuerdo de entrega pacífica condicionado a la suscripción de un finiquito de deuda.'
            ]
          }
        ],
        caseStudy: {
          title: 'Recuperación de departamento en 35 días gracias a la Ley 21.461',
          scenario: 'Un propietario tenía un arrendatario que adeudaba $1.800.000. Con el contrato notarial redactado por la corredora, el abogado interpuso la demanda monitoria. A los 10 días del requerimiento sin pago, el tribunal ordenó el lanzamiento.',
          errorCometido: 'Ninguno; el contrato contaba con todas las cláusulas de la reforma legal.',
          solucionProfesional: 'Aplicación del procedimiento monitorio en lugar del antiguo juicio declarativo ordinario.',
          leccionClave: 'Contar con un contrato redactado con cláusulas de la Ley 21.461 reduce los tiempos de desalojo de 18 meses a menos de 45 días.'
        },
        quiz: [
          {
            id: 'q-m6-3',
            question: 'Bajo el Procedimiento Monitorio de la Ley 21.461 (Devuélveme mi Casa), ¿cuántos días tiene el arrendatario requerido de pago para saldar su deuda o formular oposición?',
            options: ['10 días corridos.', '90 días.', '6 meses.', '1 año.'],
            correctIndex: 0,
            explanation: 'La Ley 21.461 otorga un plazo perentorio de 10 días corridos para que el deudor pague la totalidad de las rentas reclamadas o justifique su oposición legal.'
          }
        ],
        practicalFeedback: [
          {
            id: 'fb-m6-3',
            prompt: 'Al finalizar un contrato de arriendo, el arrendatario entrega las llaves pero la pintura está manchada, faltan dos lámparas y hay una cuenta de luz de $85.000 pendiente. ¿Cómo se liquida la garantía y se redacta el Acta de Finiquito?',
            rubricCriteria: [
              'Cotejar el estado actual del inmueble con el Inventario Fotográfico inicial firmado ante notario.',
              'Cotizar formalmente las reparaciones de pintura y reposición de luminarias con boletas/facturas.',
              'Descontar el valor de reparaciones y la cuenta de luz pendiente del monto total de la garantía.',
              'Redactar el Finiquito de Arrendamiento Notarial declarando que las partes nada se adeudan tras la devolución del saldo remanente.'
            ],
            sampleModelAnswer: '1) Realizar la inspección con el Inventario Fotográfico anexo en mano para demostrar las diferencias objetivas. 2) Solicitar 2 presupuestos de maestros para pintura y compras de lámparas faltantes. 3) Elaborar una liquidación escrita: Garantía ($500.000) menos pintura ($180.000), lámparas ($45.000) y luz pendiente ($85.000) = Saldo a devolver de $190.000. 4) Firmar el Acta de Finiquito Notarial y entregar el saldo remanente.',
            expertTips: 'Nunca devuelvas el mes de garantía el mismo día de la entrega de llaves; el contrato debe fijar un plazo de 30 a 60 días para esperar las últimas facturas de consumos básicos.'
          }
        ]
      },
      {
        id: 'm6-l4',
        moduleId: 'modulo-6',
        title: '6.4 Liquidación de Garantías, Rendición de Cuentas y Gestión de Reparaciones',
        durationMinutes: 30,
        description: 'Procedimiento profesional para la restitución del mes de garantía: Desglose de cotizaciones, cálculo de depreciación por uso legítimo vs daño imputable, cobro de cuentas de servicios y finiquito notarial.',
        summaryKeyPoints: [
          'El Mes de Garantía tiene por objeto exclusivo responder por deterioros atribuibles al arrendatario y cuentas de servicios impagas, nunca imputarse al pago del último mes de arriendo.',
          'Deterioro por Uso Legítimo (Art. 1947 CC): El desgaste natural derivado del tiempo y el uso normal (ej. pintura decolorada tras 4 años) es de cargo del arrendador, mientras que roturas, manchas o modificaciones no autorizadas son imputables al arrendatario.',
          'Plazo de Liquidación: El estándar contractual es de 30 a 60 días tras la entrega material de llaves para verificar que las últimas facturas de luz, agua, gas y gastos comunes no registren cortes ni consumos desfasados.',
          'Finiquito de Arrendamiento: Documento que extingue las obligaciones mutuas y previene posteriores demandas civiles entre las partes.'
        ],
        contentSections: [
          {
            heading: 'Protocolo de Liquidación del Mes de Garantía',
            body: 'Para evitar conflictos al término del contrato de arriendo:',
            bulletPoints: [
              '1. Levantamiento del Acta de Restitución y Check-Out: Cotejar punto por punto el inventario fotográfico inicial firmado ante Notario.',
              '2. Verificación de Cuentas de Servicios: Solicitar certificados de saldo en Enel/CGE, Aguas Andinas/Essbio, Metrogas y administración del edificio.',
              '3. Cotización de Reparaciones: Obtener al menos 2 presupuestos formales de maestros o contratistas respaldados con boletas o facturas.',
              '4. Planilla de Liquidación Detallada: Presentar al arrendatario el desglose (Garantía Inicial - Arreglos Justificados - Cuentas Pendientes = Saldo Líquido).',
              '5. Transferencia y Firma de Finiquito: Pago del saldo contra firma del finiquito con declaración jurada de fin de obligaciones.'
            ]
          },
          {
            heading: 'Honorarios de Administración Mensual de Propiedades',
            body: 'El modelo de negocio de administración inmobiliaria recurrente:',
            bulletPoints: [
              '• Porcentaje Habitual: Entre el 7% y el 10% (+ IVA) de la renta mensual cobrada.',
              '• Alcance del Servicio: Cobranza mensual de renta, depósito al propietario el día 5 de cada mes, fiscalización del pago de gastos comunes y contribuciones, coordinación de reparaciones de emergencia y envío de liquidaciones mensuales.',
              '• Retención de Clientes: Una cartera de 50 propiedades administradas genera un ingreso base predecible y fideliza a los propietarios para futuras ventas.'
            ]
          }
        ],
        scripts: [
          {
            id: 'scr-m6-4',
            title: 'Explicación de Descuentos en la Liquidación de Garantía al Arrendatario Saliente',
            situation: 'El arrendatario saliente exige la devolución del 100% de la garantía desconociendo que dejó una puerta rota y cuenta de gas impaga.',
            script: '— "Estimado [Arrendatario], revisamos juntos el Acta de Entrega inicial donde la puerta de la logia figuraba nueva y sin daños. Para su total transparencia, adjunto las fotografías comparativas y la boleta de compra e instalación del repuesto por $45.000, más la última factura de Metrogas por $32.000. El saldo remanente de $423.000 será transferido hoy a su cuenta junto con la copia del finiquito correspondiente."',
            tips: [
              'Respalda siempre cada descuento con fotografías claras y boletas/facturas reales.',
              'Mantén un tono objetivo y apegado a las cláusulas del contrato.'
            ]
          }
        ],
        caseStudy: {
          title: 'Demanda por retención indebida de garantía evitada con acta fotográfica',
          scenario: 'Un arrendatario amenazó con demandar a la corredora en el Juzgado de Policía Local acusando apropiación indebida de su garantía de $600.000.',
          errorCometido: 'Ninguno; la corredora mantuvo el expediente completo con fotos fechadas del inicio y término, más las facturas de gasfitería por fugas provocadas.',
          solucionProfesional: 'Al exhibir el acta notarial con fotografías de alta resolución, el abogado del arrendatario desistió de la acción legal y firmó el finiquito de conformidad.',
          leccionClave: 'La evidencia documental y fotográfica es el único blindaje irrefutable en la liquidación de garantías de arriendo.'
        },
        quiz: [
          {
            id: 'q-m6-4',
            question: 'Según el Artículo 1947 del Código Civil chileno, ¿a cargo de quién es el desgaste de la propiedad producido por el transcurso del tiempo y el uso legítimo normal?',
            options: [
              'Del arrendador (propietario).',
              'Del arrendatario en un 100%.',
              'Del conserje del edificio.',
              'De la municipalidad.'
            ],
            correctIndex: 0,
            explanation: 'Conforme al Art. 1947 CC, el arrendatario debe restituir la cosa en el estado que la recibió, respondiendo de los deterioros que no provengan del transcurso del tiempo y del uso legítimo.'
          }
        ],
        practicalFeedback: [
          {
            id: 'fb-m6-4',
            prompt: 'Un arrendador te pide retener el 100% del mes de garantía ($600.000) porque quiere pintar toda la casa tras 5 años de arriendo continuo, pese a que no hay muros rayados ni daños estructurales. ¿Qué le explicas legalmente?',
            rubricCriteria: [
              'Citar el Art. 1947 del Código Civil respecto al desgaste natural por uso legítimo.',
              'Aclarar que tras 5 años de uso regular, el repintado general por envejecimiento natural corresponde al mantenimiento del propietario.',
              'Solo procede descontar si existen orificios excesivos, manchas indelebles de pintura no autorizada o daños imputables por descuido.',
              'Advertir sobre el riesgo de demandas por retención indebida si se descuenta sin justificación probatoria.'
            ],
            sampleModelAnswer: '— "Don [Propietario], el Artículo 1947 del Código Civil establece que el arrendatario no responde por el deterioro ocasionado por el uso legítimo y el paso del tiempo. Tras 5 años de arriendo continuado y cumplido, el desgaste de la pintura se califica como desgaste normal de cargo del dueño. Solo podemos descontar de la garantía reparaciones atribuibles a daños directos o perforaciones no subsanadas. Actuar de otra forma expone a una demanda con costas por retención indebida de garantía."',
            expertTips: 'Educar al propietario sobre los límites legales de la garantía evita controversias y resguarda la reputación de tu oficina de administración.'
          }
        ]
      },
      {
        id: 'm6-l5',
        moduleId: 'modulo-6',
        title: '6.5 Ley "Devuélveme mi Casa" (Ley 21.461), Medidas Precautorias de Restitución y Cobranza Ejecutiva',
        durationMinutes: 35,
        description: 'Procedimiento judicial monitorio de cobro y restitución de inmuebles arrendados bajo la Ley N° 21.461: Requisitos de la demanda, notificación judicial, plazo perentorio de 10 días, orden de desalojo con fuerza pública y embargo de bienes.',
        summaryKeyPoints: [
          'La Ley N° 21.461 ("Devuélveme mi Casa") reformó la Ley 18.101 creando un procedimiento monitorio expedito para recuperar propiedades ocupadas por arrendatarios morosos o comodatarios precarios.',
          'Medida Precautoria de Restitución Anticipada: Si el arrendatario destruyó parcialmente el inmueble o adeuda rentas considerables, el juez puede ordenar el desalojo inmediato antes de la sentencia definitiva.',
          'Procedimiento Monitorio en 10 Días: Notificada la demanda, el deudor tiene 10 días corridos para: 1) Pagar la totalidad de lo adeudado con intereses, o 2) Oponerse con excepciones legales fundadas. Si no paga ni se opone, se dicta orden inmediata de lanzamiento.',
          'Rol de la Notaría y Cláusulas de Ejecutividad: Los contratos de arriendo autorizados ante Notario con firma electrónica avanzada o presencial constituyen título con mérito probatorio pleno.'
        ],
        contentSections: [
          {
            heading: 'Procedimiento Monitorio de Cobro y Restitución Paso a Paso',
            body: 'El flujo legal que el administrador de propiedades coordina con el abogado patrocinante:',
            bulletPoints: [
              '1. Carta Notarial de Desahucio / Cobranza Previa: Intimación al pago por carta certificada o notificación notarial.',
              '2. Presentación de la Demanda Monitoria: Individualización del contrato notarial, monto de rentas, gastos comunes y consumos adeudados con sus boletas impagas.',
              '3. Notificación Judicial por Receptor: El receptor judicial notifica en el domicilio del inmueble arrendado.',
              '4. Plazo Fatal de 10 Días Corridos: Si el arrendatario guarda silencio, el tribunal dicta resolución que tiene fuerza de sentencia ejecutiva y decreta el lanzamiento con auxilio de la fuerza pública y facultad de allanamiento y descerrajamiento.',
              '5. Lanzamiento y Embargo: El receptor acude con Carabineros para retirar los muebles del deudor y entregárselos en custodia, devolviendo la tenencia material al propietario.'
            ]
          },
          {
            heading: 'Cláusulas Contractuales Indispensables para Activar la Ley 21.461',
            body: 'El contrato de arrendamiento debe incorporar expresamente:',
            bulletPoints: [
              '• Cláusula de Autorización de Dicom / Boletín Comercial de Arrendatarios Morosos.',
              '• Domicilio Especial Notarial para Notificaciones y Correos Electrónicos Válidos.',
              '• Mandato de Corte de Suministros Eléctricos conforme a la Ley 21.442 en coordinación con la administración del edificio.'
            ]
          }
        ],
        scripts: [
          {
            id: 'scr-m6-5',
            title: 'Explicación del Proceso de Cobranza Legal al Arrendador Preocupado',
            situation: 'El arrendatario lleva 2 meses sin pagar y el dueño teme que el juicio tarde años como ocurría antes de la reforma.',
            script: '— "Don [Arrendador], gracias a que firmamos el contrato ante Notario con todas las cláusulas de la Ley 21.461 (\'Devuélveme mi Casa\'), no tendremos que esperar un juicio ordinario de 2 años. Ingresaremos la Demanda Monitoria este lunes. Una vez notificado por el receptor judicial, el arrendatario tendrá un plazo perentorio de 10 días para pagar o el juez ordenará de inmediato el lanzamiento con Carabineros. Mantendremos la gestión coordinada con nuestro abogado para recuperar la propiedad en el menor plazo posible."',
            tips: [
              'Transmite seguridad procesal explicando las ventajas de la Ley 21.461.',
              'Mantén un registro contable impecable de cada mes adeudado y boletas de servicios.'
            ]
          }
        ],
        caseStudy: {
          title: 'Recuperación de departamento en 45 días mediante Procedimiento Monitorio',
          scenario: 'Un arrendatario dejó de pagar en marzo acumulando $1.800.000 de deuda. El administrador activó la Ley 21.461 notificando en abril; el demandado no compareció en el plazo de 10 días y el tribunal decretó el lanzamiento ejecutado en mayo.',
          errorCometido: 'Ninguno; el contrato de arriendo estaba formalizado ante Notario y con inventario fotográfico anexo.',
          solucionProfesional: 'Aplicación estricta del procedimiento monitorio de la Ley 21.461 sin perder tiempo en negociaciones informales estériles.',
          leccionClave: 'La Ley 21.461 entrega una herramienta letal contra la morosidad siempre que el contrato notarial esté bien redactado.'
        },
        quiz: [
          {
            id: 'q-m6-5',
            question: 'Bajo la Ley N° 21.461 ("Devuélveme mi Casa"), ¿cuántos días tiene el arrendatario moroso desde la notificación judicial para pagar la deuda o formular oposición antes de que se decrete el lanzamiento?',
            options: [
              '10 días corridos.',
              '90 días hábiles.',
              '1 año.',
              '30 días renovables.'
            ],
            correctIndex: 0,
            explanation: 'El procedimiento monitorio de la Ley 21.461 establece un plazo perentorio de 10 días corridos para pagar la totalidad de la deuda o justificar oposición fundada.'
          }
        ],
        practicalFeedback: [
          {
            id: 'fb-m6-5',
            prompt: 'Un arrendatario cae en mora el día 5 del mes. ¿Cuál es el protocolo escalonado de 3 pasos que debes aplicar como administrador antes de judicializar la cobranza?',
            rubricCriteria: [
              'Día 6-10: Notificación preventiva cordial vía correo electrónico y WhatsApp recordando fecha de corte y recargo por mora.',
              'Día 11-15: Llamado telefónico directo al arrendatario y al Aval / Codeudor Solidario solicitando comprobante de transferencia.',
              'Día 16-30: Envío de Carta Notarial de Requerimiento de Pago y advertencia de ingreso de Demanda Monitoria Ley 21.461 y reporte a DICOM Arriendos.'
            ],
            sampleModelAnswer: '1) Día 6: Notificación automática por WhatsApp y correo con copia al aval recordando el vencimiento. 2) Día 12: Llamada de seguimiento al titular y aval para acordar fecha exacta de compromiso. 3) Día 20: Si persiste el incumplimiento sin causa justificada, envío de Carta Notarial de Desahucio e intimación al pago, preparando la demanda monitoria bajo la Ley 21.461 con el abogado patrocinante.',
            expertTips: 'Cobrar rápido y con firmeza respetuosa en los primeros días evita que la deuda se vuelva impagable para el arrendatario.'
          }
        ]
      }
    ]
  },
  {
    id: 'modulo-7',
    number: 7,
    title: 'Módulo 7: Clases de Repaso, Taller, Plan de Acción y Evaluación Final',
    subtitle: 'Plan de Acción a 30 Días para el Corredor Pro, Taller de Casos y Examen de Certificación',
    badge: 'Módulo 7 • Plan de Acción & Certificación',
    color: 'from-amber-600 to-yellow-600',
    iconName: 'Award',
    description: 'Síntesis integral de los 6 módulos anteriores, plan de acción estructurado a 30 días para conseguir las primeras 3 captaciones en exclusiva al 2%, auditoría de casos reales de compraventa y arriendo, y preparación para el Examen Oficial de Certificación de Corredor de Propiedades.',
    lessons: [
      {
        id: 'm7-l1',
        moduleId: 'modulo-7',
        title: '7.1 Plan de Acción a 30 Días para el Corredor de Propiedades Profesional',
        durationMinutes: 30,
        description: 'La hoja de ruta táctica semanal para montar tu oficina digital, conformar tu set de captación y cerrar tus primeros mandatos en exclusiva.',
        summaryKeyPoints: [
          'Semana 1: Formalización Legal y Presencia Digital (Inicio en SII código 682000/511030, patente municipal, dominio nic.cl, Perfil de Empresa en Google y suscripción a Canjeinmobiliario.cl).',
          'Semana 2: Preparación de Materiales y Alianzas (Set de Presentación, Orden de Venta, Orden de Visita, Ficha de Especificaciones, contacto con Notaría de cabecera y ejecutivos hipotecarios).',
          'Semana 3: Prospección Activa y Barrido de Zona (100 contactos semanales entre FSBO, Farming geográfico en tu barrio y campañas en Meta Ads).',
          'Semana 4: Cierre de Captaciones, ACM y Lanzamiento Multicanal de Propiedades.'
        ],
        contentSections: [
          {
            heading: 'Plan de Acción Semanal',
            body: 'Estructura tu rutina comercial de alto rendimiento:',
            bulletPoints: [
              '• Días Lunes: Prospección telefónica y barrido de portales (FSBO "Trato Directo").',
              '• Días Martes y Miércoles: Reuniones de captación presenciales en terreno con el Set de Presentación.',
              '• Días Jueves: Auditoría legal de títulos en CBR, Notarías y solicitud de CIP en DOM.',
              '• Días Viernes: Producción fotográfica, publicación de avisos multicanal y lanzamiento en la red de canje.',
              '• Días Sábado: Coordinación de visitas con compradores calificados con crédito pre-aprobado.'
            ]
          }
        ],
        scripts: [
          {
            id: 'scr-m7-1',
            title: 'Llamada de Seguimiento a Propietario tras 30 Días en el Mercado',
            situation: 'Un propietario que intentó vender por su cuenta durante un mes no ha recibido ofertas serias.',
            script: '— "Hola Don [Nombre], le habla [Tu Nombre]. Hace 4 semanas conversamos cuando inició la venta de su propiedad. Sé que el mercado ha estado exigente con las tasas bancarias. Tengo en este momento 2 clientes calificados con crédito aprobado buscando en su sector. Me gustaría visitarlo mañana 15 minutos para mostrarle nuestro plan de canje y acordar las visitas."',
            tips: [
              'A los 30-45 días el propietario está mucho más receptivo a firmar una orden de venta en exclusiva.',
              'Muestra profesionalismo y constancia en el seguimiento.'
            ]
          }
        ],
        caseStudy: {
          title: 'De 0 a 3 captaciones en exclusiva en 30 días',
          scenario: 'Un alumno del curso implementó el plan de acción: creó su Perfil de Google, visitó 5 conserjes de su cuadrante, llamó a 20 dueños directos y presentó el Set de Presentación con ACM.',
          errorCometido: 'Ninguno; aplicó el método con disciplina.',
          solucionProfesional: 'En su tercera semana captó 2 departamentos al 2% en exclusiva y colocó uno de ellos en canje a los 18 días.',
          leccionClave: 'La constancia en la prospección y el respaldo legal profesional garantizan ingresos recurrentes en el corretaje.'
        },
        quiz: [
          {
            id: 'q-m7-1',
            question: '¿Cuál es la combinación de actividades clave para asegurar el flujo de captaciones mensuales de un corredor exitoso?',
            options: [
              'Publicar un anuncio gratis y esperar sentado en el escritorio.',
              'Prospección activa semanal (FSBO y Farming), Set de Presentación con ACM y alianzas con la red de canje.',
              'Regalar el trabajo cobrando el 0,5% de comisión.',
              'Vender sin revisar los títulos de dominio.'
            ],
            correctIndex: 1,
            explanation: 'La prospección constante, la presentación profesional de valor con ACM y el trabajo en red de canje son los tres motores del corretaje exitoso.'
          }
        ],
        practicalFeedback: [
          {
            id: 'fb-m7-1',
            prompt: 'Diseña tu rutina de prospección diaria de 2 horas (Bloque de Poder) para generar un mínimo de 15 conversaciones comerciales con dueños directos a la semana.',
            rubricCriteria: [
              'Identificar fuentes de leads: Portales (sección "Trato Directo / Dueño Vende"), barrido en terreno de letreros en tu zona y red de contactos personales.',
              'Guion de llamada telefónica enfocado en concertar una reunión de valoración gratuita con ACM.',
              'Registro en CRM o planilla de seguimiento con fechas de contacto y motivo de objeción.',
              'Seguimiento programado al día 7, 15 y 30.'
            ],
            sampleModelAnswer: '• 09:00 a 09:30: Extracción de 5 nuevos contactos FSBO en portales web y letreros de la comuna. • 09:30 a 10:30: Llamadas de prospección utilizando el guion de captación para agendar 2 reuniones presenciales de entrega de ACM. • 10:30 a 11:00: Envío de mensajes de seguimiento por WhatsApp a los contactos de semanas anteriores y actualización del CRM.',
            expertTips: 'La disciplina en el bloque de prospección matinal es el único factor que separa a los corredores que facturan mensualmente de los que no llegan a fin de mes.'
          }
        ]
      },
      {
        id: 'm7-l2',
        moduleId: 'modulo-7',
        title: '7.2 Taller de Auditoría de Carpetas de Títulos y Casos Complejos de Cierre',
        durationMinutes: 35,
        description: 'Resolución de 4 casos emblemáticos del mercado: Errores en deslindes, escrituras de rectificación notarial, comparecencia de cónyuges bajo regímenes especiales y cancelaciones de hipotecas antiguas.',
        summaryKeyPoints: [
          'Caso 1: Discrepancia de deslindes entre escritura matriz y plano de loteo archivado en el CBR.',
          'Caso 2: Vendedora casada en Sociedad Conyugal que compró como soltera (debe comparecer el marido o acreditar Art. 150 CC).',
          'Caso 3: Hipoteca bancaria pagada hace 15 años pero nunca alzada en el Registro de Hipotecas del CBR.',
          'Caso 4: Cláusula penal de la promesa de compraventa e indemnización de perjuicios por retractación.'
        ],
        contentSections: [
          {
            heading: 'Guía de Auditoría Preventiva de Títulos Complejos',
            body: 'Los 4 nudos ciegos que pueden retrasar una escrituración y cómo solucionarlos con anticipación:',
            bulletPoints: [
              '1. Hipotecas Antiguas no Alzadas: Solicitar al banco acreedor la Escritura Pública de Alzamiento y Cancelación de Hipoteca, e ingresarla al CBR bajo carátula de cancelación.',
              '2. Régimen Patrimonial Matrimonial: Revisar siempre la fecha de matrimonio y el régimen (Sociedad Conyugal, Separación Total o Participación en los Gananciales). En sociedad conyugal, el marido administra pero requiere la autorización expresa de la mujer (Art. 1749 CC).',
              '3. Diferencias en Metraje Municipal vs Registral: Si la escritura dice 200 m² de terreno y el CIP de la DOM dice 180 m², se debe verificar si hubo afectación a ensanche de calles no inscrita.',
              '4. Embargos o Medidas Precautorias Pendientes: Revisar el Registro de Interdicciones y Prohibiciones del CBR antes de recibir cualquier dinero de reserva.'
            ]
          }
        ],
        scripts: [
          {
            id: 'scr-m7-2',
            title: 'Explicación de Alzamiento de Hipoteca Histórica al Vendedor',
            situation: 'El vendedor pagó su crédito hace años pero la hipoteca sigue figurando en el certificado del CBR.',
            script: '— "Don [Nombre], aunque usted terminó de pagar las cuotas del banco, el Conservador mantiene la hipoteca inscrita hasta que el banco firme una Escritura de Alzamiento. Para que su comprador pueda obtener su propio crédito, gestionaremos hoy mismo con el banco la minuta de alzamiento para inscribir la cancelación en el CBR."',
            tips: [
              'Solicita al banco el certificado de deuda extinguida.',
              'El trámite de alzamiento suele demorar de 15 a 30 días hábiles.'
            ]
          }
        ],
        caseStudy: {
          title: 'Salvando una compraventa de UF 8.000 con escritura de rectificación en 48 horas',
          scenario: 'El abogado del banco comprador rechazó los títulos porque el RUT del vendedor tenía un dígito traspuesto en la escritura anterior de 2012. El corredor coordinó con el Notario archivero una Escritura de Rectificación por Minuta en 48 horas.',
          errorCometido: 'Error de digitación notarial en el protocolo original.',
          solucionProfesional: 'Gestión ágil de la rectificación notarial y reingreso al departamento de estudios del banco.',
          leccionClave: 'La capacidad resolutiva del corredor ante observaciones legales es lo que consolida su prestigio profesional.'
        },
        quiz: [
          {
            id: 'q-m7-2',
            question: 'En un matrimonio bajo Sociedad Conyugal en Chile, ¿quién debe comparecer por ley para vender válidamente un bien raíz social propio de la sociedad conyugal?',
            options: [
              'El marido como administrador de la sociedad conyugal, con la autorización expresa y por escrito de su mujer (Art. 1749 Código Civil).',
              'Solamente el marido sin consultar a su cónyuge.',
              'Solamente los hijos mayores de edad.',
              'El presidente de la junta de vecinos.'
            ],
            correctIndex: 0,
            explanation: 'Conforme al Artículo 1749 del Código Civil, el marido administra los bienes sociales pero no puede enajenar ni gravar bienes raíces sociales sin la autorización expresa de la mujer.'
          }
        ],
        practicalFeedback: [
          {
            id: 'fb-m7-2',
            prompt: 'Estás a 3 días de la firma de una escritura y el Certificado de Hipotecas y Gravámenes (GP) del CBR arroja un embargo trabado por un juicio civil contra el vendedor. ¿Cuál es el protocolo de acción inmediata?',
            rubricCriteria: [
              'Notificar de inmediato a ambas partes y suspender la citación a firma notarial de la escritura definitiva.',
              'Revisar en el Poder Judicial (pjud.cl) el expediente del juicio para conocer el monto reclamado y el tribunal correspondiente.',
              'Coordinar con el abogado del ejecutante el pago de la deuda o depósito en la cuenta corriente del tribunal para obtener el Oficio de Alzamiento del embargo.',
              'Inscribir el alzamiento de la medida cautelar en el CBR antes de liberar los fondos de la compraventa.'
            ],
            sampleModelAnswer: '1) Suspender la firma notarial y advertir a las partes con total transparencia. 2) Consultar el expediente en la Oficina Judicial Virtual del PJUD con el rol y tribunal consignado en la nota marginal del CBR. 3) Si la deuda es menor al saldo de precio, acordar con el vendedor e incluir en las Instrucciones Notariales que parte del pago se destine directamente a consignar en la cuenta del tribunal para obtener el alzamiento judicial del embargo. 4) Una vez alzado en el CBR, proceder con la transferencia libre de gravámenes.',
            expertTips: 'Nunca permitas que un comprador entregue fondos directos al vendedor para "pagar el embargo"; todo pago debe quedar retenido bajo estricta instrucción notarial.'
          }
        ]
      },
      {
        id: 'm7-l3',
        moduleId: 'modulo-7',
        title: '7.3 Ética Profesional, Prevención de Lavado de Activos (UAF) y Cierre Exitoso de Negocios',
        durationMinutes: 30,
        description: 'Cumplimiento normativo del corredor de propiedades: Registro y reportes ante la Unidad de Análisis Financiero (UAF / Ley 19.913), prevención de fraudes de suplantación de identidad y código deontológico.',
        summaryKeyPoints: [
          'Obligación ante la UAF (Ley 19.913): Los corredores de propiedades y empresas de gestión inmobiliaria son Sujetos Obligados a registrarse ante la UAF y designar un Oficial de Cumplimiento.',
          'Reporte de Operaciones en Efectivo (ROE): Obligación de reportar transacciones en efectivo que superen las 450 UF (o su equivalente en moneda nacional o extranjera).',
          'Reporte de Operaciones Sospechosas (ROS): Deber de informar transacciones inusuales o sin justificación económica aparente (compradores que pagan sobreprecio en efectivo, testaferros o negativas a identificarse).',
          'Prevención de Suplantación de Identidad: Uso de verificación biométrica de cédula en Notarías e inspección de poderes consulares o notariales especiales.'
        ],
        contentSections: [
          {
            heading: 'Marco Preventivo UAF para Corredores de Propiedades',
            body: 'Los 4 pilares de cumplimiento ético y legal requeridos por la legislación chilena:',
            bulletPoints: [
              '1. Debida Diligencia del Cliente (KYC - Know Your Customer): Identificar fehacientemente a compradores y vendedores, solicitando copia de cédula, RUT y acreditación de origen de fondos.',
              '2. Verificación de Personas Expuestas Políticamente (PEP): Indagar si las partes o sus familiares directos ejercen cargos públicos de relevancia.',
              '3. Prohibición de Manejo de Efectivo: Exigir que todo flujo financiero se canalice mediante Vales Vista bancarios nominativos o transferencias electrónicas acreditadas.',
              '4. Registro Histórico de Operaciones: Conservar el archivo de carpetas y comprobantes de cada negocio por un mínimo de 5 años.'
            ]
          },
          {
            heading: 'Código Deontológico del Corretaje Inmobiliario',
            body: 'Principios rectores de la profesión según los estándares de ACOP y COPROCH:',
            bulletPoints: [
              '• Transparencia e Imparcialidad: Deber de informar a ambas partes sobre gravámenes, vicios ocultos y condiciones reales del mercado.',
              '• Confidencialidad: Proteger los datos personales y situación financiera de los clientes.',
              '• No Retención Indebida: Ningún dinero ajeno puede ingresar a las cuentas personales del intermediario.',
              '• Formación Continua: Mantenerse actualizado en reformas legislativas, tributarias y tecnológicas.'
            ]
          }
        ],
        scripts: [
          {
            id: 'scr-m7-3',
            title: 'Solicitud de Justificación de Origen de Fondos (Compliance UAF)',
            situation: 'Un comprador desea pagar una propiedad al contado y se muestra reacio a informar el origen de los fondos.',
            script: '— "Estimado [Comprador], conforme a la Ley N° 19.913 de la Unidad de Análisis Financiero (UAF) y las exigencias de Notarías y Bancos en Chile, todas las transacciones de compraventa exigen completar el Formulario de Declaración de Origen de Fondos y respaldar la procedencia mediante liquidaciones, rescate de fondos mutuos o venta de otro bien. Esto garantiza que su escritura se tramite sin reparos ni bloqueos en el Conservador de Bienes Raíces."',
            tips: [
              'Presenta la solicitud como un requisito normativo de la Notaría y del CBR para proteger al cliente.',
              'Nunca aceptes pagos en dinero en efectivo en maletines o sobres.'
            ]
          }
        ],
        caseStudy: {
          title: 'Detección de intento de estafa por poder notarial falso',
          scenario: 'Un supuesto vendedor presentó un poder notarial simple para vender la casa de su tío que vivía en el extranjero. El corredor acudió a la Notaría emisora y comprobó que el folio del poder no existía en el libro de repertorio.',
          errorCometido: 'Ninguno; el corredor aplicó el protocolo de verificación en la Notaría de origen antes de celebrar la promesa.',
          solucionProfesional: 'Se exigió la tramitación de un Mandato Especial Consular otorgado en el Consulado de Chile en el país de residencia con legalización en el Ministerio de Relaciones Exteriores.',
          leccionClave: 'Todo poder otorgado en el extranjero debe ser consular o apostillado y protocolizado ante Notario chileno.'
        },
        quiz: [
          {
            id: 'q-m7-3',
            question: 'En Chile, bajo la Ley N° 19.913 de la Unidad de Análisis Financiero (UAF), ¿a partir de qué monto en efectivo están obligados los corredores a emitir el Reporte de Operaciones en Efectivo (ROE)?',
            options: [
              'Transacciones en efectivo que superen las 450 UF (o equivalente en moneda nacional).',
              'Desde $10.000 pesos.',
              'Solo transacciones sobre 1 millón de dólares.',
              'Los corredores están exentos de informar a la UAF.'
            ],
            correctIndex: 0,
            explanation: 'La normativa de la UAF exige reportar en el sistema ROE todas las transacciones realizadas en efectivo por montos superiores a 450 UF.'
          }
        ],
        practicalFeedback: [
          {
            id: 'fb-m7-3',
            prompt: 'Un cliente comprador te ofrece pagar tu comisión del 2% en efectivo en billetes sin emitir boleta de honorarios ni factura para "ahorrar el IVA". ¿Cuál es tu respuesta profesional y tributaria?',
            rubricCriteria: [
              'Rechazar categóricamente el pago informal en efectivo sin documento tributario.',
              'Explicar que el corretaje es una actividad formal sujeta a emisión obligatoria de Boleta de Honorarios con retención o Factura Afecta a IVA.',
              'Destacar que la factura o boleta de corretaje es el único respaldo legal que el cliente puede utilizar como gasto deducible para rebajar el impuesto a la ganancia de capital ante el SII.',
              'Recordar las sanciones del Código Tributario y normativas UAF por omisión de documentos tributarios.'
            ],
            sampleModelAnswer: '— "Estimado [Cliente], como corredora formal y sujeta a la fiscalización del SII y la UAF, todas nuestras operaciones se respaldan con la respectiva Factura o Boleta de Honorarios electrónica. Además de cumplir con la normativa legal, este documento tributario le permite a usted deducir el gasto de corretaje como costo de adquisición del inmueble, rebajando el impuesto a la ganancia de capital en una futura venta."',
            expertTips: 'La emisión formal de documentos tributarios proyecta confianza y solvencia empresarial ante tus clientes.'
          }
        ]
      },
      {
        id: 'm7-l4',
        moduleId: 'modulo-7',
        title: '7.4 Negociación Avanzada de Cierre, Objeciones Duras y Blindaje de Honorarios Notariales',
        durationMinutes: 35,
        description: 'Tácticas de negociación inmobiliaria para salvar operaciones en riesgo: Negociación distributiva vs integrativa (Método Harvard), manejo de objeciones de comisión ("¿Me cobras el 1%?"), y redacción infalible de Instrucciones Notariales para el cobro del 2% + IVA.',
        summaryKeyPoints: [
          'Método Harvard de Negociación Aplicado a Bienes Raíces: Separar a las personas del problema, enfocarse en intereses subyacentes y generar opciones de mutuo beneficio antes de ceder en precio.',
          'Blindaje de la Comisión del 2% + IVA: Cómo defender el valor del servicio frente a clientes que piden rebajar honorarios al 1% o eliminar el IVA.',
          'Instrucciones Notariales Irrevocables: Redacción de la cláusula de pago de honorarios en la que ambas partes ordenan al Notario entregar los Vales Vista a la corredora contra entrega de la copia de la inscripción con dominio vigente del CBR.',
          'Protocolo de Cierre bajo Presión (Deadlock): Qué hacer cuando comprador y vendedor se traban por una diferencia de 50 UF o por la fecha de entrega material.'
        ],
        contentSections: [
          {
            heading: 'Técnicas de Negociación para Destrabar Operaciones',
            body: 'Cuando las partes entran en conflicto durante la redacción de la promesa o escritura:',
            bulletPoints: [
              '1. La Técnica del Puente de Oro: En lugar de discutir sobre el precio, negociar variables no monetarias (fecha de entrega, inclusión de cortinas roller/luminarias/aires acondicionados o pago compartido de gastos operacionales).',
              '2. La Cláusula de Ajuste Salomónico: Dividir la diferencia en partes iguales cuando la brecha es menor al 1% del valor total.',
              '3. El Respaldo de Tasación Técnica: Utilizar el informe ACM y los certificados del CBR como árbitro neutral e incuestionable de valor.'
            ]
          },
          {
            heading: 'Redacción de Instrucciones Notariales para el Cobro Seguro',
            body: 'Para garantizar el pago del 2% + IVA sin depender de la buena voluntad posterior:',
            bulletPoints: [
              '• Custodia de Vales Vista: Se deposita en Notaría un Vale Vista nominativo emitido por el comprador a nombre del corredor y otro por el vendedor.',
              '• Condición Irrevocable de Liberación: "El señor Notario entregará el Vale Vista N° [XXXX] al corredor [Nombre/RUT] una vez exhibida la copia de la inscripción de dominio vigente a nombre del comprador libre de hipotecas y gravámenes no consentidos".',
              '• Plazo de Caducidad y Devolución: Si la inscripción no se logra en 120 días por reparos insolubles, los fondos se restituyen conforme a la cláusula de resciliación.'
            ]
          }
        ],
        scripts: [
          {
            id: 'scr-m7-4',
            title: 'Respuesta ante el Cliente que Pide Rebajar la Comisión al 1%',
            situation: 'El propietario dice: "Te paso la exclusiva solo si me cobras el 1% en vez del 2% porque otra corredora me cobra eso".',
            script: '— "Don [Nombre], entiendo que busque optimizar sus costos. Una corredora que cobra el 1% suele limitar su trabajo a subir tres fotos a un portal gratuito y esperar pasivamente que alguien llame, además de estar dispuesta a regalar su propio valor en la primera conversación. Mi comisión del 2% financia fotografía profesional con dron, campañas pagadas en Meta y Google, estudio de títulos preventivo con abogados y acceso a la red de canje nacional con más de 300 corredores. Si alguien no es capaz de defender el valor de su propia comisión, ¿con qué fuerza va a defender el precio de su casa cuando un comprador le ofrezca un 10% menos?"',
            tips: [
              'Demuestra que quien cobra poco invierte poco y vende más barato.',
              'Mantén un tono de total calma, convicción y respeto.'
            ]
          }
        ],
        caseStudy: {
          title: 'Operación de UF 14.000 salvada mediante negociación integrativa',
          scenario: 'Un comprador y vendedor estuvieron a punto de romper una promesa porque el vendedor exigía quedarse 45 días más en la casa tras la inscripción y el comprador no aceptaba.',
          errorCometido: 'Entrar en una discusión de posturas rígidas de "todo o nada".',
          solucionProfesional: 'El corredor redactó un Contrato Notarial de Arrendamiento Transitorio por 45 días a valor de mercado con una garantía retenida de UF 100 en Notaría.',
          leccionClave: 'La creatividad contractual y la mediación profesional salvan negocios donde las partes parecían irreconciliables.'
        },
        quiz: [
          {
            id: 'q-m7-4',
            question: 'En las Instrucciones Notariales de compraventa, ¿cuál es la condición estándar y más segura para instruir al Notario la liberación de los Vales Vista de honorarios del corredor?',
            options: [
              'Contra la exhibición de la copia de la inscripción de dominio vigente en el CBR a nombre del comprador y certificado GP al día.',
              'Apenas el comprador firme la promesa simple.',
              'Cuando el banco reciba la carpeta de títulos.',
              'Al momento de publicar el aviso en los portales.'
            ],
            correctIndex: 0,
            explanation: 'La inscripción definitiva en el CBR y el certificado de gravámenes y prohibiciones al día acreditan el cumplimiento perfecto del encargo y habilitan la entrega de fondos.'
          }
        ],
        practicalFeedback: [
          {
            id: 'fb-m7-4',
            prompt: 'El comprador y el vendedor están distanciados por $3.000.000 en el precio final de una casa de $150.000.000 y amenazan con cancelar la operación. ¿Qué estrategia de cierre aplicas para salvar el negocio hoy mismo?',
            rubricCriteria: [
              'Demostrar que la diferencia de $3.000.000 representa apenas un 2% del valor total.',
              'Proponer la división salomónica de la diferencia ($1.500.000 de concesión cada uno).',
              'Ofrecer compensar al comprador incluyendo equipamiento valorizado o acordando un plazo de entrega más cómodo para el vendedor.',
              'Redactar inmediatamente el anexo de cierre para firma notarial.'
            ],
            sampleModelAnswer: '— "Estimados [Comprador y Vendedor], estamos a solo $3.000.000 de concretar un acuerdo excelente para ambos sobre un patrimonio de $150.000.000. Romper la operación hoy significa para el vendedor meses adicionales de gastos y para el comprador perder las condiciones de su crédito hipotecario. Les propongo un punto de encuentro salomónico: cerramos en $148.500.000 ($1.500.000 de esfuerzo para cada uno), el vendedor incluye los equipos de aire acondicionado y firmamos la promesa este viernes."',
            expertTips: 'Poner en perspectiva el costo de no cerrar frente a una pequeña diferencia económica logra el acuerdo en más del 85% de los casos.'
          }
        ]
      }
    ]
  }
];

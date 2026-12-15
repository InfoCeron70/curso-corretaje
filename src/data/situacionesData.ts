import { SituacionInmobiliaria } from '../types';

export const SITUACIONES_INMOBILIARIAS: SituacionInmobiliaria[] = [
  {
    id: 'sit-01',
    code: '01',
    title: 'Venta de Departamento con Deuda Hipotecaria Vigente al Banco',
    category: 'venta_bancaria',
    categoryLabel: 'Ventas con Financiamiento Bancario',
    operationType: 'Venta',
    badge: 'Alzamiento de Hipoteca & Prepago',
    summary: 'Procedimiento completo para comercializar y escriturar un departamento que mantiene una deuda o saldo insoluto con el banco acreedor, asegurando el alzamiento de hipoteca y resguardo notarial de fondos.',
    keyObjective: 'Vender la propiedad a valor óptimo de mercado, gestionar la liquidación de prepago bancaria y garantizar que el comprador reciba el dominio libre de gravámenes sin riesgo para el vendedor.',
    difficulty: 'Media',
    timeEstimate: '45 a 75 días corridos',
    legalBase: ['Art. 2407 y sgtes. del Código Civil (Hipotecas)', 'Art. 233 y 241 del Código de Comercio (Mandato y Comisión)', 'Reglamento Conservador de Bienes Raíces'],
    examplePropertyPrice: '1.800 UF (Ejemplo Típico)',
    exampleContext: 'Departamento de 1.800 UF con saldo de deuda hipotecaria pendiente con el banco acreedor por 1.100 UF. El propietario recibirá un remanente neto de 700 UF menos comisiones e impuestos.',
    recommendedClauseSample: 'CLÁUSULA DE ALZAMIENTO: Las partes acuerdan que el precio de venta de 1.800 UF se pagará de la siguiente forma: a) Con la suma de 1.100 UF mediante Vale Vista nominativo extendido a favor del BANCO ACREEDOR, destinado a la total cancelación del saldo insoluto del crédito hipotecario N° [XXX] y alzamiento de las hipotecas y gravámenes inscritos a Fojas [X] N° [Y] del Registro respectivo; b) Con la suma de 700 UF mediante Vale Vista nominativo a favor de la parte vendedora, ambos resguardados bajo Instrucciones Notariales con condición suspensiva de inscripción del dominio libre de gravámenes a nombre de la parte compradora.',
    whatsappPitchTemplate: 'Estimado/a [Nombre Propietario], para la venta de su departamento de [Precio UF], diseñamos un plan estructurado: 1) Visita técnica y sesión fotográfica profesional con gran angular; 2) Verificación de equipamiento (bodega, estacionamiento, metro y áreas comunes); 3) Gestión anticipada del Certificado de Prepago bancario para tramitar el alzamiento sin retrasos. ¡Cuidamos su patrimonio y aseguramos su pago líquido en Notaría!',
    pasos: [
      {
        id: 'p01-a',
        letter: 'a',
        phase: 'Captación & Terreno',
        title: 'Visita Inicial al Departamento e Inspección de Habitabilidad',
        description: 'Coordinar inspección in situ para evaluar el estado de conservación general del inmueble, detectar desperfectos cosméticos o estructurales y verificar si está desocupado o habitado.',
        actionItems: [
          'Revisar estado de muros, pisos flotantes/cerámicos, pintura y presencia de humedad en cielos y zócalos.',
          'Comprobar funcionamiento de griferías en baño y cocina, presión de agua, campana extractora y calefont/termo eléctrico.',
          'Verificar operatividad del tablero eléctrico, enchufes y ventanas (termopanel o aluminio).',
          'Identificar si la propiedad requiere una inversión menor de "Home Staging" (pintura neutra, sellado de siliconas o retiro de mobiliario sobrante).'
        ],
        documentsRequired: ['Cédula de identidad del propietario', 'Última cuenta de luz (Enel/CGE)', 'Última cuenta de agua (Aguas Andinas/Esval)'],
        proTip: 'Una propiedad limpia, despersonalizada y recién pintada puede aumentar su valor percibido entre un 3% y un 5% y reducir el tiempo de venta a la mitad.',
        warningAlert: 'Si hay arrendatario habitando, verificar el estado de su contrato antes de coordinar visitas de compradores.'
      },
      {
        id: 'p01-b',
        letter: 'b',
        phase: 'Captación & Terreno',
        title: 'Solicitud y Custodia de Llaves con la Propietaria',
        description: 'Obtener un juego completo de llaves o credenciales digitales para visitas fluidas y protocolizadas sin depender de la agenda diaria del dueño.',
        actionItems: [
          'Solicitar copia de llave de la cerradura principal, llave de reja perimetral y tags/chips magnéticos de acceso peatonal.',
          'En caso de acceso con chapa digital, solicitar la creación de un código numérico temporal para el corredor de propiedades.',
          'Si la propietaria no puede entregar llave física, gestionar autorización escrita en Conserjería para retiro de llaves de conserjería con registro de firma.',
          'Firmar la Ficha de Recepción de Llaves y la Orden de Venta en Exclusiva formalizada ante Notario o firma electrónica avanzada (Arts. 233 y 241 Código de Comercio).'
        ],
        documentsRequired: ['Ficha de Entrega de Llaves con inventario', 'Orden de Venta en Exclusiva con 2% + IVA'],
        proTip: 'Tener llaves en mano multiplica por 3 la tasa de visitas efectivas respecto a propiedades donde hay que coordinar con dueños ocupados.',
        warningAlert: 'Nunca entregues las llaves a terceros sin acompañamiento personal del corredor o de un agente calificado.'
      },
      {
        id: 'p01-c',
        letter: 'c',
        phase: 'Marketing & Entorno',
        title: 'Sesión de Fotografía Profesional con Gran Angular & Home Staging',
        description: 'Capturar fotografías de alto impacto visual aprovechando la iluminación natural para destacar la amplitud y luminosidad de los espacios.',
        actionItems: [
          'Programar la sesión fotográfica en horario de mañana o mediodía con luz solar directa en la orientación principal (nororiente o poniente).',
          'Utilizar lente gran angular (16-24mm full frame) disparando a la altura del pecho para mantener las líneas verticales perfectamente rectas.',
          'Protocolo de despersonalización: guardar ropa de tendederos, bajar la tapa del inodoro, ordenar cubiertas de cocina y guardar artículos de aseo personal.',
          'Tomas indispensables: Living-comedor hacia terraza, cocina equipada, dormitorio principal en suite, segundo dormitorio, baños, balcón y vistas despejadas.'
        ],
        documentsRequired: ['Checklist de orden y preparación para el dueño antes de las fotos'],
        proTip: 'La primera foto de portada en los portales (PortalInmobiliario, TocToc) define el 80% de los clics. Elige el living con luz natural o la terraza con vista panorámica.',
        warningAlert: 'Evita fotos con flash directo a espejos o con personas/mascotas en el encuadre.'
      },
      {
        id: 'p01-d',
        letter: 'd',
        phase: 'Marketing & Entorno',
        title: 'Levantamiento de Conectividad, Entorno Urbano & Equipamiento',
        description: 'Recopilar todos los factores de microentorno que agregan valor y demanda al departamento de 1.800 UF.',
        actionItems: [
          'Medir la distancia exacta a pie y en minutos a la estación de Metro más cercana (Líneas 1, 2, 3, 5 o 6).',
          'Verificar cercanía al centro de la ciudad / barrio cívico, autopistas urbanas y paraderos de locomoción colectiva (Red Movilidad).',
          'Identificar centros de estudio cercanos: Universidades (U. de Chile, PUC, Usach, etc.), Institutos (Duoc, Inacap) o colegios.',
          'Mapear servicios esenciales: Supermercados (Líder, Jumbo, Santa Isabel), farmacias, centros de salud primaria, clínicas y bancos.'
        ],
        documentsRequired: ['Mapa de entorno y ficha técnica de conectividad'],
        proTip: 'Para inversionistas, la cercanía al Metro (menos de 7 minutos caminando) y a polos universitarios asegura vacancia cero en arriendo.',
        warningAlert: 'Verifica los planes de obras viales municipales que puedan afectar el acceso en los próximos meses.'
      },
      {
        id: 'p01-e',
        letter: 'e',
        phase: 'Marketing & Entorno',
        title: 'Inspección de Áreas Verdes, Amenidades y Seguridad del Edificio',
        description: 'Auditar los espacios comunes de la comunidad para utilizarlos como argumentos clave en el dossier de venta y en las visitas guiadas.',
        actionItems: [
          'Fotografiar y verificar operatividad de áreas verdes, jardines interiores y juegos infantiles.',
          'Inspeccionar gimnasio equipado, máquinas cardiovasculares y reglamentación de uso.',
          'Revisar lavandería comunitaria (sistema de fichas o app móvil) y sala de eventos / salón gourmet / cowork.',
          'Comprobar piscina (de temporada o temperada) y quinchos panorámicos en azotea.',
          'Verificar el sistema de seguridad: Conserjería 24/7, cámaras de circuito cerrado (CCTV), torniquetes y portones automáticos.',
          'Consultar el número de estacionamientos de visitas disponibles y el valor del gasto común promedio mensual.'
        ],
        documentsRequired: ['Reglamento de Copropiedad vigente', 'Última colilla de Gastos Comunes del departamento'],
        proTip: 'Un gasto común bajo y estable (ej. $45.000 a $65.000) es uno de los mayores ganchos de venta para departamentos en el rango de 1.800 UF.',
        warningAlert: 'Solicita al Administrador el Certificado de Gastos Comunes al día para evitar sorpresas por deudas históricas del vendedor.'
      },
      {
        id: 'p01-f',
        letter: 'f',
        phase: 'Auditoría Legal & Documental',
        title: 'Verificación de Bodega y Estacionamiento (Roles SII & Títulos CBR)',
        description: 'Comprobar en terreno y en los registros del Conservador de Bienes Raíces la individualización exacta de la bodega y el estacionamiento.',
        actionItems: [
          'Comprobar en terreno el número físico marcado en la bodega (subterráneo) y en el estacionamiento.',
          'Revisar si la bodega y el estacionamiento cuentan con Roles de Avalúo Fiscal independientes en el SII o si están exentos o fusionados al rol del departamento.',
          'Verificar si los títulos de la bodega y estacionamiento están inscritos a las mismas fojas y número que el departamento o en inscripciones separadas en el CBR.',
          'Si se vende sin estacionamiento, informar claramente en la publicación el valor solo con bodega.'
        ],
        documentsRequired: ['Certificado de Avalúo Fiscal con detalle de líneas (SII)', 'Certificado de Número Municipal'],
        proTip: 'Tener estacionamiento propio en un departamento de 1.800 UF en zonas céntricas incrementa la liquidez y permite un arriendo complementario.',
        warningAlert: 'Muchos errores en promesas ocurren por poner el número físico del estacionamiento en vez del número del plano de copropiedad archivado.'
      },
      {
        id: 'p01-g',
        letter: 'g',
        phase: 'Auditoría Legal & Documental',
        title: 'Solicitud del Certificado de Deuda / Prepago al Banco Acreedor',
        description: 'Obtener la liquidación oficial del banco del propietario con fecha valor futura para conocer el monto exacto requerido para el alzamiento hipotecario.',
        actionItems: [
          'Instruir al propietario a solicitar en la banca en línea o con su ejecutivo de cuentas el Certificado de Deuda Hipotecaria con Saldo de Prepago Total.',
          'Asegurar que el certificado incluya: capital insoluto, intereses devengados, comisión de prepago (habitualmente 1 o 1.5 meses de interés según Ley de Bancos) y fecha de caducidad de la liquidación.',
          'Calcular la diferencia neta: Precio Venta (1.800 UF) - Saldo Deuda (ej. 1.100 UF) = Remanente Propietario (700 UF).',
          'Confirmar si el banco del acreedor comparecerá en la escritura matriz o si emitirá Carta de Resguardo bancaria.'
        ],
        documentsRequired: ['Certificado de Prepago Hipotecario oficial con firma y timbre bancario', 'Cartola histórica de dividendos al día'],
        proTip: 'Solicita siempre el certificado con fecha valor a 45 días; así cubres el período de redacción de escritura y firma notarial sin desfases de intereses.',
        warningAlert: 'Si el propietario tiene cuotas de dividendo morosas, el banco no emitirá la liquidación limpia hasta ponerlas al día.'
      },
      {
        id: 'p01-h',
        letter: 'h',
        phase: 'Negociación & Promesa',
        title: 'Redacción de Promesa con Cláusula de Alzamiento y Resguardo',
        description: 'Elaborar el contrato de Promesa de Compraventa blindando los intereses de ambas partes y contemplando la salida de la deuda bancaria.',
        actionItems: [
          'Establecer el precio convenido (1.800 UF) y la imputación directa de fondos para pagar la deuda al banco acreedor.',
          'Fijar condición de "Títulos Conformes" (revisión de 10 años en el CBR) y plazo para la firma de la escritura definitiva (habitualmente 60 a 90 días si hay crédito bancario del comprador).',
          'Pactar la multa por desistimiento o incumplimiento (habitualmente el 10% del precio = 180 UF), resguardada con Vales Vista en Notaría.',
          'Incorporar la obligación del vendedor de firmar las solicitudes de alzamiento y facultar al banco comprador para pagar directamente al banco acreedor.'
        ],
        documentsRequired: ['Borrador de Promesa Notarial con cláusula de alzamiento', 'Instrucción Notarial de Promesa'],
        proTip: 'Usa la figura de "Carta de Resguardo Interbancaria" si el comprador también compra con crédito hipotecario; los bancos coordinan el pago entre ellos.',
        warningAlert: 'Nunca permitas que el comprador pague el pie o anticipo directamente a la cuenta corriente personal del vendedor antes de alzar la hipoteca.'
      },
      {
        id: 'p01-i',
        letter: 'i',
        phase: 'Cierre Notarial & CBR',
        title: 'Firma de Escritura, Pago de Deuda, Alzamiento y Entrega de Llaves',
        description: 'Culminar la operación en Notaría asegurando que el banco acreedor alce la hipoteca y liberando el dinero al vendedor solo tras la inscripción final en el CBR.',
        actionItems: [
          'Revisión en Notaría de la comparecencia del Banco Acreedor (alzando hipoteca y prohibiciones) y del Banco Comprador (constituyendo nuevo gravamen si aplica).',
          'Dejar en custodia notarial los Vales Vista: Vale Vista 1 al Banco Acreedor (saldo de deuda), Vale Vista 2 al Vendedor (utilidad neta) y Vales Vista 3 y 4 por comisiones del corredor.',
          'Ingreso de la escritura al Conservador de Bienes Raíces (CBR) para su inscripción en el Registro de Propiedad y Cancelación en el Registro de Hipotecas.',
          'Entrega material de las llaves al nuevo dueño in situ con firma del Acta de Entrega Definitiva e inventario de medidores de luz y agua al día.'
        ],
        documentsRequired: ['Escritura Pública de Compraventa y Alzamiento', 'Instrucciones Notariales de Pago', 'Copia de Dominio Vigente y GP libre de gravámenes', 'Acta de Entrega Material'],
        proTip: 'La entrega material debe efectuarse inmediatamente después de que el CBR emita la copia de Dominio Vigente a nombre del comprador y se liberen los vales vista.',
        warningAlert: 'No entregues las llaves al comprador el día de la firma en Notaría; el traspaso legal ocurre únicamente cuando el CBR inscribe el título.'
      }
    ]
  },
  {
    id: 'sit-02',
    code: '02',
    title: 'Arriendo de Departamento Por Mientras se Publica y Vende la Propiedad',
    category: 'arriendo_estrategico',
    categoryLabel: 'Arriendos Transitorios & Venta Concurrente',
    operationType: 'Venta o Arriendo',
    badge: 'Arriendo Transitorio con Cláusula de Visitas',
    summary: 'Estrategia para arrendar la propiedad mientras continúa publicada a la venta, permitiendo al dueño rentabilizar el inmueble sin trabar la comercialización ni la posterior entrega material al comprador.',
    keyObjective: 'Generar flujo de caja mensual para el propietario, blindando el contrato de arriendo con cláusula obligatoria de visitas y plazo de restitución acordado ante una promesa de venta firmada.',
    difficulty: 'Avanzada',
    timeEstimate: 'Operación continua / 30 a 60 días para arriendo',
    legalBase: ['Ley 18.101 sobre Arrendamiento de Predios Urbanos', 'Ley 21.461 (Devuélveme mi Casa)', 'Código Civil Arts. 1915 y sgtes.'],
    examplePropertyPrice: '$450.000 / mes (Arriendo) y 2.200 UF (Venta)',
    exampleContext: 'Propietario necesita percibir ingresos inmediatos para cubrir el dividendo bancario, pero no quiere retirar el departamento del mercado de compraventa.',
    recommendedClauseSample: 'CLÁUSULA DE VENTA Y VISITAS PERIÓDICAS: El arrendatario declara conocer y aceptar expresamente que la propiedad arrendada se encuentra ofrecida a la venta en el mercado inmobiliario. En consecuencia, se obliga a autorizar y facilitar el ingreso del corredor de propiedades y prospectos compradores hasta 2 (dos) veces por semana en días hábiles entre las 10:00 y las 19:00 horas, con aviso previo de 24 horas vía correo o WhatsApp. Asimismo, en caso de firmarse Promesa de Compraventa o Escritura de Venta, la parte arrendadora notificará al arrendatario con una antelación mínima de 60 (sesenta) días corridos para la restitución material desocupada de la propiedad, otorgándosele un beneficio de exención del último mes de renta en caso de entrega en perfecto estado.',
    whatsappPitchTemplate: 'Estimado propietario, para no perder ingresos mientras se gestiona la venta de su propiedad, estructuramos un "Arriendo Transitorio Estratégico": seleccionamos un arrendatario con perfil idóneo bajo la Ley Devuélveme mi Casa, con contrato notarial que autoriza visitas programadas de compradores y fija un plazo formal de 60 días para la entrega cuando cerremos la venta.',
    pasos: [
      {
        id: 'p02-a',
        letter: 'a',
        phase: 'Captación & Terreno',
        title: 'Acuerdo Estratégico con el Propietario & Fijación de Condiciones',
        description: 'Definir con el dueño los términos del arriendo transitorio para que no compita negativamente con el precio de venta ni asuste a potenciales compradores.',
        actionItems: [
          'Explicar al propietario los riesgos y beneficios de arrendar mientras se vende (flujo mensual vs. necesidad de coordinar visitas con un inquilino).',
          'Pactar una renta de mercado competitiva que permita elegir al mejor perfil y no al más desesperado.',
          'Fijar el protocolo de visitas de venta (máximo 2 veces por semana con preaviso de 24 horas).',
          'Determinar el incentivo de desahucio para el inquilino (ej. 60 a 90 días de aviso y bonificación del último mes o flexibilización de garantías).'
        ],
        documentsRequired: ['Convenio de Corretaje dual (Venta y Arriendo concurrente)'],
        proTip: 'Un inquilino cooperador es el mejor aliado. Ofrécele en el contrato una rebaja o bonificación si mantiene el departamento impecable durante las visitas de venta.',
        warningAlert: 'Si no se pacta por escrito la obligación de visitas, el arrendatario puede negarse legalmente a abrir la puerta basándose en la inviolabilidad del hogar.'
      },
      {
        id: 'p02-b',
        letter: 'b',
        phase: 'Auditoría Legal & Documental',
        title: 'Calificación Rigurosa del Arrendatario (Ley 21.461 Devuélveme mi Casa)',
        description: 'Filtrar con extrema rigurosidad financiera y judicial al arrendatario transitorio para evitar ocupaciones ilegales o atrasos.',
        actionItems: [
          'Solicitar informe Dicom Platinum 360 o Equifax con cero morosidades vigentes.',
          'Acreditar ingresos líquidos equivalentes a 3 veces el canon de arriendo con 3 últimas liquidaciones de sueldo y certificado de 12 cotizaciones previsionales de AFP.',
          'Exigir Codeudor Solidario (Aval) que cumpla con los mismos requisitos financieros que el arrendatario.',
          'Verificar antecedentes judiciales en el Poder Judicial (Pjud) para descartar demandas activas de cobro de rentas o precario.'
        ],
        documentsRequired: ['Cédula de identidad', 'Certificado AFP', 'Liquidaciones de sueldo', 'Dicom Platinum'],
        proTip: 'El perfil ideal para un arriendo transitorio suele ser una persona sola, ejecutivo trasladado por trabajo temporal o estudiante de posgrado que planea estadía de 6 a 12 meses.',
        warningAlert: 'Nunca aceptes un arrendatario que no cuente con codeudor solidario solvente, aun cuando ofrezca meses de adelanto.'
      },
      {
        id: 'p02-c',
        letter: 'c',
        phase: 'Negociación & Promesa',
        title: 'Redacción del Contrato de Arriendo con Cláusula de Venta y Visitas',
        description: 'Legalizar ante Notario el contrato incorporando todas las salvaguardas especiales de la Ley 18.101 y Ley 21.461.',
        actionItems: [
          'Establecer expresamente la cláusula de autorización de visitas de venta semanales con preaviso de 24 horas.',
          'Pactar el plazo de restitución anticipada por venta (60 días corridos contados desde la notificación formal por correo certificado o electrónico pactado).',
          'Incorporar cláusula de allanamiento y procedimiento monitorio especial de la Ley 21.461 ante mora de rentas o gastos comunes.',
          'Firmar Acta de Inventario Inicial detallada con fotografías impresas o digitales del estado de muros, pisos y electrodomésticos.'
        ],
        documentsRequired: ['Contrato de Arriendo Notarial con Cláusula de Venta', 'Acta de Inventario Inicial'],
        proTip: 'Incluye en el contrato el correo electrónico de ambas partes como domicilio especial para notificaciones válidas según la reforma de la Ley 21.461.',
        warningAlert: 'Los bancos exigen que la propiedad esté totalmente desocupada al momento de cursar el crédito hipotecario del comprador; prevé los tiempos de restitución.'
      },
      {
        id: 'p02-d',
        letter: 'd',
        phase: 'Marketing & Entorno',
        title: 'Protocolo de Visitas de Compradores con Inquilino Habitante',
        description: 'Gestionar las visitas de los potenciales compradores con el máximo profesionalismo y cortesía hacia el arrendatario.',
        actionItems: [
          'Agrupar a los prospectos de compra precalificados en bloques de 1 hora (ej. martes y jueves de 18:00 a 19:00 horas) para minimizar molestias al inquilino.',
          'Enviar mensaje de recordatorio y confirmación al inquilino con 24 horas de anticipación.',
          'Solicitar amablemente al inquilino ventilar la propiedad y ordenar los ambientes antes de la llegada de los prospectos.',
          'Agradecer formalmente al inquilino tras cada visita y mantener una relación cordial y transparente.'
        ],
        documentsRequired: ['Orden de Visita firmada por cada prospecto comprador'],
        proTip: 'Nunca hables de los defectos del arrendatario delante de los compradores; transmite que es un inquilino de excelente récord que dejará el inmueble según lo convenido.',
        warningAlert: 'Si el arrendatario comienza a poner trabas injustificadas a las visitas, notifícalo de inmediato por escrito para dejar constancia legal.'
      },
      {
        id: 'p02-e',
        letter: 'e',
        phase: 'Cierre Notarial & CBR',
        title: 'Activación del Desahucio, Restitución y Entrega al Nuevo Comprador',
        description: 'Coordinar la salida pacífica del arrendatario en cuanto se firme la Promesa de Compraventa con el nuevo comprador.',
        actionItems: [
          'Notificar formalmente al arrendatario la firma de la Promesa de Compraventa, iniciando el cómputo de los 60 días de aviso pactados.',
          'Alinear la fecha de firma de la escritura pública definitiva de venta con la fecha de restitución efectiva del inmueble desocupado.',
          'Efectuar la inspección de salida con el Acta de Inventario Inicial, descontar daños si hubiere y liquidar la garantía de arriendo.',
          'Hacer entrega material del inmueble desocupado y limpio al comprador definitivo el día pactado en Notaría.'
        ],
        documentsRequired: ['Acta de Recepción y Finiquito de Arriendo', 'Devolución de Garantía firmada', 'Acta de Entrega al Comprador'],
        proTip: 'Conserva el mes de garantía del arriendo hasta comprobar que las cuentas de luz, agua, gas y gastos comunes estén liquidadas y en cero.',
        warningAlert: 'No firmes la escritura de venta si el arrendatario aún no ha entregado materialmente las llaves y desocupado el inmueble.'
      }
    ]
  },
  {
    id: 'sit-03',
    code: '03',
    title: 'Venta de Casa o Inmueble con Herederos sin Posesión Efectiva Hecha',
    category: 'herencias_judicial',
    categoryLabel: 'Sucesiones & Comunidades Hereditarias',
    operationType: 'Venta',
    badge: 'Posesión Efectiva & Inscripción Especial de Herencia',
    summary: 'Guía paso a paso para vender una propiedad cuyos dueños fallecieron y cuyos herederos aún no tramitan la posesión efectiva ni la inscripción especial de herencia en el Conservador de Bienes Raíces.',
    keyObjective: 'Tramitar la regularización sucesoria (Registro Civil, SII y CBR) con el consentimiento del 100% de los herederos, firmando una promesa con condición suspensiva para no perder al comprador.',
    difficulty: 'Compleja / Crítica',
    timeEstimate: '90 a 150 días corridos',
    legalBase: ['Ley 19.903 sobre Procedimiento de Posesión Efectiva Intestada', 'Ley 16.271 de Impuesto a las Herencias y Donaciones', 'Art. 688 del Código Civil (Inscripción Especial de Herencia)'],
    examplePropertyPrice: '4.500 UF (Casa Heredada)',
    exampleContext: 'Fallecimiento de ambos padres; existen 4 hermanos herederos. La casa está inscrita a nombre de los padres en el CBR. Los herederos quieren venderla pero ninguno ha hecho la posesión efectiva.',
    recommendedClauseSample: 'CONDICIÓN SUSPENSIVA DE REGULARIZACIÓN HEREDITARIA: La celebración del contrato de compraventa prometido queda sujeta a la condición suspensiva de que la parte vendedora obtenga la total tramitación de la Posesión Efectiva intestada del causante don [Nombre], su inscripción en el Registro Nacional de Posesiones Efectivas, la obtención del Certificado de Exención o Pago de Impuesto a las Herencias del SII y la consecuente Inscripción Especial de Herencia del inmueble a nombre de todos los herederos en el Registro de Propiedad del Conservador de Bienes Raíces respectivo, dentro del plazo fatal de 120 días corridos contados desde la firma de la presente promesa. Si la condición fallare por causas no imputables a negligencia de los herederos, la promesa quedará sin efecto sin indemnización ni multas, devolviéndose íntegramente las garantías en custodia notarial.',
    whatsappPitchTemplate: 'Estimada familia [Apellido], entendemos que desean vender la casa de sus padres. Para que la venta sea 100% legal y el comprador pueda pagar al contado o con crédito bancario, nuestro equipo de corretaje y área legal gestiona la Posesión Efectiva en el Registro Civil, el Formulario 4412 del SII y la Inscripción Especial de Herencia en el CBR. Redactamos una promesa con condición suspensiva para asegurar el precio y al comprador mientras se tramitan los títulos.',
    pasos: [
      {
        id: 'p03-a',
        letter: 'a',
        phase: 'Captación & Terreno',
        title: 'Reunión de Alineación con el 100% de los Herederos y Cónyuge',
        description: 'Constatar la voluntad unánime de venta y verificar la nómina completa de herederos según la ley civil chilena.',
        actionItems: [
          'Convocar a todos los herederos legales (hijos y cónyuge sobreviviente) a una reunión presencial o telemática.',
          'Explicar el principio legal ineludible: en Chile se requiere el consentimiento del 100% de la comunidad hereditaria para vender el inmueble común (o la totalidad de las cuotas).',
          'Fijar un precio de venta de común acuerdo y designar a un heredero como "interlocutor principal" o mandatario común.',
          'Solicitar certificados de nacimiento de todos los hijos, certificado de matrimonio de los padres y certificados de defunción de los causantes en el Registro Civil.'
        ],
        documentsRequired: ['Certificados de Defunción', 'Certificados de Matrimonio', 'Certificados de Nacimiento de todos los herederos'],
        proTip: 'Si un heredero está en desacuerdo o no aparece, la venta completa se traba y solo procedería una partición judicial de bienes ante un juez árbitro o venta forzada en remate.',
        warningAlert: 'Nunca firmes una orden de venta con solo uno de los hermanos si este no cuenta con poder notarial amplio de los demás.'
      },
      {
        id: 'p03-b',
        letter: 'b',
        phase: 'Auditoría Legal & Documental',
        title: 'Tramitación de la Posesión Efectiva ante el Registro Civil',
        description: 'Ingresar la solicitud de Posesión Efectiva Intestada (sin testamento) en el Servicio de Registro Civil e Identificación.',
        actionItems: [
          'Completar el Formulario de Posesión Efectiva en línea (con ClaveÚnica) o presencial en el Registro Civil.',
          'Confeccionar el Inventario Solemne de Bienes del causante: Individualizar la casa con su Rol de Avalúo del SII, fojas, número y año del CBR, y valor de avalúo fiscal.',
          'Declarar deudas hereditarias si las hubiere (contribuciones, dividendos morosos o deudas personales del fallecido).',
          'Esperar la Resolución Exenta del Director Regional del Registro Civil que concede la posesión efectiva y ordena las publicaciones de ley en el Diario Oficial.'
        ],
        documentsRequired: ['Formulario de Posesión Efectiva', 'Certificado de Avalúo Fiscal para Posesión Efectiva (SII)', 'Copia de inscripción de dominio vigente anterior'],
        proTip: 'La Posesión Efectiva intestada en el Registro Civil demora entre 20 y 45 días hábiles si no hay observaciones en los certificados de filiación.',
        warningAlert: 'Verifica si el causante dejó testamento; si hay testamento, la posesión efectiva debe tramitarse obligatoriamente ante los Tribunales de Justicia civiles con patrocinio de abogado.'
      },
      {
        id: 'p03-c',
        letter: 'c',
        phase: 'Auditoría Legal & Documental',
        title: 'Declaración de Impuesto a las Herencias ante el SII (Formulario 4412)',
        description: 'Determinar si la masa hereditaria está exenta de impuestos o si corresponde pagar el tributo según los tramos de la Ley 16.271.',
        actionItems: [
          'Ingresar al portal del SII con la ClaveÚnica del solicitante de la posesión efectiva.',
          'Completar el Formulario F-4412 declarando todos los bienes muebles e inmuebles según su avalúo fiscal a la fecha de defunción.',
          'Calcular la cuota asignada a cada heredero y verificar el tramo exento (habitualmente hasta 50 UTA para hijos y cónyuge).',
          'Obtener el Certificado de Exención de Impuesto a las Herencias o el comprobante de pago emitido por la Tesorería General de la República (TGR).'
        ],
        documentsRequired: ['Resolución Exenta del Registro Civil', 'Formulario F-4412 del SII aprobado', 'Certificado de Exención o Pago de Impuesto a las Herencias'],
        proTip: 'En la gran mayoría de las propiedades habitacionales de hasta 6.000 o 7.000 UF con varios hijos, la masa hereditaria queda 100% exenta del pago de impuesto a las herencias.',
        warningAlert: 'Sin el certificado del SII (exención o pago), el Conservador de Bienes Raíces rechazará tajantemente la inscripción de la propiedad.'
      },
      {
        id: 'p03-d',
        letter: 'd',
        phase: 'Auditoría Legal & Documental',
        title: 'Inscripción Especial de Herencia en el Conservador de Bienes Raíces (Art. 688 CC)',
        description: 'Practicar las inscripciones necesarias en el Registro de Propiedad del CBR para que los herederos queden legalmente facultados para disponer del bien.',
        actionItems: [
          'Ingresar al CBR la copia autorizada de la Resolución de Posesión Efectiva del Registro Civil para inscribirla en el Registro de Propiedad del Conservador.',
          'Solicitar la "Inscripción Especial de Herencia": el Conservador inscribe la propiedad a nombre de todos los comuneros herederos en común y proindiviso.',
          'Solicitar nuevo Certificado de Dominio Vigente y Certificado de Hipotecas, Gravámenes, Interdicciones y Prohibiciones (GP) a nombre de los herederos.',
          'Verificar que las fojas, números y nombres de los comuneros coincidan al 100% con sus cédulas de identidad.'
        ],
        documentsRequired: ['Resolución del Registro Civil', 'Certificado del SII', 'Título anterior del causante'],
        proTip: 'El Art. 688 del Código Civil exige esta inscripción previa; sin ella, cualquier venta o promesa adolece de nulidad o inoponibilidad frente a terceros.',
        warningAlert: 'Si los herederos van a adjudicarse el inmueble a uno solo, debe realizarse escritura de partición y adjudicación antes de vender.'
      },
      {
        id: 'p03-e',
        letter: 'e',
        phase: 'Negociación & Promesa',
        title: 'Firma de Promesa con Condición Suspensiva & Mandato de Venta',
        description: 'Vincular formalmente al comprador interesado mediante una promesa de compraventa condicionada a la culminación de los trámites del CBR.',
        actionItems: [
          'Redactar la Promesa de Compraventa con Condición Suspensiva expresa sujeta a la obtención de los títulos y GP limpios en el CBR (plazo sugerido: 90 a 120 días).',
          'Hacer comparecer a la totalidad de los herederos o a un mandatario especial que cuente con Mandato Notarial por Escritura Pública con facultad expresa de vender y percibir el precio.',
          'Resguardar el pie o garantía de promesa mediante Vales Vista en Notaría bajo Instrucciones Notariales condicionadas al éxito de los títulos.',
          'Comenzar la preparación de la carpeta legal para el banco del comprador (títulos de 10 años anteriores a la muerte del causante).'
        ],
        documentsRequired: ['Promesa Notarial con condición suspensiva', 'Mandato Especial por Escritura Pública si aplica'],
        proTip: 'Si los herederos son muchos o viven en distintas ciudades de Chile, es indispensable otorgar un mandato especial a uno de ellos para no tener que coordinar 5 o 6 firmas en cada trámite notarial.',
        warningAlert: 'El mandato debe ser por Escritura Pública (no simple ante notario) y debe incluir expresamente la facultad de fijar precio, condiciones y percibir el dinero.'
      },
      {
        id: 'p03-f',
        letter: 'f',
        phase: 'Cierre Notarial & CBR',
        title: 'Escritura Pública Definitiva de Compraventa y Distribución de Fondos',
        description: 'Celebrar la compraventa definitiva, alzar gravámenes pendientes del causante y entregar los fondos a cada comunero en proporción a su cuota legal.',
        actionItems: [
          'Redacción de la escritura de compraventa con comparecencia de todos los herederos (o su mandatario) y el comprador.',
          'Emisión de los Vales Vista en Notaría desglosados nominativamente para cada uno de los herederos según su cuota legal (o en una cuenta común si así lo pactaron).',
          'Ingreso de la escritura al CBR para inscribir el dominio exclusivo a nombre del nuevo comprador.',
          'Liberación de los fondos y entrega material del inmueble con medidores de luz y agua al día.'
        ],
        documentsRequired: ['Escritura Pública de Compraventa', 'Instrucciones Notariales de Pago', 'Copia de Dominio Vigente final'],
        proTip: 'Solicita al Notario que emita vales vista separados para cada heredero; esto evita disputas familiares sobre quién retira el dinero.',
        warningAlert: 'Verifica que no existan demandas de filiación o reclamaciones de herederos no reconocidos antes de liquidar el precio final.'
      }
    ]
  },
  {
    id: 'sit-04',
    code: '04',
    title: 'Venta de Propiedad con Embargo Judicial o Medida Precautoria en CBR',
    category: 'herencias_judicial',
    categoryLabel: 'Sucesiones & Comunidades Hereditarias',
    operationType: 'Venta',
    badge: 'Alzamiento Judicial & Avenimiento',
    summary: 'Procedimiento para comercializar y salvar una propiedad que tiene una o más inscripciones de embargo, litigio o prohibición de celebrar actos y contratos en el Registro de Prohibiciones del CBR.',
    keyObjective: 'Negociar con el acreedor o demandante el pago de la deuda con parte del precio de venta, tramitando el oficio de alzamiento judicial para transferir la propiedad limpia de gravámenes.',
    difficulty: 'Compleja / Crítica',
    timeEstimate: '60 a 90 días corridos',
    legalBase: ['Código de Procedimiento Civil (Arts. 290 y 453 sobre Embargos y Precautorias)', 'Art. 1464 del Código Civil (Objeto Ilícito en la enajenación)', 'Código Orgánico de Tribunales'],
    examplePropertyPrice: '3.200 UF (Valor Mercado)',
    exampleContext: 'Propiedad con una deuda comercial o bancaria de 400 UF demandada en un Juzgado Civil, con embargo trabado e inscrito a Fojas [X] N° [Y] del Registro de Prohibiciones del CBR.',
    recommendedClauseSample: 'CLÁUSULA DE PAGO DIRECTO Y ALZAMIENTO JUDICIAL DE EMBARGO: Las partes dejan constancia de que sobre el inmueble rola inscrito un embargo a Fojas [X] N° [Y] del Registro de Prohibiciones e Interdicciones del CBR de [Comuna], ordenado por el [X]° Juzgado Civil de [Ciudad] en los autos caratulados "[Carátula]", Rol C-[N°]. Con el objeto de alzar dicho gravamen y dar estricto cumplimiento al Art. 1464 N° 3 del Código Civil, el comprador pagará la suma de [Monto Deuda] mediante Vale Vista a la orden del Tribunal o del acreedor ejecutante, facultándose al abogado [Nombre] para consignar el pago y solicitar el Oficio de Alzamiento al Conservador.',
    whatsappPitchTemplate: 'Estimado propietario, tener un embargo no significa que su casa esté perdida. Mediante una venta estructurada y asesoría jurídica, encontramos un comprador solvente, reservamos fondos en Notaría para liquidar la deuda del juicio civil y gestionamos el oficio de alzamiento en el Tribunal antes de la inscripción en el CBR.',
    pasos: [
      {
        id: 'p04-a',
        letter: 'a',
        phase: 'Auditoría Legal & Documental',
        title: 'Identificación del Juicio Civil en el Certificado de GP del CBR',
        description: 'Detectar los datos del tribunal, rol de la causa y acreedor ejecutante en el Conservador de Bienes Raíces.',
        actionItems: [
          'Solicitar Certificado de Hipotecas, Gravámenes, Interdicciones y Prohibiciones (GP) con liturgia completa de 30 años en el CBR.',
          'Localizar la inscripción de embargo: Tribunal (ej. 15° Juzgado Civil de Santiago), Carátula (ej. Banco con Deudor) y Rol Causa (ej. C-12345-2023).',
          'Ingresar a la Oficina Judicial Virtual (OJV) del Poder Judicial (pjud.cl) para revisar el expediente digital completo y el estado actual de la causa.',
          'Verificar si existe fecha decretada de remate o si la causa está paralizada a la espera de liquidación.'
        ],
        documentsRequired: ['Certificado de GP del CBR (< 30 días)', 'Copia del expediente civil en OJV (Pjud)'],
        proTip: 'El Art. 1464 N° 3 del Código Civil señala que hay objeto ilícito en la enajenación de cosas embargadas por decreto judicial, a menos que el juez lo autorice o el acreedor consienta en ello.',
        warningAlert: 'Si vendes sin autorización judicial o sin consentimiento del acreedor, la compraventa es absolutamente nula.'
      },
      {
        id: 'p04-b',
        letter: 'b',
        phase: 'Negociación & Promesa',
        title: 'Negociación de Avenimiento o Liquidación con el Abogado Ejecutante',
        description: 'Pactar la cifra de liquidación total de la deuda (capital, costas e intereses) con el demandante.',
        actionItems: [
          'Contactar al abogado patrocinante del demandante o al área de cobranza judicial del acreedor.',
          'Presentar la carta de intención de compraventa con el valor acordado y la solvencia del comprador.',
          'Solicitar la liquidación del crédito y celebrar un Avenimiento o Transacción extrajudicial sujeta a pago con fondos de la venta.',
          'Convenir que el acreedor solicitará el alzamiento del embargo inmediatamente al recibir el vale vista o consignación judicial.'
        ],
        documentsRequired: ['Borrador de Avenimiento o Acuerdo de Pago', 'Liquidación del crédito emitida por el acreedor'],
        proTip: 'Muchos acreedores están dispuestos a condonar hasta el 30% o 50% de los intereses penales y costas si se les ofrece pago al contado inmediato proveniente de la venta.',
        warningAlert: 'Asegúrate de que el acuerdo incluya la condonación de costas personales y procesales para evitar cobros sorpresa.'
      },
      {
        id: 'p04-c',
        letter: 'c',
        phase: 'Cierre Notarial & CBR',
        title: 'Firma Notarial, Pago al Tribunal, Oficio de Alzamiento e Inscripción',
        description: 'Depositar el pago de la deuda, tramitar el oficio del juez al Conservador y perfeccionar la venta.',
        actionItems: [
          'Dejar en Notaría Vale Vista a la orden del Tribunal o del demandante por el valor de la deuda judicial.',
          'Presentar escrito en el juicio civil acreditando el pago o consignando los fondos y solicitando oficio de alzamiento de embargo.',
          'Obtener el Oficio de Alzamiento firmado electrónicamente por el Juez de Letras en lo Civil.',
          'Ingresar el oficio al CBR para que el Conservador cancele la inscripción de embargo en el Registro de Prohibiciones.',
          'Proceder a la inscripción definitiva del dominio a nombre del comprador y liberar los saldos remanentes al vendedor.'
        ],
        documentsRequired: ['Oficio Judicial de Alzamiento firmado por el Tribunal', 'Escritura de Compraventa', 'Nuevo GP limpio'],
        proTip: 'La interconexión electrónica entre los tribunales civiles y los conservadores permite tramitar el oficio de alzamiento en menos de 10 días hábiles.',
        warningAlert: 'Verifica que no existan otros acreedores con tercerías de prelación ingresadas en la misma causa.'
      }
    ]
  },
  {
    id: 'sit-05',
    code: '05',
    title: 'Arriendo Express para Estudiantes Universitarios / Jóvenes Profesionales',
    category: 'arriendo_estrategico',
    categoryLabel: 'Arriendos Transitorios & Venta Concurrente',
    operationType: 'Arriendo',
    badge: 'Codeudor Solidario & Ley 21.461',
    summary: 'Procedimiento ágil y blindado para colocar departamentos en zonas universitarias y céntricas (Santiago Centro, Providencia, San Joaquín, Concepción, Valparaíso) minimizando el riesgo de morosidad.',
    keyObjective: 'Cerrar el arriendo en menos de 10 días asegurando doble codeudor calificado (padres), contrato con firma notarial o electrónica avanzada y acta de inventario.',
    difficulty: 'Fácil',
    timeEstimate: '7 a 14 días corridos',
    legalBase: ['Ley 18.101', 'Ley 21.461 (Procedimiento Monitorio)', 'Código Civil Art. 1915'],
    examplePropertyPrice: '$380.000 / mes (1D1B o Estudio)',
    exampleContext: 'Departamento de 1 dormitorio o estudio cercano al Metro y facultades universitarias. Alta demanda de postulantes jóvenes que no tienen ingresos propios suficientes.',
    recommendedClauseSample: 'CLÁUSULA DE CODEUDOR SOLIDARIO Y RENUNCIA AL BENEFICIO DE EXCUSIÓN: Comparece don/doña [Nombre Padre/Madre], quien se constituye en fiador y codeudor solidario de todas y cada una de las obligaciones que por este acto contrae la parte arrendataria, con expresa renuncia a los beneficios de excusión y división, aceptando responder solidariamente de las rentas de arriendo, consumos de servicios básicos, gastos comunes y deterioros del inmueble hasta la total restitución material a satisfacción de la parte arrendadora.',
    whatsappPitchTemplate: '¡Hola! Para postular al departamento de [Comuna/Metro], los requisitos son muy sencillos: 1) Si eres estudiante, tu padre/madre o apoderado suscribe como Codeudor Solidario demostrando renta de 3 veces el arriendo; 2) Dicom Platinum al día; 3) Firma notarial o digital expedita. ¡Te agendamos visita para hoy mismo!',
    pasos: [
      {
        id: 'p05-a',
        letter: 'a',
        phase: 'Captación & Terreno',
        title: 'Preparación del Inmueble, Amoblado Básico e Inventario',
        description: 'Optimizar el departamento para el perfil joven/estudiante garantizando máxima durabilidad y atractivo visual.',
        actionItems: [
          'Instalar luminarias LED modernas, barras de cortinas y verificar sellado de tinas y griferías.',
          'Si se ofrece amoblado o semi-amoblado: incluir refrigerador, microondas, cama y escritorio con silla ergonómica.',
          'Confeccionar Acta de Inventario fotográfica con marca, modelo y estado de cada artefacto y superficie.',
          'Comprobar la conexión a internet de fibra óptica del edificio (esencial para estudiantes y teletrabajo).'
        ],
        documentsRequired: ['Ficha de Inventario Fotográfico', 'Comprobante de internet y servicios al día'],
        proTip: 'Un departamento que incluye refrigerador y cortinas instaladas se arrienda un 40% más rápido a estudiantes de regiones que llegan a la capital.',
        warningAlert: 'Evita dejar artefactos delicados o de alto valor afectivo; prioriza elementos funcionales y resistentes.'
      },
      {
        id: 'p05-b',
        letter: 'b',
        phase: 'Auditoría Legal & Documental',
        title: 'Calificación Financiera del Codeudor Solidario (Padres / Apoderados)',
        description: 'Verificar la solvencia y estabilidad de quien responderá financieramente por el estudiante.',
        actionItems: [
          'Exigir cédula de identidad vigente del postulante y del codeudor solidario.',
          'Acreditar ingresos del codeudor solidario equivalentes a mínimo 3 veces el valor del arriendo con sus 3 últimas liquidaciones o declaraciones de renta.',
          'Revisar informe de deudas comerciales (Dicom Platinum 360 o Destácame) sin anotaciones morosas.',
          'Comprobar antigüedad laboral superior a 1 año ininterrumpido con contrato indefinido o carpeta tributaria si es independiente.'
        ],
        documentsRequired: ['Liquidaciones de sueldo', 'Certificado cotizaciones AFP', 'Informe Dicom Platinum 360'],
        proTip: 'Si dos estudiantes comparten el departamento (roommates), ambos padres deben firmar como codeudores solidarios individuales del 100% de la renta.',
        warningAlert: 'Nunca aceptes pagarés en blanco sin contrato notarial debidamente suscrito.'
      },
      {
        id: 'p05-c',
        letter: 'c',
        phase: 'Negociación & Promesa',
        title: 'Firma de Contrato Notarial con Cláusula de Aceleración y Entrega',
        description: 'Celebrar el contrato de arriendo incorporando las salvaguardas de la Ley 21.461 y coordinar la entrega material.',
        actionItems: [
          'Redactar contrato de arriendo por plazo de 1 año renovable tácitamente, fijando reajuste por IPC semestral o anual.',
          'Pactar cláusula de mora y aceleración: devengo de interés máximo convencional o multa diaria por atraso.',
          'Recibir en custodia: 1 mes de garantía + 1 mes de arriendo inicial + 50% de comisión de corretaje.',
          'Firma en Notaría o firma electrónica avanzada con biometría.',
          'Entrega de llaves in situ con firma del Acta de Entrega y lectura inicial de medidores de luz y agua.'
        ],
        documentsRequired: ['Contrato de Arriendo Notarial', 'Recibo de Garantía', 'Acta de Entrega de Llaves'],
        proTip: 'Solicita al arrendatario comprobante de transferencia bancaria directa; esto deja trazabilidad digital indiscutible para temas contables o judiciales.',
        warningAlert: 'Entrega una copia del Reglamento de Copropiedad del edificio para evitar multas de conserjería por ruidos molestos o fiestas no autorizadas.'
      }
    ]
  },
  {
    id: 'sit-06',
    code: '06',
    title: 'Venta de Departamento con Propietario en el Extranjero',
    category: 'legal_cbr',
    categoryLabel: 'Títulos, Conservador & Normativa Notarial',
    operationType: 'Venta',
    badge: 'Mandato Consular o Apostillado (Convenio de La Haya)',
    summary: 'Procedimiento legal para vender una propiedad en Chile cuando el titular de dominio reside fuera del país y no puede viajar a firmar la escritura de compraventa.',
    keyObjective: 'Confeccionar y tramitar un Mandato Especial por Escritura Pública ante el Consulado de Chile o Notario local con Apostilla de La Haya, protocolizándolo en Chile para firmar sin objeciones en el CBR.',
    difficulty: 'Avanzada',
    timeEstimate: '60 a 90 días corridos',
    legalBase: ['Convenio de La Haya sobre la Apostilla', 'Art. 2116 y sgtes. del Código Civil (Mandato)', 'Reglamento Consular de Chile'],
    examplePropertyPrice: '3.800 UF (Propietario en España o USA)',
    exampleContext: 'Propietario chileno radicado en el extranjero decide vender su departamento en Santiago. Desea que su hermano o su corredor de confianza firme la promesa y la escritura en su representación.',
    recommendedClauseSample: 'PERSONERÍA DE LA PARTE VENDEDORA EN EL EXTRANJERO: Don/doña [Nombre Mandatario] comparece en representación de don/doña [Nombre Propietario en el Extranjero], según consta en Mandato Especial otorgado con fecha [Fecha] ante el Cónsul General de Chile en [Ciudad, País] (o ante Notario Público de [País] debidamente legalizado mediante Apostilla según el Convenio de La Haya de 1961), documento que se protocolizó en la Notaría de [Ciudad] de don [Nombre Notario] con fecha [Fecha], bajo el Repertorio N° [XXX], el cual se tiene por reproducido y se encuentra plenamente vigente a esta fecha.',
    whatsappPitchTemplate: 'Estimado/a [Nombre], podemos gestionar la venta completa de su propiedad en Chile aunque resida en el exterior. Le enviamos la minuta legal del Mandato Especial para que la firme en el Consulado de Chile más cercano a su domicilio o ante notario con Apostilla de La Haya. Su apoderado en Chile firmará la venta y los fondos se transferirán directamente a su cuenta bancaria de forma 100% legal.',
    pasos: [
      {
        id: 'p06-a',
        letter: 'a',
        phase: 'Auditoría Legal & Documental',
        title: 'Redacción de la Minuta del Mandato Especial de Venta',
        description: 'Elaborar un poder con facultades expresas e indubitables para evitar que los bancos o el Conservador de Bienes Raíces lo rechacen.',
        actionItems: [
          'Individualizar con exactitud el inmueble: Dirección completa, número de departamento, bodega, estacionamiento, fojas, número, año y Comuna del CBR.',
          'Incluir facultades expresas: Celebrar promesa de compraventa, fijar precio mínimo en UF o pesos, modalidades de pago, firmar escritura definitiva de compraventa, otorgar recibos, finiquitos y alzar gravámenes.',
          'Especificar si el mandatario está facultado para percibir el precio o si los Vales Vista deben emitirse exclusivamente nominativos a nombre del mandante (propietario en el extranjero).',
          'Enviar el borrador al mandante en el extranjero para su revisión y agendamiento consular.'
        ],
        documentsRequired: ['Minuta de Mandato Especial de Venta redactada por abogado chileno', 'Copia de cédula de mandante y mandatario'],
        proTip: 'Para mayor seguridad del dueño en el exterior, estipula que los Vales Vista o transferencias saldrán exclusivamente a su nombre y RUT, sin que el mandatario pueda cobrarlos para sí.',
        warningAlert: 'Los poderes generales ("para administrar") NO sirven para vender bienes raíces en Chile; la ley exige poder especial y expreso con individualización del inmueble.'
      },
      {
        id: 'p06-b',
        letter: 'b',
        phase: 'Auditoría Legal & Documental',
        title: 'Firma en Consulado Chileno o Notaría Extranjera con Apostilla',
        description: 'Otorgar el poder en el país de residencia cumpliendo con los estándares diplomáticos internacionales.',
        actionItems: [
          'Vía Consular (Recomendada): Solicitar cita en el Consulado de Chile más cercano; el Cónsul actúa como ministro de fe chileno (equivalente a Notario Público) y el documento no requiere legalizaciones adicionales.',
          'Vía Notaría Extranjera + Apostilla: Si no hay consulado accesible, firmar ante Notario Público local y solicitar la Apostilla de La Haya ante la autoridad estatal extranjera competente.',
          'Enviar el documento original físico timbrado a Chile mediante correo seguro internacional (DHL / FedEx).',
          'Si el poder viene en idioma extranjero (ej. inglés o alemán), tramitar su traducción oficial en el Ministerio de Relaciones Exteriores de Chile (Minrel).'
        ],
        documentsRequired: ['Mandato Consular Original o Mandato con Apostilla de La Haya'],
        proTip: 'La vía del Consulado de Chile es la más rápida y económica para evitar gastos de traducción y trámites de validación en ministerios.',
        warningAlert: 'Verifica la vigencia del pasaporte o cédula del propietario antes de la cita consular.'
      },
      {
        id: 'p06-c',
        letter: 'c',
        phase: 'Cierre Notarial & CBR',
        title: 'Protocolización en Notaría Chilena y Cierre de la Venta',
        description: 'Incorporar el poder al registro público chileno y proceder a la firma de la compraventa.',
        actionItems: [
          'Llevar el mandato original a una Notaría en Chile para su protocolización en el Registro Notarial respectivo.',
          'Obtener copias autorizadas del mandato protocolizado para adjuntar a la carpeta legal del banco del comprador.',
          'Firma de la escritura definitiva de compraventa compareciendo el mandatario en representación del mandante.',
          'Liquidación del precio: depósito de los fondos en cuenta bancaria chilena del mandante o transferencia internacional vía Banco Central (formulario F400) cumpliendo normas UAF.'
        ],
        documentsRequired: ['Mandato Protocolizado en Notaría chilena', 'Escritura Pública de Compraventa', 'Formulario de transferencia internacional'],
        proTip: 'El banco que financia al comprador exigirá un Certificado de Matrimonio actualizado del mandante para descartar sociedad conyugal sin autorización del cónyuge.',
        warningAlert: 'Si el propietario se casó en Chile bajo sociedad conyugal, el cónyuge también debe firmar el mandato autorizando expresamente la enajenación.'
      }
    ]
  },
  {
    id: 'sit-07',
    code: '07',
    title: 'Venta de Casa con Ampliaciones No Regularizadas (Autoconstrucción)',
    category: 'especiales_terrenos',
    categoryLabel: 'Propiedades Especiales, Terrenos & Regularización',
    operationType: 'Venta',
    badge: 'Ley del Mono vs. Venta Ad Corpus / Contado',
    summary: 'Estrategia para comercializar una casa con metros cuadrados construidos que no cuentan con Permiso de Edificación ni Recepción Final en la Dirección de Obras Municipales (DOM).',
    keyObjective: 'Determinar si la propiedad califica para regularización simplificada (Ley 20.898 o "Ley del Mono") o si debe orientarse la venta a compradores al contado / inversionistas, protegiendo al vendedor con cláusula ad corpus.',
    difficulty: 'Avanzada',
    timeEstimate: '45 a 120 días corridos',
    legalBase: ['Ley General de Urbanismo y Construcciones (LGUC)', 'OGUC (Ordenanza General)', 'Ley 20.898 (Regularización Simplificada de Viviendas)'],
    examplePropertyPrice: '3.100 UF (Casa 140 m² totales / solo 80 m² regularizados)',
    exampleContext: 'Casa original de 80 m² con recepción final DOM. Con los años los dueños construyeron un segundo piso de 40 m² y una ampliación de cocina de 20 m² sin planos ni permiso municipal. El tasador bancario castiga el valor.',
    recommendedClauseSample: 'CLÁUSULA DE VENTA EN EL ESTADO EN QUE SE ENCUENTRA ("AD CORPUS"): La compraventa se celebra ad corpus, en el estado material y jurídico en que actualmente se encuentra el inmueble, el cual es plenamente conocido y aceptado por la parte compradora. Las partes dejan expresa constancia de que la propiedad cuenta con una superficie recepcionada según plano municipal de [X] m², existiendo construcciones y ampliaciones adicionales de aproximadamente [Y] m² que no cuentan con recepción final de la Dirección de Obras Municipales, asumiendo la parte compradora la decisión y costo exclusivo de su eventual regularización o mantención en el estado actual, eximiendo a la parte vendedora y al corredor de toda responsabilidad al respecto.',
    whatsappPitchTemplate: 'Estimado propietario, para su casa con ampliaciones no regularizadas tenemos dos caminos claros: 1) Si buscamos comprador con crédito hipotecario bancario, tramitamos la regularización con arquitecto bajo la Ley del Mono en la DOM para tasar los 140 m²; 2) Si desea vender rápido, la publicamos como oportunidad para compradores al contado con cláusula blindada ad corpus para que usted no asuma riesgos posteriores.',
    pasos: [
      {
        id: 'p07-a',
        letter: 'a',
        phase: 'Auditoría Legal & Documental',
        title: 'Auditoría Técnica y Contraste de Planos Municipales vs. Terreno',
        description: 'Verificar la discrepancia exacta entre los m² oficiales con recepción final y los m² construidos en la realidad.',
        actionItems: [
          'Solicitar en la Dirección de Obras Municipales (DOM) el Certificado de Recepción Final y el Plano de Arquitectura aprobado.',
          'Solicitar el Certificado de Avalúo Fiscal con Detalle de Líneas de Construcción en el SII.',
          'Efectuar levantamiento métrico con distanciómetro láser en terreno para medir la superficie construida real total.',
          'Revisar si las ampliaciones respetan los distanciamientos a medianeros (habitualmente 1.4m o 3m según altura) y rasantes según la OGUC.'
        ],
        documentsRequired: ['Certificado de Recepción Final DOM', 'Certificado de Avalúo Fiscal con detalle de líneas', 'Medición en terreno'],
        proTip: 'Si las ampliaciones no tienen muros cortafuego en el adosamiento al vecino, la DOM jamás otorgará recepción final sin obras de adecuación.',
        warningAlert: 'Los tasadores bancarios no valorizan los m² no regularizados si no cumplen normas mínimas de habitabilidad y seguridad estructural.'
      },
      {
        id: 'p07-b',
        letter: 'b',
        phase: 'Negociación & Promesa',
        title: 'Definición de la Estrategia Comercial (Crédito vs. Al Contado)',
        description: 'Elegir entre financiar la regularización previa o vender a compradores que no dependan de tasación bancaria estricta.',
        actionItems: [
          'Opción A (Regularización): Contratar arquitecto patrocinante para ingresar expediente de regularización bajo la Ley 20.898 (Ley del Mono) o normativa ordinaria.',
          'Opción B (Venta Inmediata al Contado): Ajustar el precio de oferta descontando el costo estimado de regularización y orientar la publicidad a inversionistas y compradores al contado.',
          'Transparentar la situación en la ficha de captación: declarar explícitamente "80 m² útiles recepcionados + 60 m² ampliación sin recepción".',
          'Filtrar prospectos: verificar si tienen preaprobación bancaria flexible o capital propio disponible.'
        ],
        documentsRequired: ['Ficha comercial transparente con detalle de m²'],
        proTip: 'La honestidad en la publicación ahorra semanas de visitas inútiles con clientes que solo pueden comprar con crédito hipotecario al 90%.',
        warningAlert: 'No firmes una promesa estándar con cláusula de "títulos conformes" sin excluir expresamente la recepción final de las ampliaciones, pues el comprador podría demandar el desistimiento y la multa.'
      },
      {
        id: 'p07-c',
        letter: 'c',
        phase: 'Cierre Notarial & CBR',
        title: 'Redacción de Escritura con Cláusula Ad Corpus y Exención de Responsabilidad',
        description: 'Blindar jurídicamente al vendedor en la promesa y escritura pública definitiva.',
        actionItems: [
          'Insertar la cláusula "Ad Corpus" expresa detallando los m² recepcionados y los no recepcionados.',
          'Hacer constar la renuncia expresa del comprador a cualquier acción redhibitoria o reclamo por vicios aparentes u ocultos relativos a la falta de permiso municipal.',
          'Firma en Notaría y resguardo de vales vista bajo instrucciones notariales.',
          'Inscripción de la transferencia en el Conservador de Bienes Raíces sin observaciones.'
        ],
        documentsRequired: ['Promesa y Escritura con Cláusula Ad Corpus', 'Declaración Jurada del Comprador'],
        proTip: 'El Conservador de Bienes Raíces inscribe la transferencia del terreno y lo edificado sin exigir recepción final; el obstáculo suele ser el banco prestamista, no el CBR.',
        warningAlert: 'Si la propiedad tiene una orden municipal de demolición decretada por la DOM, la venta adolece de grave contingencia legal que debe informarse obligatoriamente.'
      }
    ]
  },
  {
    id: 'sit-08',
    code: '08',
    title: 'Arriendo a Postulante Extranjero con Residencia en Trámite',
    category: 'arriendo_estrategico',
    categoryLabel: 'Arriendos Transitorios & Venta Concurrente',
    operationType: 'Arriendo',
    badge: 'Validación SERMIG & Ley Devuélveme mi Casa',
    summary: 'Protocolo de validación documental y contractual para arrendar con total seguridad a extranjeros profesionales que cuentan con trabajo formal en Chile pero cuyo documento definitivo de identidad sigue en trámite migratorio.',
    keyObjective: 'Validar la vigencia del certificado de residencia en trámite ante el Servicio Nacional de Migraciones (SERMIG), blindar el contrato con codeudor solidario con residencia definitiva y fijar notificaciones electrónicas.',
    difficulty: 'Media',
    timeEstimate: '5 a 10 días corridos',
    legalBase: ['Ley 21.325 de Migración y Extranjería', 'Ley 18.101 y Ley 21.461', 'Reglamento Notarial'],
    examplePropertyPrice: '$420.000 / mes (1D o 2D en Santiago/Estación Central/Ñuñoa)',
    exampleContext: 'Profesional extranjero contratado indefinidamente por empresa chilena, con cotizaciones al día pero cédula de identidad vencida o con certificado de residencia en trámite expedido por el SERMIG.',
    recommendedClauseSample: 'IDENTIFICACIÓN Y VALIDEZ DE RESIDENCIA: El arrendatario se individualiza con su Cédula de Identidad para Extranjeros N° [RUT Provisorio o Definitivo] y acredita la prórroga de su vigencia y residencia legal en el país mediante Certificado de Residencia en Trámite con Código de Verificación N° [XXX] emitido por el Servicio Nacional de Migraciones (SERMIG) con fecha [Fecha]. Para todos los efectos legales y procesales emanados de este contrato, especialmente las notificaciones judiciales del procedimiento monitorio de la Ley 21.461, las partes fijan como domicilio y canal vinculante el correo electrónico [email@dominio.cl].',
    whatsappPitchTemplate: 'Hola [Nombre], en nuestra corredora aceptamos postulantes extranjeros con residencia en trámite. Para presentar tu carpeta al dueño requerimos: 1) Certificado SERMIG de residencia en trámite con código de verificación QR vigente; 2) Contrato de trabajo indefinido y 3 últimas liquidaciones; 3) Certificado de cotizaciones AFP de los últimos 12 meses; 4) Codeudor solidario en Chile. ¡Validamos tu carpeta en 24 horas!',
    pasos: [
      {
        id: 'p08-a',
        letter: 'a',
        phase: 'Auditoría Legal & Documental',
        title: 'Verificación Digital del Certificado de Residencia en Trámite (SERMIG)',
        description: 'Comprobar la autenticidad y no alteración del documento emitido por la autoridad migratoria chilena.',
        actionItems: [
          'Solicitar el Certificado de Residencia Definitiva o Temporal en Trámite expedido por el Servicio Nacional de Migraciones (SERMIG).',
          'Ingresar al validador digital oficial del SERMIG (serviciomigraciones.cl/validar-documentos/) e ingresar el folio y código de verificación.',
          'Comprobar que el nombre completo, fecha de nacimiento y número de pasaporte coincidan con el documento físico.',
          'Constatar que el certificado mantenga al titular en situación de residencia regular y con permiso de trabajo vigente en el país.'
        ],
        documentsRequired: ['Certificado SERMIG de residencia en trámite', 'Copia a color de Pasaporte y Cédula de Identidad'],
        proTip: 'Según la Ley 21.325, el certificado de residencia en trámite otorga al extranjero los mismos derechos laborales y de contratación civil que una cédula vigente mientras se resuelve su solicitud.',
        warningAlert: 'Desconfía de certificados en formato PDF sin código QR verificable en la plataforma web oficial del Estado de Chile.'
      },
      {
        id: 'p08-b',
        letter: 'b',
        phase: 'Auditoría Legal & Documental',
        title: 'Validación de Empleador y Cotizaciones Previsionales (AFP)',
        description: 'Corroborar la veracidad del empleo y la regularidad del pago de cotizaciones obligatorias en Chile.',
        actionItems: [
          'Solicitar certificado histórico de cotizaciones de AFP (Habitat, Cuprum, Provida, Capital, PlanVital, Modelo, Uno) con clave de seguridad y código de validación web.',
          'Comprobar que las cotizaciones estén pagadas mes a mes sin lagunas y coincidan con las 3 últimas liquidaciones de sueldo.',
          'Contactar al departamento de Recursos Humanos de la empresa empleadora para confirmar la vigencia del contrato de trabajo indefinido.',
          'Exigir un Codeudor Solidario (chileno o extranjero con residencia definitiva) que acredite ingresos similares.'
        ],
        documentsRequired: ['Certificado de Cotizaciones AFP con código de verificación', 'Contrato de trabajo indefinido timbrado'],
        proTip: 'Un certificado de cotizaciones de AFP emitido por el sistema previsional chileno es prácticamente infalsificable porque se valida en el portal de la superintendencia.',
        warningAlert: 'Si las cotizaciones aparecen como "declaradas y no pagadas" por el empleador, representa un factor de alto riesgo de cesantía o quiebra de la empresa.'
      },
      {
        id: 'p08-c',
        letter: 'c',
        phase: 'Negociación & Promesa',
        title: 'Firma Notarial del Contrato bajo la Ley 21.461 y Entrega del Inmueble',
        description: 'Legalizar el arriendo incorporando domicilios electrónicos y cláusula monitoria de restitución inmediata.',
        actionItems: [
          'Acudir a una Notaría que acepte firmar contratos de arriendo con Certificado de Residencia en Trámite del SERMIG o Pasaporte vigente.',
          'Pactar expresamente el correo electrónico como casilla válida para notificaciones judiciales según la reforma de la Ley 21.461.',
          'Fijar 1 o 1.5 meses de garantía de arriendo + mes anticipado.',
          'Levantamiento del Acta de Inventario de Entrega con firma presencial y entrega de llaves.'
        ],
        documentsRequired: ['Contrato de Arriendo Notarial', 'Acta de Inventario de Entrega', 'Comprobante de pago de garantía'],
        proTip: 'Muchos arrendatarios extranjeros profesionales son excelentes pagadores que cuidan la propiedad meticulosamente para mantener un historial intachable en Chile.',
        warningAlert: 'Verifica con el Notario con anticipación qué documentos de identidad exige para autorizar la firma de ciudadanos extranjeros.'
      }
    ]
  },
  {
    id: 'sit-09',
    code: '09',
    title: 'Venta de Parcela de Agrado (5.000 m² con Rol Propio del SII y SAG)',
    category: 'especiales_terrenos',
    categoryLabel: 'Propiedades Especiales, Terrenos & Regularización',
    operationType: 'Venta',
    badge: 'SAG, Rol Propio & Servidumbres de Tránsito y Agua',
    summary: 'Procedimiento técnico y jurídico para comercializar parcelas de agrado rurales descartando loteos brujos, verificando el plano aprobado por el SAG, servidumbres de paso y factibilidad de servicios.',
    keyObjective: 'Asegurar que la parcela cuente con Rol de Avalúo Fiscal propio e independiente, plano de subdivisión inscrito en el CBR, servidumbre de tránsito protocolizada y derechos o factibilidad de agua y luz.',
    difficulty: 'Avanzada',
    timeEstimate: '60 a 90 días corridos',
    legalBase: ['Decreto Ley 3.516 de 1980 sobre División de Predios Rústicos', 'Art. 138 de la LGUC (Sanciones a Loteos Irregulares)', 'Código de Aguas (DGA)'],
    examplePropertyPrice: '2.500 UF (Parcela 5.000 m² en Curacaví, Puerto Varas o Colina)',
    exampleContext: 'Parcela de 5.000 m² en condominio de campo o sector rural. El comprador desea construir su casa de descanso pero necesita certeza de que no es una cesión de derechos en cuotas indivisas (loteo brujo).',
    recommendedClauseSample: 'CLÁUSULA DE INDIVIDUALIZACIÓN RUSTICA, SAG Y SERVIDUMBRE: El predio objeto de la presente compraventa corresponde a la Parcela N° [X], resultante del Plano de Subdivisión del predio rústico denominado "[Nombre Fundo]", aprobado por el Servicio Agrícola y Ganadero (SAG) mediante Certificado N° [XXX] e inscrito a Fojas [X] N° [Y] del Registro de Propiedad del CBR de [Comuna]. El inmueble cuenta con Rol de Avalúo Fiscal propio N° [Comuna]-[Rol] y goza de servidumbre perpetua y gratuita de tránsito y postación eléctrica inscrita a Fojas [X] N° [Y] del Registro de Hipotecas y Gravámenes, rigiéndose estrictamente por el Decreto Ley 3.516 de 1980.',
    whatsappPitchTemplate: 'Estimado inversionista/comprador, esta parcela de 5.000 m² cuenta con certeza jurídica total: 1) Rol Propio asignado por el SII; 2) Subdivisión aprobada por el SAG e inscrita en el CBR (cero riesgo de loteos irregulares); 3) Servidumbre de tránsito y postación eléctrica inscrita; 4) Factibilidad de agua (pozo/APR) certificada. ¡Una inversión segura para su familia!',
    pasos: [
      {
        id: 'p09-a',
        letter: 'a',
        phase: 'Auditoría Legal & Documental',
        title: 'Descarte de "Loteos Brujos" y Verificación de Rol Propio del SII',
        description: 'Comprobar que se trata de una parcela legal con dominio exclusivo y no de una venta de derechos indivisos prohibida por la ley.',
        actionItems: [
          'Solicitar el Certificado de Avalúo Fiscal en el SII y comprobar que la parcela tiene Rol Propio e Individual (no un rol matriz compartido por decenas de compradores).',
          'Verificar el Plano de Subdivisión aprobado por el Servicio Agrícola y Ganadero (SAG) y la Resolución Exenta correspondiente.',
          'Solicitar la Copia de Inscripción de Dominio Vigente y el plano archivado en el Registro de Propiedad del Conservador de Bienes Raíces.',
          'Comprobar que la superficie del lote sea de al menos 5.000 m² conforme a las exigencias del Decreto Ley 3.516.'
        ],
        documentsRequired: ['Certificado de Asignación de Rol del SII', 'Certificado de Aprobación SAG', 'Copia de Inscripción de Dominio Vigente'],
        proTip: 'Vender cesiones de derechos para conformar loteos de menos de 5.000 m² es un delito penal tipificado en el Art. 138 de la Ley General de Urbanismo y Construcciones.',
        warningAlert: 'Si el vendedor ofrece "derechos sobre un terreno matriz de 500 m² o 1.000 m²", rehúsa inmediatamente la captación; no es un título susceptible de inscripción exclusiva.'
      },
      {
        id: 'p09-b',
        letter: 'b',
        phase: 'Captación & Terreno',
        title: 'Verificación de Servidumbres de Tránsito y Acceso a Servicios Básicos',
        description: 'Inspeccionar el camino de acceso y la factibilidad real de agua potable, pozo y suministro eléctrico.',
        actionItems: [
          'Verificar en el Registro de Hipotecas y Gravámenes del CBR la inscripción de la Servidumbre de Tránsito (camino interior) que conecte la parcela con un camino público.',
          'Constatar la factibilidad de agua: ¿Cuenta con conexión a Agua Potable Rural (APR), pozo profundo con derechos de aprovechamiento de aguas inscritos en la DGA o camión aljibe?',
          'Revisar el empalme eléctrico: postación de la distribuidora eléctrica (CGE/Saesa/Enel) o cableado subterráneo de la parcelación.',
          'Revisar el reglamento interno de copropietarios o estatuto de la corporación si la parcela está dentro de un loteo cerrado.'
        ],
        documentsRequired: ['Certificado de Gravámenes con Servidumbre de Paso inscrita', 'Certificado de Factibilidad de Luz y Agua'],
        proTip: 'Una parcela con servidumbre inscrita y arranque de agua/luz en el frontis se vende hasta un 40% más cara que una sin servicios habilitados.',
        warningAlert: 'Tener un pozo sin derechos de agua inscritos ante la Dirección General de Aguas (DGA) expone al propietario a multas millonarias y clausura del pozo.'
      },
      {
        id: 'p09-c',
        letter: 'c',
        phase: 'Cierre Notarial & CBR',
        title: 'Escritura Pública de Compraventa Rural e Inscripción en el CBR',
        description: 'Perfeccionar la transferencia cumpliendo con las menciones obligatorias del Decreto Ley 3.516.',
        actionItems: [
          'Insertar en la escritura de compraventa la cláusula obligatoria del DL 3.516: prohibición de cambiar el destino agrícola del predio y someterse a la normativa del SAG.',
          'Describir con exactitud los deslindes según el plano archivado en el CBR: Norte, Sur, Oriente y Poniente con sus respectivas medidas en metros.',
          'Firmar la escritura en Notaría y custodiar los Vales Vista bajo instrucciones notariales.',
          'Ingresar la escritura al CBR respectivo para inscribir el dominio y archivar la minuta.'
        ],
        documentsRequired: ['Escritura Pública de Compraventa Rural', 'Plano archivado en el CBR', 'Certificado de Dominio Vigente final'],
        proTip: 'Asegúrate de que en la promesa y escritura se estipule si el precio incluye o no los derechos de agua (en litros por segundo o acciones de canal).',
        warningAlert: 'En predios rurales, los conservadores suelen tardar más tiempo en inscribir por la revisión minuciosa de deslindes y plano SAG.'
      }
    ]
  },
  {
    id: 'sit-10',
    code: '10',
    title: 'Arriendo de Local Comercial u Oficina (Patente Municipal y Cabida)',
    category: 'especiales_terrenos',
    categoryLabel: 'Propiedades Especiales, Terrenos & Regularización',
    operationType: 'Arriendo',
    badge: 'CIP, Destino Comercial DOM & Factibilidad de Patente',
    summary: 'Procedimiento especializado para arrendar locales comerciales, oficinas y galpones asegurando que el rubro proyectado por el arrendatario esté permitido en el Plan Regulador Comunal y cuente con factibilidad de patente.',
    keyObjective: 'Obtener el CIP en la DOM, corroborar el destino comercial en la recepción final y redactar un contrato con período de gracia para habilitación y cláusula de contingencia de patente.',
    difficulty: 'Media',
    timeEstimate: '15 a 30 días corridos',
    legalBase: ['Decreto Ley 3.063 sobre Rentas Municipales', 'Plan Regulador Comunal (PRC)', 'Ley 18.101 de Arrendamiento'],
    examplePropertyPrice: '50 UF a 120 UF / mes (Local a la calle o strip center)',
    exampleContext: 'Emprendedor desea instalar una cafetería o centro odontológico en un local comercial. Requiere certeza de que la Municipalidad otorgará la patente definitiva antes de invertir millones en remodelación.',
    recommendedClauseSample: 'CLÁUSULA DE CONDICIÓN RESOLUTORIA POR PATENTE MUNICIPAL Y PERÍODO DE GRACIA: El presente contrato se celebra bajo la condición resolutoria ordinaria de que la Ilustre Municipalidad de [Comuna] apruebe y conceda la Factibilidad de Patente Comercial para el giro de [Giro Comercial] dentro del plazo fatal de 45 días corridos contados desde la firma. Si la patente fuere denegada por motivos no imputables al arrendatario o incompatibilidad del Plan Regulador Comunal, el contrato quedará resuelto de pleno derecho sin multas, restituyéndose íntegramente las garantías depositadas. Asimismo, la parte arrendadora concede un período de gracia de 30 días sin pago de renta, destinado exclusivamente a la habilitación y remodelación del local.',
    whatsappPitchTemplate: 'Estimado empresario, para el arriendo de este local comercial le entregamos de inmediato: 1) Certificado de Informaciones Previas (CIP) con los usos de suelo permitidos; 2) Certificado de Recepción Final con destino comercial otorgado por la DOM; 3) Cláusula con 30 a 45 días de gracia para tramitar su patente municipal y habilitar el local sin pagar renta durante las obras. ¡Protegemos su inversión comercial!',
    pasos: [
      {
        id: 'p10-a',
        letter: 'a',
        phase: 'Auditoría Legal & Documental',
        title: 'Obtención del CIP y Verificación de Destino Comercial en la DOM',
        description: 'Comprobar en la Dirección de Obras Municipales que el local está habilitado legalmente para actividades comerciales.',
        actionItems: [
          'Solicitar en la DOM el Certificado de Informaciones Previas (CIP) actualizado.',
          'Revisar la zonificación del Plan Regulador Comunal (PRC) y constatar que el uso de suelo permita actividades de Comercio, Servicios, Salud, Educación o Gastronomía según el rubro.',
          'Verificar que la Recepción Final del local indique "Destino Comercial" o "Servicios" y no "Habitacional" (si es habitacional, la municipalidad exigirá un Permiso de Cambio de Destino).',
          'Comprobar la carga de ocupación, estacionamientos exigidos y accesibilidad universal según la ley 20.422.'
        ],
        documentsRequired: ['Certificado de Informaciones Previas (CIP)', 'Certificado de Recepción Final Comercial'],
        proTip: 'Para locales de comida o restaurantes, revisa adicionalmente la factibilidad de extracción de humos por azotea y autorización sanitaria de la Seremi de Salud.',
        warningAlert: 'Si el local no tiene recepción comercial en la DOM, la Municipalidad rechazará de plano la solicitud de patente comercial definitiva.'
      },
      {
        id: 'p10-b',
        letter: 'b',
        phase: 'Negociación & Promesa',
        title: 'Negociación de Meses de Gracia para Remodelación y Garantías',
        description: 'Estructurar los términos económicos y el período de adecuación arquitectónica del inmueble.',
        actionItems: [
          'Pactar el canon de arriendo en UF para proteger la rentabilidad frente a la inflación.',
          'Acordar el período de gracia para habilitación (habitualmente 1 a 2 meses exentos de renta donde el inquilino solo paga gastos comunes y servicios).',
          'Fijar la garantía comercial (generalmente 2 meses de arriendo debido al desgaste y adecuaciones que se realizan al inmueble).',
          'Establecer si las mejoras estructurales introducidas por el arrendatario quedarán a beneficio de la propiedad al término del contrato sin derecho a reembolso.'
        ],
        documentsRequired: ['Carta de Intención Comercial (LOI)', 'Proyecto de habilitación del arrendatario'],
        proTip: 'En locales comerciales, pactar contratos a 3 o 5 años con opción de renovación otorga estabilidad tanto al dueño del local como al comerciante que invierte en su marca.',
        warningAlert: 'Exige que el arrendatario contrate un Seguro contra Incendio y Daños a Terceros con cláusula de beneficiario a favor del propietario.'
      },
      {
        id: 'p10-c',
        letter: 'c',
        phase: 'Cierre Notarial & CBR',
        title: 'Firma Notarial del Contrato Comercial con Cláusula de Patente y Entrega',
        description: 'Celebrar el contrato de arrendamiento ante Notario Público y protocolizar el plano de habilitación.',
        actionItems: [
          'Redacción del contrato por abogado inmobiliario con cláusula de contingencia de patente y prohibición de subarriendo no autorizado.',
          'Firma en Notaría por los representantes legales de ambas empresas acreditando vigencia de poderes comerciales.',
          'Recepción de los 2 meses de garantía + primer mes anticipado tras vencer el período de gracia.',
          'Entrega formal de llaves y firma del Acta de Entrega con registro de medidores de energía trifásica y agua.'
        ],
        documentsRequired: ['Contrato de Arriendo Comercial Notarial', 'Estatutos y Poderes de las Sociedades', 'Acta de Entrega de Local'],
        proTip: 'Para sociedades comerciales, exige que los socios principales comparezcan como fiadores y codeudores solidarios personales de la empresa.',
        warningAlert: 'Verifica con el Administrador del edificio o galería si existen restricciones estatutarias de horarios o rubros competidores.'
      }
    ]
  },
  {
    id: 'sit-11',
    code: '11',
    title: 'Venta Urgente para Frenar Remate Judicial Inminente de Banco',
    category: 'herencias_judicial',
    categoryLabel: 'Sucesiones & Comunidades Hereditarias',
    operationType: 'Venta',
    badge: 'Suspensión de Subasta & Rescate de Patrimonio',
    summary: 'Estrategia de emergencia para comercializar una propiedad cuya subasta pública en un Juzgado Civil ya tiene fecha fijada en bases de remate, gestionando la suspensión de la subasta y el rescate del patrimonio neto del propietario.',
    keyObjective: 'Conseguir un comprador o inversionista de cierre ultra rápido, presentar una promesa notarial al banco demandante para suspender la subasta judicial y pagar la deuda liquidada en Notaría.',
    difficulty: 'Compleja / Crítica',
    timeEstimate: '15 a 30 días corridos (Contra reloj)',
    legalBase: ['Código de Procedimiento Civil (Juicio Ejecutivo Hipotecario)', 'Ley General de Bancos', 'Código Civil Art. 2428 (Purga de la Hipoteca)'],
    examplePropertyPrice: '2.800 UF (Precio de Oportunidad / Tasación 3.500 UF)',
    exampleContext: 'Propietario cesante adeuda 18 dividendos al banco. El tribunal civil fijó remate de la propiedad para dentro de 25 días con una postura mínima de 1.400 UF. Si se va a remate, el dueño perderá todo.',
    recommendedClauseSample: 'CLÁUSULA DE SUSPENSIÓN DE REMATE JUDICIAL Y PAGO CONSIGNADO: Las partes declaran conocer que sobre el inmueble rola decretado remate para el día [Fecha] en la causa Rol C-[N°] seguida ante el [X]° Juzgado Civil de [Ciudad]. Con el exclusivo objeto de enajenar la propiedad voluntariamente y salvar el remanente patrimonial, la parte compradora consigna en Notaría un Vale Vista a favor del banco ejecutante por la suma de [Monto Liquidación], comprometiéndose el banco a presentar escrito de suspensión indefinida de la subasta con la sola exhibición de la Promesa Notarial y copia del Vale Vista en custodia.',
    whatsappPitchTemplate: 'Estimado propietario, aún está a tiempo de frenar el remate de su vivienda y salvar millones de pesos. Si la propiedad se remata en el tribunal, se adjudicará a precio vil y usted quedará sin nada. Nuestro equipo tiene inversionistas con fondos líquidos inmediatos que compran en 15 días: pagamos la deuda al banco, suspendemos la subasta y usted recibe el dinero sobrante.',
    pasos: [
      {
        id: 'p11-a',
        letter: 'a',
        phase: 'Auditoría Legal & Documental',
        title: 'Revisión del Expediente Civil y Fecha Fatal de Remate en OJV',
        description: 'Analizar el estado procesal exacto del juicio ejecutivo hipotecario en el Poder Judicial.',
        actionItems: [
          'Ingresar al portal OJV (pjud.cl) y descargar el expediente digital de la causa ejecutiva.',
          'Verificar la resolución que fijó el día y hora del remate y comprobar si ya se publicaron los avisos legales en los diarios.',
          'Solicitar de urgencia con el abogado del deudor una copia de la liquidación del crédito actualizada con costas e intereses.',
          'Calcular el margen de rescate: Valor de venta rápida (ej. 2.800 UF) - Deuda judicial total (ej. 1.600 UF) = Remanente a favor del dueño (1.200 UF).'
        ],
        documentsRequired: ['Expediente judicial descargado de OJV', 'Bases de Remate aprobadas', 'Liquidación del crédito'],
        proTip: 'Los bancos prefieren mil veces que el deudor venda voluntariamente y pague la deuda al contado, a tener que adjudicarse la propiedad y lidiar con desalojos posteriores.',
        warningAlert: 'Si faltan menos de 5 días hábiles para el remate, el tiempo material para tramitar la suspensión judicial con el banco es extremadamente crítico.'
      },
      {
        id: 'p11-b',
        letter: 'b',
        phase: 'Negociación & Promesa',
        title: 'Presentación de Oferta al Banco y Suspensión de la Subasta',
        description: 'Formalizar el acuerdo con el área de normalización y cobranza judicial del banco acreedor.',
        actionItems: [
          'Contactar al Jefe de Cobranza Judicial o al estudio jurídico externo que tramita el juicio para el banco.',
          'Presentar la Promesa de Compraventa Notarial firmada con el comprador inversionista junto con la copia del Vale Vista de resguardo.',
          'Exigir que el abogado del banco ingrese un escrito conjunto en el tribunal solicitando: "De común acuerdo, se suspende la subasta fijada para el día [Fecha]".',
          'Monitorear la OJV hasta ver la resolución del Juez que provee: "Como se pide, se suspende el remate decretado".'
        ],
        documentsRequired: ['Promesa Notarial de Compraventa', 'Escrito de Suspensión de Remate ingresado en el tribunal'],
        proTip: 'Una vez que el juez provee la suspensión, el remate queda cancelado y se dispone de 45 días adicionales para escriturar con calma.',
        warningAlert: 'Verifica personalmente en la OJV que el tribunal haya proveído la suspensión; no te confíes solo de la palabra telefónica del abogado del banco.'
      },
      {
        id: 'p11-c',
        letter: 'c',
        phase: 'Cierre Notarial & CBR',
        title: 'Escritura de Compraventa, Desistimiento de Demanda y Alzamiento en CBR',
        description: 'Finiquitar la causa civil, liberar los embargos y entregar el remanente líquido al propietario salvado.',
        actionItems: [
          'Firma de la escritura pública de compraventa y alzamiento de hipoteca con comparecencia del banco.',
          'Entrega del Vale Vista al banco y presentación de escrito de desistimiento de la demanda ejecutiva con alzamiento del embargo trabado.',
          'Inscripción de la compraventa y cancelación de gravámenes en el Conservador de Bienes Raíces.',
          'Entrega del Vale Vista con el saldo líquido restante al propietario, recuperando su tranquilidad financiera.'
        ],
        documentsRequired: ['Escritura Pública Definitiva', 'Escrito de Desistimiento y Alzamiento', 'Copia de Dominio Vigente nueva'],
        proTip: 'Esta gestión transforma una tragedia financiera en una solución humana y económica donde el propietario rescata cientos de UF que habría perdido en la subasta.',
        warningAlert: 'Asegúrate de que el banco emita el finiquito de deuda total para limpiar el historial crediticio del cliente en el sistema financiero.'
      }
    ]
  },
  {
    id: 'sit-12',
    code: '12',
    title: 'Venta de Departamento en Copropiedad (Ley 21.442 y Fondo de Reserva)',
    category: 'venta_bancaria',
    categoryLabel: 'Ventas con Financiamiento Bancario',
    operationType: 'Venta',
    badge: 'Ley 21.442 & Certificado de Gastos Comunes',
    summary: 'Procedimiento para vender departamentos en condominios y edificios sujetos a la nueva Ley 21.442 de Copropiedad Inmobiliaria, verificando deudas de gastos comunes, seguros contra incendio y fondos de reserva.',
    keyObjective: 'Tramitar el Certificado de Gastos Comunes emitido obligatoriamente por el Administrador registrado en el Minvu, acreditar el seguro de incendios y entregar el reglamento de copropiedad al comprador.',
    difficulty: 'Media',
    timeEstimate: '30 a 60 días corridos',
    legalBase: ['Ley 21.442 sobre Copropiedad Inmobiliaria (2022)', 'Reglamento de la Ley 21.442', 'Código Civil'],
    examplePropertyPrice: '2.900 UF (Departamento en condominio de 12 pisos)',
    exampleContext: 'Departamento en edificio con amenidades. El comprador solicita certificar que no existen deudas de gastos comunes ni multas impagas, y el banco exige el seguro contra incendio de espacios comunes según la Ley 21.442.',
    recommendedClauseSample: 'CLÁUSULA DE COPROPIEDAD INMOBILIARIA Y GASTOS COMUNES (LEY 21.442): La parte vendedora declara que el inmueble se rige por la Ley N° 21.442 sobre Copropiedad Inmobiliaria y su Reglamento de Copropiedad archivado a Fojas [X] N° [Y] del Registro respectivo. En cumplimiento del Artículo 12 de dicha ley, se adjunta al presente instrumento el Certificado emitido por la Administración del Edificio que acredita que la unidad se encuentra con el pago de los gastos comunes ordinarios, extraordinarios y fondo de reserva totalmente al día, no existiendo multas ni sanciones pecuniarias pendientes a la fecha de suscripción.',
    whatsappPitchTemplate: 'Estimado propietario, bajo la nueva Ley 21.442 de Copropiedad Inmobiliaria, para vender su departamento los bancos y compradores exigen: 1) Certificado del Administrador de gastos comunes al día; 2) Acreditación del Fondo de Reserva y póliza de seguro contra incendio de espacios comunes; 3) Reglamento de copropiedad. En nuestra corredora gestionamos esta carpeta completa en 48 horas para que su venta no sufra demoras.',
    pasos: [
      {
        id: 'p12-a',
        letter: 'a',
        phase: 'Auditoría Legal & Documental',
        title: 'Solicitud del Certificado de Gastos Comunes al Administrador (Art. 12 Ley 21.442)',
        description: 'Exigir al Administrador de la comunidad el certificado legal que acredita que la unidad no mantiene deudas.',
        actionItems: [
          'Contactar a la Administración del edificio y solicitar el Certificado de Deudas de Gastos Comunes según el Art. 12 de la Ley 21.442.',
          'Comprobar que el Administrador cuente con inscripción vigente en el Registro Nacional de Administradores de Condominios del MINVU.',
          'Verificar que el certificado detalle: Gastos comunes ordinarios, extraordinarios, multas del comité y aportes al Fondo de Reserva.',
          'Si existen deudas morosas, el vendedor debe pagarlas antes de la firma de la escritura o acordar retención en Notaría.'
        ],
        documentsRequired: ['Certificado de Gastos Comunes al día (firmado por Administrador)', 'Última colilla de pago'],
        proTip: 'La Ley 21.442 estipula que las deudas de gastos comunes siguen a la propiedad (obligación propter rem); si el comprador adquiere con deuda, el edificio puede demandarlo a él.',
        warningAlert: 'Ningún Notario debe autorizar la escritura definitiva de compraventa sin tener a la vista el certificado emitido por la administración.'
      },
      {
        id: 'p12-b',
        letter: 'b',
        phase: 'Auditoría Legal & Documental',
        title: 'Verificación del Seguro de Incendio y Reglamento de Copropiedad',
        description: 'Comprobar que el condominio cuenta con los seguros obligatorios y entregar la normativa comunitaria al comprador.',
        actionItems: [
          'Solicitar copia de la Póliza Colectiva de Seguro contra Incendio de las áreas comunes del condominio (obligatoria por Ley 21.442).',
          'Obtener copia íntegra del Reglamento de Copropiedad del Edificio inscrito en el CBR.',
          'Informar al comprador sobre las normas de convivencia: tenencia responsable de mascotas, uso de quinchos y piscinas, y normas de estacionamientos.',
          'Verificar si existen juicios pendientes en el Juzgado de Policía Local entre la administración y copropietarios.'
        ],
        documentsRequired: ['Póliza de Seguro de Incendio del Edificio', 'Copia del Reglamento de Copropiedad inscrito en el CBR'],
        proTip: 'Entregar el reglamento de copropiedad al comprador antes de la promesa evita reclamos futuros sobre prohibición de arriendos tipo Airbnb o mascotas.',
        warningAlert: 'Si el edificio no cuenta con seguro de incendio para espacios comunes, el banco del comprador puede rechazar el crédito hipotecario.'
      },
      {
        id: 'p12-c',
        letter: 'c',
        phase: 'Cierre Notarial & CBR',
        title: 'Firma Notarial, Notificación a la Administración y Traspaso de Derechos',
        description: 'Culminar la venta e informar oficialmente a la administración el cambio de titularidad de la unidad.',
        actionItems: [
          'Adjuntar el Certificado de Gastos Comunes a la escritura matriz de compraventa en Notaría.',
          'Inscribir la escritura en el Conservador de Bienes Raíces.',
          'Notificar por carta formal a la Administración del edificio el nuevo propietario y sus datos de contacto para emisión de colillas futuras.',
          'Hacer entrega de los tags de acceso, llaves y citófono funcionando al nuevo copropietario.'
        ],
        documentsRequired: ['Escritura Pública con Certificado de Copropiedad inserto', 'Carta de notificación a la Administración'],
        proTip: 'Asegúrate de que la administración cambie el nombre en el sistema digital del edificio (ComunidadFeliz, Edipro, Kastor) para evitar que las colillas sigan llegando al vendedor.',
        warningAlert: 'La entrega material debe incluir el traspaso de los controles remotos de portones vehiculares y llaves de buzón.'
      }
    ]
  }
];

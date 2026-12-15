// =============================================================
// ARTEFACTOS DIDÁCTICOS INTERACTIVOS - CORRETAJE PRO CHILE
// Datos y estructuras pedagógicas para los 6 laboratorios
// =============================================================

// -------------------------------------------------------------
// ARTEFACTO 1: SIMULADOR DE CASOS REALES & ROLE-PLAY
// -------------------------------------------------------------
export interface RoleplayChoice {
  id: string;
  text: string;
  type: 'pro' | 'passive' | 'risky';
  empathyDelta: number; // -20 to +25
  closingDelta: number; // -20 to +30
  feedback: string;
  legalTip: string;
  nextNodeId?: string;
}

export interface RoleplayNode {
  id: string;
  speaker: string;
  speakerRole: string;
  avatar: string;
  message: string;
  context: string;
  choices: RoleplayChoice[];
}

export interface RoleplayCase {
  id: string;
  title: string;
  category: 'Comisión' | 'Negociación' | 'Canje en Red' | 'Captación Exclusiva';
  difficulty: 'Intermedio' | 'Avanzado' | 'Experto';
  description: string;
  initialEmpathy: number;
  initialClosing: number;
  startNodeId: string;
  nodes: Record<string, RoleplayNode>;
}

export const ROLEPLAY_CASES: RoleplayCase[] = [
  {
    id: 'case-comision',
    title: 'Objeción de Comisión: "Te pago 1% o me busco otro corredor"',
    category: 'Comisión',
    difficulty: 'Intermedio',
    description: 'Don Patricio (62 años) está vendiendo un departamento de 5.200 UF en Ñuñoa. Asegura que otros corredores le cobran el 1% y te desafía a rebajar tu tarifa para quedarse contigo.',
    initialEmpathy: 50,
    initialClosing: 40,
    startNodeId: 'node-1',
    nodes: {
      'node-1': {
        id: 'node-1',
        speaker: 'Don Patricio',
        speakerRole: 'Propietario Vendedor (Ñuñoa)',
        avatar: '👴',
        context: 'Reunión presencial en el living del departamento.',
        message: 'Mire, su propuesta se ve buena, pero 2% más IVA me parece excesivo. Ayer vino un corredor joven de otra oficina y me cobra el 1% cerrado. Si usted me iguala el 1%, le firmo ahora mismo. Si no, tendré que irme con él.',
        choices: [
          {
            id: 'c1-risky',
            text: 'Bueno Don Patricio, ese corredor del 1% debe ser un novato desesperado que no sabe vender. Lo barato cuesta caro.',
            type: 'risky',
            empathyDelta: -25,
            closingDelta: -20,
            feedback: 'Atacar a la competencia pone al cliente a la defensiva y suena arrogante. Don Patricio siente que cuestionas su inteligencia por haber cotizado.',
            legalTip: 'En ventas consultivas jamás descalifiques al colega directamente; desglosa tu valor agregado demostrable.',
            nextNodeId: 'node-2-bad'
          },
          {
            id: 'c1-passive',
            text: 'Mire... entiendo que es harta plata. Podríamos dejarlo en 1.5% para que los dos quedemos conformes, ¿le parece?',
            type: 'passive',
            empathyDelta: 5,
            closingDelta: -10,
            feedback: 'Bajaste tu tarifa de inmediato sin defender tu servicio. El cliente ahora sabe que tus honorarios son negociables y probablemente te pedirá bajar al 1% de todos modos.',
            legalTip: 'La orden de corretaje es un contrato consensual de servicios profesionales. Si cedes sin resistencia, devalúas tu propia asesoría.',
            nextNodeId: 'node-2-concession'
          },
          {
            id: 'c1-pro',
            text: 'Entiendo perfectamente su punto, Don Patricio. Si alguien me ofreciera el mismo servicio por la mitad de precio, yo también lo evaluaría. ¿Me permite mostrarle en 2 minutos exactamente qué cubre mi 2% y por qué un servicio al 1% puede costarle millones en una mala negociación?',
            type: 'pro',
            empathyDelta: 25,
            closingDelta: 30,
            feedback: '¡Excelente! Validaste su inquietud con empatía (Técnica Chris Voss), no atacaste a nadie y abriste el marco para justificar tu propuesta de valor.',
            legalTip: 'El 2% financia inversión activa: tour virtual, filtrado bancario de compradores y estudio previo de títulos para evitar caídas de promesas.',
            nextNodeId: 'node-2-pro'
          }
        ]
      },
      'node-2-bad': {
        id: 'node-2-bad',
        speaker: 'Don Patricio',
        speakerRole: 'Propietario Vendedor (Molesto)',
        avatar: '😠',
        context: 'Don Patricio cruza los brazos y mira su reloj.',
        message: 'Mire jovencito, a mí nadie me viene a tratar de tonto. El otro muchacho fue muy respetuoso. Si esa es su actitud, prefiero dejar la conversación hasta acá.',
        choices: [
          {
            id: 'c2b-repair',
            text: 'Don Patricio, le pido una sincera disculpa. No quise sonar descortés en absoluto. Mi pasión por proteger su patrimonio me hizo expresarme mal. Déjeme escuchar qué es lo más importante para usted en esta venta.',
            type: 'pro',
            empathyDelta: 20,
            closingDelta: 15,
            feedback: 'Rescate profesional con humildad y re-enfoque hacia los intereses reales del cliente.',
            legalTip: 'Saber disculparse a tiempo salva un 70% de negociaciones a punto de quebrarse.',
            nextNodeId: 'node-3-win'
          },
          {
            id: 'c2b-stubborn',
            text: 'Como usted quiera, Don Patricio. Cuando el departamento lleve 6 meses botado en portales me llama.',
            type: 'risky',
            empathyDelta: -30,
            closingDelta: -40,
            feedback: 'Pérdida total del cliente y daño grave a tu reputación profesional.',
            legalTip: 'Un corredor profesional siempre se retira con cordialidad dejando la puerta abierta.',
            nextNodeId: 'node-fail'
          }
        ]
      },
      'node-2-concession': {
        id: 'node-2-concession',
        speaker: 'Don Patricio',
        speakerRole: 'Propietario Vendedor (Persistente)',
        avatar: '😏',
        context: 'Don Patricio nota que cediste rápido y aprieta más.',
        message: 'Viste que se podía bajar. Si puedes en 1.5%, hagámoslo al 1.2% cerrado en pesos y cerramos el trato ya.',
        choices: [
          {
            id: 'c2c-firm',
            text: 'Don Patricio, para ofrecerle el 1.2% tendría que eliminar la sesión de fotos profesional, la verificación de pre-aprobaciones bancarias y el estudio preliminar de títulos. Y yo no pongo mi firma en una venta riesgosa. Trabajemos con el plan integral al 2% y yo me comprometo a defender el precio de venta sin rebajas injustificadas.',
            type: 'pro',
            empathyDelta: 15,
            closingDelta: 25,
            feedback: 'Retiraste valor al bajar precio, lo que le demuestra que cada peso de tu comisión tiene una contraprestación real y técnica.',
            legalTip: 'La defensa del precio de venta le ahorra al dueño entre 200 y 500 UF, mucho más que el 1% de comisión.',
            nextNodeId: 'node-3-win'
          },
          {
            id: 'c2c-giveup',
            text: 'Ya bueno, 1.2% será. Pero me tiene que recomendar con sus amigos.',
            type: 'passive',
            empathyDelta: 5,
            closingDelta: 5,
            feedback: 'Aceptaste trabajar casi a pérdida. Si la venta se complica, habrás asumido todos los costos de marketing sin margen.',
            legalTip: 'Cobrar por debajo del mercado suele atraer a los clientes más litigiosos y exigentes.',
            nextNodeId: 'node-3-weak-win'
          }
        ]
      },
      'node-2-pro': {
        id: 'node-2-pro',
        speaker: 'Don Patricio',
        speakerRole: 'Propietario Vendedor (Interesado)',
        avatar: '🤔',
        context: 'Don Patricio se inclina hacia adelante y escucha con atención.',
        message: 'A ver, cuénteme. ¿Por qué dice que una comisión baja me puede costar millones en la negociación?',
        choices: [
          {
            id: 'c2p-breakdown',
            text: 'Porque un corredor al 1% necesita vender rápido al precio que sea para compensar su bajo ingreso, por lo que le recomendará aceptar ofertas bajas. En cambio, con mi 2% yo filtro que solo visiten personas con crédito pre-aprobado vigente o fondos acreditados, estudio los títulos antes de publicar para que la promesa no se caiga en notaría, y defiendo su precio ante los tasadores bancarios.',
            type: 'pro',
            empathyDelta: 25,
            closingDelta: 35,
            feedback: '¡Argumento contundente! Demostraste el conflicto de interés del bajo costo y el retorno de inversión de tu asesoría integral.',
            legalTip: 'El 42% de las promesas de compraventa en Chile se caen en el estudio de títulos cuando el corredor no hizo el chequeo preliminar.',
            nextNodeId: 'node-3-win'
          }
        ]
      },
      'node-3-win': {
        id: 'node-3-win',
        speaker: 'Don Patricio',
        speakerRole: 'Propietario Vendedor (Convencido)',
        avatar: '🤝',
        context: 'Don Patricio sonríe y saca su carnet de identidad.',
        message: 'Tiene toda la razón. Nadie me había explicado el proceso con tanta claridad ni con ese nivel de resguardo legal. Me convence su seriedad. Traiga la orden con exclusividad al 2% y empecemos.',
        choices: []
      },
      'node-3-weak-win': {
        id: 'node-3-weak-win',
        speaker: 'Don Patricio',
        speakerRole: 'Propietario Vendedor',
        avatar: '😐',
        context: 'Firma a regañadientes.',
        message: 'Ya, cerremos en 1.2% pero no me pida exclusividad. Si lo vendo yo antes por mi cuenta, no le pago nada.',
        choices: []
      },
      'node-fail': {
        id: 'node-fail',
        speaker: 'Don Patricio',
        speakerRole: 'Propietario Vendedor',
        avatar: '🚪',
        context: 'Reunión cancelada.',
        message: 'Hasta luego. Me quedo con el otro corredor.',
        choices: []
      }
    }
  },
  {
    id: 'case-oferta-agresiva',
    title: 'Oferta Agresiva: "Ofrezco 15% menos al contado o me voy"',
    category: 'Negociación',
    difficulty: 'Avanzado',
    description: 'El inversionista Rodrigo ofrece 4.250 UF al contado por una casa publicada en 5.000 UF. Presiona diciendo que el mercado está en recesión y que su oferta expira en 24 horas.',
    initialEmpathy: 45,
    initialClosing: 35,
    startNodeId: 'node-o1',
    nodes: {
      'node-o1': {
        id: 'node-o1',
        speaker: 'Rodrigo (Inversionista)',
        speakerRole: 'Comprador Inversionista',
        avatar: '💼',
        context: 'Mensaje urgente vía WhatsApp y llamada telefónica.',
        message: 'Hola, vi la casa de Las Condes. Está sobrevalorada por lo menos en un 15%. Yo tengo 4.250 UF líquidas al contado en vale vista listo. Mi oferta vence mañana a las 18:00 hrs. O el dueño la toma o compro otra propiedad que tengo vista.',
        choices: [
          {
            id: 'co1-pass-raw',
            text: 'Hola Rodrigo, voy a reenviarle tal cual tu mensaje al dueño a ver qué dice, pero lo veo difícil.',
            type: 'passive',
            empathyDelta: -10,
            closingDelta: -15,
            feedback: 'Ser un simple "pasador de recados" destruye el valor del corredor. El dueño se ofenderá y el comprador asumirá que no tienes liderazgo en la operación.',
            legalTip: 'Toda oferta seria debe formalizarse en un documento escrito con fecha, garantía de seriedad (1% o vale vista) y condiciones claras.',
            nextNodeId: 'node-o2-bad'
          },
          {
            id: 'co1-pro',
            text: 'Estimado Rodrigo, gracias por tu interés y la capacidad de cierre al contado, que sin duda es un activo valioso. Para presentarle tu propuesta al propietario con la seriedad que amerita, necesito tu Carta Oferta firmada con copia de la garantía de seriedad. Mientras la redacto, te adelanto que el valor de mercado respaldado por tasación es de 4.900 UF. ¿Estarías dispuesto a evaluar un punto medio formal si logro un acuerdo de cierre rápido?',
            type: 'pro',
            empathyDelta: 25,
            closingDelta: 30,
            feedback: '¡Impecable! Anclas la conversación con requisitos de seriedad, validas su condición de pago al contado y abres la puerta a una contraoferta sin rechazarlo.',
            legalTip: 'Sin garantía de seriedad (cheque o vale vista en notaría), las ofertas "al contado con vencimiento en 24 hrs" suelen ser tácticas de presión especulativa.',
            nextNodeId: 'node-o2-pro'
          }
        ]
      },
      'node-o2-bad': {
        id: 'node-o2-bad',
        speaker: 'Dueño de la Casa',
        speakerRole: 'Propietario',
        avatar: '😡',
        context: 'Llamada con el propietario.',
        message: '¡¿Me estás diciendo que este tipo me ofrece 750 UF menos y me da 24 horas?! ¡Dile que no sea sinvergüenza y retírame esa oferta!',
        choices: [
          {
            id: 'co2b-recover',
            text: 'Don Esteban, totalmente de acuerdo con usted. La oferta es baja. Lo que rescato es que tiene fondos al contado y sin banco de por medio. Permítame estructurarle una contraoferta formal en 4.850 UF con cierre en 15 días.',
            type: 'pro',
            empathyDelta: 20,
            closingDelta: 20,
            feedback: 'Buen rescate de la negociación transformando un insulto percibido en una contraoferta estratégica.',
            legalTip: 'El pago al contado reduce los tiempos de cierre de 90 días a solo 20-25 días en Chile.',
            nextNodeId: 'node-o3-win'
          }
        ]
      },
      'node-o2-pro': {
        id: 'node-o2-pro',
        speaker: 'Rodrigo (Inversionista)',
        speakerRole: 'Comprador Inversionista',
        avatar: '😏',
        context: 'Respuesta respetuosa al ver que eres un profesional capacitado.',
        message: 'Veo que conoces tu negocio. De acuerdo, te firmo la Carta Oferta. Si el dueño se baja a 4.700 UF y me incluye los aires acondicionados y cortinas roller, cerramos en Notaría este mismo viernes con vale vista.',
        choices: [
          {
            id: 'co2p-close',
            text: 'Perfecto Rodrigo. Con esas condiciones claras y por escrito, tengo las herramientas para defender el negocio ante el dueño. Te envío el borrador de Carta Oferta con depósito de reserva notarial.',
            type: 'pro',
            empathyDelta: 20,
            closingDelta: 30,
            feedback: '¡Cierre maestro! Lograste subir la oferta en 450 UF y amarrar las condiciones de cierre.',
            legalTip: 'Los bienes muebles adheridos (cortinas, luminarias, equipos fijos) deben constar expresamente en el inventario de la promesa.',
            nextNodeId: 'node-o3-win'
          }
        ]
      },
      'node-o3-win': {
        id: 'node-o3-win',
        speaker: 'Sistema de Cierre',
        speakerRole: 'Negocio Formalizado',
        avatar: '🎯',
        context: 'Ambas partes aceptan y se firma la Promesa de Compraventa.',
        message: '¡Felicidades! Lograste concertar el negocio en 4.750 UF, protegiendo el patrimonio del vendedor y cobrando tu comisión completa en ambas puntas.',
        choices: []
      }
    }
  },
  {
    id: 'case-canje-trampa',
    title: 'El Colega de WhatsApp: "¿Me pasas el contacto del dueño directo?"',
    category: 'Canje en Red',
    difficulty: 'Experto',
    description: 'Un corredor de un grupo de WhatsApp te dice que tiene un cliente con crédito aprobado listo para comprar tu propiedad, pero te pide el teléfono y rol de la propiedad antes de firmar cualquier convenio de canje.',
    initialEmpathy: 50,
    initialClosing: 20,
    startNodeId: 'node-c1',
    nodes: {
      'node-c1': {
        id: 'node-c1',
        speaker: 'Colega WhatsApp (Roberto)',
        speakerRole: 'Corredor Colocador',
        avatar: '📱',
        context: 'Mensaje directo en WhatsApp.',
        message: 'Hola colega, tengo al cliente perfecto para tu casa en Peñalolén. Viene con preaprobación de Banco Santander por 7.000 UF. Pásame el teléfono del dueño y la dirección exacta para coordinar la visita hoy mismo que anda en el sector.',
        choices: [
          {
            id: 'cc1-naive',
            text: '¡Súper colega! Te paso el teléfono de la dueña Sra. Carmen y la dirección: Los Aromos 1234. Nos vamos 50/50 en la comisión.',
            type: 'risky',
            empathyDelta: 5,
            closingDelta: -40,
            feedback: '¡GRAVE ERROR! Acabas de entregar todos los datos sensibles sin firmar Convenio de Canje ni Orden de Visita. Quedaste 100% desprotegido ante un salto de comisión.',
            legalTip: 'En Chile la palabra entre colegas no reemplaza el Convenio de Canje Inmobiliario firmado con RUT y cláusula penal de resguardo.',
            nextNodeId: 'node-c2-stolen'
          },
          {
            id: 'cc1-pro',
            text: 'Excelente colega, bienvenido el canje 50/50. Tengo Orden de Venta Exclusiva vigente. Como protocolo de seguridad de mi mandante y de nuestra red, te envío de inmediato la Ficha Ciega para que se la envíes a tu cliente y el Convenio de Canje Digital para firmarlo con ClaveÚnica o firma electrónica simple. Firmado el convenio, coordinamos la visita conjunta.',
            type: 'pro',
            empathyDelta: 20,
            closingDelta: 35,
            feedback: '¡Respuesta impecable de Broker Senior! Proteges la información, exiges formalidad profesional y demuestras que el canje es bienvenido bajo estándares de seguridad.',
            legalTip: 'El Convenio de Canje debe individualizar a los dos corredores, fijar el 50% de honorarios para cada uno y prohibir el contacto directo sin la presencia del captador.',
            nextNodeId: 'node-c2-pro'
          }
        ]
      },
      'node-c2-stolen': {
        id: 'node-c2-stolen',
        speaker: 'Notificación de Caso',
        speakerRole: 'Alerta de Riesgo',
        avatar: '⚠️',
        context: 'Tres días después...',
        message: 'El colega visitó directo a la dueña sin avisarte. Convenció a la Sra. Carmen de firmar promesa directa y te dejaron fuera de la comisión de 140 UF.',
        choices: []
      },
      'node-c2-pro': {
        id: 'node-c2-pro',
        speaker: 'Colega WhatsApp (Roberto)',
        speakerRole: 'Corredor Colocador',
        avatar: '🤝',
        context: 'Respuesta al Convenio de Canje.',
        message: 'Impecable tu profesionalismo colega. Me parece perfecto, así trabajamos seguros los dos. Ya te firmé el convenio y te adjunto la orden de visita firmada por mi cliente comprador. ¿Podemos agendar para mañana a las 16:00 hrs?',
        choices: [
          {
            id: 'cc2p-finish',
            text: '¡Convenio recibido y archivado! Agendado mañana a las 16:00 hrs. Yo estaré 15 minutos antes para recibirte a ti y a tu cliente.',
            type: 'pro',
            empathyDelta: 20,
            closingDelta: 30,
            feedback: 'Operación blindada 100%. Ambos colegas trabajan en sinergia con sus honorarios garantizados.',
            legalTip: 'Asistir juntos a la visita demuestra unidad corporativa y genera mayor confianza en el comprador.',
            nextNodeId: 'node-c3-win'
          }
        ]
      },
      'node-c3-win': {
        id: 'node-c3-win',
        speaker: 'Resultado Exitoso',
        speakerRole: 'Canje Seguro',
        avatar: '🏆',
        context: 'Operación cerrada con éxito.',
        message: 'El cliente presentó oferta formal, se firmó la promesa y ambos corredores facturaron su 2% correspondiente sin contratiempos.',
        choices: []
      }
    }
  }
];

// -------------------------------------------------------------
// ARTEFACTO 2: FLUJOGRAMA VISUAL DEL PROCESO DE COMPRAVENTA
// -------------------------------------------------------------
export interface PurchaseStage {
  id: number;
  name: string;
  shortTag: string;
  durationDays: string;
  description: string;
  requiredDocuments: string[];
  criticalRisks: string[];
  brokerChecklist: string[];
  legalFoundation: string;
  proTip: string;
}

export const PURCHASE_FLOW_STAGES: PurchaseStage[] = [
  {
    id: 1,
    name: 'Oferta Formal & Reserva de Compraventa',
    shortTag: 'Reserva & Oferta',
    durationDays: '3 a 7 días hábiles',
    description: 'El interesado formaliza su intención de compra mediante una Carta Oferta con depósito de garantía (generalmente en Notaría o custodia del corredor) para retirar temporalmente la propiedad del mercado.',
    requiredDocuments: [
      'Carta Oferta con precio, plazos y condiciones',
      'Comprobante de depósito de garantía de seriedad (1% o vale vista notarial)',
      'Pre-aprobación o carta de aprobación bancaria vigente',
      'Cédulas de identidad de comprador y vendedor'
    ],
    criticalRisks: [
      'Entregar la reserva directamente al vendedor sin recibo notarial o condición de devolución',
      'No fijar plazo de vigencia de la oferta (ofertas eternas que amarran al vendedor)',
      'Falta de cláusula que regule qué pasa si el banco rechaza la tasación'
    ],
    brokerChecklist: [
      'Verificar que el nombre del ofertante coincida con la pre-aprobación bancaria',
      'Hacer firmar la aceptación expresa al vendedor antes de congelar publicaciones',
      'Depositar la garantía con recibo bajo instrucciones notariales'
    ],
    legalFoundation: 'Art. 1437 y siguientes del Código Civil sobre consentimiento y formación del consentimiento.',
    proTip: 'Nunca utilices reservas a la cuenta personal del corredor sin un mandato expreso con instrucciones escritas.'
  },
  {
    id: 2,
    name: 'Firma de Promesa de Compraventa Notarial',
    shortTag: 'Promesa Notarial',
    durationDays: '5 a 10 días hábiles',
    description: 'Contrato preparatorio solemne por escritura pública o privada autorizada ante Notario que obliga a las partes a celebrar la compraventa definitiva en el plazo y bajo las condiciones pactadas.',
    requiredDocuments: [
      'Borrador de Promesa redactado o visado por abogado',
      'Instrucciones Notariales de custodia del pie (10% a 20%)',
      'Certificado de Matrimonio actualizado para verificar régimen patrimonial (Sociedad Conyugal)',
      'Copia de inscripción de dominio vigente'
    ],
    criticalRisks: [
      'No incluir la Condición Suspensiva de Aprobación Bancaria (el comprador arriesga perder el pie si el banco le niega el crédito)',
      'No autorizar las firmas ante notario (promesa sin mérito ejecutivo ni fecha cierta)',
      'Omitir la comparecencia del cónyuge en sociedad conyugal (Art. 1749 Código Civil: nulidad relativa)'
    ],
    brokerChecklist: [
      'Revisar que la cláusula penal (multa por desistimiento) sea recíproca (ej. 10%)',
      'Garantizar que el plazo para celebrar la escritura sea prudente (mínimo 60 a 90 días hábiles)',
      'Verificar que se establezca la entrega material y su estado (libre de moradores y deudas)'
    ],
    legalFoundation: 'Art. 1554 del Código Civil chileno (los 4 requisitos de validez de la promesa).',
    proTip: 'El pie NUNCA se entrega directamente al vendedor en la promesa; se deja en vale vista con instrucciones al Notario hasta la inscripción en el CBR.'
  },
  {
    id: 3,
    name: 'Estudio de Títulos de 10 Años',
    shortTag: 'Estudio de Títulos',
    durationDays: '15 a 30 días hábiles',
    description: 'Auditoría jurídica exhaustiva realizada por los abogados del banco financista o del comprador sobre las transferencias de la propiedad durante los últimos 10 años (plazo de prescripción adquisitiva extraordinaria).',
    requiredDocuments: [
      'Títulos de dominio de los últimos 10 años (copias de escrituras)',
      'Certificado de Dominio Vigente (CBR) con vigencia < 30 días',
      'Certificado de Hipotecas, Gravámenes, Interdicciones y Prohibiciones (GP) de 30 años',
      'Certificado de No Expropiación (SERVIU y Municipal)',
      'Certificado de Número, Afectación a Utilidad Pública y Recepción Final (DOM)',
      'Certificado de Deuda de Contribuciones al día (TGR)'
    ],
    criticalRisks: [
      'Detectar embargos, juicios pendientes o litigios no informados',
      'Posesiones efectivas mal inscritas o herederos preteridos (sin considerar)',
      'Falta de Recepción Definitiva Municipal (ampliaciones sin regularizar que impiden crédito bancario)'
    ],
    brokerChecklist: [
      'Recopilar la carpeta completa con al menos 3 semanas de anticipación',
      'Chequear personalmente en el sitio del SII si la propiedad tiene deudas de aseo o contribuciones',
      'Contactar al tasador bancario para facilitarle los planos y el CIP antes de la visita'
    ],
    legalFoundation: 'Art. 2510 y 2511 del Código Civil (Prescripción adquisitiva extraordinaria de 10 años).',
    proTip: 'El 80% de los atrasos de compraventa ocurren porque el corredor no solicitó el certificado de matrimonio o la recepción final a tiempo.'
  },
  {
    id: 4,
    name: 'Matriz de Escritura Pública & Aprobación Bancaria',
    shortTag: 'Redacción de Escritura',
    durationDays: '5 a 10 días hábiles',
    description: 'El abogado del banco comprador redacta la matriz de la compraventa, mutuo hipotecario y alzamiento de hipotecas anteriores. Se envía a la notaría designada para revisión y firma de las partes.',
    requiredDocuments: [
      'Informe de Títulos Aprobado sin reparos',
      'Carta de Resguardo del Banco Comprador al Banco Acreedor Vendedor',
      'Liquidación de Deuda Hipotecaria del Vendedor para alzamiento',
      'Instrucciones al Notario para pago del saldo de precio y comisiones'
    ],
    criticalRisks: [
      'Errores en el deslinde o RUT de las partes en la carátula de la escritura',
      'Monto del saldo de precio mal expresado en UF o pesos al día de la firma',
      'Demoras en la emisión de la Carta de Resguardo bancaria'
    ],
    brokerChecklist: [
      'Leer minuciosamente la matriz antes de que los clientes vayan a firmar',
      'Revisar que la cláusula de entrega de llaves y pago de comisión concuerde con lo pactado',
      'Confirmar que el banco alzante haya ingresado su comparecencia'
    ],
    legalFoundation: 'Art. 1801 inc. 2° del Código Civil (La compraventa de bienes raíces se perfecciona por escritura pública).',
    proTip: 'Verifica siempre que el valor de la UF en la escritura corresponda al día exacto de la firma o al pactado en la promesa.'
  },
  {
    id: 5,
    name: 'Firma Notarial & Custodia de Instrucciones',
    shortTag: 'Cierre Notarial',
    durationDays: '2 a 5 días hábiles',
    description: 'Comprador, vendedor y representantes bancarios acuden a la notaría a estampar sus firmas y huellas dactilares. Se dejan bajo custodia los vales vista de precio, comisiones e impuestos.',
    requiredDocuments: [
      'Cédulas de identidad vigentes de todas las partes',
      'Poderes notariales especiales si comparece mandatario (con facultades expresas)',
      'Vales vista bancarios emitidos a nombre del vendedor y del corredor',
      'Carta de Instrucciones Notariales firmada por las partes'
    ],
    criticalRisks: [
      'Carnet de identidad vencido de alguna parte (el notario no autorizará la firma)',
      'Cónyuge que no asiste a autorizar la venta de bien raíz en sociedad conyugal',
      'Falta de fondos para pagar los gastos de notaría y aranceles del CBR'
    ],
    brokerChecklist: [
      'Acompañar presencialmente a ambas partes a la notaría',
      'Asegurarse de que el Notario firme el Libro de Instrucciones con el vale vista de la comisión',
      'Obtener el número de repertorio notarial para seguimiento'
    ],
    legalFoundation: 'Art. 405 y siguientes del Código Orgánico de Tribunales sobre otorgamiento de escrituras públicas.',
    proTip: 'La instrucción notarial debe ordenar que el vale vista de tu comisión se entregue una vez acreditada la inscripción en el CBR.'
  },
  {
    id: 6,
    name: 'Ingreso e Inscripción en el CBR',
    shortTag: 'Inscripción CBR',
    durationDays: '15 a 35 días hábiles',
    description: 'La notaría o el procurador bancario ingresa la copia autorizada al Conservador de Bienes Raíces respectivo (con carátula). El Conservador califica la legalidad del título y procede a inscribir el dominio y las nuevas hipotecas.',
    requiredDocuments: [
      'Copia autorizada de la Escritura Pública con timbre notarial',
      'Certificado de Deuda de Contribuciones pagado',
      'Formulario de Pago de Impuesto de Timbres y Estampillas (si aplica mutuo)',
      'Comprobante de Carátula del CBR'
    ],
    criticalRisks: [
      'Reparo del Conservador por error en deslindes, nombres o número de plano archivado',
      'Ingreso simultáneo de un embargo contra el vendedor antes de que se inscriba el comprador',
      'Demoras burocráticas en conservadores con alta carga de trabajo'
    ],
    brokerChecklist: [
      'Monitorear semanalmente el número de carátula en el portal web del CBR',
      'Gestionar de inmediato la minuta aclaratoria o rectificatoria si hay algún reparo menor',
      'Descargar la Copia con Vigencia una vez inscrita la propiedad a nombre del comprador'
    ],
    legalFoundation: 'Art. 686 del Código Civil: La tradición del dominio de los bienes raíces se efectúa únicamente mediante la inscripción en el CBR.',
    proTip: 'En Chile NO eres dueño por firmar en la notaría; la propiedad solo se transfiere jurídicamente cuando el Conservador inscribe el título en el Registro de Propiedad.'
  },
  {
    id: 7,
    name: 'Liquidación de Fondos, Entrega de Llaves & Cobro de Comisión',
    shortTag: 'Entrega & Liquidación',
    durationDays: '3 a 7 días hábiles',
    description: 'Con el Certificado de Dominio Vigente y GP a nombre del comprador, el notario libera los vales vista al vendedor y al corredor. Se firma el Acta de Entrega Material y se entregan las llaves de la propiedad.',
    requiredDocuments: [
      'Copia de Inscripción de Dominio Vigente a nombre del comprador',
      'Certificado de Hipotecas y Gravámenes con las nuevas inscripciones',
      'Acta de Entrega Material de Inmueble firmada en conformidad',
      'Comprobantes de servicios básicos (luz, agua, gas, gastos comunes) pagados al día',
      'Factura exenta o con IVA / Boleta de Honorarios del corredor'
    ],
    criticalRisks: [
      'Cobros sorpresa de gastos comunes o cuentas impagas acumuladas del vendedor',
      'Desperfectos graves en el inmueble no observados antes de la entrega',
      'Negativa a firmar el acta de entrega o retención arbitraria de llaves'
    ],
    brokerChecklist: [
      'Tomar lectura presencial de medidores de agua, luz y gas el día de la entrega',
      'Hacer firmar el Acta de Entrega Material detallando inventario de llaves y controles remotos',
      'Retirar en notaría el vale vista de la comisión exhibiendo la inscripción del CBR',
      'Emitir la factura electrónica o solicitar al cliente la boleta respectiva'
    ],
    legalFoundation: 'Art. 1824 y siguientes del Código Civil sobre la obligación de entrega de la cosa vendida.',
    proTip: 'El Acta de Entrega Material firmada en conformidad es el blindaje definitivo del corredor ante reclamos posteriores por pintura o llaves faltantes.'
  }
];

// -------------------------------------------------------------
// ARTEFACTO 3: AUDITOR DE CARPETAS LEGALES & EXPEDIENTES
// -------------------------------------------------------------
export interface AuditDocument {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  daysOld: number;
  maxValidDays: number;
  status: 'valid' | 'expired' | 'critical_defect';
  defectDetail?: string;
  pedagogicalTip: string;
  userVerdict?: 'valid' | 'expired' | 'critical_defect';
}

export interface AuditCase {
  id: string;
  title: string;
  propertyType: string;
  commune: string;
  operation: 'Compraventa con Crédito Hipotecario' | 'Venta al Contado' | 'Compraventa con Subsidio DS1';
  summary: string;
  documents: AuditDocument[];
}

export const AUDIT_CASES: AuditCase[] = [
  {
    id: 'audit-case-1',
    title: 'Expediente Depto Usado en Providencia (Banco BCI)',
    propertyType: 'Departamento en Edificio',
    commune: 'Providencia, RM',
    operation: 'Compraventa con Crédito Hipotecario',
    summary: 'El comprador tiene crédito aprobado en BCI. El vendedor entregó esta carpeta de títulos para enviar al abogado del banco. Audita qué documentos están al día y cuáles serán rechazados.',
    documents: [
      {
        id: 'doc-1',
        name: 'Copia de Inscripción de Dominio con Vigencia',
        issuer: 'Conservador de Bienes Raíces de Santiago',
        issueDate: 'Hace 14 días',
        daysOld: 14,
        maxValidDays: 30,
        status: 'valid',
        pedagogicalTip: 'Los bancos exigen que el Dominio Vigente tenga menos de 30 a 60 días de emisión para garantizar que no hubo una transferencia posterior.'
      },
      {
        id: 'doc-2',
        name: 'Certificado de Hipotecas, Gravámenes, Interdicciones y Prohibiciones (GP)',
        issuer: 'Conservador de Bienes Raíces de Santiago',
        issueDate: 'Hace 115 días',
        daysOld: 115,
        maxValidDays: 30,
        status: 'expired',
        defectDetail: 'El certificado tiene casi 4 meses de antigüedad. Excede por mucho los 30 días de vigencia exigidos por los bancos en Chile.',
        pedagogicalTip: 'Un GP vencido es causal de reparo inmediato porque en esos 115 días la propiedad pudo haber sido embargada por un tribunal.'
      },
      {
        id: 'doc-3',
        name: 'Certificado de Deuda de Contribuciones',
        issuer: 'Tesorería General de la República (TGR)',
        issueDate: 'Hace 5 días',
        daysOld: 5,
        maxValidDays: 30,
        status: 'valid',
        pedagogicalTip: 'Se obtiene gratis y en línea en tgr.cl con el Rol de Avalúo de la propiedad.'
      },
      {
        id: 'doc-4',
        name: 'Certificado de Recepción Final Definitiva',
        issuer: 'Dirección de Obras Municipales (DOM Providencia)',
        issueDate: 'Año 2014 (Copia autorizada con timbre)',
        daysOld: 4000,
        maxValidDays: 99999,
        status: 'valid',
        pedagogicalTip: 'La Recepción Final no vence, siempre que no se hayan realizado ampliaciones posteriores sin regularizar.'
      },
      {
        id: 'doc-5',
        name: 'Certificado de Matrimonio del Vendedor',
        issuer: 'Servicio de Registro Civil e Identificación',
        issueDate: 'Hace 8 días',
        daysOld: 8,
        maxValidDays: 60,
        status: 'critical_defect',
        defectDetail: 'El vendedor figura casado bajo "Sociedad Conyugal", pero en la promesa prometió vender solo sin la comparecencia ni autorización de su cónyuge.',
        pedagogicalTip: 'Art. 1749 Código Civil: El marido no puede enajenar bienes raíces sociales sin la autorización expresa de la mujer. La omisión genera Nulidad Relativa.'
      },
      {
        id: 'doc-6',
        name: 'Certificado de No Expropiación SERVIU',
        issuer: 'SERVIU Metropolitano',
        issueDate: 'Hace 20 días',
        daysOld: 20,
        maxValidDays: 60,
        status: 'valid',
        pedagogicalTip: 'Acredita que el inmueble no está afecto a trazados viales ni declaratorias de utilidad pública estatal.'
      },
      {
        id: 'doc-7',
        name: 'Certificado de Gastos Comunes al Día',
        issuer: 'Administración del Edificio',
        issueDate: 'Hace 45 días (Mes antepasado)',
        daysOld: 45,
        maxValidDays: 15,
        status: 'expired',
        defectDetail: 'El certificado no corresponde al mes en curso. La Ley 21.442 de Copropiedad exige certificado emitido en el mes de la firma de la escritura.',
        pedagogicalTip: 'La Ley 21.442 establece que las deudas de gastos comunes siguen al inmueble (obligación real). Si no se exige al día, las pagará el comprador.'
      },
      {
        id: 'doc-8',
        name: 'Plano de Copropiedad Inmobiliaria Archivado',
        issuer: 'Conservador de Bienes Raíces (Archivo de Planos)',
        issueDate: 'Copia archivada con timbre CBR',
        daysOld: 3000,
        maxValidDays: 99999,
        status: 'valid',
        pedagogicalTip: 'Identifica el polígono de la unidad, estacionamiento y bodega según la ley de copropiedad.'
      }
    ]
  },
  {
    id: 'audit-case-2',
    title: 'Expediente Casa en Condominio con Ampliación (Chicureo)',
    propertyType: 'Casa en Condominio',
    commune: 'Colina / Chicureo',
    operation: 'Compraventa con Crédito Hipotecario',
    summary: 'Casa original de 140 m² con quincho cerrado y segundo piso ampliado (total 210 m²). El banco envió al tasador. Audita la carpeta para anticipar los reparos legales.',
    documents: [
      {
        id: 'doc-c1',
        name: 'Recepción Definitiva de Obras de la DOM',
        issuer: 'Municipalidad de Colina',
        issueDate: 'Año 2016',
        daysOld: 3200,
        maxValidDays: 99999,
        status: 'critical_defect',
        defectDetail: 'La recepción municipal es solo por 140 m² originales. Los 70 m² de ampliación no tienen permiso de edificación ni recepción final.',
        pedagogicalTip: 'El tasador bancario castigará el valor comercial a 0 para los metros no regularizados y el banco puede rechazar el crédito si la ampliación vulnera el coeficiente de ocupación.'
      },
      {
        id: 'doc-c2',
        name: 'Certificado de Informaciones Previas (CIP)',
        issuer: 'Dirección de Obras Municipales',
        issueDate: 'Hace 10 días',
        daysOld: 10,
        maxValidDays: 90,
        status: 'valid',
        pedagogicalTip: 'Indica la zonificación del Plan Regulador, rasantes, adosamientos y coeficientes máximos de constructibilidad.'
      },
      {
        id: 'doc-c3',
        name: 'Certificado de Deuda de Contribuciones',
        issuer: 'Tesorería General de la República',
        issueDate: 'Hace 12 días',
        daysOld: 12,
        maxValidDays: 30,
        status: 'critical_defect',
        defectDetail: 'El certificado arroja 3 cuotas impagas de contribuciones con intereses por $1.450.000.',
        pedagogicalTip: 'El Notario está legalmente impedido de autorizar la escritura pública si existen deudas de contribuciones impagas (Ley de Impuesto Territorial).'
      },
      {
        id: 'doc-c4',
        name: 'Inscripción de Dominio Vigente',
        issuer: 'CBR de Santiago',
        issueDate: 'Hace 18 días',
        daysOld: 18,
        maxValidDays: 30,
        status: 'valid',
        pedagogicalTip: 'Documento vigente y expedito.'
      }
    ]
  }
];

// -------------------------------------------------------------
// ARTEFACTO 4: CALCULADORAS DIDÁCTICAS PASO A PASO
// -------------------------------------------------------------
export interface TaxSimulationStep {
  stepNumber: number;
  label: string;
  formulaDescription: string;
  value: number;
  unit: string;
  explanation: string;
}

// Helper para calcular Ganancia de Capital Art. 17 N°8 LIR (Franquicia 8.000 UF)
export function calculateCapitalGainsTax(
  purchasePriceUf: number,
  salePriceUf: number,
  accumulatedExemptionUsedUf: number,
  marginalTaxRatePct: number = 10 // Tasa sustitutiva fija del 10% o global complementario
) {
  const grossGainUf = Math.max(0, salePriceUf - purchasePriceUf);
  const remainingExemptionUf = Math.max(0, 8000 - accumulatedExemptionUsedUf);
  const exemptGainUf = Math.min(grossGainUf, remainingExemptionUf);
  const taxableGainUf = Math.max(0, grossGainUf - exemptGainUf);
  const taxPayableUf = taxableGainUf * (marginalTaxRatePct / 100);

  return {
    grossGainUf,
    remainingExemptionUf,
    exemptGainUf,
    taxableGainUf,
    taxPayableUf,
    newAccumulatedExemptionUsedUf: accumulatedExemptionUsedUf + exemptGainUf
  };
}

// -------------------------------------------------------------
// ARTEFACTO 5: GAMIFICACIÓN & "DETECTA LA TRAMPA"
// -------------------------------------------------------------
export interface TrapItem {
  id: string;
  title: string;
  clueText: string;
  isTrap: boolean;
  severity: 'Crítica' | 'Moderada' | 'Normal';
  explanation: string;
  legalArticle: string;
}

export interface TrapListingScenario {
  id: string;
  title: string;
  propertySummary: string;
  listingText: string;
  trapsTotal: number;
  items: TrapItem[];
}

export const TRAP_SCENARIOS: TrapListingScenario[] = [
  {
    id: 'trap-1',
    title: 'Aviso en Red de WhatsApp: "Oportunidad Única en La Florida"',
    propertySummary: 'Casa esquina 3D/2B a precio 30% bajo tasación comercial.',
    listingText: `🔥 ¡OPORTUNIDAD ÚNICA SOLO ESTA SEMANA! 🔥
Casa en La Florida, 3 dormitorios, 2 baños, 180 m² construidos en terreno de 250 m².
💰 Valor: 3.800 UF (Tasación banco 5.500 UF).
⚠️ Condiciones de venta:
1. Solo venta al contado por apuro económico del propietario.
2. Segundo piso y ampliación de cocina no cuentan con recepción final, pero "no pagan contribuciones".
3. Para reservar y congelar el precio se exige 10% en transferencia directa a la cuenta corriente del corredor captador.
4. El dueño vive en el extranjero y la venta se firmará con un poder simple enviado por correo electrónico.
5. Se firma promesa privada sin notario para ahorrar gastos operacionales.`,
    trapsTotal: 4,
    items: [
      {
        id: 't1-1',
        title: 'Transferencia directa del pie al corredor',
        clueText: 'Para reservar se exige 10% en transferencia directa a la cuenta corriente del corredor captador',
        isTrap: true,
        severity: 'Crítica',
        explanation: 'El dinero del pie jamás debe ingresar a la cuenta personal del corredor. Si el negocio se cae o el corredor desaparece, el cliente pierde sus fondos. Debe ser vale vista notarial con instrucciones.',
        legalArticle: 'Delito de Apropiación Indebida (Art. 470 N°1 Código Penal).'
      },
      {
        id: 't1-2',
        title: 'Poder simple enviado por correo para vender inmueble',
        clueText: 'El dueño vive en el extranjero y la venta se firmará con un poder simple enviado por correo',
        isTrap: true,
        severity: 'Crítica',
        explanation: 'La venta de bienes raíces exige mandato por ESCRITURA PÚBLICA con facultades expresas de enajenar e individualización del inmueble. Un poder simple o correo no tiene ningún valor legal ante el Notario ni el CBR.',
        legalArticle: 'Art. 2160 y 1801 del Código Civil.'
      },
      {
        id: 't1-3',
        title: 'Promesa privada sin notario',
        clueText: 'Se firma promesa privada sin notario para ahorrar gastos operacionales',
        isTrap: true,
        severity: 'Crítica',
        explanation: 'Sin autorización de firmas notarial, la promesa carece de fecha cierta y de mérito ejecutivo, haciendo casi imposible demandar el cumplimiento forzado o la indemnización de perjuicios.',
        legalArticle: 'Art. 1554 Código Civil y Art. 434 Código de Procedimiento Civil.'
      },
      {
        id: 't1-4',
        title: 'Ampliación sin recepción "no paga contribuciones"',
        clueText: 'Segundo piso y ampliación no cuentan con recepción final pero no pagan contribuciones',
        isTrap: true,
        severity: 'Moderada',
        explanation: 'Toda ampliación sin recepción municipal infringe la Ley General de Urbanismo y Construcciones (LGUC). Además, no declarar los metros al SII constituye infracción tributaria y arriesga cobros retroactivos de hasta 3 años de contribuciones.',
        legalArticle: 'Art. 116 y 145 de la LGUC y Ley de Impuesto Territorial.'
      },
      {
        id: 't1-5',
        title: 'Venta al contado por apuro',
        clueText: 'Solo venta al contado por apuro económico',
        isTrap: false,
        severity: 'Normal',
        explanation: 'Vender solo al contado es una condición comercial lícita. Sin embargo, en combinación con las otras anomalías, suele ser usada como carnada para que el comprador no pida tasador bancario.',
        legalArticle: 'Libre contratación (Art. 1437 Código Civil).'
      }
    ]
  },
  {
    id: 'trap-2',
    title: 'Cláusula de Contrato: "Canje Inmobiliario Rápido"',
    propertySummary: 'Propuesta de canje entre corredores en portal MLS.',
    listingText: `Colega, te presento a mi cliente comprador. 
Las condiciones son:
- Tú me pasas la dirección y el rol de la propiedad de inmediato para que mi cliente pase a verla por fuera.
- La comisión del 2% la cobraremos después de la escritura en un 70/30 porque yo aporto al cliente que pone el dinero.
- Si el cliente compra directamente con el dueño sin avisar, el captador asume el riesgo y el colocador queda liberado de toda responsabilidad.`,
    trapsTotal: 3,
    items: [
      {
        id: 't2-1',
        title: 'Entrega de dirección y rol sin firma de canje',
        clueText: 'Pásame la dirección y el rol de la propiedad de inmediato para que mi cliente pase a verla por fuera',
        isTrap: true,
        severity: 'Crítica',
        explanation: 'Al dar la dirección exacta y el rol sin orden de visita ni convenio de canje, el cliente puede ir directo al inmueble y saltarse a los dos corredores.',
        legalArticle: 'Protección de la información y confidencialidad comercial.'
      },
      {
        id: 't2-2',
        title: 'Comisión asimétrica 70/30 sin acuerdo previo',
        clueText: 'La comisión la cobraremos 70/30 porque yo aporto al cliente que pone el dinero',
        isTrap: true,
        severity: 'Moderada',
        explanation: 'El estándar profesional de corretaje en Chile y las asociaciones (ACOP / COPROCH) establecen la regla 50/50 en canje, salvo pacto expreso y fundamentado por escrito.',
        legalArticle: 'Buenas prácticas gremiales inmobiliarias.'
      },
      {
        id: 't2-3',
        title: 'Liberación de responsabilidad ante salto de comisión',
        clueText: 'Si el cliente compra directamente con el dueño, el captador asume el riesgo',
        isTrap: true,
        severity: 'Crítica',
        explanation: 'El corredor colocador debe responder solidariamente si su propio cliente comprador intenta puentear al captador. El convenio de canje debe tener cláusula de resguardo mutuo.',
        legalArticle: 'Art. 1546 Código Civil (Principio de Buena Fe Contractual).'
      }
    ]
  }
];

// -------------------------------------------------------------
// ARTEFACTO 6: GENERADOR GUIADO DE DOCUMENTOS (CLÁUSULA POR CLÁUSULA)
// -------------------------------------------------------------
export interface InteractiveClause {
  clauseNumber: string;
  title: string;
  contractText: string;
  plainExplanation: string;
  whyCrucial: string;
  rookieMistake: string;
  legalAnchor: string;
}

export interface GuidedDocument {
  id: string;
  title: string;
  category: 'Promesa de Compraventa' | 'Orden de Visita' | 'Contrato de Arriendo';
  subtitle: string;
  intro: string;
  clauses: InteractiveClause[];
}

export const GUIDED_DOCUMENTS: GuidedDocument[] = [
  {
    id: 'doc-promesa',
    title: 'Promesa de Compraventa con Condición Suspensiva Bancaria',
    category: 'Promesa de Compraventa',
    subtitle: 'El contrato preparatorio más crítico en el corretaje de propiedades chileno.',
    intro: 'Haz clic en cada una de las cláusulas para entender qué significa jurídicamente, por qué protege a tu cliente y cómo evitar que te imputen negligencia profesional.',
    clauses: [
      {
        clauseNumber: 'PRIMERA',
        title: 'Individualización del Inmueble & Título de Dominio',
        contractText: 'PRIMERO: Don/Doña [VENDEDOR] es dueño exclusivo del inmueble ubicado en calle [DIRECCIÓN], comuna de [COMUNA], individualizado como Departamento N° [NUM], Bodega N° [BOD] y Estacionamiento N° [EST], del Edificio [NOMBRE], cuyo título rola inscrito a fojas [FOJAS], número [NÚMERO] del Registro de Propiedad del Conservador de Bienes Raíces de [CBR] del año [AÑO].',
        plainExplanation: 'Establece con precisión milimétrica qué propiedad se está prometiendo comprar, incluyendo sus unidades complementarias (bodega y estacionamiento con sus respectivos roles y fojas).',
        whyCrucial: 'Si se omite el estacionamiento o la bodega en esta cláusula, el comprador no tendrá derecho legal a exigirlos en la escritura definitiva.',
        rookieMistake: 'Copiar la dirección comercial sin verificar las fojas, número y año exactos en la inscripción de dominio vigente.',
        legalAnchor: 'Art. 1554 N° 4 Código Civil: La promesa debe especificar de tal manera la compraventa prometida, que solo falte la tradición para que sea perfecta.'
      },
      {
        clauseNumber: 'SEGUNDA',
        title: 'Precio de Compraventa & Forma de Pago en Notaría',
        contractText: 'SEGUNDO: El precio de la compraventa prometida será la suma de [PRECIO_UF] Unidades de Fomento (UF), que se pagará de la siguiente forma: a) Con la suma de [PIE_UF] UF en calidad de pie que el promitente comprador deja en este acto mediante Vale Vista bancario bajo Instrucciones Notariales; b) El saldo de [SALDO_UF] UF mediante el producto de un crédito hipotecario o vale vista al momento de la suscripción de la escritura pública.',
        plainExplanation: 'Fija el valor inamovible en UF para proteger a las partes de la inflación y establece que el pie queda en custodia notarial bajo instrucciones estrictas.',
        whyCrucial: 'Evita que el vendedor gaste el pie antes de que los títulos estén aprobados y garantiza al vendedor que el dinero está retenido en un vale vista real.',
        rookieMistake: 'Permitir que el pie se entregue en efectivo o por transferencia directa a la cuenta corriente del vendedor.',
        legalAnchor: 'Art. 1793 y siguientes del Código Civil sobre el precio de la compraventa.'
      },
      {
        clauseNumber: 'TERCERA',
        title: 'Condición Suspensiva de Aprobación Bancaria y Títulos',
        contractText: 'TERCERO: La celebración del contrato prometido queda sujeta a la condición suspensiva y copulativa de: a) Que los títulos de dominio de la propiedad sean calificados como completamente ajustados a derecho por el banco financista o por el abogado del promitente comprador; b) Que la tasación bancaria alcance el valor suficiente y el crédito hipotecario sea aprobado en condiciones de mercado. En caso de fallar cualquiera de estas condiciones por causas no imputables al comprador, la promesa quedará resuelta de pleno derecho, debiendo restituirse el Vale Vista del pie sin multa alguna.',
        plainExplanation: 'Es el "salvavidas" del comprador. Si el banco rechaza los títulos de la casa o le niega el crédito por una razón justificada ajena a su voluntad, el contrato se disuelve y le devuelven el 100% de su pie.',
        whyCrucial: 'Sin esta cláusula, si el banco rechaza el crédito hipotecario, el comprador caería en incumplimiento y perdería el 10% del pie como multa penal.',
        rookieMistake: 'Omitir la frase "sin multa alguna" o no fijar un plazo perentorio para acreditar el rechazo bancario formal.',
        legalAnchor: 'Art. 1479 y 1489 del Código Civil sobre obligaciones condicionales y resolución contractual.'
      },
      {
        clauseNumber: 'CUARTA',
        title: 'Cláusula Penal Recíproca & Desistimiento',
        contractText: 'CUARTO: Si cualquiera de las partes desistiera unilateralmente de suscribir el contrato prometido, o incurriera en mora de cumplir cualquiera de sus obligaciones, pagará a la otra parte a título de pena o indemnización convencional y prefijada de perjuicios, la suma equivalente al [10%] del precio total de la venta.',
        plainExplanation: 'Es la multa económica que castiga a quien decida arrepentirse del negocio sin una causa justificada establecida en el contrato.',
        whyCrucial: 'Otorga fuerza vinculante a la promesa. Si el vendedor recibe una oferta mejor y quiere desconocer el trato, debe pagar la multa completa.',
        rookieMistake: 'Poner la multa solo a favor del vendedor y dejar desprotegido al comprador.',
        legalAnchor: 'Art. 1535 y siguientes del Código Civil (De las obligaciones con cláusula penal).'
      },
      {
        clauseNumber: 'QUINTA',
        title: 'Honorarios Profesionales de Corretaje Inmobiliario',
        contractText: 'QUINTO: Las partes declaran que la presente negociación se realizó con la intermediación del corredor de propiedades [NOMBRE_CORREDOR], obligándose el promitente vendedor a pagar el 2% más IVA y el promitente comprador a pagar el 2% más IVA sobre el precio total de venta, cuyos honorarios se dejan garantizados en este acto mediante instrucciones notariales.',
        plainExplanation: 'Formaliza y blinda el cobro del 2% de honorarios para el corredor por parte de ambos comparecientes, garantizados ante el mismo Notario.',
        whyCrucial: 'Impide que las partes intenten rescindir la promesa después para negociar por su cuenta y desconocer los servicios del corredor.',
        rookieMistake: 'No incluir el RUT del corredor ni especificar que los honorarios devengan impuestos (Factura + IVA o Retención).',
        legalAnchor: 'Contrato consensual de corretaje de propiedades y mandato civil (Art. 2116 Código Civil).'
      }
    ]
  },
  {
    id: 'doc-orden-visita',
    title: 'Orden de Visita con Cláusula Anti-Salto de Comisión',
    category: 'Orden de Visita',
    subtitle: 'El escudo legal que todo corredor debe hacer firmar antes de abrir la puerta de una propiedad.',
    intro: 'Descubre por qué la Orden de Visita no es un simple papel de asistencia, sino un contrato vinculante con mérito ejecutivo.',
    clauses: [
      {
        clauseNumber: 'PRIMERA',
        title: 'Identificación de la Propiedad y del Visitante',
        contractText: 'PRIMERO: En [CIUDAD], a [FECHA], Don/Doña [NOMBRE_VISITANTE], RUT [RUT_VISITANTE], en adelante "el Visitante", deja constancia de haber visitado por intermedio del corredor [CORREDOR] la propiedad ubicada en [DIRECCIÓN].',
        plainExplanation: 'Prueba indubitada de que el cliente conoció el inmueble gracias a la gestión profesional del corredor.',
        whyCrucial: 'Es la prueba documental reina ante los tribunales en caso de un juicio sumario de cobro de honorarios.',
        rookieMistake: 'No solicitar la cédula de identidad para verificar que la persona que firma es efectivamente quien dice ser.',
        legalAnchor: 'Art. 1698 Código Civil sobre la carga de la prueba en las obligaciones.'
      },
      {
        clauseNumber: 'SEGUNDA',
        title: 'Cláusula de Exclusividad de Negociación y Anti-Salto (12 Meses)',
        contractText: 'SEGUNDO: El Visitante se compromete a no negociar directa ni indirectamente con el propietario del inmueble, ni por interpósita persona (cónyuge, parientes hasta el cuarto grado de consanguinidad, socios o sociedades en que participe), durante el plazo de 12 meses contados desde esta fecha. Si el Visitante o cualquiera de sus relacionados adquiere la propiedad durante dicho periodo, deberá pagar íntegramente al corredor la comisión correspondiente al 2% más impuestos del valor de venta.',
        plainExplanation: 'Evita la trampa clásica en la que el cliente visita la propiedad y luego envía a su cónyuge, hermano o a una SpA para comprar directo con el dueño.',
        whyCrucial: 'Cubre no solo al firmante individual, sino a todo su círculo familiar y societario.',
        rookieMistake: 'No incluir a las sociedades ni a los cónyuges, permitiendo que compren a nombre de una empresa recién creada.',
        legalAnchor: 'Art. 1545 Código Civil: Todo contrato legalmente celebrado es una ley para los contratantes.'
      }
    ]
  },
  {
    id: 'doc-arriendo',
    title: 'Contrato de Arriendo con Cláusula "Ley Devuélveme Mi Casa" (Ley 21.461)',
    category: 'Contrato de Arriendo',
    subtitle: 'Contrato blindado para arrendadores con procedimiento monitorio de restitución rápida.',
    intro: 'Aprende a redactar contratos de arriendo que permitan desalojar arrendatarios morosos en semanas y no en años.',
    clauses: [
      {
        clauseNumber: 'PRIMERA',
        title: 'Destino Exclusivo Habitacional y Prohibición de Subarriendo',
        contractText: 'PRIMERO: La propiedad se destinará exclusivamente a la habitación del arrendatario y su grupo familiar directo. Queda estrictamente prohibido el subarriendo total o parcial, la cesión del contrato y destinar el inmueble a fines comerciales o de hospedaje transitorio (tipo Airbnb). El incumplimiento facultará al arrendador a pedir la terminación inmediata del contrato.',
        plainExplanation: 'Impide que el arrendatario convierta el departamento en una pensión clandestina o lo subarriende por noche.',
        whyCrucial: 'El subarriendo no autorizado daña la propiedad y expone al dueño a multas del comité de copropiedad.',
        rookieMistake: 'No prohibir expresamente el hospedaje temporal por plataformas digitales.',
        legalAnchor: 'Art. 1946 Código Civil y Ley 21.442 de Copropiedad Inmobiliaria.'
      },
      {
        clauseNumber: 'SEGUNDA',
        title: 'Procedimiento Monitorio de Cobro y Restitución (Ley N° 21.461)',
        contractText: 'SEGUNDO: En caso de mora en el pago de una o más rentas de arrendamiento o cuentas de servicios básicos, las partes se someten expresamente al procedimiento monitorio de cobro de rentas y restitución inmediata del inmueble establecido en la Ley N° 21.461 ("Ley Devuélveme Mi Casa"), autorizando la notificación conforme a dicha ley y la solicitud de lanzamiento con auxilio de la fuerza pública dentro del plazo legal de 10 días.',
        plainExplanation: 'Permite que un juez ordene el desalojo de un arrendatario moroso en tan solo 10 días tras ser notificado, sin necesidad de un juicio largo de 2 años.',
        whyCrucial: 'Es la mayor protección que existe en la legislación chilena moderna para proteger la propiedad privada en arriendos.',
        rookieMistake: 'Omitir la mención expresa a la Ley 21.461 y autorizar domicilios convencionales poco claros.',
        legalAnchor: 'Ley N° 21.461 que modifica la Ley 18.101 sobre Arrendamiento de Predios Urbanos.'
      }
    ]
  }
];

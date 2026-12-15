import { ColdCallScenario } from '../types';

export const COLD_CALLING_SCENARIOS: ColdCallScenario[] = [
  {
    id: 'cc-dueno-directo-comision',
    title: 'Dueño Directo en Portalinmobiliario: "No quiero intermediarios ni pagar 2%"',
    portalSource: 'Portalinmobiliario',
    ownerName: 'Don Rodrigo Fuenzalida (56 años)',
    ownerProfile: 'Profesional que publicó su departamento en Las Condes hace 45 días sin éxito. Cree que los corredores sólo sacan fotos con el celular y cobran sin trabajar.',
    propertySummary: 'Depto 3D2B, 110 m², sector Escuela Militar / Las Condes. Precio publicado: 8.900 UF.',
    propertyPriceUF: 8900,
    comuna: 'Las Condes',
    difficulty: 'Intermedio',
    targetGoal: 'Conseguir una reunión presencial de 20 minutos en la propiedad para presentar el Análisis Comparativo de Mercado (ACM) sin debatir la comisión por teléfono.',
    initialStepId: 'step_intro',
    successBonusXP: 150,
    steps: {
      step_intro: {
        id: 'step_intro',
        ownerStatement: 'Aló, sí, dígame... Pero si es corredor de propiedades le aviso de inmediato que NO me interesa trabajar con intermediarios ni voy a pagar comisiones. Estoy vendiendo directo.',
        ownerMood: 'defensive',
        choices: [
          {
            id: 'c1_1',
            text: 'Buenas tardes Don Rodrigo. Comprendo perfectamente su posición. Lo llamo no para pedirle exclusividad por teléfono, sino porque tengo clientes calificados con pre-aprobación bancaria buscando exactamente en el cuadrante de Escuela Militar. ¿La propiedad sigue disponible para coordinar una visita?',
            response: 'Mmm... Sí, sigue disponible. Pero si trae un comprador, la comisión se la cobra a él, a mí no me descuenta ni un peso.',
            rapportScoreDelta: 25,
            feedback: 'Excelente. Validaste su objeción sin confrontar y pusiste sobre la mesa un beneficio tangible: compradores calificados con financiamiento verificado.',
            tacticUsed: 'Técnica del Puente y Validación de Objeción',
            nextStepId: 'step_buyer_prequal'
          },
          {
            id: 'c1_2',
            text: 'Don Rodrigo, es que usted no sabe que vender solo es muy peligroso legalmente y nosotros tenemos abogados y cobramos lo justo.',
            response: 'Mire joven, yo sé perfectamente lo que hago, no me venga a enseñar. Adiós.',
            rapportScoreDelta: -30,
            feedback: 'Error grave. Atacaste el ego del propietario y subestimaste su capacidad. Genera rechazo inmediato.',
            tacticUsed: 'Confrontación Directa (Mala Práctica)',
            nextStepId: 'CALL_FAILED'
          },
          {
            id: 'c1_3',
            text: 'Entiendo Don Rodrigo. ¿Y si le cobro solo el 1% en vez del 2% aceptaría que le lleve mi cartera de clientes?',
            response: 'No se trata del 1% o del 2%, no quiero corredores publicando mi casa en internet. Ya la tengo publicada yo.',
            rapportScoreDelta: -15,
            feedback: 'Mala práctica: Descontar tus honorarios por teléfono en los primeros 15 segundos devalúa tu profesionalismo y no resuelve la desconfianza de fondo.',
            tacticUsed: 'Remate de Honorarios Prematuro',
            nextStepId: 'step_value_doubt'
          }
        ]
      },
      step_buyer_prequal: {
        id: 'step_buyer_prequal',
        ownerStatement: 'Mire, si trae un cliente puede traerlo, pero no le firmo ningún papel ni orden de visita antes.',
        ownerMood: 'skeptical',
        choices: [
          {
            id: 'c2_1',
            text: 'Don Rodrigo, como profesional regulado y por protocolo de seguridad de su propio hogar, yo nunca ingreso a un desconocido a su departamento sin verificar previamente su identidad y pre-aprobación bancaria en mano. Para no hacerle perder el tiempo con curiosos, me gustaría pasar mañana 15 minutos a conocer la propiedad y verificar la orientación y bodegas. ¿Le acomoda más a las 11:00 o a las 16:30?',
            response: 'Tiene razón con lo de la seguridad, hoy en día entra cualquiera. Mañana a las 16:30 me viene bien.',
            rapportScoreDelta: 35,
            feedback: 'Magistral. Apelaste a la seguridad familiar y el filtro de compradores serios, y cerraste con la técnica de Cierre por Alternativa horaria.',
            tacticUsed: 'Cierre por Doble Alternativa y Blindaje de Seguridad',
            nextStepId: 'SUCCESS_CLOSE'
          },
          {
            id: 'c2_2',
            text: 'Bueno, si no me firma orden de visita no puedo ir. Es la ley del corretaje.',
            response: 'No existe ninguna ley que me obligue a firmarle nada a usted. No venga entonces.',
            rapportScoreDelta: -25,
            feedback: 'Inventar obligaciones legales inexistentes destruye la credibilidad. El mandato se negocia en persona, no discutiendo por teléfono.',
            tacticUsed: 'Argumentación Falaz',
            nextStepId: 'CALL_FAILED'
          },
          {
            id: 'c2_3',
            text: 'Está bien, le llevo a cualquiera que me pregunte por WhatsApp y vemos ahí.',
            response: 'No, no quiero turistas en mi casa. Si no sabe a quién trae, mejor no me llame.',
            rapportScoreDelta: -20,
            feedback: 'Mostrar desesperación y falta de filtro genera desconfianza sobre la calidad de tus clientes.',
            tacticUsed: 'Falta de Estándar Profesional',
            nextStepId: 'CALL_FAILED'
          }
        ]
      },
      step_value_doubt: {
        id: 'step_value_doubt',
        ownerStatement: '¿Qué hace un corredor que no pueda hacer yo con mi aviso en el portal?',
        ownerMood: 'skeptical',
        choices: [
          {
            id: 'c3_1',
            text: 'Una excelente pregunta Don Rodrigo. Un portal solo muestra un aviso; un corredor profesional audita la carpeta de títulos en el Conservador, filtra financieramente a los compradores para evitar caídas de promesas a los 60 días, gestiona tasaciones bancarias y defiende el precio sin desgaste emocional. Llevo un informe del valor real del m² en su misma cuadra. ¿Le parece que lo revise mañana a las 11:00 o a las 17:00?',
            response: 'Mmm, el tema del estudio de títulos y el banco es engorroso... Bueno, venga mañana a las 17:00 y muéstreme esos números.',
            rapportScoreDelta: 40,
            feedback: 'Respuesta perfecta. Demostraste que el valor del corredor está en la Due Diligence legal, la negociación y la certeza de cierre.',
            tacticUsed: 'Demostración de Valor Integral y Cierre de Cita',
            nextStepId: 'SUCCESS_CLOSE'
          },
          {
            id: 'c3_2',
            text: 'Nosotros invertimos millones en publicidad destacada que usted no puede pagar.',
            response: 'Yo tengo suficiente dinero para pagar lo que quiera joven, qué falta de respeto.',
            rapportScoreDelta: -30,
            feedback: 'Nunca asumas o cuestiones el poder adquisitivo del propietario.',
            tacticUsed: 'Ofensa Involuntaria',
            nextStepId: 'CALL_FAILED'
          }
        ]
      }
    }
  },
  {
    id: 'cc-herederos-desacuerdo',
    title: 'Sucesión Hereditaria: 3 Hermanos vendiendo casa de los padres en Ñuñoa',
    portalSource: 'Yapo.cl',
    ownerName: 'Marcela Contreras (Heredera Representante)',
    ownerProfile: 'Heredera que lidia con dos hermanos que no se ponen de acuerdo en el precio ni en los trámites de Posesión Efectiva.',
    propertySummary: 'Casa esquina 320 m² terreno, Barrio Italia / Ñuñoa. Valor estimado: 10.500 UF.',
    propertyPriceUF: 10500,
    comuna: 'Ñuñoa',
    difficulty: 'Avanzado',
    targetGoal: 'Posicionarte como el mediador técnico y legal para coordinar la Posesión Efectiva, el pago de Impuesto a las Herencias y el mandato conjunto de venta.',
    initialStepId: 'step_h1',
    successBonusXP: 200,
    steps: {
      step_h1: {
        id: 'step_h1',
        ownerStatement: 'Aló... mire la casa está en venta pero mis hermanos están pidiendo una locura de plata y la verdad ni siquiera tenemos inscrita la posesión efectiva en el Conservador.',
        ownerMood: 'curious',
        choices: [
          {
            id: 'h1_1',
            text: 'Estimada Marcela, buenas tardes. Es muy habitual lo que me comenta. En las sucesiones hereditarias, el 80% del éxito radica en tener la Posesión Efectiva con la Inscripción Especial de Herencia al día para no anular futuras promesas de compraventa. En nuestra corredora realizamos la auditoría de títulos gratuita para determinar el valor comercial exacto y la situación en el SII. ¿Podemos coordinar una reunión de 25 minutos con usted y sus hermanos esta semana?',
            response: 'Eso nos vendría increíble porque mi hermano menor cree que vale el doble y no entiende que hay que pagar impuestos al SII si no calculamos bien el costo tributario.',
            rapportScoreDelta: 30,
            feedback: 'Excelente enfoque. Te posicionaste como un asesor legal y tributario de confianza, no como un vendedor insistente.',
            tacticUsed: 'Asesoría Sucesoria y Diagnóstico Técnico',
            nextStepId: 'step_h2'
          },
          {
            id: 'h1_2',
            text: 'Si no tienen la posesión efectiva no pierda el tiempo publicando en Yapo porque ningún banco le va a dar crédito a nadie.',
            response: 'Bueno gracias por la mala onda, ya encontraremos a alguien que nos oriente mejor.',
            rapportScoreDelta: -25,
            feedback: 'Frío y descalificador. Perdiste una captación de alta plusvalía en Ñuñoa.',
            tacticUsed: 'Rechazo Despectivo',
            nextStepId: 'CALL_FAILED'
          }
        ]
      },
      step_h2: {
        id: 'step_h2',
        ownerStatement: 'Mi hermano dice que no va a firmar ninguna exclusividad con nadie porque tiene amigos corredores.',
        ownerMood: 'skeptical',
        choices: [
          {
            id: 'h2_1',
            text: 'Totalmente entendible. Lo que haremos en la reunión es presentarles una tasación por método residual y análisis de cabida según el Plan Regulador de Ñuñoa. Si todos los hermanos quedan conformes con la estrategia y la gestión legal, avanzamos. Si no, el informe queda de regalo para ustedes. ¿Les parece reunirnos este jueves a las 19:00 vía Zoom o presencial en la propiedad?',
            response: 'Por Zoom el jueves a las 19:00 está perfecto, así se conecta mi hermano que vive en Viña. Muchas gracias.',
            rapportScoreDelta: 35,
            feedback: 'Impecable. Ofreciste valor sin riesgo (informe de regalo), facilitaste la logística de los 3 herederos con Zoom y fijaste fecha y hora.',
            tacticUsed: 'Oferta Irresistible Sin Riesgo y Cierre Logístico',
            nextStepId: 'SUCCESS_CLOSE'
          }
        ]
      }
    }
  },
  {
    id: 'cc-inversionista-arriendo',
    title: 'Inversionista con 2 Deptos en Santiago Centro desocupados',
    portalSource: 'MercadoLibre',
    ownerName: 'Ignacio Valdés (Inversionista)',
    ownerProfile: 'Dueño de 2 departamentos tipo mariposa en Santiago Centro. Tuvo malos arrendatarios que le dejaron deudas de gastos comunes y teme volver a arrendar.',
    propertySummary: '2 Departamentos 2D2B, calle Santa Isabel, Santiago Centro. Canon esperado: $420.000 c/u.',
    propertyPriceUF: 2600,
    comuna: 'Santiago Centro',
    difficulty: 'Novato',
    targetGoal: 'Captar la administración de arriendos con filtro estricto Ley Devuélveme Mi Casa (Ley 21.461) y garantía de pago puntual.',
    initialStepId: 'step_inv_1',
    successBonusXP: 120,
    steps: {
      step_inv_1: {
        id: 'step_inv_1',
        ownerStatement: 'Hola, sí, los tengo en arriendo pero estoy cansado de arrendatarios que pagan cuando quieren o que se van debiendo la luz y los gastos comunes.',
        ownerMood: 'defensive',
        choices: [
          {
            id: 'inv_1',
            text: 'Don Ignacio, comprendo su frustración. Hoy la administración de arriendos cambió radicalmente con la Ley 21.461 (Devuélveme Mi Casa). En nuestra corredora aplicamos scoring financiero en tiempo real, exigimos codeudor solidario con avalúo y redactamos contratos con cláusula de allanamiento futuro y acta de entrega con inventario fotográfico notarial. ¿Le gustaría que le presente nuestro protocolo de blindaje hoy a las 18:00?',
            response: 'Oiga, eso del allanamiento futuro me interesa mucho. Cuénteme más, ¿a qué hora dijo?',
            rapportScoreDelta: 35,
            feedback: 'Excelente. Tocaste el punto de dolor exacto (morosidad) y ofreciste la solución legal de última generación en Chile.',
            tacticUsed: 'Solución a Dolor Específico (Ley 21.461)',
            nextStepId: 'SUCCESS_CLOSE'
          },
          {
            id: 'inv_2',
            text: 'Nosotros le cobramos el 50% de comisión del primer mes y 7% de administración mensual.',
            response: 'No me diga precios antes de decirme qué van a hacer para que no me estafen de nuevo.',
            rapportScoreDelta: -20,
            feedback: 'Hablar de precios antes de demostrar cómo vas a proteger su patrimonio genera rechazo.',
            tacticUsed: 'Precio Prematuro Sin Valor',
            nextStepId: 'CALL_FAILED'
          }
        ]
      }
    }
  }
];

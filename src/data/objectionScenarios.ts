import { ObjectionScenario } from '../types';

export const OBJECTION_SCENARIOS: ObjectionScenario[] = [
  {
    id: 'obj-comision-alta',
    title: 'Objeción 1: "El 2% de comisión es muy caro; otro corredor me cobra el 1%"',
    clientType: 'Propietario analítico y enfocado en costos (52 años)',
    difficulty: 'Intermedio',
    objectionText: 'Mire, don [Nombre], 2% más IVA en una casa de 200 millones son casi 5 millones de pesos. Me parece un exceso por publicar fotos en internet. Ayer vino otro corredor y me ofreció trabajarla al 1%. Si no me iguala el 1%, se la doy a él.',
    context: 'Reunión presencial de captación en la sala del inmueble tras revisar el recorrido inicial.',
    suggestedScript: 'Entiendo perfectamente su inquietud, Don Carlos. Cuidar su patrimonio es la prioridad. Sin embargo, le hago una pregunta sincera: si ese corredor no es capaz de defender el valor de su propio trabajo y rebaja su honorario a la mitad en 5 minutos, ¿cómo cree usted que defenderá el precio de su casa cuando un comprador le ofrezca 15 millones de pesos menos? El corredor que cobra el 1% no invierte en pauta pagada, ni en tour virtual ni en filtro de solvencia. Nosotros financiamos toda la campaña y un estudio de títulos preventivo, asegurándole no solo vender más rápido, sino obtener un precio neto mayor tras la negociación. ¿Preparamos el plan de lanzamiento?',
    keyTactics: [
      'Validar la preocupación del cliente sin ponerse a la defensiva.',
      'Cuestionar la habilidad negociadora del corredor que regala su trabajo ("Si no defiende su comisión, menos defenderá tu precio").',
      'Explicar el desglose de costos que asume la corredora profesional (marketing pagado, fotógrafo, filtros de seguridad).',
      'Enfocar en el "Neto Final en el Bolsillo" y no en el porcentaje de comisión.'
    ]
  },
  {
    id: 'obj-sin-exclusividad',
    title: 'Objeción 2: "No doy exclusividad; el que me traiga al comprador se gana la comisión"',
    clientType: 'Inversionista o dueño tradicional y desconfiado (45 años)',
    difficulty: 'Avanzado',
    objectionText: 'Yo nunca firmo contratos de exclusividad. Mientras más corredoras la tengan publicada, a más gente le llegará y más rápido se venderá. Tráigame a su cliente y si compra, yo le pago su 2% sin problema.',
    context: 'Llamada o primera entrevista comercial donde el dueño pretende entregar la propiedad a 6 corredores simultáneos.',
    suggestedScript: 'Don Manuel, comprendo que su objetivo es maximizar la visibilidad. Pero permítame mostrarle la realidad del mercado: cuando 5 corredores publican la misma casa sin exclusiva, ninguno invierte un solo peso en publicidad pagada ni en fotógrafo profesional por miedo a que otro se la gane. Además, la propiedad aparece duplicada con precios y fotos contradictorias, lo que en el mercado transmite que el dueño está desesperado por vender. Con nuestra exclusiva, nosotros centralizamos la comercialización, invertimos en marketing premium y nosotros mismos compartimos el 50% de nuestra comisión con todos los corredores de la plaza. Usted tiene un solo interlocutor responsable y la propiedad llega a toda la red inmobiliaria.',
    keyTactics: [
      'Desmitificar que "más corredores = más ventas" (en realidad genera canibalización y quema del inmueble).',
      'Explicar el modelo de Canje / Red Colaborativa (la exclusiva no aísla la propiedad, la difunde ordenadamente).',
      'Ofrecer la cláusula de cancelación por incumplimiento del plan de marketing de 30 días.'
    ]
  },
  {
    id: 'obj-trato-directo',
    title: 'Objeción 3: "Prefiero venderla yo mismo en los portales y ahorrarme la comisión"',
    clientType: 'Profesional joven que cree que vender es solo subir fotos a un portal (36 años)',
    difficulty: 'Principiante',
    objectionText: 'Hoy en día cualquier persona puede publicar en un portal inmobiliario o en redes sociales. Pongo un aviso de $10.000 pesos y me ahorro todo el corretaje.',
    context: 'Contacto en frío tras ver su aviso de "Trato Directo / Venta sin Corredor" con 3 semanas publicado.',
    suggestedScript: 'Es comprensible que lo intente, Roberto. Pero publicar es solo el 5% del proceso. El 95% restante es: 1) Filtrar quién entra a su casa para evitar curiosos y delincuentes, 2) Calificar que el interesado tenga pre-aprobación bancaria real y no solo ganas de comprar, 3) Redactar una promesa de compraventa con arras blindadas que no lo deje amarrado meses con un comprador insolvente, y 4) Tramitar el estudio de títulos con el banco. Un error en la promesa o en el Conservador le puede costar meses de gastos comunes y millones en multas. Permítanos asumir todo el desgaste legal y comercial.',
    keyTactics: [
      'Resaltar el factor de Seguridad Personal (no meter desconocidos a su hogar sin filtro de RUT/ingresos).',
      'Destacar la complejidad jurídica de la Promesa y Estudio de Títulos.',
      'El costo de oportunidad del tiempo personal del propietario.'
    ]
  },
  {
    id: 'obj-sobreprecio',
    title: 'Objeción 4: "Mi casa vale más porque le tengo cariño y el vecino vendió a ese precio"',
    clientType: 'Dueño apegado sentimentalmente a su hogar (60 años)',
    difficulty: 'Avanzado',
    objectionText: 'En esta casa crecieron mis hijos, le cambié el piso flotante y el vecino de la esquina me dijo que vendió la suya en 300 millones. La mía está mejor, así que no acepto menos de 320 millones.',
    context: 'Reunión de presentación del Informe ACM donde el precio de mercado real arroja 260 millones.',
    suggestedScript: 'Doña Teresa, se nota el amor y la dedicación que le ha puesto a este hogar, es una propiedad hermosa. Sin embargo, los tasadores de los bancos que financian al 85% de los compradores no evalúan el valor emocional, sino los metros cuadrados construidos y las transacciones escrituradas en el Conservador en los últimos meses. Si salimos a 320 millones, los compradores la compararán con casas del segmento superior y nuestra propiedad se convertirá en la mejor publicidad para que los vecinos vendan las de ellos. La ventana de oro de una propiedad son los primeros 21 días. ¿Le parece si salimos en el rango óptimo del mercado para generar ofertas competitivas de inmediato?',
    keyTactics: [
      'Empatizar con el apego emocional sin validar el sobreprecio financiero.',
      'Explicar el rol del tasador bancario (el banco nunca prestará sobre la tasación técnica).',
      'Mostrar el peligro de la propiedad "quemada" tras meses sin visitas.'
    ]
  }
];

import { CareerRank, DailyMission, CareerAchievement } from '../types';

export const CAREER_RANKS: CareerRank[] = [
  {
    id: 'novato',
    title: 'Novato en Captación',
    minXP: 0,
    badgeIcon: '🌱',
    color: 'slate',
    privileges: [
      'Acceso al Aula Virtual completa (7 Módulos)',
      'Generador básico de minutas de promesa',
      'Calculadora de Crédito Hipotecario'
    ]
  },
  {
    id: 'junior',
    title: 'Asesor Inmobiliario Junior',
    minXP: 250,
    badgeIcon: '⚡',
    color: 'blue',
    privileges: [
      'Simulador de Llamadas en Frío desbloqueado con retroalimentación experta',
      'Auditor de Títulos del CBR a 10 años',
      'Generador de Copys para Portales con IA'
    ]
  },
  {
    id: 'senior',
    title: 'Corredor Certificado Senior',
    minXP: 600,
    badgeIcon: '🏆',
    color: 'emerald',
    privileges: [
      'Presentador de ACM & Pitch de Exclusividad al 2%',
      'Simulador de Visitas Guiadas y Objeciones en Terreno',
      'Protocolos de Canje Inmobiliario 50/50'
    ]
  },
  {
    id: 'top_producer',
    title: 'Broker Top Producer',
    minXP: 1200,
    badgeIcon: '👑',
    color: 'amber',
    privileges: [
      'Simulador Financiero Avanzado con FOGAES y Gastos Operacionales',
      'Guía Urbana de Plusvalía y Normativa por Comunas',
      'Prioridad en Ranking y Speed Quiz Challenge'
    ]
  },
  {
    id: 'broker_owner',
    title: 'Director de Franquicia Inmobiliaria',
    minXP: 2000,
    badgeIcon: '💎',
    color: 'purple',
    privileges: [
      'Insignia Dorada de Master Broker en Diploma Certificado',
      'Acceso a todas las herramientas ilimitadas de gestión de carpetas',
      'Estatus de Mentor Inmobiliario Honorífico'
    ]
  }
];

export const INITIAL_DAILY_MISSIONS: DailyMission[] = [
  {
    id: 'm-coldcall-1',
    title: 'Supera 1 Llamada en Frío a Dueño Directo',
    description: 'Consigue una reunión de captación en el Cold Calling Gym respondiendo asertivamente a la objeción del 2%.',
    category: 'prospeccion',
    xpReward: 100,
    targetTab: 'coldcalling',
    actionRequirement: 'Alcanzar estado EXITOSO en cualquier escenario de llamada.',
    completed: false
  },
  {
    id: 'm-showing-1',
    title: 'Conduce una Visita Guiada de Alto Impacto',
    description: 'Completa un recorrido por las 5 zonas de la propiedad aplicando preguntas de amarre en el Showings Trainer.',
    category: 'comercial',
    xpReward: 100,
    targetTab: 'showings',
    actionRequirement: 'Superar la visita con interés del comprador superior a 80 pts.',
    completed: false
  },
  {
    id: 'm-mortgage-1',
    title: 'Simula un Crédito Hipotecario con Gastos Operacionales',
    description: 'Evalúa la cuota mensual y el pie de un comprador calculando el Impuesto de Timbres y Estampillas DFL-2 en el Mortgage Studio.',
    category: 'financiero',
    xpReward: 80,
    targetTab: 'mortgage',
    actionRequirement: 'Realizar una simulación con cálculo de carga RCI.',
    completed: false
  },
  {
    id: 'm-pitch-1',
    title: 'Prepara un Pitch de Exclusividad al 2%',
    description: 'Genera el informe de ACM y revisa la Curva de Quema Inmobiliaria en el Listing Pitch Deck.',
    category: 'comercial',
    xpReward: 90,
    targetTab: 'pitchdeck',
    actionRequirement: 'Explorar las 5 diapositivas del Pitch Deck.',
    completed: false
  },
  {
    id: 'm-legal-1',
    title: 'Audita una Carpeta de Títulos en el Centro Legal',
    description: 'Verifica los gravámenes, hipotecas y declaración de Bien Familiar de una propiedad.',
    category: 'legal',
    xpReward: 70,
    targetTab: 'legal',
    actionRequirement: 'Revisar checklist de Due Diligence.',
    completed: false
  },
  {
    id: 'm-titleaudit-1',
    title: 'Auditoría Registral de 10 Años en el CBR',
    description: 'Detecta gravámenes, medidas precautorias o vicios del Art. 688 CC en el Laboratorio de Títulos.',
    category: 'legal',
    xpReward: 120,
    targetTab: 'titleaudit',
    actionRequirement: 'Emitir un informe de viabilidad registral calificado.',
    completed: false
  },
  {
    id: 'm-contracts-1',
    title: 'Genera una Promesa con Salida Bancaria o Arriendo Ley 21.461',
    description: 'Crea un borrador notarial blindado con cláusulas de protección en el Generador de Contratos.',
    category: 'legal',
    xpReward: 100,
    targetTab: 'contracts',
    actionRequirement: 'Generar y copiar un contrato blindado.',
    completed: false
  },
  {
    id: 'm-crm-1',
    title: 'Gestiona tu Cartera en el CRM de Captaciones',
    description: 'Agrega una propiedad y avanza su estado en el pipeline de 7 fases hasta el cierre.',
    category: 'comercial',
    xpReward: 90,
    targetTab: 'crmpipeline',
    actionRequirement: 'Avanzar una tarjeta de propiedad en el embudo.',
    completed: false
  },
  {
    id: 'm-rentals-1',
    title: 'Scoring de Arrendatarios y Red de Canje 50/50',
    description: 'Califica la solvencia con la regla 3x y Dicom 360, o genera un acuerdo de Canje MLS.',
    category: 'financiero',
    xpReward: 80,
    targetTab: 'rentalsmls',
    actionRequirement: 'Evaluar scoring o generar acuerdo de co-broking.',
    completed: false
  },
  {
    id: 'm-tax-1',
    title: 'Dictamen de Ganancia de Capital (8.000 UF SII)',
    description: 'Calcula la franquicia vitalicia del Art. 17 N° 8 LIR y los ahorros fiscales DFL-2.',
    category: 'financiero',
    xpReward: 95,
    targetTab: 'taxhub',
    actionRequirement: 'Generar y copiar un Dictamen Tributario Inmobiliario.',
    completed: false
  },
  {
    id: 'm-invest-1',
    title: 'Evaluación de Cap Rate & Cesión de Promesas',
    description: 'Calcula el Cap Rate Neto (NOI) y estructura una cesión de promesa con spread de ganancia.',
    category: 'financiero',
    xpReward: 100,
    targetTab: 'investment',
    actionRequirement: 'Calcular métricas de inversión o flujos de cesión.',
    completed: false
  },
  {
    id: 'm-cip-1',
    title: 'Estudio de Cabida Inmobiliaria & CIP',
    description: 'Calcula m² vendibles, densidad e Incidencia de Suelo para negociar un terreno con inmobiliarias.',
    category: 'comercial',
    xpReward: 110,
    targetTab: 'urbancip',
    actionRequirement: 'Generar y copiar un Estudio de Cabida CIP.',
    completed: false
  },
  {
    id: 'm-auctions-1',
    title: 'Protocolo de Remates Judiciales & Purga de Hipotecas',
    description: 'Domina los requisitos del Vale Vista del 10%, Art. 2428 CC y cesión de derechos hereditarios.',
    category: 'legal',
    xpReward: 105,
    targetTab: 'auctions',
    actionRequirement: 'Consultar y exportar el Protocolo Procesal de Remates.',
    completed: false
  },
  {
    id: 'm-finaldegree-1',
    title: 'Graduación: Simulación de Grado Inmobiliario',
    description: 'Supera las 5 estaciones del Caso Las Tranqueras con 80+ puntos y obtén tu Diploma Oficial.',
    category: 'certificacion',
    xpReward: 250,
    targetTab: 'finaldegree',
    actionRequirement: 'Aprobar el Examen de Grado y emitir diploma digital.',
    completed: false
  }
];

export const CAREER_ACHIEVEMENTS: CareerAchievement[] = [
  {
    id: 'ach-first-call',
    title: 'Vencedor del Teléfono',
    description: 'Completaste tu primera llamada en frío con éxito en el Cold Calling Gym.',
    category: 'Prospección',
    unlocked: true,
    unlockedAt: 'Iniciado',
    iconName: 'PhoneCall'
  },
  {
    id: 'ach-cbr-master',
    title: 'Auditor de Títulos Implacable',
    description: 'Identificaste vicios ocultos y revisaste la cadena decenal de dominio en el CBR.',
    category: 'Legal',
    unlocked: false,
    iconName: 'Scale'
  },
  {
    id: 'ach-exclusive-king',
    title: 'Rey de la Exclusividad al 2%',
    description: 'Dominaste el Pitch Deck y justificaste tus honorarios profesionales sin bajar tu comisión.',
    category: 'Comercial',
    unlocked: false,
    iconName: 'Award'
  },
  {
    id: 'ach-mortgage-broker',
    title: 'Broker Hipotecario Experto',
    description: 'Estructuraste financiamientos con DFL-2, FOGAES y análisis de carga RCI bancaria.',
    category: 'Financiero',
    unlocked: false,
    iconName: 'Calculator'
  },
  {
    id: 'ach-showing-pro',
    title: 'Anfitrión de Visitas Maestro',
    description: 'Realizaste un recorrido guiado perfecto respondiendo objeciones espaciales y de gastos comunes.',
    category: 'Comercial',
    unlocked: false,
    iconName: 'Key'
  },
  {
    id: 'ach-certified-broker',
    title: 'Graduado con Diploma Oficial',
    description: 'Aprobaste el examen final de certificación con más del 75% de puntaje.',
    category: 'Certificación',
    unlocked: false,
    iconName: 'GraduationCap'
  }
];

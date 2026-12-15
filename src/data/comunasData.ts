import { ComunaProfile } from '../types';

export const COMUNAS_CHILE_DATA: ComunaProfile[] = [
  {
    id: 'las-condes',
    name: 'Las Condes',
    region: 'Región Metropolitana',
    zoneType: 'Santiago Oriente',
    avgPricePerM2UF: 84.5,
    avgCapRateGross: 4.8,
    rentalDemandIndex: 'Muy Alta',
    appreciationTrend5Yr: '+4.2% Anual real UF',
    topTypology: '2D2B y 3D2B (70 - 120 m²)',
    urbanPlanHighlights: [
      'PRC con restricciones de altura en barrios residenciales (baja densidad)',
      'Ejes de alta densidad y oficinas sobre Av. Apoquindo y Av. Las Condes',
      'Exigencia estricta de mitigaciones viales (IMIV) y estacionamientos subterráneos'
    ],
    metroConnections: ['Línea 1 (Manquehue, Hernando de Magallanes, Los Dominicos)', 'Futura Línea 7 (Estoril, Cantagallo)'],
    idealInvestorProfile: 'Preservación de capital patrimonial, vacancia casi nula y arrendatarios de alto perfil socioeconómico.',
    keyRisks: ['Ticket de entrada elevado (desde 4.500 UF en 1D1B)', 'Cap Rate moderado comparado con comunas emergentes']
  },
  {
    id: 'vitacura',
    name: 'Vitacura',
    region: 'Región Metropolitana',
    zoneType: 'Santiago Oriente',
    avgPricePerM2UF: 98.2,
    avgCapRateGross: 4.4,
    rentalDemandIndex: 'Muy Alta',
    appreciationTrend5Yr: '+4.9% Anual real UF',
    topTypology: '3D3B y 4D4B Luxury (120 - 240 m²)',
    urbanPlanHighlights: [
      'Zona de mayor valor por m² residencial de Chile (Jardín del Este, Lo Curro, Santa María de Manquehue)',
      'PRC muy riguroso con alturas bajas y exigencia de amplias áreas verdes',
      'Futura plusvalía masiva por llegada de la Línea 7 del Metro (Av. Vitacura / Alonso de Córdova)'
    ],
    metroConnections: ['Futura Línea 7 de Metro (Alonso de Córdova, Gerónimo de Alderete, Padre Hurtado)'],
    idealInvestorProfile: 'Inversionistas High Net Worth (HNW) orientados a ultra-plusvalía, patrimonio familiar y arriendo diplomático / corporativo.',
    keyRisks: ['Barrera de entrada muy alta (ticket promedio sobre 10.000 UF)', 'Ciclo de venta más pausado']
  },
  {
    id: 'lo-barnechea',
    name: 'Lo Barnechea / La Dehesa',
    region: 'Región Metropolitana',
    zoneType: 'Santiago Oriente',
    avgPricePerM2UF: 92.0,
    avgCapRateGross: 4.6,
    rentalDemandIndex: 'Alta',
    appreciationTrend5Yr: '+4.4% Anual real UF',
    topTypology: 'Casas en condominio y Townhouses (160 - 320 m²)',
    urbanPlanHighlights: [
      'Demanda familiar de alto estándar cerca de colegios internacionales (Nido de Águilas, Craighouse, Everest)',
      'Subdivisión predial y normativas ambientales en faldeos cordilleranos y El Arrayán',
      'Desarrollo comercial de alto nivel en Av. El Rodeo y La Dehesa'
    ],
    metroConnections: ['Conexión por autopistas Costanera Norte y Costanera Sur'],
    idealInvestorProfile: 'Familias consolidadas y fondos de renta residencial en condominios cerrados con alta seguridad.',
    keyRisks: ['Dependencia absoluta de transporte privado y congestión en nudo San Enrique']
  },
  {
    id: 'providencia',
    name: 'Providencia',
    region: 'Región Metropolitana',
    zoneType: 'Santiago Oriente',
    avgPricePerM2UF: 86.2,
    avgCapRateGross: 5.1,
    rentalDemandIndex: 'Muy Alta',
    appreciationTrend5Yr: '+4.5% Anual real UF',
    topTypology: '1D1B y 2D2B tipo mariposa (45 - 75 m²)',
    urbanPlanHighlights: [
      'PRC altamente protegido con congelamiento de alturas en barrios patrimoniales (Pedro de Valdivia Norte, Pocuro)',
      'Escasa oferta de suelo nuevo para proyectos inmobiliarios (impulsa precio de reventa)',
      'Excelente vida de barrio, ciclovías y áreas verdes consolidadas'
    ],
    metroConnections: ['Línea 1 (Tobalaba a Baquedano)', 'Línea 6 (Los Leones, Inés de Suárez)'],
    idealInvestorProfile: 'Inversionistas que buscan liquidez inmediata de arriendo, jóvenes profesionales y alta plusvalía por escasez de suelo.',
    keyRisks: ['Edificios antiguos requieren mayor fondo de reserva para mantenciones de ascensores y calderas']
  },
  {
    id: 'nunoa',
    name: 'Ñuñoa',
    region: 'Región Metropolitana',
    zoneType: 'Santiago Oriente',
    avgPricePerM2UF: 75.8,
    avgCapRateGross: 5.4,
    rentalDemandIndex: 'Muy Alta',
    appreciationTrend5Yr: '+4.8% Anual real UF',
    topTypology: '1D1B y 2D2B (40 - 68 m²)',
    urbanPlanHighlights: [
      'Modificación 18 del PRC limitó alturas a 5 y 8 pisos en gran parte de la comuna',
      'Alta plusvalía impulsada por la doble combinación de Metro Línea 3 y Línea 6',
      'Polo gastronómico consolidado en Barrio Italia y Plaza Ñuñoa'
    ],
    metroConnections: ['Línea 3 (Chile España, Monseñor Eyzaguirre, Ñuñoa)', 'Línea 6 (Estadio Nacional, Ñuñoa)'],
    idealInvestorProfile: 'Inversión equilibrada entre rentabilidad por arriendo y plusvalía constante a 5-10 años.',
    keyRisks: ['Sobreoferta puntual en ejes como Av. Irarrázaval en tipologías compactas']
  },
  {
    id: 'la-reina',
    name: 'La Reina',
    region: 'Región Metropolitana',
    zoneType: 'Santiago Oriente',
    avgPricePerM2UF: 81.0,
    avgCapRateGross: 4.9,
    rentalDemandIndex: 'Alta',
    appreciationTrend5Yr: '+4.1% Anual real UF',
    topTypology: 'Casas unifamiliares y edificios boutique de 4 pisos',
    urbanPlanHighlights: [
      'Comuna parque con bajísima densidad y defensa vecinal de alturas bajas',
      'Ejes de renovación urbana en Plaza Egaña y Av. Ossa',
      'Excelente oferta educacional y de salud en sector oriente'
    ],
    metroConnections: ['Línea 4 (Plaza Egaña, Simón Bolívar, Príncipe de Gales, Fernando Castillo Velasco)', 'Línea 3 (Plaza Egaña)'],
    idealInvestorProfile: 'Compradores finales que buscan tranquilidad residencial y plusvalía sólida cerca del metro.',
    keyRisks: ['Escaso suelo para nuevos proyectos de inversión masiva']
  },
  {
    id: 'santiago-centro',
    name: 'Santiago Centro',
    region: 'Región Metropolitana',
    zoneType: 'Santiago Centro-Sur',
    avgPricePerM2UF: 58.4,
    avgCapRateGross: 6.2,
    rentalDemandIndex: 'Alta',
    appreciationTrend5Yr: '+2.5% Anual real UF',
    topTypology: 'Studio y 1D1B (28 - 42 m²)',
    urbanPlanHighlights: [
      'Congelamiento de mega-torres habitacionales por modificaciones al PRC',
      'Ejes con alta conectividad de transporte público y cercanía a universidades y centros de trabajo',
      'Mercado dominado por arriendo residencial de alta rotación'
    ],
    metroConnections: ['Línea 1, Línea 2, Línea 3 y Línea 5 (Red neurálgica central)'],
    idealInvestorProfile: 'Inversionistas que priorizan alto flujo de caja mensual (Cash Flow) y tickets de entrada accesibles (desde 2.000 UF).',
    keyRisks: ['Mayor riesgo de morosidad si no se aplica scoring estricto (Ley 21.461)', 'Mayor rotación de arrendatarios']
  },
  {
    id: 'san-miguel',
    name: 'San Miguel',
    region: 'Región Metropolitana',
    zoneType: 'Santiago Centro-Sur',
    avgPricePerM2UF: 56.2,
    avgCapRateGross: 6.0,
    rentalDemandIndex: 'Muy Alta',
    appreciationTrend5Yr: '+4.6% Anual real UF',
    topTypology: '2D1B y 2D2B (48 - 62 m²)',
    urbanPlanHighlights: [
      'Polo de desarrollo en El Llano Subercaseaux con áreas verdes y servicios de primer nivel',
      'PRC actualizado limitando alturas en barrios interiores',
      'Comuna de alta preferencia para familias jóvenes que salen de Santiago Centro'
    ],
    metroConnections: ['Línea 2 (El Llano, San Miguel, Lo Vial, Departamental)'],
    idealInvestorProfile: 'Inversionistas residenciales que buscan estabilidad de arriendo familiar con contratos a largo plazo (2+ años).',
    keyRisks: ['Congestión vehicular en Gran Avenida en horas punta']
  },
  {
    id: 'la-florida',
    name: 'La Florida',
    region: 'Región Metropolitana',
    zoneType: 'Santiago Centro-Sur',
    avgPricePerM2UF: 53.5,
    avgCapRateGross: 6.3,
    rentalDemandIndex: 'Muy Alta',
    appreciationTrend5Yr: '+4.7% Anual real UF',
    topTypology: '1D1B y 2D2B (38 - 58 m²)',
    urbanPlanHighlights: [
      'Epicentro comercial y habitacional del suroriente con gran polo en Metro Bellavista y Mall Plaza Vespucio',
      'Futura Línea 8 y Línea 9 de Metro potenciarán ejes como Av. La Florida y Santa Raquel',
      'Excelente rentabilidad para inversionistas pequeños y medianos'
    ],
    metroConnections: ['Línea 4 (Vicente Valdés a Trinidad)', 'Línea 5 (Bellavista de La Florida)', 'Futura Línea 8'],
    idealInvestorProfile: 'Inversionistas que buscan el mejor equilibrio entre dividendo pagado con arriendo (Cash-Flow neutro o positivo) y demanda masiva.',
    keyRisks: ['Segmentación marcada entre zona poniente y precordillera (Walker Martínez / Alto Macul)']
  },
  {
    id: 'estacion-central',
    name: 'Estación Central',
    region: 'Región Metropolitana',
    zoneType: 'Santiago Centro-Sur',
    avgPricePerM2UF: 49.0,
    avgCapRateGross: 6.8,
    rentalDemandIndex: 'Media',
    appreciationTrend5Yr: '+1.8% Anual real UF',
    topTypology: 'Studio y 1D1B compactos (24 - 36 m²)',
    urbanPlanHighlights: [
      'PRC nuevo congeló definitivamente la construcción de mega-edificios hiperdensos',
      'Incentivo comunal para reconversión de paños industriales en ejes Alameda y General Velásquez',
      'Muy alta concentración de arriendo para migrantes y trabajadores del centro'
    ],
    metroConnections: ['Línea 1 (Estación Central, San Alberto Hurtado, Ecuador, Las Rejas)'],
    idealInvestorProfile: 'Inversionistas enfocados 100% en rendimiento bruto mensual (Yield) con gestión profesional de cobranza.',
    keyRisks: ['Alta morosidad potencial, deterioro de convivencia en mega-comunidades y mayor gasto en administración']
  },
  {
    id: 'macul',
    name: 'Macul',
    region: 'Región Metropolitana',
    zoneType: 'Santiago Centro-Sur',
    avgPricePerM2UF: 59.8,
    avgCapRateGross: 5.8,
    rentalDemandIndex: 'Muy Alta',
    appreciationTrend5Yr: '+5.0% Anual real UF',
    topTypology: '1D1B y 2D2B (42 - 64 m²)',
    urbanPlanHighlights: [
      'Polo universitario y de salud de alta demanda (Campus San Joaquín UC, Hospital Dr. Luis Tisné)',
      'Desarrollo de proyectos residenciales modernos sobre Av. Macul y Av. Marathon',
      'Fuerte plusvalía anticipada por la futura Línea 8 de Metro por Av. Macul'
    ],
    metroConnections: ['Línea 5 (Pedrero, San Joaquín, Camino Agrícola)', 'Futura Línea 8 (Eje Av. Macul)'],
    idealInvestorProfile: 'Inversionistas que buscan capturar el efecto plusvalía de la futura Línea 8 con arriendos universitarios y profesionales.',
    keyRisks: ['Obras de construcción y desvíos durante la ejecución de la nueva línea de metro']
  },
  {
    id: 'chicureo-colina',
    name: 'Colina / Chicureo',
    region: 'Región Metropolitana',
    zoneType: 'Santiago Norte & Periferia',
    avgPricePerM2UF: 64.0,
    avgCapRateGross: 5.3,
    rentalDemandIndex: 'Alta',
    appreciationTrend5Yr: '+5.5% Anual real UF',
    topTypology: 'Casas en condominio cerrado y sitios urbanizados (140 - 380 m²)',
    urbanPlanHighlights: [
      'Zonas ZEU (Zonas de Extensión Urbana) y macro-condominios con lagunas navegables y campos de golf (Piedra Roja, Chamisero)',
      'Fuerte consolidación de servicios: clínicas (Alemana, Las Condes), colegios de élite y strip centers',
      'Demanda familiar de alta gama que busca seguridad y espacio al aire libre'
    ],
    metroConnections: ['Acceso por Autopista Nororiente, Autopista Los Libertadores y Pie de Monte Juan Pablo II'],
    idealInvestorProfile: 'Compradores finales ABC1/C1a y fondos de inversión en desarrollo y loteo de terrenos.',
    keyRisks: ['Costo mensual de peajes de autopistas urbanas y gastos comunes de macro-condominios']
  },
  {
    id: 'vina-del-mar',
    name: 'Viña del Mar / Reñaca',
    region: 'Región de Valparaíso',
    zoneType: 'Regiones - Costa',
    avgPricePerM2UF: 68.0,
    avgCapRateGross: 5.6,
    rentalDemandIndex: 'Alta',
    appreciationTrend5Yr: '+3.9% Anual real UF',
    topTypology: '2D2B con vista al mar y estacionamiento',
    urbanPlanHighlights: [
      'Demanda mixta: arriendo de marzo a diciembre a universitarios/profesionales y arriendo diario en verano',
      'Zonas de alta plusvalía en borde costero y Reñaca / Jardín del Mar',
      'Normativa estricta en zonas de ladera y dunas'
    ],
    metroConnections: ['Tren Limache-Puerto (Metro Valparaíso - Estaciones Miramar, Viña, Hospital)'],
    idealInvestorProfile: 'Segunda vivienda vacacional que se autofinancia con arriendos temporales o arriendo anual estable.',
    keyRisks: ['Estacionalidad en meses de invierno si se enfoca exclusivamente en arriendo turístico']
  },
  {
    id: 'concon',
    name: 'Concón (Costa & Bosque)',
    region: 'Región de Valparaíso',
    zoneType: 'Regiones - Costa',
    avgPricePerM2UF: 73.5,
    avgCapRateGross: 5.5,
    rentalDemandIndex: 'Alta',
    appreciationTrend5Yr: '+4.8% Anual real UF',
    topTypology: '2D2B y 3D2B con terraza panorámica (Costa de Montemar)',
    urbanPlanHighlights: [
      'Costa de Montemar y Bosques de Montemar: el polo residencial de mayor crecimiento del Gran Valparaíso',
      'Polo gastronómico consolidado y apertura comercial con clínicas y colegios de élite',
      'Regulación estricta del campo dunar y protecciones ambientales'
    ],
    metroConnections: ['Conexión por Camino Costero y Camino Internacional / Ruta 64'],
    idealInvestorProfile: 'Familias profesionales que migran de Santiago a la costa y renta vacacional Airbnb de alta gama.',
    keyRisks: ['Protección de áreas dunares limita nuevos permisos de edificación']
  },
  {
    id: 'la-serena-coquimbo',
    name: 'La Serena / Coquimbo',
    region: 'Región de Coquimbo',
    zoneType: 'Regiones - Costa',
    avgPricePerM2UF: 51.2,
    avgCapRateGross: 6.1,
    rentalDemandIndex: 'Alta',
    appreciationTrend5Yr: '+4.2% Anual real UF',
    topTypology: '2D1B y 2D2B en Av. del Mar y sector San Joaquín',
    urbanPlanHighlights: [
      'Doble mercado: turístico en borde costero (Av. del Mar / Costanera Coquimbo) y residencial consolidado en Cuatro Esquinas y El Milagro',
      'Hub minero y universitario del norte chico con arriendos corporativos estables',
      'Alta calidad de vida con clima privilegiado todo el año'
    ],
    metroConnections: ['Conexión por Ruta 5 Norte y Aeropuerto La Florida'],
    idealInvestorProfile: 'Inversionistas que buscan renta mixta (verano turístico + marzo a diciembre a ejecutivos de la minería/universitarios).',
    keyRisks: ['Tiempos de traslado entre Coquimbo y La Serena en hora punta por Ruta 5']
  },
  {
    id: 'concepcion',
    name: 'Concepción / San Pedro de la Paz',
    region: 'Región del Biobío',
    zoneType: 'Regiones - Sur',
    avgPricePerM2UF: 54.0,
    avgCapRateGross: 6.4,
    rentalDemandIndex: 'Muy Alta',
    appreciationTrend5Yr: '+4.3% Anual real UF',
    topTypology: '1D1B y 2D1B cerca de Barrio Universitario',
    urbanPlanHighlights: [
      'Gran polo universitario del sur de Chile (UdeC, UDD, USS)',
      'Demanda constante de arriendo estudiantil y médico/hospitalario',
      'Crecimiento inmobiliario hacia San Pedro de la Paz (Andalué) y Chiguayante'
    ],
    metroConnections: ['Biotrén (Línea 1 y Línea 2)'],
    idealInvestorProfile: 'Inversionistas que buscan maximizar rentabilidad bruta en arriendo universitario con vacancia cercana a cero en marzo-diciembre.',
    keyRisks: ['Cuellos de botella en puentes sobre el Río Biobío en horas punta']
  },
  {
    id: 'temuco-villarrica-pucon',
    name: 'Temuco / Villarrica / Pucón',
    region: 'Región de La Araucanía',
    zoneType: 'Regiones - Sur',
    avgPricePerM2UF: 58.5,
    avgCapRateGross: 5.9,
    rentalDemandIndex: 'Alta',
    appreciationTrend5Yr: '+5.4% Anual real UF',
    topTypology: 'Deptos 1D/2D en Temuco Centro / Casas vacacionales en Villarrica-Pucón',
    urbanPlanHighlights: [
      'Temuco: Capital regional con enorme demanda médica y universitaria (UFRO, UCT)',
      'Eje Lacustre (Villarrica-Pucón): epicentro del turismo de aventura y segunda vivienda del sur',
      'Normativas de descontaminación atmosférica (PDA) y exigencias térmicas en construcciones'
    ],
    metroConnections: ['Tren Temuco-Victoria y Aeropuerto La Araucanía (Freire)'],
    idealInvestorProfile: 'Renta vacacional turística de alto valor en verano/invierno en la zona lacustre y renta universitaria segura en Temuco.',
    keyRisks: ['Planes de evacuación volcánica en Pucón y restricción de leña por planes ambientales']
  },
  {
    id: 'puerto-varas',
    name: 'Puerto Varas / Llanquihue',
    region: 'Región de Los Lagos',
    zoneType: 'Regiones - Sur',
    avgPricePerM2UF: 72.5,
    avgCapRateGross: 5.2,
    rentalDemandIndex: 'Muy Alta',
    appreciationTrend5Yr: '+6.1% Anual real UF',
    topTypology: 'Casas en parcelas de agrado (5.000 m²) y departamentos céntricos',
    urbanPlanHighlights: [
      'Fuerte migración de familias profesionales desde Santiago (teletrabajo y calidad de vida)',
      'Regulación SAG y Minagri sobre loteos de 5.000 m² (Decreto Ley 3.516)',
      'Escasez de viviendas en arriendo anual y alta valorización de suelo con vista a volcanes y lago'
    ],
    metroConnections: ['Conexión vial Ruta 5 Sur y Aeropuerto El Tepual (Puerto Montt)'],
    idealInvestorProfile: 'Inversionistas patrimoniales y compradores finales que buscan alta plusvalía y calidad de vida superior.',
    keyRisks: ['Regulaciones ambientales sobre pozos de agua y tratamiento de aguas servidas en parcelaciones']
  },
  {
    id: 'antofagasta',
    name: 'Antofagasta (Capital Minera)',
    region: 'Región de Antofagasta',
    zoneType: 'Regiones - Norte',
    avgPricePerM2UF: 62.8,
    avgCapRateGross: 6.7,
    rentalDemandIndex: 'Muy Alta',
    appreciationTrend5Yr: '+4.0% Anual real UF',
    topTypology: '2D2B amoblados con estacionamiento (Sector Sur / Parque Brasil)',
    urbanPlanHighlights: [
      'Ingresos per cápita más altos del país impulsados por la gran minería del cobre y litio',
      'Altísima demanda de arriendos corporativos para ejecutivos e ingenieros en turnos 7x7 o 4x3',
      'Escasez crítica de suelo plano entre la cordillera de la Costa y el mar (impulsa precios)'
    ],
    metroConnections: ['Conexión por Costanera de Antofagasta y Aeropuerto Andrés Sabella'],
    idealInvestorProfile: 'Inversionistas enfocados en arriendo amoblado corporativo a empresas mineras y proveedores con excelentes cánones en UF.',
    keyRisks: ['Mercado sensible a los ciclos internacionales del precio del cobre']
  }
];

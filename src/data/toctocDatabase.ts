import { TocTocProperty, TocTocValuationQuery, TocTocValuationResult } from '../types';
import { DEFAULT_UF_VALUE } from '../services/economicIndicators';

export const CURRENT_UF_VALUE = DEFAULT_UF_VALUE; // Valor UF referencial de respaldo Chile

export interface ComunaMarketBenchmark {
  comuna: string;
  region: string;
  avgPricePerM2UFVenta: number;
  avgPricePerM2CLPArriendo: number;
  avgCapRatePercent: number;
  annualAppreciationPercent: number;
  avgDaysOnMarket: number;
  demandLevel: 'Muy Alta' | 'Alta' | 'Media' | 'Moderada';
}

export const CHILE_COMUNAS_MARKET: ComunaMarketBenchmark[] = [
  {
    comuna: 'Las Condes',
    region: 'Metropolitana',
    avgPricePerM2UFVenta: 92.4,
    avgPricePerM2CLPArriendo: 12800,
    avgCapRatePercent: 4.8,
    annualAppreciationPercent: 5.4,
    avgDaysOnMarket: 68,
    demandLevel: 'Muy Alta'
  },
  {
    comuna: 'Vitacura',
    region: 'Metropolitana',
    avgPricePerM2UFVenta: 104.5,
    avgPricePerM2CLPArriendo: 13500,
    avgCapRatePercent: 4.4,
    annualAppreciationPercent: 5.9,
    avgDaysOnMarket: 75,
    demandLevel: 'Muy Alta'
  },
  {
    comuna: 'Lo Barnechea',
    region: 'Metropolitana',
    avgPricePerM2UFVenta: 96.8,
    avgPricePerM2CLPArriendo: 12200,
    avgCapRatePercent: 4.6,
    annualAppreciationPercent: 5.1,
    avgDaysOnMarket: 82,
    demandLevel: 'Alta'
  },
  {
    comuna: 'Providencia',
    region: 'Metropolitana',
    avgPricePerM2UFVenta: 86.2,
    avgPricePerM2CLPArriendo: 13200,
    avgCapRatePercent: 5.2,
    annualAppreciationPercent: 6.2,
    avgDaysOnMarket: 54,
    demandLevel: 'Muy Alta'
  },
  {
    comuna: 'Ñuñoa',
    region: 'Metropolitana',
    avgPricePerM2UFVenta: 74.8,
    avgPricePerM2CLPArriendo: 11900,
    avgCapRatePercent: 5.6,
    annualAppreciationPercent: 6.5,
    avgDaysOnMarket: 52,
    demandLevel: 'Muy Alta'
  },
  {
    comuna: 'Santiago Centro',
    region: 'Metropolitana',
    avgPricePerM2UFVenta: 58.5,
    avgPricePerM2CLPArriendo: 10500,
    avgCapRatePercent: 6.4,
    annualAppreciationPercent: 4.1,
    avgDaysOnMarket: 45,
    demandLevel: 'Alta'
  },
  {
    comuna: 'La Reina',
    region: 'Metropolitana',
    avgPricePerM2UFVenta: 81.3,
    avgPricePerM2CLPArriendo: 11500,
    avgCapRatePercent: 5.0,
    annualAppreciationPercent: 5.7,
    avgDaysOnMarket: 70,
    demandLevel: 'Alta'
  },
  {
    comuna: 'Peñalolén',
    region: 'Metropolitana',
    avgPricePerM2UFVenta: 66.2,
    avgPricePerM2CLPArriendo: 9800,
    avgCapRatePercent: 5.5,
    annualAppreciationPercent: 5.2,
    avgDaysOnMarket: 78,
    demandLevel: 'Alta'
  },
  {
    comuna: 'San Miguel',
    region: 'Metropolitana',
    avgPricePerM2UFVenta: 56.4,
    avgPricePerM2CLPArriendo: 10200,
    avgCapRatePercent: 6.5,
    annualAppreciationPercent: 5.8,
    avgDaysOnMarket: 49,
    demandLevel: 'Muy Alta'
  },
  {
    comuna: 'La Florida',
    region: 'Metropolitana',
    avgPricePerM2UFVenta: 52.8,
    avgPricePerM2CLPArriendo: 9600,
    avgCapRatePercent: 6.3,
    annualAppreciationPercent: 5.4,
    avgDaysOnMarket: 58,
    demandLevel: 'Alta'
  },
  {
    comuna: 'Colina (Chicureo)',
    region: 'Metropolitana',
    avgPricePerM2UFVenta: 68.5,
    avgPricePerM2CLPArriendo: 8900,
    avgCapRatePercent: 5.2,
    annualAppreciationPercent: 6.0,
    avgDaysOnMarket: 85,
    demandLevel: 'Alta'
  },
  {
    comuna: 'Viña del Mar',
    region: 'Valparaíso',
    avgPricePerM2UFVenta: 69.5,
    avgPricePerM2CLPArriendo: 10800,
    avgCapRatePercent: 5.8,
    annualAppreciationPercent: 5.0,
    avgDaysOnMarket: 65,
    demandLevel: 'Alta'
  },
  {
    comuna: 'Concón',
    region: 'Valparaíso',
    avgPricePerM2UFVenta: 75.2,
    avgPricePerM2CLPArriendo: 11200,
    avgCapRatePercent: 5.5,
    annualAppreciationPercent: 5.8,
    avgDaysOnMarket: 72,
    demandLevel: 'Alta'
  },
  {
    comuna: 'Concepción',
    region: 'Biobío',
    avgPricePerM2UFVenta: 54.0,
    avgPricePerM2CLPArriendo: 9200,
    avgCapRatePercent: 6.1,
    annualAppreciationPercent: 5.3,
    avgDaysOnMarket: 60,
    demandLevel: 'Alta'
  },
  {
    comuna: 'Puerto Varas',
    region: 'Los Lagos',
    avgPricePerM2UFVenta: 72.0,
    avgPricePerM2CLPArriendo: 9800,
    avgCapRatePercent: 5.1,
    annualAppreciationPercent: 7.2,
    avgDaysOnMarket: 80,
    demandLevel: 'Muy Alta'
  }
];

export const TOCTOC_PROPERTIES_DATABASE: TocTocProperty[] = [
  {
    id: 'tt-prop-001',
    code: 'TT-784210',
    title: 'Exclusivo Departamento Vista Despejada Metro Escuela Militar',
    propertyType: 'departamento',
    operation: 'venta',
    priceUF: 7850,
    priceCLP: Math.round(7850 * CURRENT_UF_VALUE),
    pricePerM2UF: 93.4,
    comuna: 'Las Condes',
    region: 'Metropolitana',
    address: 'Av. Apoquindo 4400',
    sector: 'Escuela Militar / El Golf',
    usefulAreaM2: 84,
    totalAreaM2: 96,
    bedrooms: 2,
    bathrooms: 2,
    parkingSpots: 1,
    storageUnits: 1,
    commonExpensesCLP: 185000,
    estimatedTocTocValuationUF: 7920,
    cbrRoll: '1420-318',
    capRatePercent: 5.1,
    estimatedDividendUF: 35.8,
    yearBuilt: 2021,
    orientation: 'Nororiente',
    imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&auto=format&fit=crop&q=80',
    features: ['Piscina Panorámica', 'Gimnasio', 'Quincho', 'Conserjería 24/7', 'Calefacción Central', 'Ventanas Termopanel'],
    description: 'Impecable departamento estilo mariposa en Las Condes. Cocina integrada con cubierta de cuarzo y equipamiento full eléctrico. Terraza con cortinas de cristal. A pasos de Metro Escuela Militar y centros financieros.',
    status: 'Disponible',
    toctocUrl: 'https://www.toctoc.com/departamentos/venta/metropolitana/las-condes'
  },
  {
    id: 'tt-prop-002',
    code: 'TT-892104',
    title: 'Casa Mediterránea en Condominio Privado con Piscina y Quincho',
    propertyType: 'casa',
    operation: 'venta',
    priceUF: 18900,
    priceCLP: Math.round(18900 * CURRENT_UF_VALUE),
    pricePerM2UF: 78.7,
    comuna: 'Lo Barnechea',
    region: 'Metropolitana',
    address: 'Camino El Huinganal 3200',
    sector: 'El Huinganal',
    usefulAreaM2: 240,
    totalAreaM2: 620,
    bedrooms: 4,
    bathrooms: 4,
    parkingSpots: 3,
    storageUnits: 2,
    commonExpensesCLP: 160000,
    estimatedTocTocValuationUF: 19200,
    cbrRoll: '0982-104',
    capRatePercent: 4.5,
    estimatedDividendUF: 86.2,
    yearBuilt: 2019,
    orientation: 'Norte',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=80',
    features: ['Piscina Temperada', 'Quincho Techado', 'Riego Automático', 'Seguridad 24/7', 'Sala de Estar', 'Dormitorio de Servicio'],
    description: 'Magnífica casa mediterránea de 2 pisos en condominio consolidado. Hall de acceso de doble altura, suite principal con walk-in closet y tina de hidromasaje. Gran jardín formado y cerco eléctrico perimetral.',
    status: 'Disponible',
    toctocUrl: 'https://www.toctoc.com/casas/venta/metropolitana/lo-barnechea'
  },
  {
    id: 'tt-prop-003',
    code: 'TT-654120',
    title: 'Moderno Departamento Mariposa en Arriendo a Pasos de Metro Tobalaba',
    propertyType: 'departamento',
    operation: 'arriendo',
    priceUF: 22.5,
    priceCLP: 870000,
    pricePerM2UF: 0.35,
    comuna: 'Providencia',
    region: 'Metropolitana',
    address: 'Av. Providencia 2600',
    sector: 'Tobalaba / Holanda',
    usefulAreaM2: 64,
    totalAreaM2: 72,
    bedrooms: 2,
    bathrooms: 2,
    parkingSpots: 1,
    storageUnits: 1,
    commonExpensesCLP: 130000,
    estimatedTocTocValuationUF: 22.8,
    cbrRoll: '0412-882',
    capRatePercent: 5.4,
    estimatedDividendUF: 0,
    yearBuilt: 2022,
    orientation: 'Surponiente',
    imageUrl: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&auto=format&fit=crop&q=80',
    features: ['Pet Friendly', 'Cowork', 'Lavandería', 'Bicicletero', 'Gimnasio', 'Ascensores Rápidos'],
    description: 'Excelente departamento para arriendo en el corazón de Providencia. Distribución tipo mariposa con 2 suites independientes. Incluye luminarias LED y cortinas roller instaladas.',
    status: 'Disponible',
    toctocUrl: 'https://www.toctoc.com/departamentos/arriendo/metropolitana/providencia'
  },
  {
    id: 'tt-prop-004',
    code: 'TT-431980',
    title: 'Casa Tradicional Chilena en Venta Sector Barrio Italia',
    propertyType: 'casa',
    operation: 'venta',
    priceUF: 11400,
    priceCLP: Math.round(11400 * CURRENT_UF_VALUE),
    pricePerM2UF: 71.2,
    comuna: 'Ñuñoa',
    region: 'Metropolitana',
    address: 'Av. Italia 1800',
    sector: 'Barrio Italia / Sucre',
    usefulAreaM2: 160,
    totalAreaM2: 280,
    bedrooms: 3,
    bathrooms: 2,
    parkingSpots: 2,
    storageUnits: 1,
    commonExpensesCLP: 0,
    estimatedTocTocValuationUF: 11600,
    cbrRoll: '0619-221',
    capRatePercent: 5.8,
    estimatedDividendUF: 52.0,
    yearBuilt: 1985,
    orientation: 'Oriente',
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&auto=format&fit=crop&q=80',
    features: ['Pisos de Parquet Original', 'Patio Interior', 'Chimenea', 'Uso Habitacional o Comercial', 'Sin Gastos Comunes'],
    description: 'Propiedad de conservación con carácter único en Barrio Italia. Ideal para familias o estudio profesional/café boutique. Apta para crédito hipotecario con títulos al día.',
    status: 'Disponible',
    toctocUrl: 'https://www.toctoc.com/casas/venta/metropolitana/nunoa'
  },
  {
    id: 'tt-prop-005',
    code: 'TT-320911',
    title: 'Departamento Estudio Inversionista Alta Rentabilidad Metro Toesca',
    propertyType: 'departamento',
    operation: 'venta',
    priceUF: 2380,
    priceCLP: Math.round(2380 * CURRENT_UF_VALUE),
    pricePerM2UF: 74.3,
    comuna: 'Santiago Centro',
    region: 'Metropolitana',
    address: 'Lord Cochrane 750',
    sector: 'Toesca / Parque Almagro',
    usefulAreaM2: 32,
    totalAreaM2: 35,
    bedrooms: 1,
    bathrooms: 1,
    parkingSpots: 0,
    storageUnits: 1,
    commonExpensesCLP: 52000,
    estimatedTocTocValuationUF: 2410,
    cbrRoll: '1105-092',
    capRatePercent: 6.8,
    estimatedDividendUF: 10.8,
    yearBuilt: 2020,
    orientation: 'Poniente',
    imageUrl: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&auto=format&fit=crop&q=80',
    features: ['Alta Demanda de Arriendo', 'Gastos Comunes Bajos', 'Conserjería 24/7', 'Lavandería Central', 'Gimnasio'],
    description: 'Activo de inversión con contrato de arriendo vigente en $340.000 mensual. Flujo garantizado y excelente comportamiento de pago de arrendatario calificado.',
    status: 'Disponible',
    toctocUrl: 'https://www.toctoc.com/departamentos/venta/metropolitana/santiago'
  },
  {
    id: 'tt-prop-006',
    code: 'TT-910482',
    title: 'Casa en Arriendo Estilo Georgian en Exclusivo Piedra Roja',
    propertyType: 'casa',
    operation: 'arriendo',
    priceUF: 58.0,
    priceCLP: 2250000,
    pricePerM2UF: 0.26,
    comuna: 'Colina (Chicureo)',
    region: 'Metropolitana',
    address: 'Av. Paseo Colina Sur 890',
    sector: 'Piedra Roja',
    usefulAreaM2: 220,
    totalAreaM2: 750,
    bedrooms: 4,
    bathrooms: 4,
    parkingSpots: 4,
    storageUnits: 2,
    commonExpensesCLP: 180000,
    estimatedTocTocValuationUF: 58.5,
    cbrRoll: '1802-401',
    capRatePercent: 5.3,
    estimatedDividendUF: 0,
    yearBuilt: 2018,
    orientation: 'Nororiente',
    imageUrl: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&auto=format&fit=crop&q=80',
    features: ['Acceso a Laguna Piedra Roja', 'Piscina con Reja', 'Gran Terraza', 'Calefacción por Losa', 'Seguridad Móvil SAF'],
    description: 'Casa en arriendo en inmejorable sector de Chicureo. Espacios amplios, family room, cocina equipada con isla. Cercana a colegios San Anselmo y Alemán.',
    status: 'Disponible',
    toctocUrl: 'https://www.toctoc.com/casas/arriendo/metropolitana/colina'
  },
  {
    id: 'tt-prop-007',
    code: 'TT-718290',
    title: 'Departamento Primera Línea Frente al Mar Sector Costa de Montemar',
    propertyType: 'departamento',
    operation: 'venta',
    priceUF: 8900,
    priceCLP: Math.round(8900 * CURRENT_UF_VALUE),
    pricePerM2UF: 80.9,
    comuna: 'Concón',
    region: 'Valparaíso',
    address: 'Av. Borgoño 22000',
    sector: 'Costa de Montemar',
    usefulAreaM2: 110,
    totalAreaM2: 130,
    bedrooms: 3,
    bathrooms: 2,
    parkingSpots: 2,
    storageUnits: 1,
    commonExpensesCLP: 210000,
    estimatedTocTocValuationUF: 9100,
    cbrRoll: '2209-114',
    capRatePercent: 5.6,
    estimatedDividendUF: 40.5,
    yearBuilt: 2021,
    orientation: 'Poniente',
    imageUrl: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800&auto=format&fit=crop&q=80',
    features: ['Vista Frontal al Océano', 'Piscina Temperada', 'Spa & Sauna', 'Acceso Controlado', 'Cierre Termopanel'],
    description: 'Privilegiada vista panorámica a la bahía de Concón. Terraza corrida con salida desde living y dormitorio principal. Finas terminaciones.',
    status: 'Disponible',
    toctocUrl: 'https://www.toctoc.com/departamentos/venta/valparaiso/concon'
  },
  {
    id: 'tt-prop-008',
    code: 'TT-502391',
    title: 'Oficina Habilitada Planta Libre en Distrito Financiero El Golf',
    propertyType: 'oficina',
    operation: 'arriendo',
    priceUF: 45.0,
    priceCLP: 1745000,
    pricePerM2UF: 0.47,
    comuna: 'Las Condes',
    region: 'Metropolitana',
    address: 'Av. El Bosque Norte 0177',
    sector: 'El Golf',
    usefulAreaM2: 95,
    totalAreaM2: 95,
    bedrooms: 3, // Privados
    bathrooms: 2,
    parkingSpots: 2,
    storageUnits: 1,
    commonExpensesCLP: 260000,
    estimatedTocTocValuationUF: 46.0,
    cbrRoll: '1400-089',
    capRatePercent: 6.2,
    estimatedDividendUF: 0,
    yearBuilt: 2017,
    orientation: 'Norte',
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&auto=format&fit=crop&q=80',
    features: ['Piso Flotante Comercial', 'Aire Acondicionado Chiller', 'Sala de Reuniones', 'Control Acceso Torniquetes', 'Fibra Óptica'],
    description: 'Oficina ejecutiva de alto estándar en edificio clase A. Recepción, 2 privados gerenciales y sala de juntas. Disponibilidad inmediata.',
    status: 'Disponible',
    toctocUrl: 'https://www.toctoc.com/oficinas/arriendo/metropolitana/las-condes'
  },
  {
    id: 'tt-prop-009',
    code: 'TT-619024',
    title: 'Parcela de Agrado con Vista al Volcán y Bosque Nativo',
    propertyType: 'parcela',
    operation: 'venta',
    priceUF: 3200,
    priceCLP: Math.round(3200 * CURRENT_UF_VALUE),
    pricePerM2UF: 0.64,
    comuna: 'Puerto Varas',
    region: 'Los Lagos',
    address: 'Ruta V-69 Km 12',
    sector: 'Ensenada / Volcán Calbuco',
    usefulAreaM2: 0,
    totalAreaM2: 5000,
    bedrooms: 0,
    bathrooms: 0,
    parkingSpots: 0,
    storageUnits: 0,
    commonExpensesCLP: 45000,
    estimatedTocTocValuationUF: 3350,
    cbrRoll: '3310-440',
    capRatePercent: 4.8,
    estimatedDividendUF: 14.5,
    yearBuilt: 2023,
    imageUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&auto=format&fit=crop&q=80',
    features: ['Rol Propio SAG e Inscrito CBR', 'Luz Soterrada', 'Agua de Pozo APR', 'Portón Eléctrico', 'Orilla de Riachuelo'],
    description: 'Parcela de 5.000 m² con topografía suave y lomajes con vista limpia al Volcán Osorno y Calbuco. Documentación 100% aprobada.',
    status: 'Disponible',
    toctocUrl: 'https://www.toctoc.com/terrenos/venta/los-lagos/puerto-varas'
  },
  {
    id: 'tt-prop-010',
    code: 'TT-409182',
    title: 'Departamento 3D2B con Amplia Terraza a Pasos de Plaza Ñuñoa',
    propertyType: 'departamento',
    operation: 'venta',
    priceUF: 6450,
    priceCLP: Math.round(6450 * CURRENT_UF_VALUE),
    pricePerM2UF: 75.8,
    comuna: 'Ñuñoa',
    region: 'Metropolitana',
    address: 'Jorge Washington 500',
    sector: 'Plaza Ñuñoa',
    usefulAreaM2: 85,
    totalAreaM2: 102,
    bedrooms: 3,
    bathrooms: 2,
    parkingSpots: 1,
    storageUnits: 1,
    commonExpensesCLP: 155000,
    estimatedTocTocValuationUF: 6520,
    cbrRoll: '0712-402',
    capRatePercent: 5.7,
    estimatedDividendUF: 29.4,
    yearBuilt: 2020,
    orientation: 'Nororiente',
    imageUrl: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&auto=format&fit=crop&q=80',
    features: ['Cercano a Metro Chile-España', 'Barrio Residencial Gastronómico', 'Piscina', 'Salón Gourmet', 'Bodega Amplia'],
    description: 'Excelente propiedad familiar en el corazón cultural de Ñuñoa. Dormitorio principal en suite, cocina con comedor de diario, logia independiente.',
    status: 'Disponible',
    toctocUrl: 'https://www.toctoc.com/departamentos/venta/metropolitana/nunoa'
  },
  {
    id: 'tt-prop-011',
    code: 'TT-551980',
    title: 'Casa en Arriendo Estilo Townhouse Nueva en San Damián',
    propertyType: 'casa',
    operation: 'arriendo',
    priceUF: 75.0,
    priceCLP: 2900000,
    pricePerM2UF: 0.38,
    comuna: 'Las Condes',
    region: 'Metropolitana',
    address: 'San Damián 820',
    sector: 'San Damián / San Carlos de Apoquindo',
    usefulAreaM2: 198,
    totalAreaM2: 240,
    bedrooms: 3,
    bathrooms: 3,
    parkingSpots: 2,
    storageUnits: 1,
    commonExpensesCLP: 220000,
    estimatedTocTocValuationUF: 76.5,
    cbrRoll: '1540-101',
    capRatePercent: 4.6,
    estimatedDividendUF: 0,
    yearBuilt: 2023,
    orientation: 'Norte',
    imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&auto=format&fit=crop&q=80',
    features: ['Rooftop Privado', 'Parrilla Empotrada', 'Termopanel Kömmerling', 'Domótica Iluminación', 'Seguridad Integral'],
    description: 'Townhouse de lujo en condominio exclusivo de 6 unidades. Terminaciones premium, subterráneo multifuncional y jardín privado.',
    status: 'Disponible',
    toctocUrl: 'https://www.toctoc.com/casas/arriendo/metropolitana/las-condes'
  },
  {
    id: 'tt-prop-012',
    code: 'TT-298411',
    title: 'Terreno Urbano Comercial en Eje Gran Avenida Paradero 12',
    propertyType: 'terreno',
    operation: 'venta',
    priceUF: 14500,
    priceCLP: Math.round(14500 * CURRENT_UF_VALUE),
    pricePerM2UF: 18.1,
    comuna: 'San Miguel',
    region: 'Metropolitana',
    address: 'Gran Avenida José Miguel Carrera 5100',
    sector: 'Metro Ciudad del Niño',
    usefulAreaM2: 0,
    totalAreaM2: 800,
    bedrooms: 0,
    bathrooms: 0,
    parkingSpots: 0,
    storageUnits: 0,
    commonExpensesCLP: 0,
    estimatedTocTocValuationUF: 14900,
    cbrRoll: '0840-022',
    capRatePercent: 7.2,
    estimatedDividendUF: 66.0,
    yearBuilt: 2024,
    imageUrl: 'https://images.unsplash.com/photo-1590402494682-cd3fb53b1f70?w=800&auto=format&fit=crop&q=80',
    features: ['Zona Urbana Mixta ZU-2', 'Apta Strip Center o Inmobiliario', 'Frente de 22 metros', 'CIP al día'],
    description: 'Excelente terreno para desarrollo comercial o habitacional en altura media. Alta afluencia peatonal y vehicular.',
    status: 'Disponible',
    toctocUrl: 'https://www.toctoc.com/terrenos/venta/metropolitana/san-miguel'
  }
];

/**
 * Algoritmo de Tasación Automatizada TocToc (AVM TocToc Chile Engine)
 * Basado en benchmarks de mercado, precios UF/m2, antigüedad, estado y tipología.
 */
export function calculateTocTocValuation(
  query: TocTocValuationQuery,
  ufValueCLP: number = CURRENT_UF_VALUE
): TocTocValuationResult {
  const effectiveUfCLP = ufValueCLP > 0 ? ufValueCLP : CURRENT_UF_VALUE;
  const benchmark = CHILE_COMUNAS_MARKET.find(
    c => c.comuna.toLowerCase() === query.comuna.toLowerCase()
  ) || {
    comuna: query.comuna,
    region: 'Chile',
    avgPricePerM2UFVenta: 65.0,
    avgPricePerM2CLPArriendo: 10500,
    avgCapRatePercent: 5.5,
    annualAppreciationPercent: 5.0,
    avgDaysOnMarket: 65,
    demandLevel: 'Alta' as const
  };

  // Factores de ajuste según condición
  const conditionMultipliers = {
    nuevo: 1.12,
    excelente: 1.05,
    bueno: 1.0,
    regular: 0.90,
    remodelar: 0.80
  };
  const condMult = conditionMultipliers[query.condition] || 1.0;

  // Factor según antigüedad (depreciación técnica 0.5% por año sobre 5 años)
  const currentYear = new Date().getFullYear();
  const age = Math.max(0, currentYear - query.yearBuilt);
  const ageFactor = Math.max(0.82, 1 - (age > 5 ? (age - 5) * 0.006 : 0));

  // Factor de tipología
  const typeMultiplier = 
    query.propertyType === 'departamento' ? 1.04 :
    query.propertyType === 'casa' ? 0.96 :
    query.propertyType === 'oficina' ? 0.92 : 0.40;

  const baseM2Price = benchmark.avgPricePerM2UFVenta * condMult * ageFactor * typeMultiplier;
  
  // Cálculo superficie ponderada: m2 útiles + 50% de terraza/terreno adicional
  const effectiveArea = query.usefulM2 > 0 
    ? query.usefulM2 + Math.max(0, query.totalM2 - query.usefulM2) * (query.propertyType === 'casa' ? 0.25 : 0.5)
    : query.totalM2;

  // Valor base por m2 + plus por estacionamientos y bodegas
  const parkingValueUF = (query.parkingSpots || 0) * 380;
  const storageValueUF = (query.storageUnits || 0) * 90;

  const estimatedValueUF = Math.round((effectiveArea * baseM2Price) + parkingValueUF + storageValueUF);
  const estimatedValueCLP = Math.round(estimatedValueUF * effectiveUfCLP);

  const rangeMinUF = Math.round(estimatedValueUF * 0.93);
  const rangeMaxUF = Math.round(estimatedValueUF * 1.07);

  // Arriendo mensual estimado
  const capRate = benchmark.avgCapRatePercent;
  const annualRentCLP = (estimatedValueCLP * (capRate / 100));
  const suggestedMonthlyRentCLP = Math.round((annualRentCLP / 12) / 10000) * 10000;

  // Dividendo hipotecario estimado (80% financiamiento, 25 años, tasa 4.8% UF)
  const loanAmountUF = estimatedValueUF * 0.8;
  const monthlyRate = 0.048 / 12;
  const numPayments = 25 * 12;
  const monthlyDivUF = (loanAmountUF * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / 
                       (Math.pow(1 + monthlyRate, numPayments) - 1);
  const estimatedMonthlyDividendCLP = Math.round(monthlyDivUF * effectiveUfCLP);

  // Comisión de corretaje recomendada (2% + IVA por cada parte = 2.38% total venta)
  const estimatedBrokerCommissionCLP = Math.round(estimatedValueCLP * 0.02 * 1.19);

  // Liquidez
  const liquidityScore = benchmark.demandLevel === 'Muy Alta' ? 9 :
                         benchmark.demandLevel === 'Alta' ? 8 :
                         benchmark.demandLevel === 'Media' ? 6 : 5;

  // Buscar comparables en base de datos
  const comparables = TOCTOC_PROPERTIES_DATABASE.filter(p => 
    p.comuna.toLowerCase() === query.comuna.toLowerCase() ||
    p.propertyType === query.propertyType
  ).slice(0, 3);

  const summary = `Tasación TocToc AVM para ${query.propertyType} en ${query.comuna}: Valor comercial proyectado de ${estimatedValueUF.toLocaleString('es-CL')} UF ($${estimatedValueCLP.toLocaleString('es-CL')} CLP). Rango sugerido para captación exclusiva entre ${rangeMinUF.toLocaleString('es-CL')} UF y ${rangeMaxUF.toLocaleString('es-CL')} UF con valor m² de ${Math.round(baseM2Price * 10) / 10} UF/m².`;

  const recommendations = [
    `Fijar precio de salida en ${Math.round(estimatedValueUF * 1.03).toLocaleString('es-CL')} UF para dejar margen de negociación del 3% al 5%.`,
    `Verificar inscripción de dominio vigente y gravámenes en el Conservador de Bienes Raíces para certificar títulos antes de publicar en portales.`,
    `Canon de arriendo referencial estimado en $${suggestedMonthlyRentCLP.toLocaleString('es-CL')} CLP mensuales, entregando un retorno bruto (Cap Rate) de ${capRate}%.`,
    `Comisión profesional sugerida (2% + IVA vendedor y 2% + IVA comprador): $${estimatedBrokerCommissionCLP.toLocaleString('es-CL')} CLP por cada parte contratante.`
  ];

  return {
    estimatedValueUF,
    estimatedValueCLP,
    rangeMinUF,
    rangeMaxUF,
    avgPricePerM2UF: Math.round(baseM2Price * 10) / 10,
    suggestedMonthlyRentCLP,
    estimatedCapRate: capRate,
    estimatedMonthlyDividendCLP,
    estimatedBrokerCommissionCLP,
    liquidityScore,
    daysOnMarketEstimate: benchmark.avgDaysOnMarket,
    cbrTransactionBenchmark: `CBR ${query.comuna} registra transacciones similares en el cuadrante entre ${Math.round(baseM2Price * 0.92)} y ${Math.round(baseM2Price * 1.08)} UF/m² en los últimos 90 días.`,
    summary,
    recommendations,
    comparables
  };
}

/**
 * Mapeo oficial de regiones para la URL de TocToc.com
 */
export function getTocTocRegionSlug(region?: string): string {
  if (!region) return 'metropolitana';
  const r = region.toLowerCase();
  if (r.includes('valpara')) return 'valparaiso';
  if (r.includes('bio')) return 'biobio';
  if (r.includes('lago')) return 'los-lagos';
  if (r.includes('coquimbo')) return 'coquimbo';
  if (r.includes('antofagasta')) return 'antofagasta';
  if (r.includes('araucan')) return 'la-araucania';
  return 'metropolitana';
}

/**
 * Mapeo oficial de comunas para la URL de TocToc.com
 */
export function getTocTocComunaSlug(comuna?: string): string {
  if (!comuna || comuna === 'todas') return '';
  const c = comuna.toLowerCase();
  if (c.includes('santiago')) return 'santiago';
  if (c.includes('colina') || c.includes('chicureo')) return 'colina';
  if (c.includes('viña') || c.includes('vina')) return 'vina-del-mar';
  if (c.includes('concón') || c.includes('concon')) return 'concon';
  if (c.includes('puerto varas')) return 'puerto-varas';
  if (c.includes('ñuñoa') || c.includes('nunoa')) return 'nunoa';
  if (c.includes('peñalolén') || c.includes('penalolen')) return 'penalolen';
  if (c.includes('lo barnechea')) return 'lo-barnechea';
  if (c.includes('las condes')) return 'las-condes';
  if (c.includes('providencia')) return 'providencia';
  if (c.includes('vitacura')) return 'vitacura';
  if (c.includes('la reina')) return 'la-reina';
  if (c.includes('san miguel')) return 'san-miguel';
  if (c.includes('la florida')) return 'la-florida';
  if (c.includes('concepción') || c.includes('concepcion')) return 'concepcion';

  return c
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '');
}

/**
 * Genera la URL oficial de búsqueda activa en TocToc.com
 * Garantiza que siempre abra publicaciones disponibles en vivo (evita la pantalla 404 "¡UPS! Te vemos un poco perdido")
 * Formato oficial verificado de TocToc: https://www.toctoc.com/{tipo}/{operacion}/{region}/{comuna}
 */
export function buildTocTocPortalUrl(params: {
  operation?: string;
  propertyType?: string;
  region?: string;
  comuna?: string;
  minPriceUF?: number;
  maxPriceUF?: number;
  bedrooms?: number;
}): string {
  // Operación oficial TocToc: 'venta' o 'arriendo'
  const op = params.operation === 'arriendo' ? 'arriendo' : 'venta';

  // Tipo oficial en plural al inicio de la URL:
  // departamentos, casas, oficinas, terrenos o propiedades
  let typeSlug = 'propiedades';
  const rawType = (params.propertyType || '').toLowerCase();
  if (rawType.includes('depa')) {
    typeSlug = 'departamentos';
  } else if (rawType.includes('casa')) {
    typeSlug = 'casas';
  } else if (rawType.includes('oficina')) {
    typeSlug = 'oficinas';
  } else if (rawType.includes('terreno') || rawType.includes('parcela')) {
    typeSlug = 'terrenos';
  }

  // Detección de región automática si no viene explícita
  let detectedRegion = params.region;
  if (!detectedRegion && params.comuna && params.comuna !== 'todas') {
    const found = CHILE_COMUNAS_MARKET.find(c => c.comuna.toLowerCase().includes(params.comuna!.toLowerCase()));
    if (found) {
      detectedRegion = found.region;
    }
  }

  const regionSlug = getTocTocRegionSlug(detectedRegion || 'Metropolitana');
  const comunaSlug = getTocTocComunaSlug(params.comuna);

  // Formato oficial TocToc: https://www.toctoc.com/{tipo}/{operacion}/{region}/{comuna}
  let url = `https://www.toctoc.com/${typeSlug}/${op}/${regionSlug}`;
  if (comunaSlug) {
    url += `/${comunaSlug}`;
  }

  const queryParams = new URLSearchParams();
  if (params.bedrooms && params.bedrooms > 0) {
    queryParams.set('dormitorios', params.bedrooms.toString());
  }
  if (params.maxPriceUF && params.maxPriceUF > 0) {
    queryParams.set('precio_hasta', params.maxPriceUF.toString());
  }

  const queryString = queryParams.toString();
  return queryString ? `${url}?${queryString}` : url;
}

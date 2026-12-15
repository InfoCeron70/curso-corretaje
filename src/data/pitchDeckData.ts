import { PitchDeckConfig } from '../types';

export const DEFAULT_PITCH_CONFIG: PitchDeckConfig = {
  propertyName: 'Departamento Edificio El Golf',
  address: 'Av. Apoquindo 4400, Depto 702',
  comuna: 'Las Condes, Santiago',
  ownerName: 'Don Gonzalo Morales',
  suggestedPriceUF: 8450,
  ownerDreamPriceUF: 9500,
  marketPricePerM2: 76.8,
  areaM2: 110,
  commissionPct: 2.0,
  exclusiveDays: 90,
  comparables: [
    {
      id: 'comp-1',
      title: 'Depto 3D2B remodelado, piso 5',
      address: 'Apoquindo 4250',
      priceUF: 8300,
      areaM2: 108,
      pricePerM2UF: 76.85,
      daysOnMarket: 28,
      status: 'Vendido',
      similarityPct: 95
    },
    {
      id: 'comp-2',
      title: 'Depto 3D2B con vista nor-oriente',
      address: 'Gertrudis Echenique 380',
      priceUF: 8550,
      areaM2: 112,
      pricePerM2UF: 76.33,
      daysOnMarket: 42,
      status: 'Vendido',
      similarityPct: 92
    },
    {
      id: 'comp-3',
      title: 'Depto 3D2B activo en portales',
      address: 'Av. El Bosque Norte 150',
      priceUF: 8600,
      areaM2: 110,
      pricePerM2UF: 78.18,
      daysOnMarket: 35,
      status: 'En Venta',
      similarityPct: 90
    },
    {
      id: 'comp-4',
      title: 'Depto sobrevalorado (Quemado en mercado)',
      address: 'Av. Apoquindo 4800',
      priceUF: 9600,
      areaM2: 110,
      pricePerM2UF: 87.27,
      daysOnMarket: 215,
      status: 'Quemada (Sobreprecio)',
      similarityPct: 88
    }
  ]
};

export const PITCH_SLIDES_METADATA = [
  {
    id: 'slide-cover',
    title: '1. Portada & Auditoría Inicial',
    badge: 'Presentación',
    description: 'Presentación institucional de tasación y estudio de mercado.'
  },
  {
    id: 'slide-market',
    title: '2. Análisis Comparativo de Mercado (ACM)',
    badge: 'Métricas Reales',
    description: 'Comparables reales de ventas efectivas vs oferta activa en la misma zona.'
  },
  {
    id: 'slide-burn-curve',
    title: '3. La Curva de Quema Inmobiliaria',
    badge: 'Estrategia de Precio',
    description: 'El peligro de salir fuera de mercado: depreciación, tiempo y pérdida de compradores calificados.'
  },
  {
    id: 'slide-exclusivity',
    title: '4. Matriz de Servicios & Exclusividad al 2%',
    badge: 'Blindaje Comercial',
    description: 'Por qué la orden con exclusividad vende un 40% más rápido y al mejor precio neto.'
  },
  {
    id: 'slide-financial-net',
    title: '5. Plan de Acción 15 Días & Bolsillo Vendedor',
    badge: 'Cierre de Captación',
    description: 'Cálculo neto en UF y pesos que recibirá el propietario tras gastos e impuestos.'
  }
];

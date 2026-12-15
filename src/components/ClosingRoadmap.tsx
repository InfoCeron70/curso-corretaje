import React, { useState } from 'react';
import { 
  GitMerge, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  FileText, 
  Building, 
  DollarSign, 
  Key, 
  Stamp, 
  ShieldCheck, 
  Printer, 
  ChevronRight,
  Sparkles
} from 'lucide-react';

interface Milestone {
  id: string;
  stepNumber: number;
  title: string;
  category: 'Comercial' | 'Legal' | 'Bancario' | 'Notarial' | 'Conservador';
  typicalDays: number;
  actor: string;
  description: string;
  criticalAction: string;
  deliverables: string[];
}

const CLOSING_MILESTONES: Milestone[] = [
  {
    id: 'm1-oferta',
    stepNumber: 1,
    title: 'Carta Oferta y Cierre de Negocios',
    category: 'Comercial',
    typicalDays: 3,
    actor: 'Comprador & Vendedor',
    description: 'Fijación formal del precio acordado, método de pago (crédito vs contado) y entrega de arras o garantía de seriedad.',
    criticalAction: 'Hacer firmar la Orden de Visita y la Carta Oferta con reconocimiento expreso de honorarios del 2% + IVA por cada parte.',
    deliverables: ['Carta Oferta firmada', 'Cheque de seriedad o transferencia en custodia']
  },
  {
    id: 'm2-promesa',
    stepNumber: 2,
    title: 'Promesa de Compraventa en Notaría',
    category: 'Legal',
    typicalDays: 7,
    actor: 'Notario & Abogado',
    description: 'Suscripción del contrato preparatorio bajo el Art. 1554 del Código Civil, fijando multas del 10%, plazos fatales y condición de títulos conformes.',
    criticalAction: 'Dejar cheques de garantía bajo Instrucciones Notariales con condición suspensiva de entrega.',
    deliverables: ['Escritura Privada de Promesa protocolizada', 'Instrucción Notarial de Garantías']
  },
  {
    id: 'm3-tasacion-bancaria',
    stepNumber: 3,
    title: 'Tasación Bancaria & Aprobación de Riesgo',
    category: 'Bancario',
    typicalDays: 10,
    actor: 'Perito Tasador & Banco',
    description: 'Inspección física del inmueble por el arquitecto tasador asignado por el banco y emisión del informe de valor comercial.',
    criticalAction: 'Asegurar que el tasador tenga acceso a todas las dependencias y copia del Certificado de Recepción Final DOM.',
    deliverables: ['Informe de Tasación Bancaria Aprobado', 'Carta de Aprobación de Crédito (Aprobación Comercial)']
  },
  {
    id: 'm4-estudio-titulos',
    stepNumber: 4,
    title: 'Estudio de Títulos (10 Años) por Abogados Bancarios',
    category: 'Legal',
    typicalDays: 15,
    actor: 'Fiscalía Bancaria / Abogados',
    description: 'Revisión exhaustiva de la historia registral de 10 años en el CBR, certificados municipales, expropiaciones y contribuciones.',
    criticalAction: 'Monitorear la vigencia de los certificados (CBR 30 días) para evitar que la fiscalía devuelva la carpeta con reparos.',
    deliverables: ['Informe Favorable de Títulos (IFT)', 'Borrador matriz de Escritura Pública']
  },
  {
    id: 'm5-escritura-notaria',
    stepNumber: 5,
    title: 'Firma de Escritura Pública e Instrucciones Notariales',
    category: 'Notarial',
    typicalDays: 7,
    actor: 'Comprador, Vendedor, Banco & Notario',
    description: 'Suscripción de la compraventa definitiva, mutuo hipotecario y suscripción de las Instrucciones Notariales para el resguardo de los fondos.',
    criticalAction: 'Verificar que los Vales Vista de pie y comisiones queden bajo Instrucción Notarial sujetos a inscripción en el CBR.',
    deliverables: ['Escritura Pública Matriz firmada', 'Instrucciones Notariales de Pago', 'Comprobante de Carátula de Ingreso al CBR']
  },
  {
    id: 'm6-inscripcion-cbr',
    stepNumber: 6,
    title: 'Inscripción en el Conservador de Bienes Raíces (CBR)',
    category: 'Conservador',
    typicalDays: 15,
    actor: 'CBR & Abogado Procurador',
    description: 'Ingreso al Libro de Repertorio, Registro de Propiedad (Tradición del dominio), Registro de Hipotecas y Registro de Prohibiciones.',
    criticalAction: 'Realizar seguimiento diario al número de carátula en www.cbrs.cl para resolver cualquier reparo antes del vencimiento del repertorio.',
    deliverables: ['Copia de Dominio a nombre del Comprador', 'Certificado de GP con gravamen bancario']
  },
  {
    id: 'm7-pago-llaves',
    stepNumber: 7,
    title: 'Cierre Financiero, Pago de Fondos & Entrega Material',
    category: 'Comercial',
    typicalDays: 3,
    actor: 'Corredor, Comprador & Vendedor',
    description: 'Cumplimiento de las condiciones notariales, retiro y liquidación de Vales Vista, y entrega física de las llaves con Acta de Recepción.',
    criticalAction: 'Hacer firmar el Acta de Entrega Material con lectura de medidores (Luz, Agua, Gas) y comprobantes de gastos comunes al día.',
    deliverables: ['Acta de Entrega Material firmada', 'Liquidación de Fondos y Cobro de Comisión de Corretaje']
  }
];

export const ClosingRoadmap: React.FC = () => {
  const [startDate, setStartDate] = useState<string>(() => new Date().toISOString().split('T')[0]);
  const [propertyTitle, setPropertyTitle] = useState<string>('Manuel Rodríguez 881, Depto 508, Santiago');
  const [completedSteps, setCompletedSteps] = useState<Record<number, boolean>>({ 1: true, 2: true });

  const toggleStep = (stepNum: number) => {
    setCompletedSteps(prev => ({
      ...prev,
      [stepNum]: !prev[stepNum]
    }));
  };

  // Calculate estimated dates based on cumulative business days
  const calculateEstimatedDate = (start: string, offsetDays: number): string => {
    try {
      const d = new Date(start);
      d.setDate(d.getDate() + offsetDays);
      return d.toLocaleDateString('es-CL', { day: '2-digit', month: 'short', year: 'numeric' });
    } catch {
      return start;
    }
  };

  let cumulativeDays = 0;
  const milestonesWithDates = CLOSING_MILESTONES.map(m => {
    const fromDay = cumulativeDays;
    cumulativeDays += m.typicalDays;
    const toDay = cumulativeDays;
    return {
      ...m,
      fromDay,
      toDay,
      estimatedDate: calculateEstimatedDate(startDate, toDay)
    };
  });

  const totalProcessDays = cumulativeDays;
  const completedCount = Object.values(completedSteps).filter(Boolean).length;
  const progressPercent = Math.round((completedCount / CLOSING_MILESTONES.length) * 100);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-4 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 text-xs font-bold uppercase">
              <GitMerge className="w-3.5 h-3.5" />
              Ruta Crítica de Cierre Inmobiliario
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Cronograma Operativo de Compraventa (60 Días)
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Guía paso a paso desde la oferta inicial hasta la inscripción en el Conservador de Bienes Raíces y la liberación de fondos notariales.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-slate-950 border border-slate-800 p-3 rounded-xl shrink-0">
            <div className="text-right">
              <div className="text-xs text-slate-400">Progreso Total</div>
              <div className="text-sm font-extrabold text-white">
                {completedCount} de {CLOSING_MILESTONES.length} Hitos ({progressPercent}%)
              </div>
            </div>
            <div className="w-10 h-10 rounded-full bg-blue-600/20 border-2 border-blue-500 flex items-center justify-center font-bold text-xs text-blue-400">
              {progressPercent}%
            </div>
          </div>
        </div>

        {/* Date & Property Setup */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs text-slate-300 font-semibold">Propiedad / Operación</label>
            <input
              type="text"
              value={propertyTitle}
              onChange={(e) => setPropertyTitle(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs text-slate-300 font-semibold">Fecha de Inicio (Firma Oferta)</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Interactive Timeline of Milestones */}
      <div className="space-y-4">
        {milestonesWithDates.map((milestone) => {
          const isDone = !!completedSteps[milestone.stepNumber];

          return (
            <div 
              key={milestone.id}
              className={`rounded-2xl border p-5 sm:p-6 transition-all shadow-lg ${
                isDone 
                  ? 'bg-slate-900/90 border-emerald-500/40 ring-1 ring-emerald-500/20' 
                  : 'bg-slate-900 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                
                {/* Left: Step Info */}
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`w-7 h-7 rounded-full text-xs font-extrabold flex items-center justify-center shrink-0 ${
                      isDone ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                    }`}>
                      {milestone.stepNumber}
                    </span>

                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-400 border border-blue-500/20">
                      {milestone.category}
                    </span>

                    <h3 className="text-base font-bold text-white">
                      {milestone.title}
                    </h3>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed pl-9">
                    {milestone.description}
                  </p>

                  {/* Critical Action Callout */}
                  <div className="ml-9 p-3 rounded-xl bg-slate-950 border border-slate-800/80 space-y-1">
                    <span className="text-[10px] font-bold uppercase text-amber-400 block">
                      ⚡ Acción Crítica del Corredor:
                    </span>
                    <p className="text-xs text-slate-300 leading-snug">
                      {milestone.criticalAction}
                    </p>
                  </div>

                  {/* Deliverables tags */}
                  <div className="flex flex-wrap items-center gap-2 pl-9 pt-1">
                    <span className="text-[11px] text-slate-400 font-semibold">Entregables:</span>
                    {milestone.deliverables.map((del, dIdx) => (
                      <span key={dIdx} className="text-[11px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                        📄 {del}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right: Date, Actor & Toggle Button */}
                <div className="flex flex-col items-end justify-between gap-3 shrink-0 pl-9 md:pl-0 border-t md:border-t-0 pt-3 md:pt-0 border-slate-800">
                  <div className="text-right space-y-0.5">
                    <div className="text-[11px] text-slate-400 font-semibold">Fecha Estimada</div>
                    <div className="text-xs font-bold text-blue-400 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {milestone.estimatedDate}
                    </div>
                    <div className="text-[10px] text-slate-500">
                      ~{milestone.typicalDays} días hábiles (Día {milestone.toDay})
                    </div>
                  </div>

                  <button
                    onClick={() => toggleStep(milestone.stepNumber)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                      isDone
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{isDone ? 'Hito Completado' : 'Marcar como Completado'}</span>
                  </button>
                </div>

              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};

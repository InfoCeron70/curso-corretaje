import React, { useState } from 'react';
import { 
  Calendar, 
  CheckCircle2, 
  Circle, 
  Rocket, 
  ShieldCheck, 
  FileText, 
  Globe, 
  Target, 
  TrendingUp, 
  Award, 
  Briefcase, 
  Copy, 
  Check, 
  Printer, 
  PhoneCall, 
  Users, 
  Share2, 
  Building2,
  Clock,
  ArrowRight
} from 'lucide-react';

interface ActionTask {
  id: string;
  title: string;
  description: string;
  category: 'legal' | 'tech' | 'prospecting' | 'closing';
  completed: boolean;
  deliverable: string;
  estimatedHours: number;
}

interface WeekPlan {
  weekNumber: number;
  title: string;
  theme: string;
  description: string;
  tasks: ActionTask[];
}

const INITIAL_PLAN: WeekPlan[] = [
  {
    weekNumber: 1,
    title: 'Semana 1: Formalización Legal, Tributaria & Branding',
    theme: 'Fundamentos Operativos & Registro',
    description: 'Establece la infraestructura legal y tributaria para operar con total respaldo formal y emitir boletas de honorarios o facturas afectas a IVA.',
    tasks: [
      {
        id: 't-1-1',
        title: 'Iniciación de Actividades en el SII',
        description: 'Tramitar en sii.cl como Persona Natural (Segunda Categoría - Código 682000 Servicios Inmobiliarios) o Empresa SpA (Primera Categoría).',
        category: 'legal',
        completed: true,
        deliverable: 'Certificado de Inicio de Actividades SII',
        estimatedHours: 2
      },
      {
        id: 't-1-2',
        title: 'Registro de Dominio Web (.CL en NIC.cl)',
        description: 'Adquirir el nombre de tu corredora en NIC.cl ($10.950/año) y configurar correos corporativos con dominio propio (contacto@tumarca.cl).',
        category: 'tech',
        completed: true,
        deliverable: 'Factura de NIC.cl y servidor cPanel activo',
        estimatedHours: 3
      },
      {
        id: 't-1-3',
        title: 'Plantillas Notariales y Carpeta de Mandatos',
        description: 'Personalizar la Orden de Venta en Exclusiva (2% + IVA, 90 días) y la Orden de Visita con protección de 12 meses de honorarios.',
        category: 'legal',
        completed: false,
        deliverable: 'Set de 5 Contratos Notariales con Membrete',
        estimatedHours: 4
      },
      {
        id: 't-1-4',
        title: 'Configuración de Cuenta Bancaria Exclusiva',
        description: 'Abrir cuenta vista o corriente para cobro de comisiones y custodia de reservas con instrucciones notariales.',
        category: 'legal',
        completed: false,
        deliverable: 'Cuenta habilitada para transferencias y vales vista',
        estimatedHours: 1
      }
    ]
  },
  {
    weekNumber: 2,
    title: 'Semana 2: Prospección Activa & Primeras 3 Captaciones',
    theme: 'Generación de Inventario en Exclusiva',
    description: 'Implementa el sistema telefónico de captación en frío a "Dueño Vende" y transforma avisos particulares en órdenes de venta exclusivas.',
    tasks: [
      {
        id: 't-2-1',
        title: 'Barrido Telefónico a 30 "Dueño Vende"',
        description: 'Llamar a propietarios publicados en Yapo, PortalInmobiliario y carteles zonales aplicando el script de Félix San Martín.',
        category: 'prospecting',
        completed: false,
        deliverable: 'Mínimo 5 visitas de captación agendadas',
        estimatedHours: 8
      },
      {
        id: 't-2-2',
        title: 'Elaboración de 3 Informes de Tasación (ACM)',
        description: 'Generar análisis comparativo de mercado con 5 testigos ajustados y estimar tiempo de colocación en 45 a 60 días.',
        category: 'prospecting',
        completed: false,
        deliverable: '3 Dossiers de Tasación presentados a propietarios',
        estimatedHours: 6
      },
      {
        id: 't-2-3',
        title: 'Firma de tus 3 Primeras Órdenes de Venta Exclusiva',
        description: 'Cierre formal al 2% + IVA por 90 días con cláusula penal de elusión de 12 meses.',
        category: 'closing',
        completed: false,
        deliverable: '3 Mandatos de Venta firmados por comitentes',
        estimatedHours: 4
      },
      {
        id: 't-2-4',
        title: 'Sesión de Fotografía Inmobiliaria & Ficha Técnica',
        description: 'Tomas con gran angular, levantamiento de planos y ficha de características de los 3 inmuebles.',
        category: 'tech',
        completed: false,
        deliverable: 'Banco fotográfico de 20 fotos HD por propiedad',
        estimatedHours: 5
      }
    ]
  },
  {
    weekNumber: 3,
    title: 'Semana 3: Campaña de Marketing 360° & Red de Canjes',
    theme: 'Difusión Multicanal & Cooperación',
    description: 'Publica en los portales líderes, activa la red nacional de canjes (50/50) y realiza lanzamientos hiperlocales para captar compradores calificados.',
    tasks: [
      {
        id: 't-3-1',
        title: 'Publicación en Portales (PortalInmobiliario, TocToc, Yapo)',
        description: 'Redacción persuasiva con copywriting estructurado (beneficios, conectividad, DFL 2 y gastos comunes).',
        category: 'tech',
        completed: false,
        deliverable: '3 Avisos activos y destacados en portales',
        estimatedHours: 4
      },
      {
        id: 't-3-2',
        title: 'Publicación en Red de Canjes (CanjeInmobiliario.cl)',
        description: 'Compartir la propiedad con más de 2.000 corredores al 50% de comisión con protección de cliente.',
        category: 'prospecting',
        completed: false,
        deliverable: 'Ficha de canje oficial circulando en grupos gremiales',
        estimatedHours: 2
      },
      {
        id: 't-3-3',
        title: 'Campaña Hiperlocal en Meta Ads (Facebook/Instagram)',
        description: 'Segmentación geográfica en un radio de 3 km alrededor del inmueble a público con capacidad de crédito.',
        category: 'tech',
        completed: false,
        deliverable: 'Anuncio activo generando leads calificados',
        estimatedHours: 3
      },
      {
        id: 't-3-4',
        title: 'Filtro Financiero de Primeros 10 Prospectos',
        description: 'Verificar carta de pre-aprobación bancaria o acreditación de fondos antes de coordinar visita.',
        category: 'closing',
        completed: false,
        deliverable: 'Planilla de visitas con Orden de Visita lista para firma',
        estimatedHours: 4
      }
    ]
  },
  {
    weekNumber: 4,
    title: 'Semana 4: Negociación, Promesa Notarial & Estudio de Títulos',
    theme: 'Cierre, Carpeta Legal & Cobro',
    description: 'Concreta la oferta formal, suscribe la promesa con arras e instrucciones notariales de pie y coordina el envío de antecedentes al banco.',
    tasks: [
      {
        id: 't-4-1',
        title: 'Presentación y Cierre de Oferta Formal de Compra',
        description: 'Redacción de Carta Oferta con depósito de seriedad y vigencia de 5 días hábiles.',
        category: 'closing',
        completed: false,
        deliverable: 'Oferta aceptada por ambas partes con precio definitivo',
        estimatedHours: 3
      },
      {
        id: 't-4-2',
        title: 'Firma de Promesa de Compraventa ante Notario',
        description: 'Inclusión de cláusula penal del 10% y custodia de vale vista de garantía con instrucciones notariales.',
        category: 'legal',
        completed: false,
        deliverable: 'Escritura privada de promesa protocolizada ante Notario',
        estimatedHours: 4
      },
      {
        id: 't-4-3',
        title: 'Conformación y Entrega de Carpeta de Títulos (10 Años)',
        description: 'Consolidar los 21 documentos del Due Diligence y despacharlos al abogado tasador del banco comprador.',
        category: 'legal',
        completed: false,
        deliverable: 'Expediente digital recibido por la entidad financiera',
        estimatedHours: 5
      },
      {
        id: 't-4-4',
        title: 'Emisión de Factura/Boleta de Honorarios (Comisión 2%)',
        description: 'Generación del documento tributario para el cobro del 2% vendedor y 2% comprador.',
        category: 'closing',
        completed: false,
        deliverable: 'Primer ingreso por comisión inmobiliaria facturado',
        estimatedHours: 2
      }
    ]
  }
];

export const ActionPlan30Days: React.FC = () => {
  const [plan, setPlan] = useState<WeekPlan[]>(INITIAL_PLAN);
  const [copied, setCopied] = useState<boolean>(false);

  const handleToggleTask = (weekNumber: number, taskId: string) => {
    setPlan(prevPlan => prevPlan.map(week => {
      if (week.weekNumber === weekNumber) {
        return {
          ...week,
          tasks: week.tasks.map(task => 
            task.id === taskId ? { ...task, completed: !task.completed } : task
          )
        };
      }
      return week;
    }));
  };

  // Metrics
  const allTasks = plan.flatMap(w => w.tasks);
  const totalTasksCount = allTasks.length;
  const completedTasksCount = allTasks.filter(t => t.completed).length;
  const progressPercentage = Math.round((completedTasksCount / totalTasksCount) * 100);
  const totalHours = allTasks.reduce((sum, t) => sum + t.estimatedHours, 0);
  const completedHours = allTasks.filter(t => t.completed).reduce((sum, t) => sum + t.estimatedHours, 0);

  const handleCopySummary = () => {
    const text = `📋 *PLAN DE ACCIÓN A 30 DÍAS - CORRETAJE INMOBILIARIO CHILE*
Prof. Félix San Martín Rebolledo

🚀 Progreso General: ${progressPercentage}% (${completedTasksCount}/${totalTasksCount} tareas completadas)
⏱️ Horas de Trabajo Dedicadas: ${completedHours} / ${totalHours} hrs

SEMANA 1 (Formalización & Setup): ${plan[0].tasks.filter(t => t.completed).length}/${plan[0].tasks.length}
SEMANA 2 (Prospección & Captaciones): ${plan[1].tasks.filter(t => t.completed).length}/${plan[1].tasks.length}
SEMANA 3 (Marketing 360° & Canjes): ${plan[2].tasks.filter(t => t.completed).length}/${plan[2].tasks.length}
SEMANA 4 (Cierres & Títulos): ${plan[3].tasks.filter(t => t.completed).length}/${plan[3].tasks.length}

*Meta Mensual:* 3 Propiedades en Exclusiva al 2% + 1 Cierre de Promesa`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      
      {/* Header Banner */}
      <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6 sm:p-8 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-2 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase">
            <Rocket className="w-3.5 h-3.5" />
            Módulo 7: Lanzamiento & Plan de Acción a 30 Días (Slide 3)
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Hoja de Ruta de Inicio Rápido del Corredor Profesional
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl leading-relaxed">
            Cronograma paso a paso diseñado por Félix San Martín para constituir tu negocio, captar tus primeras 3 propiedades exclusivas al 2% y cerrar tu primera promesa notarial en 4 semanas.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0 relative z-10">
          <button
            onClick={handleCopySummary}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex items-center gap-2 border border-slate-700 transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-slate-300" />}
            <span>{copied ? '¡Copiado!' : 'Copiar Reporte'}</span>
          </button>

          <button
            onClick={() => window.print()}
            className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-emerald-600/20 transition-all hover:scale-105"
          >
            <Printer className="w-4 h-4" />
            <span>Imprimir Plan</span>
          </button>
        </div>
      </div>

      {/* KPI Dashboard Bento Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="p-5 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-1">
          <span className="text-[10px] font-bold uppercase text-slate-500 block">Progreso Global</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-emerald-400">{progressPercentage}%</span>
            <span className="text-xs text-slate-400 font-semibold">({completedTasksCount}/{totalTasksCount})</span>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mt-2">
            <div className="bg-emerald-500 h-full rounded-full transition-all duration-500" style={{ width: `${progressPercentage}%` }} />
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-1">
          <span className="text-[10px] font-bold uppercase text-slate-500 block">Horas Estimadas</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-blue-400">{completedHours}h</span>
            <span className="text-xs text-slate-400 font-semibold">de {totalHours}h totales</span>
          </div>
          <span className="text-[11px] text-slate-500 block">~12 horas de trabajo / semana</span>
        </div>

        <div className="p-5 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-1">
          <span className="text-[10px] font-bold uppercase text-slate-500 block">Meta de Inventario</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-amber-400">3 Mandatos</span>
          </div>
          <span className="text-[11px] text-slate-400 block">Exclusividad al 2% + IVA por 90 días</span>
        </div>

        <div className="p-5 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-1">
          <span className="text-[10px] font-bold uppercase text-slate-500 block">Expectativa de Ingreso</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-purple-400">UF 160+</span>
          </div>
          <span className="text-[11px] text-slate-400 block">Comisión 2% + 2% en compraventa tipo</span>
        </div>

      </div>

      {/* Week by Week Action Timeline */}
      <div className="space-y-6">
        {plan.map((week) => {
          const weekTasksCompleted = week.tasks.filter(t => t.completed).length;
          const weekTasksTotal = week.tasks.length;
          const weekCompleted = weekTasksCompleted === weekTasksTotal;

          return (
            <div 
              key={week.weekNumber}
              className={`rounded-3xl border transition-all duration-300 p-6 shadow-xl ${
                weekCompleted 
                  ? 'bg-slate-900/90 border-emerald-500/40' 
                  : 'bg-slate-900 border-slate-800'
              }`}
            >
              
              {/* Week Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4 mb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-black uppercase ${
                      weekCompleted ? 'bg-emerald-500/20 text-emerald-300' : 'bg-blue-500/20 text-blue-300'
                    }`}>
                      Semana {week.weekNumber}
                    </span>
                    <span className="text-xs font-bold text-slate-400">• {week.theme}</span>
                  </div>
                  <h3 className="text-lg font-extrabold text-white">{week.title}</h3>
                  <p className="text-xs text-slate-400">{week.description}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs font-mono text-slate-300 bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-700">
                    {weekTasksCompleted} / {weekTasksTotal} Tareas
                  </span>
                </div>
              </div>

              {/* Tasks List */}
              <div className="grid sm:grid-cols-2 gap-3">
                {week.tasks.map((task) => (
                  <div
                    key={task.id}
                    onClick={() => handleToggleTask(week.weekNumber, task.id)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 select-none ${
                      task.completed
                        ? 'bg-emerald-950/20 border-emerald-500/30 text-slate-200'
                        : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <button
                      type="button"
                      className="mt-0.5 shrink-0"
                    >
                      {task.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                      ) : (
                        <Circle className="w-5 h-5 text-slate-600 hover:text-slate-400" />
                      )}
                    </button>

                    <div className="space-y-1 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className={`text-xs font-bold ${task.completed ? 'line-through text-slate-400' : 'text-white'}`}>
                          {task.title}
                        </h4>
                        <span className="text-[10px] font-mono text-slate-500 shrink-0">
                          {task.estimatedHours}h
                        </span>
                      </div>

                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        {task.description}
                      </p>

                      <div className="pt-2 flex items-center justify-between text-[10px]">
                        <span className="text-emerald-400/90 font-semibold flex items-center gap-1">
                          <Check className="w-3 h-3" />
                          <span>{task.deliverable}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};

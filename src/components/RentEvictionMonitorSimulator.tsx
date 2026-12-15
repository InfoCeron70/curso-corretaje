import React, { useState } from 'react';
import { 
  Gavel, 
  Scale, 
  AlertTriangle, 
  Clock, 
  FileText, 
  DollarSign, 
  ShieldAlert, 
  CheckCircle2, 
  Copy, 
  Check, 
  Printer, 
  Building2, 
  ChevronRight, 
  HelpCircle,
  Calendar,
  Layers,
  ArrowRight,
  Home,
  UserX,
  BadgeAlert
} from 'lucide-react';

export const RentEvictionMonitorSimulator: React.FC = () => {
  const [activeSubView, setActiveSubView] = useState<'monitor' | 'debt_calc' | 'prejudicial_notice' | 'comparison'>('monitor');
  const [copied, setCopied] = useState<boolean>(false);

  // 1. Datos del Inmueble y Partes
  const [propertyAddress, setPropertyAddress] = useState<string>('Av. Providencia 2150, Depto 804');
  const [propertyCommune, setPropertyCommune] = useState<string>('Providencia, Santiago');
  const [landlordName, setLandlordName] = useState<string>('CARLOS EDUARDO FUENZALIDA SILVA');
  const [landlordRut, setLandlordRut] = useState<string>('10.450.912-3');
  const [tenantName, setTenantName] = useState<string>('JUAN PABLO SOTO VENEGAS');
  const [tenantRut, setTenantRut] = useState<string>('15.830.412-K');
  const [guarantorName, setGuarantorName] = useState<string>('MARCELO SOTO CONTRERAS (Codeudor Solidario)');

  // 2. Liquidación de Deuda
  const [monthlyRentClp, setMonthlyRentClp] = useState<number>(650000);
  const [unpaidMonthsCount, setUnpaidMonthsCount] = useState<number>(3);
  const [monthlyCommonExpensesClp, setMonthlyCommonExpensesClp] = useState<number>(85000);
  const [unpaidCommonExpensesMonths, setUnpaidCommonExpensesMonths] = useState<number>(3);
  const [unpaidUtilitiesClp, setUnpaidUtilitiesClp] = useState<number>(120000); // Luz, agua, gas
  const [contractualInterestPct, setContractualInterestPct] = useState<number>(1.5); // % mensual
  const [hasNotarizedContract, setHasNotarizedContract] = useState<boolean>(true);

  // 3. Cálculos de Deuda
  const totalRentsDebtClp = monthlyRentClp * unpaidMonthsCount;
  const totalCommonExpensesDebtClp = monthlyCommonExpensesClp * unpaidCommonExpensesMonths;
  const rawPrincipalDebtClp = totalRentsDebtClp + totalCommonExpensesDebtClp + unpaidUtilitiesClp;
  const totalInterestPenaltyClp = Math.round(totalRentsDebtClp * (contractualInterestPct / 100) * (unpaidMonthsCount / 2));
  const grandTotalDebtClp = rawPrincipalDebtClp + totalInterestPenaltyClp;

  // 4. Copiar Carta Prejudicial
  const handleCopyNotice = () => {
    const text = `CARTA DE COBRANZA PREJUDICIAL Y REQUERIMIENTO DE PAGO CON APERCIBIMIENTO MONITORIO (LEY N° 21.461 "DEVUÉLVEME MI CASA")

Santiago, ${new Date().toLocaleDateString('es-CL')}

A: Don(ña) ${tenantName}, C.I. N° ${tenantRut} (Arrendatario)
CC: Don(ña) ${guarantorName} (Codeudor Solidario y Aval)
Inmueble Arrendado: ${propertyAddress}, Comuna de ${propertyCommune}

De mi consideración:

Por medio de la presente, en representación del Arrendador don(ña) ${landlordName}, vengo en requerir a usted formal y expresamente el PAGO ÍNTEGRO de las sumas adeudadas que a la fecha se devengan con ocasión del Contrato de Arriendo suscrito entre las partes, conforme a la siguiente liquidación:

1. RENTAS DE ARRENDAMIENTO IMPAGAS (${unpaidMonthsCount} meses a $${monthlyRentClp.toLocaleString('es-CL')}/mes): $${totalRentsDebtClp.toLocaleString('es-CL')}
2. GASTOS COMUNES IMPAGOS (${unpaidCommonExpensesMonths} periodos a $${monthlyCommonExpensesClp.toLocaleString('es-CL')}/mes): $${totalCommonExpensesDebtClp.toLocaleString('es-CL')}
3. CUENTAS DE CONSUMOS BÁSICOS PENDIENTES (Luz/Agua/Gas): $${unpaidUtilitiesClp.toLocaleString('es-CL')}
4. INTERESES PENALES MORATORIOS PACTADOS: $${totalInterestPenaltyClp.toLocaleString('es-CL')}
------------------------------------------------------------------------------------------------------
TOTAL DEUDA EXIGIBLE A LA FECHA: $${grandTotalDebtClp.toLocaleString('es-CL')}

PLAZO Y APERCIBIMIENTO LEGAL (LEY N° 21.461):
Se le confiere un plazo improrrogable de 5 (cinco) días hábiles contados desde la recepción de la presente comunicación para que proceda a enterar en pago el total adeudado o a la restitución voluntaria del inmueble libre de todo ocupante.

En caso de no verificarse el pago en el plazo indicado, se interpondrá de inmediato la DEMANDA DE PROCEDIMIENTO MONITORIO DE COBRO DE RENTAS Y RESTITUCIÓN conforme a la Ley N° 21.461, solicitando al tribunal:
a) El requerimiento judicial de pago en el plazo fatal de 10 DÍAS CORRIDOS.
b) La orden inmediata de DESALOJO Y LANZAMIENTO con auxilio de la FUERZA PÚBLICA y facultad de allanamiento y descerrajamiento en caso de no pago.
c) La condena en costas personales y procesales del juicio a usted y a su codeudor solidario.

Saluda atentamente,

__________________________________________
${landlordName} (o Corredor Administrador)
RUT: ${landlordRut}`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-bold uppercase">
            <Gavel className="w-3.5 h-3.5" />
            Módulo 6: Juicio de Arriendo & Ley 21.461 "Devuélveme Mi Casa" (Slides 99-102)
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white">
            Simulador de Procedimiento Monitorio de Arriendo & Desalojo Rápido
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Calcula la deuda acumulada con intereses penales, evalúa el procedimiento monitorio de 10 días, genera cartas prejudiciales y compara plazos de lanzamiento con fuerza pública.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleCopyNotice}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex items-center gap-2 border border-slate-700 transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-slate-300" />}
            <span>{copied ? '¡Carta Copiada!' : 'Copiar Carta de Cobranza'}</span>
          </button>

          <button
            onClick={() => window.print()}
            className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-rose-600/20 transition-all hover:scale-105"
          >
            <Printer className="w-4 h-4" />
            <span>Imprimir Minuta</span>
          </button>
        </div>
      </div>

      {/* Subtabs Selector */}
      <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-slate-900 border border-slate-800 overflow-x-auto">
        <button
          onClick={() => setActiveSubView('monitor')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
            activeSubView === 'monitor'
              ? 'bg-rose-600 text-white shadow-md'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Gavel className="w-4 h-4" />
          <span>1. Flujo del Procedimiento Monitorio (Ley 21.461)</span>
        </button>

        <button
          onClick={() => setActiveSubView('debt_calc')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
            activeSubView === 'debt_calc'
              ? 'bg-rose-600 text-white shadow-md'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <DollarSign className="w-4 h-4" />
          <span>2. Liquidación de Deuda & Morosidad</span>
        </button>

        <button
          onClick={() => setActiveSubView('prejudicial_notice')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
            activeSubView === 'prejudicial_notice'
              ? 'bg-rose-600 text-white shadow-md'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>3. Carta Prejudicial con Apercibimiento Notarial</span>
        </button>

        <button
          onClick={() => setActiveSubView('comparison')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
            activeSubView === 'comparison'
              ? 'bg-rose-600 text-white shadow-md'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Scale className="w-4 h-4" />
          <span>4. Comparativa: Juicio Ordinario vs. Monitorio</span>
        </button>
      </div>

      {/* VIEW 1: MONITOR PROCEDURE TIMELINE (LEY 21.461) */}
      {activeSubView === 'monitor' && (
        <div className="space-y-6">
          
          {/* Summary Bento Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-500 block">Plazo de Requerimiento</span>
              <span className="text-xl font-black text-rose-400">10 Días</span>
              <span className="text-[10px] text-slate-400 block">Días corridos para pagar u oponerse</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-500 block">Plazo Lanzamiento</span>
              <span className="text-xl font-black text-amber-400">Máx 10 Días</span>
              <span className="text-[10px] text-slate-400 block">Tras vencer el plazo sin pago</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-500 block">Fuerza Pública</span>
              <span className="text-xl font-black text-emerald-400">Automática</span>
              <span className="text-[10px] text-slate-400 block">Con allanamiento y descerrajamiento</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-500 block">Patrocinio de Abogado</span>
              <span className="text-xl font-black text-blue-400">Requerido &gt; 8 UTM</span>
              <span className="text-[10px] text-slate-400 block">Sin abogado si deuda &lt; 8 UTM</span>
            </div>
          </div>

          {/* Interactive Steps of the Eviction Process */}
          <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6 shadow-xl space-y-5">
            <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Gavel className="w-5 h-5 text-rose-400" />
                <span>Etapas del Juicio Monitorio Acelerado (Ley 21.461 - Slides 100 y 101)</span>
              </h3>
              <span className="text-xs bg-rose-500/20 text-rose-300 font-bold px-2.5 py-0.5 rounded-full">
                Tiempo Estimado: 45 a 60 días
              </span>
            </div>

            <div className="grid md:grid-cols-4 gap-3 text-xs">
              
              {/* Paso 1 */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-rose-400 text-sm">Paso 1</span>
                  <span className="text-[10px] text-slate-500">Día 1-15</span>
                </div>
                <h4 className="font-bold text-white">Presentación Demanda Monitoria</h4>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Se interpone la demanda individualizando el contrato de arriendo, meses impagos de rentas, gastos comunes y servicios. Se acompaña copia notarial del contrato.
                </p>
              </div>

              {/* Paso 2 */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-rose-400 text-sm">Paso 2</span>
                  <span className="text-[10px] text-slate-500">Día 16-25</span>
                </div>
                <h4 className="font-bold text-white">Notificación y Requerimiento</h4>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  El Receptor Judicial notifica al deudor en el inmueble, requiriéndolo de pago bajo apercibimiento de que si no paga en <strong>10 días corridos</strong>, se decretará el lanzamiento.
                </p>
              </div>

              {/* Paso 3 */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-rose-400 text-sm">Paso 3</span>
                  <span className="text-[10px] text-slate-500">Día 26-36</span>
                </div>
                <h4 className="font-bold text-white">Plazo Fatal de 10 Días</h4>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  El deudor tiene 3 opciones: <strong>a) Paga la deuda</strong> (se termina el juicio), <strong>b) Oposición fundada</strong> con prueba documental, o <strong>c) Silencio / No paga</strong> (falla en rebeldía).
                </p>
              </div>

              {/* Paso 4 */}
              <div className="p-4 rounded-2xl bg-gradient-to-br from-rose-950/60 to-slate-950 border border-rose-500/30 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-rose-400 text-sm">Paso 4</span>
                  <span className="text-[10px] text-rose-300">Día 37-55</span>
                </div>
                <h4 className="font-bold text-rose-200">Sentencia y Lanzamiento</h4>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  El juez decreta el lanzamiento inmediato con orden de desocupación en un plazo no superior a 10 días y oficia a Carabineros con auxilio de la fuerza pública.
                </p>
              </div>

            </div>

            {/* Medida Precautoria de Restitución Anticipada */}
            <div className="p-4 rounded-2xl bg-amber-950/30 border border-amber-500/30 space-y-1.5 text-xs">
              <span className="font-bold text-amber-400 flex items-center gap-1.5">
                <BadgeAlert className="w-4 h-4" />
                <span>Novedad Clave Ley 21.461: Medida Cautelar de Restitución Anticipada (Art. 7 bis Ley 18.101)</span>
              </span>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                Si el arrendatario ha destruido parcialmente el inmueble o ha dejado de pagar acreditándose la gravedad de la situación, el juez puede decretar la <strong>devolución provisoria anticipada</strong> del inmueble antes de dictar sentencia definitiva, previa caución del arrendador si el tribunal lo exige.
              </p>
            </div>
          </div>

        </div>
      )}

      {/* VIEW 2: DEBT & MOROSITY CALCULATOR */}
      {activeSubView === 'debt_calc' && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          
          <div className="lg:col-span-5 bg-slate-900 rounded-3xl border border-slate-800 p-6 space-y-4 shadow-xl">
            <h3 className="text-sm font-bold text-white border-b border-slate-800 pb-3 flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-rose-400" />
              <span>Parámetros de Liquidación de Deuda</span>
            </h3>

            <div>
              <label className="text-xs text-slate-400 block mb-1">Renta Mensual de Arriendo ($)</label>
              <input
                type="number"
                step="10000"
                value={monthlyRentClp}
                onChange={(e) => setMonthlyRentClp(Math.max(1, Number(e.target.value)))}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white font-bold text-rose-400"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Meses Impagos de Renta</label>
                <input
                  type="number"
                  value={unpaidMonthsCount}
                  onChange={(e) => setUnpaidMonthsCount(Math.max(1, Number(e.target.value)))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>

              <div>
                <label className="text-xs text-slate-400 block mb-1">Gasto Común Mensual ($)</label>
                <input
                  type="number"
                  step="5000"
                  value={monthlyCommonExpensesClp}
                  onChange={(e) => setMonthlyCommonExpensesClp(Math.max(0, Number(e.target.value)))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Meses Gastos Comunes</label>
                <input
                  type="number"
                  value={unpaidCommonExpensesMonths}
                  onChange={(e) => setUnpaidCommonExpensesMonths(Math.max(0, Number(e.target.value)))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>

              <div>
                <label className="text-xs text-slate-400 block mb-1">Cuentas Básicas ($)</label>
                <input
                  type="number"
                  step="5000"
                  value={unpaidUtilitiesClp}
                  onChange={(e) => setUnpaidUtilitiesClp(Math.max(0, Number(e.target.value)))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-slate-400 block mb-1">Interés Penal Convencional Mensual (%)</label>
              <input
                type="number"
                step="0.1"
                value={contractualInterestPct}
                onChange={(e) => setContractualInterestPct(Math.max(0, Number(e.target.value)))}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
              />
            </div>
          </div>

          {/* Breakdown Results */}
          <div className="lg:col-span-7 bg-slate-900 rounded-3xl border border-slate-800 p-6 shadow-xl space-y-4">
            <h3 className="text-sm font-bold text-white border-b border-slate-800 pb-3 flex items-center justify-between">
              <span>Liquidación Oficial para la Demanda Judicial</span>
              <span className="text-xs bg-rose-500/20 text-rose-300 font-bold px-2 py-0.5 rounded-lg">
                Total: ${grandTotalDebtClp.toLocaleString('es-CL')}
              </span>
            </h3>

            <div className="space-y-2.5 text-xs">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                <div>
                  <span className="font-bold text-white block">1. Rentas de Arrendamiento Insolutas</span>
                  <span className="text-[10px] text-slate-400">{unpaidMonthsCount} meses @ ${monthlyRentClp.toLocaleString('es-CL')}</span>
                </div>
                <span className="font-mono font-bold text-slate-200">${totalRentsDebtClp.toLocaleString('es-CL')}</span>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                <div>
                  <span className="font-bold text-white block">2. Gastos Comunes Inmobiliarios</span>
                  <span className="text-[10px] text-slate-400">{unpaidCommonExpensesMonths} meses @ ${monthlyCommonExpensesClp.toLocaleString('es-CL')}</span>
                </div>
                <span className="font-mono font-bold text-slate-200">${totalCommonExpensesDebtClp.toLocaleString('es-CL')}</span>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                <div>
                  <span className="font-bold text-white block">3. Cuentas de Consumos Básicos (Luz/Agua/Gas)</span>
                  <span className="text-[10px] text-slate-400">Saldos pendientes con empresas de suministro</span>
                </div>
                <span className="font-mono font-bold text-slate-200">${unpaidUtilitiesClp.toLocaleString('es-CL')}</span>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                <div>
                  <span className="font-bold text-white block">4. Intereses Penales Moratorios</span>
                  <span className="text-[10px] text-slate-400">Tasa contractual de {contractualInterestPct}% mensual</span>
                </div>
                <span className="font-mono font-bold text-slate-200">${totalInterestPenaltyClp.toLocaleString('es-CL')}</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-gradient-to-br from-rose-950/60 to-slate-950 border border-rose-500/30 flex items-center justify-between text-xs">
              <div>
                <span className="text-rose-400 font-bold block uppercase text-[10px]">MONTO TOTAL DEMANDABLE</span>
                <span className="text-xl font-black text-rose-200">${grandTotalDebtClp.toLocaleString('es-CL')}</span>
              </div>
              <span className="text-[11px] text-rose-300/80 font-semibold text-right">
                Cobro conjunto a Arrendatario<br />y Codeudor Solidario
              </span>
            </div>
          </div>

        </div>
      )}

      {/* VIEW 3: PRE-JUDICIAL LETTER */}
      {activeSubView === 'prejudicial_notice' && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          
          <div className="lg:col-span-4 bg-slate-900 rounded-3xl border border-slate-800 p-6 space-y-3.5 shadow-xl">
            <h3 className="text-sm font-bold text-white border-b border-slate-800 pb-2">
              Datos de los Notificados
            </h3>

            <div>
              <label className="text-xs text-slate-400 block mb-1">Nombre Arrendatario Moroso</label>
              <input
                type="text"
                value={tenantName}
                onChange={(e) => setTenantName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white"
              />
            </div>

            <div>
              <label className="text-xs text-slate-400 block mb-1">RUT Arrendatario</label>
              <input
                type="text"
                value={tenantRut}
                onChange={(e) => setTenantRut(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white"
              />
            </div>

            <div>
              <label className="text-xs text-slate-400 block mb-1">Nombre Codeudor Solidario (Aval)</label>
              <input
                type="text"
                value={guarantorName}
                onChange={(e) => setGuarantorName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white"
              />
            </div>

            <div>
              <label className="text-xs text-slate-400 block mb-1">Dirección Inmueble</label>
              <input
                type="text"
                value={propertyAddress}
                onChange={(e) => setPropertyAddress(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white"
              />
            </div>
          </div>

          <div className="lg:col-span-8 bg-white text-slate-900 rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 font-serif text-xs leading-relaxed space-y-4">
            <div className="border-b border-slate-300 pb-3 flex items-center justify-between font-sans">
              <div>
                <h4 className="font-black text-sm text-slate-900 uppercase">
                  CARTA DE REQUERIMIENTO PREJUDICIAL DE PAGO
                </h4>
                <p className="text-[11px] text-slate-500">Con Apercibimiento Monitorio de la Ley N° 21.461</p>
              </div>
              <span className="px-2.5 py-1 rounded bg-rose-100 text-rose-800 text-[10px] font-bold">
                Plazo: 5 Días Hábiles
              </span>
            </div>

            <p className="text-right text-slate-600">Santiago, {new Date().toLocaleDateString('es-CL')}</p>
            <p>
              <strong>A: Don(ña) {tenantName} (C.I. N° {tenantRut})</strong><br />
              <strong>CC: Don(ña) {guarantorName}</strong><br />
              Inmueble: {propertyAddress}, {propertyCommune}.
            </p>
            <p>
              Por medio de la presente comunicación, en representación de don(ña) <strong>{landlordName}</strong>, venimos en requerir a usted el pago inmediato de la suma total de <strong>${grandTotalDebtClp.toLocaleString('es-CL')}</strong>, correspondiente a <strong>{unpaidMonthsCount} meses de rentas</strong> ($${totalRentsDebtClp.toLocaleString('es-CL')}), gastos comunes ($${totalCommonExpensesDebtClp.toLocaleString('es-CL')}) y consumos básicos impagos.
            </p>
            <p className="bg-slate-100 p-3 rounded-xl font-sans text-[11px]">
              ⚠️ <strong>APERCIBIMIENTO:</strong> De no verificarse el pago o la entrega voluntaria de llaves dentro de 5 días hábiles, se interpondrá la <strong>Demanda Monitoria (Ley 21.461)</strong> solicitando el requerimiento de pago en 10 días y el posterior <strong>DESALOJO CON CARABINEROS</strong> e incautación de bienes muebles para responder por la deuda.
            </p>
            <p className="pt-4 border-t border-slate-300 text-center font-sans font-bold text-slate-700">
              {landlordName} — Arrendador / Mandatario
            </p>
          </div>

        </div>
      )}

      {/* VIEW 4: COMPARISON TRADITIONAL VS MONITORIO */}
      {activeSubView === 'comparison' && (
        <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-white border-b border-slate-800 pb-3 flex items-center gap-2">
            <Scale className="w-5 h-5 text-rose-400" />
            <span>Comparativa Jurídica: Juicio Tradicional Ley 18.101 vs. Procedimiento Monitorio Ley 21.461</span>
          </h3>

          <div className="grid md:grid-cols-2 gap-4 text-xs">
            
            {/* Tradicional */}
            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-slate-300 text-sm">Juicio Declarativo Tradicional</h4>
                <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded font-mono">Ley 18.101</span>
              </div>
              <ul className="space-y-2 text-slate-400 leading-relaxed text-[11px]">
                <li>• <strong>Audiencia Obligatoria:</strong> Se cita a comparendo al 5° día hábil tras la notificación.</li>
                <li>• <strong>Prueba Testimonial y Pericial:</strong> Requiere rendir prueba formal en audiencia única de contestación, conciliación y prueba.</li>
                <li>• <strong>Duración Promedio:</strong> De 6 a 12 meses hasta obtener la sentencia y decreto de lanzamiento.</li>
                <li>• <strong>Costos Legales:</strong> Más elevados por extensión del litigio judicial.</li>
              </ul>
            </div>

            {/* Monitorio */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-rose-950/40 via-slate-950 to-slate-950 border border-rose-500/30 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-rose-300 text-sm">Procedimiento Monitorio Acelerado</h4>
                <span className="text-[10px] bg-rose-500/20 text-rose-300 px-2 py-0.5 rounded font-mono font-bold">Ley 21.461</span>
              </div>
              <ul className="space-y-2 text-slate-300 leading-relaxed text-[11px]">
                <li>• <strong>Sin Audiencia Previa:</strong> El juez requiere directamente de pago por 10 días corridos.</li>
                <li>• <strong>Sentencia Automática:</strong> Si el arrendatario no paga ni se opone formalmente con documentos, queda condenado en rebeldía.</li>
                <li>• <strong>Duración Promedio:</strong> De 45 a 60 días corridos para obtener la restitución material.</li>
                <li>• <strong>Lanzamiento con Carabineros:</strong> Plazo máximo de 10 días para desocupar con fuerza pública.</li>
              </ul>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

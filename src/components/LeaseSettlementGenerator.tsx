import React, { useState } from 'react';
import { 
  Key, 
  FileText, 
  CheckCircle2, 
  AlertTriangle, 
  Printer, 
  Copy, 
  Check, 
  DollarSign, 
  ShieldCheck, 
  ClipboardCheck, 
  Home, 
  Calculator,
  UserCheck,
  Calendar,
  Sparkles
} from 'lucide-react';

interface InspectionRoom {
  name: string;
  walls: 'Excelente' | 'Bueno' | 'Regular' | 'Dañado';
  floors: 'Excelente' | 'Bueno' | 'Regular' | 'Dañado';
  fittings: 'Excelente' | 'Bueno' | 'Regular' | 'Dañado';
  observations: string;
}

export const LeaseSettlementGenerator: React.FC = () => {
  // 1. Datos Principales del Contrato de Arriendo
  const [propertyAddress, setPropertyAddress] = useState<string>('Av. Providencia 1420, Depto 603');
  const [propertyCommune, setPropertyCommune] = useState<string>('Providencia, Santiago');
  const [landlordName, setLandlordName] = useState<string>('CARLOS EDUARDO FUENZALIDA SILVA');
  const [landlordRut, setLandlordRut] = useState<string>('10.450.912-3');
  const [tenantName, setTenantName] = useState<string>('MATÍAS JOSÉ ALARCÓN RETAMAL');
  const [tenantRut, setTenantRut] = useState<string>('17.890.123-K');
  const [brokerName, setBrokerName] = useState<string>('FÉLIX SAN MARTÍN REBOLLEDO');

  const [leaseStartDate, setLeaseStartDate] = useState<string>('01 de Marzo de 2023');
  const [leaseEndDate, setLeaseEndDate] = useState<string>('28 de Febrero de 2024');
  const [receptionDate, setReceptionDate] = useState<string>(new Date().toLocaleDateString('es-CL'));
  const [keysDeliveredCount, setKeysDeliveredCount] = useState<number>(3);
  const [remoteControlsCount, setRemoteControlsCount] = useState<number>(2);

  // 2. Liquidación del Mes de Garantía (Slide 98 y 102)
  const [securityDepositClp, setSecurityDepositClp] = useState<number>(650000);
  const [cleaningDeductionClp, setCleaningDeductionClp] = useState<number>(45000);
  const [paintingDeductionClp, setPaintingDeductionClp] = useState<number>(90000);
  const [repairsDeductionClp, setRepairsDeductionClp] = useState<number>(35000);
  const [utilityBillsPendingClp, setUtilityBillsPendingClp] = useState<number>(28000); // Luz, agua, gas prorrateado
  const [commonExpensesPendingClp, setCommonExpensesPendingClp] = useState<number>(42000);

  // 3. Inventario de Recintos
  const [rooms, setRooms] = useState<InspectionRoom[]>([
    { name: 'Living / Comedor', walls: 'Bueno', floors: 'Bueno', fittings: 'Excelente', observations: 'Pintura con leves marcas de cuadros. Piso flotante impecable.' },
    { name: 'Cocina & Logia', walls: 'Excelente', floors: 'Excelente', fittings: 'Bueno', observations: 'Encimera y horno limpios. Extractor operativo.' },
    { name: 'Dormitorio Principal', walls: 'Regular', floors: 'Bueno', fittings: 'Bueno', observations: 'Requiere retoque de pintura en muro cabecero.' },
    { name: 'Baño Principal', walls: 'Bueno', floors: 'Excelente', fittings: 'Bueno', observations: 'Grifería sin fugas, vanitorio en perfecto estado.' },
    { name: 'Terraza', walls: 'Excelente', floors: 'Bueno', fittings: 'Excelente', observations: 'Malla de seguridad retirada conforme a lo pactado.' }
  ]);

  const [copied, setCopied] = useState<boolean>(false);

  // CÁLCULOS DE LIQUIDACIÓN
  const totalDeductionsClp = cleaningDeductionClp + paintingDeductionClp + repairsDeductionClp + utilityBillsPendingClp + commonExpensesPendingClp;
  const netRefundClp = securityDepositClp - totalDeductionsClp;

  const handleCopy = () => {
    const text = `ACTA DE ENTREGA MATERIAL, INVENTARIO Y FINIQUITO DE CONTRATO DE ARRIENDO
(Conforme a la Ley 18.101 y Ley 21.461 "Devuélveme Mi Casa")

En Santiago de Chile, a ${receptionDate}, entre:
1. ARRENDADOR: Don(ña) ${landlordName}, C.I. N° ${landlordRut}.
2. ARRENDATARIO: Don(ña) ${tenantName}, C.I. N° ${tenantRut}.
3. CORREDOR MINISTRO DE FE: Don(ña) ${brokerName}.

PRIMERO - RECEPCIÓN MATERIAL Y LLAVES:
El Arrendador recibe a su entera satisfacción el inmueble ubicado en ${propertyAddress}, comuna de ${propertyCommune}, junto con:
• ${keysDeliveredCount} juegos de llaves completos.
• ${remoteControlsCount} controles de acceso a portón / estacionamiento.

SEGUNDO - LIQUIDACIÓN DE LA GARANTÍA DE ARRIENDO:
• Mes de Garantía entregado originalmente: $${securityDepositClp.toLocaleString('es-CL')}
DESCUENTOS ACORDADOS POR REPARACIONES Y CONSUMOS:
1. Retoque de pintura y aseo profundo: $${(cleaningDeductionClp + paintingDeductionClp).toLocaleString('es-CL')}
2. Reparaciones menores de artefactos: $${repairsDeductionClp.toLocaleString('es-CL')}
3. Consumos básicos proporcionales (Luz/Agua/Gas): $${utilityBillsPendingClp.toLocaleString('es-CL')}
4. Saldo Gastos Comunes a la fecha: $${commonExpensesPendingClp.toLocaleString('es-CL')}
------------------------------------------------
👉 TOTAL DESCUENTOS: $${totalDeductionsClp.toLocaleString('es-CL')}
💵 SALDO LÍQUIDO A DEVOLVER AL ARRENDATARIO: $${netRefundClp.toLocaleString('es-CL')}

TERCERO - FINIQUITO Y RENUNCIA DE ACCIONES:
Con el pago del saldo precedentemente indicado y la restitución material del inmueble, las partes declaran que nada se adeudan por concepto de rentas, gastos comunes, consumos ni deterioros, otorgándose el más amplio, completo y recíproco FINIQUITO respecto del Contrato de Arriendo que las vinculó.`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase">
            <Key className="w-3.5 h-3.5" />
            Módulo 6: Cierre de Arriendos & Restitución (Diapositivas 98 a 102)
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white">
            Generador de Finiquito, Acta de Entrega & Liquidación de Garantía
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Formaliza la entrega material del inmueble, recepciona llaves, liquida minuciosamente los gastos deducibles de la garantía y otorga finiquito legal recíproco.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleCopy}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex items-center gap-2 border border-slate-700 transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-slate-300" />}
            <span>{copied ? '¡Copiado!' : 'Copiar Acta'}</span>
          </button>

          <button
            onClick={() => window.print()}
            className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-emerald-600/20 transition-all hover:scale-105"
          >
            <Printer className="w-4 h-4" />
            <span>Imprimir Finiquito</span>
          </button>
        </div>
      </div>

      {/* Grid: Inputs (Left) & Document Preview (Right) */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT COLUMN: FORM & DEDUCTIONS */}
        <div className="lg:col-span-5 bg-slate-900 rounded-3xl border border-slate-800 p-6 space-y-4 shadow-xl">
          <div className="border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <ClipboardCheck className="w-4 h-4 text-emerald-400" />
              <span>1. Partes y Datos del Inmueble</span>
            </h3>
          </div>

          <div className="space-y-3">
            <div>
              <label className="text-xs text-slate-400 block mb-1">Dirección del Inmueble Arrendado</label>
              <input
                type="text"
                value={propertyAddress}
                onChange={(e) => setPropertyAddress(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Nombre Arrendador</label>
                <input
                  type="text"
                  value={landlordName}
                  onChange={(e) => setLandlordName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">Nombre Arrendatario</label>
                <input
                  type="text"
                  value={tenantName}
                  onChange={(e) => setTenantName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Juegos de Llaves</label>
                <input
                  type="number"
                  value={keysDeliveredCount}
                  onChange={(e) => setKeysDeliveredCount(Math.max(1, Number(e.target.value)))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">Controles Acceso</label>
                <input
                  type="number"
                  value={remoteControlsCount}
                  onChange={(e) => setRemoteControlsCount(Math.max(0, Number(e.target.value)))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white"
                />
              </div>
            </div>
          </div>

          {/* Liquidación de Garantía */}
          <div className="space-y-3 pt-3 border-t border-slate-800">
            <span className="text-[10px] font-bold uppercase text-slate-500 block">
              2. Liquidación del Mes de Garantía (Slide 98)
            </span>

            <div>
              <label className="text-xs text-slate-400 block mb-1">Monto Original de Garantía ($)</label>
              <input
                type="number"
                step="10000"
                value={securityDepositClp}
                onChange={(e) => setSecurityDepositClp(Math.max(0, Number(e.target.value)))}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white font-bold text-emerald-400"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Retoque Pintura ($)</label>
                <input
                  type="number"
                  step="5000"
                  value={paintingDeductionClp}
                  onChange={(e) => setPaintingDeductionClp(Math.max(0, Number(e.target.value)))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">Aseo Profundo ($)</label>
                <input
                  type="number"
                  step="5000"
                  value={cleaningDeductionClp}
                  onChange={(e) => setCleaningDeductionClp(Math.max(0, Number(e.target.value)))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Reparaciones ($)</label>
                <input
                  type="number"
                  step="5000"
                  value={repairsDeductionClp}
                  onChange={(e) => setRepairsDeductionClp(Math.max(0, Number(e.target.value)))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">Consumos Pendientes ($)</label>
                <input
                  type="number"
                  step="5000"
                  value={utilityBillsPendingClp}
                  onChange={(e) => setUtilityBillsPendingClp(Math.max(0, Number(e.target.value)))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white"
                />
              </div>
            </div>
          </div>

          {/* Resumen Saldos */}
          <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
            <div>
              <span className="text-slate-400 block">Total Deducciones:</span>
              <span className="font-bold text-rose-400">${totalDeductionsClp.toLocaleString('es-CL')}</span>
            </div>
            <div className="text-right">
              <span className="text-slate-400 block">Saldo a Devolver:</span>
              <span className="font-bold text-emerald-400 text-sm">${netRefundClp.toLocaleString('es-CL')}</span>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: DOCUMENT PREVIEW */}
        <div className="lg:col-span-7 bg-white text-slate-900 rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 font-serif text-xs leading-relaxed space-y-4">
          <div className="border-b border-slate-300 pb-3 flex items-center justify-between font-sans">
            <div>
              <h3 className="text-sm font-black text-slate-900 uppercase">
                ACTA DE ENTREGA MATERIAL & FINIQUITO DE ARRIENDO
              </h3>
              <p className="text-[11px] text-slate-500">Conforme a la Ley N° 18.101 y Ley N° 21.461</p>
            </div>
            <span className="px-2.5 py-1 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold font-mono">
              Fecha: {receptionDate}
            </span>
          </div>

          <p>
            En la ciudad de Santiago, a <strong>{receptionDate}</strong>, comparecen don(ña) <strong>{landlordName}</strong> (C.I. N° {landlordRut}), en calidad de Arrendador, y don(ña) <strong>{tenantName}</strong> (C.I. N° {tenantRut}), en calidad de Arrendatario, ante el Corredor de Propiedades don <strong>{brokerName}</strong>, quienes convienen celebrar la siguiente Acta de Entrega y Finiquito:
          </p>

          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 font-sans space-y-1 text-[11px]">
            <span className="font-bold text-slate-800 block uppercase">1. Entrega Material y Custodia de Llaves:</span>
            <p className="text-slate-600">
              Se restituye la tenencia del inmueble ubicado en <strong>{propertyAddress}</strong>, recepcionándose a conformidad <strong>{keysDeliveredCount} juegos de llaves</strong> y <strong>{remoteControlsCount} controles de acceso</strong>.
            </p>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 font-sans space-y-1 text-[11px]">
            <span className="font-bold text-slate-800 block uppercase">2. Liquidación Detallada de la Garantía:</span>
            <div className="grid grid-cols-2 gap-2 text-slate-600 pt-1">
              <div>• Monto Garantía Original: <strong>${securityDepositClp.toLocaleString('es-CL')}</strong></div>
              <div>• Retoque Pintura / Aseo: <strong>${(paintingDeductionClp + cleaningDeductionClp).toLocaleString('es-CL')}</strong></div>
              <div>• Reparaciones acordadas: <strong>${repairsDeductionClp.toLocaleString('es-CL')}</strong></div>
              <div>• Consumos básicos proporcionales: <strong>${utilityBillsPendingClp.toLocaleString('es-CL')}</strong></div>
            </div>
            <div className="pt-2 border-t border-slate-200 flex justify-between font-bold text-slate-900">
              <span>SALDO LÍQUIDO A REEMBOLSAR:</span>
              <span className="text-emerald-700 font-black">${netRefundClp.toLocaleString('es-CL')}</span>
            </div>
          </div>

          <p>
            <strong>3. Finiquito Amplio y Recíproco:</strong> Con la restitución de la propiedad y el reembolso del saldo de garantía precedentemente acordado, las partes se otorgan el más amplio y recíproco finiquito, declarando no adeudarse suma alguna por cánones, gastos comunes, multas ni indemnizaciones derivadas del contrato.
          </p>

          {/* Signatures */}
          <div className="grid grid-cols-2 gap-8 pt-8 font-sans text-center text-[10px]">
            <div className="border-t border-slate-400 pt-2">
              <span className="font-bold block text-slate-900">{landlordName}</span>
              <span className="text-slate-500 block">ARRENDADOR</span>
              <span className="text-slate-400">RUT: {landlordRut}</span>
            </div>
            <div className="border-t border-slate-400 pt-2">
              <span className="font-bold block text-slate-900">{tenantName}</span>
              <span className="text-slate-500 block">ARRENDATARIO</span>
              <span className="text-slate-400">RUT: {tenantRut}</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};

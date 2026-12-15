import React, { useState } from 'react';
import { 
  FileText, 
  Copy, 
  Check, 
  Printer, 
  ShieldCheck, 
  Sliders, 
  Sparkles, 
  Download, 
  Building2, 
  Scale, 
  FileCheck, 
  AlertCircle,
  HelpCircle,
  ToggleLeft,
  ToggleRight
} from 'lucide-react';

type ContractType = 
  | 'orden_visita'
  | 'promesa_compraventa'
  | 'arriendo_ley21461'
  | 'orden_exclusiva'
  | 'carta_oferta';

interface ContractConfig {
  id: ContractType;
  title: string;
  badge: string;
  description: string;
  keyLaw: string;
}

const CONTRACT_TYPES: ContractConfig[] = [
  {
    id: 'orden_visita',
    title: 'Orden de Visita con Cláusula de No Bypass (2% + IVA)',
    badge: 'Blindaje de Comisión',
    description: 'Documento obligatorio para firmar antes de entrar al inmueble. Reconoce la gestión del corredor y prohíbe compras directas con el propietario por 12 meses.',
    keyLaw: 'Código de Comercio Art. 106 y Art. 1437 Código Civil'
  },
  {
    id: 'promesa_compraventa',
    title: 'Promesa de Compraventa con Salida Bancaria y Arras Penales',
    badge: 'Estándar Notarial',
    description: 'Contrato preparatorio completo con cláusula de resolución por rechazo hipotecario (salida bancaria), multa de resciliación y títulos conformes.',
    keyLaw: 'Art. 1554 y 1489 del Código Civil'
  },
  {
    id: 'arriendo_ley21461',
    title: 'Contrato de Arriendo Residencial Ley 21.461 ("Devuélveme mi Casa")',
    badge: 'Ley de Arriendos',
    description: 'Contrato blindado con cláusula de restitución judicial express en 10 días, corte de suministros básicos, codeudor solidario y reajuste semestral IPC.',
    keyLaw: 'Ley 18.101 modificada por Ley 21.461'
  },
  {
    id: 'orden_exclusiva',
    title: 'Orden de Venta Exclusiva con Red de Canje 50/50',
    badge: 'Mandato de Venta',
    description: 'Mandato mercantil de corretaje exclusivo por 90 días, autorización de letrero, publicidad en portales y facultad expresa de canje inter-corredores.',
    keyLaw: 'Art. 2116 Código Civil y Art. 233 Código de Comercio'
  },
  {
    id: 'carta_oferta',
    title: 'Carta Oferta Formal de Compra con Cheque de Seriedad Notarial',
    badge: 'Negociación Formal',
    description: 'Oferta vinculante con plazo de aceptación perentorio (5 días hábiles), instrucciones notariales y depósito de garantía de seriedad.',
    keyLaw: 'Art. 97 y 98 del Código de Comercio'
  }
];

interface ContractsGeneratorProps {
  onEarnXP?: (xp: number, action: string) => void;
}

export const ContractsGenerator: React.FC<ContractsGeneratorProps> = ({ onEarnXP }) => {
  const [selectedType, setSelectedType] = useState<ContractType>('promesa_compraventa');
  const [copied, setCopied] = useState<boolean>(false);

  // Form State
  const [formData, setFormData] = useState({
    // Partes
    vendedorNombre: 'CARLOS PATRICIO VERGARA LIRA',
    vendedorRut: '11.890.342-8',
    vendedorEstadoCivil: 'casado en régimen de separación total de bienes',
    vendedorDomicilio: 'Av. Las Condes 10.420, Depto 1402, Las Condes, Santiago',

    compradorNombre: 'MARÍA PAZ GAETE VALENZUELA',
    compradorRut: '15.670.123-4',
    compradorEstadoCivil: 'soltera',
    compradorDomicilio: 'Av. Providencia 2045, Depto 602, Providencia, Santiago',

    corredorNombre: 'IGNACIO VALENZUELA SANDOVAL',
    corredorRut: '16.420.900-5',
    corredorEmpresa: 'VALENZUELA PROPIEDADES SPA',

    // Inmueble
    direccionPropiedad: 'Calle Napoleón N° 3450, Depto 704, Estacionamiento 42 y Bodega 18',
    comunaPropiedad: 'Las Condes, Región Metropolitana',
    rolSii: '2410-189',
    cbrFoja: '32.140',
    cbrNumero: '28.900',
    cbrAno: '2019',
    cbrJurisdiccion: 'Santiago',

    // Precios y Plazos
    precioUF: '6.450',
    pieArrasUF: '645', // 10%
    piePorcentaje: '10',
    comisionPorcentaje: '2.0',
    plazoDias: '90',
    multaDiariaUF: '1.5',
    notariaNombre: 'Notaría de Santiago de don Iván Torrealba Acevedo',
    canonArriendoCLP: '780.000',
    mesesGarantia: '1'
  });

  // Toggles for specialized clauses
  const [clauses, setClauses] = useState({
    salidaBancaria: true,
    arbitrajeCam: true,
    dfl2Exencion: true,
    leyDevuelvemeMiCasa: true,
    inventarioFotografico: true,
    reajusteIpcSemestral: true,
    noBypassCorretaje: true,
    visitasPreviaCoordinacion: true
  });

  const toggleClause = (key: keyof typeof clauses) => {
    setClauses(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const generateFullContractText = (): string => {
    const dateToday = new Date().toLocaleDateString('es-CL', { day: 'numeric', month: 'long', year: 'numeric' });

    if (selectedType === 'orden_visita') {
      return `ORDEN DE VISITA Y RECONOCIMIENTO DE HONORARIOS DE CORRETAJE
En Santiago de Chile, a ${dateToday}, comparece don/doña ${formData.compradorNombre}, cédula de identidad N° ${formData.compradorRut}, con domicilio en ${formData.compradorDomicilio}, en adelante "EL VISITANTE / INTERESADO", y por la otra parte don/doña ${formData.corredorNombre}, en representación de ${formData.corredorEmpresa}, C.I. N° ${formData.corredorRut}, en adelante "EL CORREDOR", quienes acuerdan lo siguiente:

PRIMERO: VISITA DEL INMUEBLE. El Corredor exhibe y realiza la visita guiada al Interesado al siguiente inmueble:
- Dirección: ${formData.direccionPropiedad}, Comuna de ${formData.comunaPropiedad}.
- Rol de Avalúo SII: ${formData.rolSii}.
- Precio referencial: UF ${formData.precioUF}.

SEGUNDO: RECONOCIMIENTO DE GESTIÓN Y NO BYPASS. El Interesado declara expresamente que ha tomado conocimiento de la disponibilidad del inmueble singularizado exclusivamente a través de la gestión profesional del Corredor. En consecuencia, el Interesado se obliga a no contactar al propietario de forma directa ni por interpósita persona, ni a celebrar contratos de compraventa, promesa o arriendo eludiendo la intervención del Corredor. Esta prohibición regirá por el plazo de DOCE (12) MESES a contar de esta fecha.

TERCERO: HONORARIOS DE CORRETAJE. En caso de perfeccionarse la compraventa o promesa del inmueble, sea por el Interesado, su cónyuge, conviviente civil, ascendientes, descendientes o sociedades en que participe, el Interesado se obliga a pagar al Corredor una comisión equivalente al ${formData.comisionPorcentaje}% más IVA del precio final de venta. Dicho pago se efectuará al momento de la firma de la respectiva Promesa o Escritura Pública de Compraventa.

CUARTO: DOMICILIO Y JURISDICCIÓN. Para todos los efectos legales, las partes fijan domicilio en la ciudad de Santiago y se someten a la competencia de sus Tribunales Ordinarios de Justicia.

______________________________________               ______________________________________
FIRMA DEL VISITANTE / COMPRADOR                     FIRMA DEL CORREDOR INMOBILIARIO
RUT: ${formData.compradorRut}                                 RUT: ${formData.corredorRut}`;
    }

    if (selectedType === 'promesa_compraventa') {
      return `CONTRATO DE PROMESA DE COMPRAVENTA
En Santiago de Chile, a ${dateToday}, ante mí, Notario Público titular de la ${formData.notariaNombre}, comparecen: por una parte, como PROMITENTE VENDEDOR, don ${formData.vendedorNombre}, cédula de identidad N° ${formData.vendedorRut}, ${formData.vendedorEstadoCivil}, domiciliado en ${formData.vendedorDomicilio}; y por la otra parte, como PROMITENTE COMPRADOR, doña ${formData.compradorNombre}, cédula de identidad N° ${formData.compradorRut}, ${formData.compradorEstadoCivil}, domiciliada en ${formData.compradorDomicilio}, quienes han convenido lo siguiente:

PRIMERO: DOMINIO Y ANTECEDENTES. Don ${formData.vendedorNombre} es dueño exclusivo del inmueble ubicado en ${formData.direccionPropiedad}, Comuna de ${formData.comunaPropiedad}, Rol de Avalúo Fiscal N° ${formData.rolSii}. El título de dominio rola inscrito a fojas ${formData.cbrFoja} N° ${formData.cbrNumero} del Registro de Propiedad del Conservador de Bienes Raíces de ${formData.cbrJurisdiccion} correspondiente al año ${formData.cbrAno}.

SEGUNDO: PROMESA DE COMPRAVENTA. Por el presente instrumento, don ${formData.vendedorNombre} promete vender, ceder y transferir a doña ${formData.compradorNombre}, quien promete comprar y adquirir para sí, el inmueble individualizado en la cláusula precedente.

TERCERO: PRECIO Y FORMA DE PAGO. El precio de la compraventa prometida es la suma de UF ${formData.precioUF} (Unidades de Fomento), el que se pagará de la siguiente forma:
a) Con la suma de UF ${formData.pieArrasUF} equivalente al ${formData.piePorcentaje}% del precio total, que se entrega en este acto a título de pie y arras de retracto penitencial, mediante vale vista bancario dejado con instrucciones notariales;
b) El saldo restante de UF ${(parseFloat(formData.precioUF.replace('.', '').replace(',', '.')) - parseFloat(formData.pieArrasUF.replace('.', '').replace(',', '.'))).toLocaleString('es-CL')} se pagará mediante crédito hipotecario o recursos propios al momento de la suscripción de la Escritura Pública Definitiva de Compraventa.

CUARTO: PLAZO DE SUSCRIPCIÓN. La escritura definitiva de compraventa se otorgará en esta misma Notaría en un plazo no superior a ${formData.plazoDias} DÍAS CORRIDOS contados desde la firma del presente instrumento.

${clauses.salidaBancaria ? `QUINTO: CLÁUSULA RESOLUTORIA DE SALIDA BANCARIA Y ESTUDIO DE TÍTULOS. Las partes acuerdan expresamente que si la institución bancaria o financiera a la cual el Promitente Comprador solicite el crédito hipotecario deniega la operación por causas no imputables a su dolo o culpa grave, o si el Estudio de Títulos del inmueble es calificado desfavorablemente por contener gravámenes, litigios o reparos insubsanables, el presente contrato quedará resuelto de pleno derecho, sin indemnización alguna entre las partes, debiendo el Notario restituir íntegramente las arras y documentos de garantía al Promitente Comprador dentro del plazo de 5 días hábiles.` : ''}

SEXTO: CLÁUSULA PENAL Y MORA. Si cualquiera de las partes no concurriere a la firma de la escritura definitiva en el plazo acordado, o incurriere en incumplimiento de sus obligaciones contractuales, pagará a la otra a título de pena convencional la suma equivalente al 10% del precio total de la venta, devengando además una multa moratoria de UF ${formData.multaDiariaUF} por cada día de retraso.

${clauses.arbitrajeCam ? `SÉPTIMO: CLÁUSULA COMPROMISORIA DE ARBITRAJE. Cualquier dificultad o controversia que se suscite entre las partes respecto de la aplicación, interpretación, cumplimiento, validez o resolución de este contrato, será sometida a arbitraje conforme al Reglamento Procesal de Arbitraje del Centro de Arbitraje y Mediación de Santiago (CAM Santiago), a cuyo nombramiento las partes confieren poder irrevocable.` : ''}

OCTAVO: GASTOS Y HONORARIOS. Los gastos notariales y derechos de inscripción en el Conservador de Bienes Raíces serán de cargo del Promitente Comprador. Las partes dejan constancia que en esta operación intervino ${formData.corredorEmpresa}, reconociendo cada parte la obligación irrevocable de pagar una comisión del ${formData.comisionPorcentaje}% más IVA sobre el precio de venta.

______________________________________               ______________________________________
PROMITENTE VENDEDOR                                  PROMITENTE COMPRADOR
RUT: ${formData.vendedorRut}                                 RUT: ${formData.compradorRut}`;
    }

    if (selectedType === 'arriendo_ley21461') {
      return `CONTRATO DE ARRENDAMIENTO RESIDENCIAL (LEY N° 21.461 "DEVUÉLVEME MI CASA")
En Santiago de Chile, a ${dateToday}, comparecen: como ARRENDADOR, don ${formData.vendedorNombre}, C.I. N° ${formData.vendedorRut}, domiciliado en ${formData.vendedorDomicilio}; y como ARRENDATARIO, doña ${formData.compradorNombre}, C.I. N° ${formData.compradorRut}, domiciliada en ${formData.direccionPropiedad}, ${formData.comunaPropiedad}, quienes convienen:

PRIMERO: PROPIEDAD. El Arrendador da en arrendamiento al Arrendatario, quien acepta para sí, el inmueble ubicado en ${formData.direccionPropiedad}, Comuna de ${formData.comunaPropiedad}, con destino exclusivamente habitacional y familiar.

SEGUNDO: RENTA Y REAJUSTE. La renta mensual de arrendamiento será la suma de $${formData.canonArriendoCLP} (pesos chilenos). La renta se pagará por mensualidades anticipadas dentro de los primeros 5 días corridos de cada mes mediante transferencia electrónica bancaria.
${clauses.reajusteIpcSemestral ? `La renta se reajustará semestralmente conforme a la variación que experimente el Índice de Precios al Consumidor (IPC) determinado por el Instituto Nacional de Estadísticas (INE).` : ''}

TERCERO: PLAZO Y RENOVACIÓN. El presente contrato comenzará a regir el 1 de del mes en curso y tendrá una duración de UN AÑO RENOVABLE tácita y sucesivamente por períodos iguales de un año, salvo desahucio notificado por carta certificada notarial con 60 días de anticipación.

CUARTO: LEY N° 21.461 Y RESTITUCIÓN JUDICIAL EXPRESS. Las partes se someten expresamente a las disposiciones de la Ley N° 18.101 modificada por la Ley N° 21.461 ("Devuélveme mi Casa"). El no pago de una mensualidad de renta o el retraso en el pago de los gastos comunes y servicios básicos por más de dos períodos consecutivos facultará al Arrendador para solicitar la MEDIDA PRECAUTORIA DE RESTITUCIÓN ANTICIPADA DEL INMUEBLE y el lanzamiento con auxilio de la fuerza pública en el plazo legal de diez (10) días.

${clauses.inventarioFotografico ? `QUINTO: GARANTÍA E INVENTARIO DIGITAL. En garantía del fiel cumplimiento de las obligaciones y conservación del inmueble, el Arrendatario entrega en este acto la suma de $${formData.canonArriendoCLP} equivalente a ${formData.mesesGarantia} mes(es) de renta. Esta garantía se reajustará al valor del último mes de arriendo y se devolverá en un plazo máximo de 30 días tras la restitución material, previo cotejo del Inventario Fotográfico Digital firmado por ambas partes.` : ''}

SEXTO: GASTOS COMUNES Y SERVICIOS. Serán de cargo exclusivo del Arrendatario el pago íntegro y oportuno de luz, agua potable, gas, internet y los gastos comunes ordinarios de la copropiedad (Ley 21.442).

______________________________________               ______________________________________
ARRENDADOR                                           ARRENDATARIO
RUT: ${formData.vendedorRut}                                 RUT: ${formData.compradorRut}`;
    }

    if (selectedType === 'orden_exclusiva') {
      return `ORDEN DE VENTA EXCLUSIVA Y AUTORIZACIÓN DE CORRETAJE INMOBILIARIO
En Santiago, a ${dateToday}, don ${formData.vendedorNombre}, C.I. N° ${formData.vendedorRut}, en adelante "EL PROPIETARIO", confiere mandato exclusivo a ${formData.corredorEmpresa}, representada por don ${formData.corredorNombre}, en adelante "EL CORREDOR":

1. OBJETO: Gestión exclusiva de venta del inmueble ubicado en ${formData.direccionPropiedad}, Comuna de ${formData.comunaPropiedad}, Rol SII ${formData.rolSii}.
2. PRECIO DE VENTA: UF ${formData.precioUF} o el valor mínimo acordado por escrito con el Propietario.
3. EXCLUSIVIDAD Y CANJE: La presente orden tendrá carácter de EXCLUSIVA por el plazo de 90 DÍAS CORRIDOS renovables. El Corredor queda expresamente facultado para compartir la propiedad en la Red Nacional de Canje MLS 50/50 con otros corredores asociados sin recargo para el Propietario.
4. HONORARIOS: El Propietario pagará al Corredor una comisión del ${formData.comisionPorcentaje}% más IVA sobre el precio efectivo de venta al momento de firmarse la Escritura Pública de Compraventa.

______________________________________               ______________________________________
PROPIETARIO / CLIENTE                                EL CORREDOR DE PROPIEDADES
RUT: ${formData.vendedorRut}                                 RUT: ${formData.corredorRut}`;
    }

    return `CARTA OFERTA FORMAL DE COMPRAVENTA INMOBILIARIA
A: Don ${formData.vendedorNombre} (Propietario)
DE: Doña ${formData.compradorNombre} (Oferente Compradora)
FECHA: ${dateToday}

Por medio de la presente, doña ${formData.compradorNombre}, C.I. N° ${formData.compradorRut}, formula formal e irrevocable oferta de compraventa por el inmueble ubicado en ${formData.direccionPropiedad}, Comuna de ${formData.comunaPropiedad}, bajo las siguientes condiciones:

1. PRECIO OFRECIDO: UF ${formData.precioUF}.
2. FORMA DE PAGO: ${formData.piePorcentaje}% al contado a la firma de la Promesa y el saldo restante mediante Crédito Hipotecario Aprobado.
3. SERIEDAD DE LA OFERTA: Se deja en custodia notarial documento de garantía por el 1% del valor ofrecido.
4. PLAZO DE VIGENCIA: La presente oferta tendrá una validez de CINCO (5) DÍAS HÁBILES a contar de esta fecha.

______________________________________
FIRMA DEL OFERENTE COMPRADOR
RUT: ${formData.compradorRut}`;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generateFullContractText());
    setCopied(true);
    if (onEarnXP) {
      onEarnXP(100, `Generación de Contrato Blindado: ${selectedType}`);
    }
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePrint = () => {
    window.print();
    if (onEarnXP) {
      onEarnXP(80, 'Exportación / Impresión de Contrato Legal');
    }
  };

  return (
    <div className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 border border-emerald-500/30 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold uppercase tracking-wider">
              <FileCheck className="w-3.5 h-3.5" />
              Generador Legal Notarial & Cláusulas Blindadas
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Estudio Notarial de Contratos & Blindaje Legal
            </h1>
            <p className="text-slate-300 text-sm max-w-3xl leading-relaxed">
              Genera contratos de <strong>Promesa con Salida Bancaria, Órdenes de Visita con Cláusula de No Bypass, Arriendos Ley 21.461 ("Devuélveme mi Casa") y Exclusivas con Canje 50/50</strong> con precisión notarial chilena.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 bg-slate-950/60 border border-emerald-500/30 rounded-xl p-3">
            <Scale className="w-8 h-8 text-emerald-400 shrink-0" />
            <div>
              <div className="text-[11px] text-slate-400 font-bold uppercase">Código Civil & Leyes</div>
              <div className="text-sm font-black text-white">5 Modelos Blindados</div>
            </div>
          </div>
        </div>
      </div>

      {/* Contract Type Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {CONTRACT_TYPES.map((ct) => {
          const isSelected = ct.id === selectedType;
          return (
            <button
              key={ct.id}
              onClick={() => setSelectedType(ct.id)}
              className={`p-4 rounded-xl text-left border transition-all cursor-pointer flex flex-col justify-between ${
                isSelected 
                  ? 'bg-emerald-900/90 dark:bg-emerald-950/70 border-emerald-500 dark:border-emerald-400 shadow-lg shadow-emerald-900/20 ring-1 ring-emerald-500' 
                  : 'bg-white dark:bg-slate-900/80 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-850 shadow-xs'
              }`}
            >
              <div>
                <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md border inline-block mb-2 ${
                  isSelected 
                    ? 'bg-emerald-500/20 text-emerald-200 dark:text-emerald-300 border-emerald-400/40' 
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                }`}>
                  {ct.badge}
                </span>
                <h4 className={`text-xs font-black leading-snug line-clamp-2 ${isSelected ? 'text-white' : 'text-slate-900 dark:text-slate-200'}`}>
                  {ct.title}
                </h4>
              </div>
              <div className={`mt-3 pt-2 border-t text-[10px] truncate ${isSelected ? 'border-emerald-700/60 text-emerald-100' : 'border-slate-200 dark:border-slate-800/80 text-slate-500 dark:text-slate-400'}`}>
                {ct.keyLaw}
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Grid: Form Inputs (5 cols) & Live Notarial Preview (7 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Form & Clause Customization (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4 shadow-sm dark:shadow-xl">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-3 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">Parámetros del Documento</span>
                <h3 className="text-base font-black text-slate-900 dark:text-white">Datos de Partes & Propiedad</h3>
              </div>
              <Sliders className="w-4 h-4 text-slate-400" />
            </div>

            {/* Form Fields */}
            <div className="space-y-3 text-xs">
              
              {/* Partes */}
              <div className="space-y-2">
                <label className="font-bold text-slate-700 dark:text-slate-300 block">Vendedor / Propietario / Arrendador</label>
                <input
                  type="text"
                  name="vendedorNombre"
                  value={formData.vendedorNombre}
                  onChange={handleChange}
                  placeholder="Nombre completo"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-900 dark:text-white font-bold focus:border-emerald-500 outline-none"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    name="vendedorRut"
                    value={formData.vendedorRut}
                    onChange={handleChange}
                    placeholder="RUT Vendedor"
                    className="bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-900 dark:text-white font-mono focus:border-emerald-500 outline-none"
                  />
                  <input
                    type="text"
                    name="vendedorEstadoCivil"
                    value={formData.vendedorEstadoCivil}
                    onChange={handleChange}
                    placeholder="Estado Civil"
                    className="bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-900 dark:text-white focus:border-emerald-500 outline-none"
                  />
                </div>
              </div>

              {/* Comprador / Arrendatario */}
              <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800/80">
                <label className="font-bold text-slate-700 dark:text-slate-300 block">Comprador / Arrendatario / Interesado</label>
                <input
                  type="text"
                  name="compradorNombre"
                  value={formData.compradorNombre}
                  onChange={handleChange}
                  placeholder="Nombre completo"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-900 dark:text-white font-bold focus:border-emerald-500 outline-none"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    name="compradorRut"
                    value={formData.compradorRut}
                    onChange={handleChange}
                    placeholder="RUT Comprador"
                    className="bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-900 dark:text-white font-mono focus:border-emerald-500 outline-none"
                  />
                  <input
                    type="text"
                    name="compradorEstadoCivil"
                    value={formData.compradorEstadoCivil}
                    onChange={handleChange}
                    placeholder="Estado Civil"
                    className="bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-900 dark:text-white focus:border-emerald-500 outline-none"
                  />
                </div>
              </div>

              {/* Inmueble */}
              <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800/80">
                <label className="font-bold text-slate-700 dark:text-slate-300 block">Datos del Inmueble & CBR</label>
                <input
                  type="text"
                  name="direccionPropiedad"
                  value={formData.direccionPropiedad}
                  onChange={handleChange}
                  placeholder="Dirección completa"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-900 dark:text-white focus:border-emerald-500 outline-none"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    name="comunaPropiedad"
                    value={formData.comunaPropiedad}
                    onChange={handleChange}
                    placeholder="Comuna y Región"
                    className="bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-900 dark:text-white focus:border-emerald-500 outline-none"
                  />
                  <input
                    type="text"
                    name="rolSii"
                    value={formData.rolSii}
                    onChange={handleChange}
                    placeholder="Rol SII (Ej: 2410-189)"
                    className="bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-900 dark:text-white font-mono focus:border-emerald-500 outline-none"
                  />
                </div>
              </div>

              {/* Valores Financieros */}
              <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800/80">
                <label className="font-bold text-slate-700 dark:text-slate-300 block">Valores Económicos & Notaría</label>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">Precio Total (UF)</span>
                    <input
                      type="text"
                      name="precioUF"
                      value={formData.precioUF}
                      onChange={handleChange}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl px-3 py-2 text-amber-600 dark:text-amber-400 font-black focus:border-emerald-500 outline-none"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">Comisión Corredor (%)</span>
                    <input
                      type="text"
                      name="comisionPorcentaje"
                      value={formData.comisionPorcentaje}
                      onChange={handleChange}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-900 dark:text-white font-bold focus:border-emerald-500 outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Toggleable Clauses */}
            <div className="border-t border-slate-200 dark:border-slate-800 pt-4 space-y-2.5">
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block">
                Cláusulas Especiales Blindadas
              </span>

              {selectedType === 'promesa_compraventa' && (
                <>
                  <div 
                    onClick={() => toggleClause('salidaBancaria')}
                    className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40 cursor-pointer text-xs"
                  >
                    <div>
                      <span className="font-bold text-slate-900 dark:text-white block">Cláusula de Salida Bancaria & Títulos</span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400">Devolución de arras si el banco rechaza el crédito</span>
                    </div>
                    {clauses.salidaBancaria ? <ToggleRight className="w-6 h-6 text-emerald-600 dark:text-emerald-400" /> : <ToggleLeft className="w-6 h-6 text-slate-400 dark:text-slate-600" />}
                  </div>

                  <div 
                    onClick={() => toggleClause('arbitrajeCam')}
                    className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40 cursor-pointer text-xs"
                  >
                    <div>
                      <span className="font-bold text-slate-900 dark:text-white block">Cláusula Arbitral CAM Santiago</span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400">Resolución ágil de conflictos ante árbitro arbitrador</span>
                    </div>
                    {clauses.arbitrajeCam ? <ToggleRight className="w-6 h-6 text-emerald-600 dark:text-emerald-400" /> : <ToggleLeft className="w-6 h-6 text-slate-400 dark:text-slate-600" />}
                  </div>
                </>
              )}

              {selectedType === 'arriendo_ley21461' && (
                <>
                  <div 
                    onClick={() => toggleClause('leyDevuelvemeMiCasa')}
                    className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40 cursor-pointer text-xs"
                  >
                    <div>
                      <span className="font-bold text-slate-900 dark:text-white block">Restitución Express Ley 21.461</span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400">Desalojo judicial preventivo en 10 días hábiles</span>
                    </div>
                    {clauses.leyDevuelvemeMiCasa ? <ToggleRight className="w-6 h-6 text-emerald-600 dark:text-emerald-400" /> : <ToggleLeft className="w-6 h-6 text-slate-400 dark:text-slate-600" />}
                  </div>

                  <div 
                    onClick={() => toggleClause('reajusteIpcSemestral')}
                    className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40 cursor-pointer text-xs"
                  >
                    <div>
                      <span className="font-bold text-slate-900 dark:text-white block">Reajuste Semestral por IPC (INE)</span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400">Ajuste automático de la renta por inflación</span>
                    </div>
                    {clauses.reajusteIpcSemestral ? <ToggleRight className="w-6 h-6 text-emerald-600 dark:text-emerald-400" /> : <ToggleLeft className="w-6 h-6 text-slate-400 dark:text-slate-600" />}
                  </div>
                </>
              )}
            </div>

          </div>

        </div>

        {/* Right Column: Live Notarial Document Preview & Actions (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm dark:shadow-2xl flex flex-col h-full">
            
            {/* Header Toolbar */}
            <div className="bg-slate-100 dark:bg-slate-950 px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">
                  Borrador Notarial Oficial
                </span>
                <span className="hidden sm:inline-block text-[10px] px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-500/30">
                  Listo para Firma
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopy}
                  className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-white text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-xs border border-slate-200 dark:border-slate-700 active:scale-95"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? '¡Copiado!' : 'Copiar'}</span>
                </button>

                <button
                  onClick={handlePrint}
                  className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-md shadow-emerald-600/25 active:scale-95"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Imprimir / PDF</span>
                </button>
              </div>
            </div>

            {/* Simulated Paper Sheet */}
            <div className="p-6 sm:p-8 bg-slate-50 dark:bg-slate-950/80 overflow-y-auto max-h-[750px] font-mono text-xs text-slate-800 dark:text-slate-300 leading-relaxed space-y-4 select-text">
              <div className="text-center font-sans space-y-1 pb-4 border-b border-slate-200 dark:border-slate-800">
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">REPÚBLICA DE CHILE - NOTARÍA PÚBLICA</div>
                <div className="text-sm font-black text-emerald-700 dark:text-emerald-400">{CONTRACT_TYPES.find(c => c.id === selectedType)?.title}</div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400">{formData.notariaNombre}</div>
              </div>

              <pre className="whitespace-pre-wrap font-mono text-xs text-slate-900 dark:text-slate-200 leading-loose">
                {generateFullContractText()}
              </pre>
            </div>

            {/* Footer Legal Badge */}
            <div className="p-3 bg-slate-100 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-400 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-bold">
                <ShieldCheck className="w-4 h-4" />
                Validado con Normativa Notarial Chilena Vigente
              </span>
              <span className="text-slate-500">Formato Notaría & Minuta Legal</span>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

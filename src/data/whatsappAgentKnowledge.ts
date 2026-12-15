import { 
  WhatsAppCaseAnalysis, 
  WhatsAppMessageTemplate, 
  WhatsAppDocumentItem, 
  WhatsAppStepItem,
  WhatsAppCommissionCalc,
  WhatsAppRiskScanResult,
  WhatsAppRiskItem
} from '../types';

export interface WhatsAppPresetCase {
  id: string;
  title: string;
  category: string;
  badge: string;
  sampleMessage: string;
}

export const WHATSAPP_PRESET_CASES: WhatsAppPresetCase[] = [
  {
    id: 'case-venta-canje',
    title: 'Venta Depto en Providencia (Canje en Red)',
    category: 'Venta & Canje',
    badge: 'Venta 50/50',
    sampleMessage: 'Colegas: Tengo a la venta departamento en Providencia (sector Pedro de Valdivia / Pocuro). 2D + 2B + 1E + 1B, 78 m2 útiles. 5.800 UF conversable. Dueño apurado por viaje. Comparto comisión 50/50 con colega que tenga comprador calificado. ¿Quién tiene interesados?'
  },
  {
    id: 'case-arriendo-casa',
    title: 'Arriendo Casa en Maipú (Primera vez arrendando)',
    category: 'Arriendo Habitacional',
    badge: 'Arriendo',
    sampleMessage: 'Hola grupo, tengo una clienta que quiere poner en arriendo su casa en Maipú (sector Ciudad Satélite) en $650.000 mensuales. La casa está desocupada pero ella nunca ha arrendado y me pregunta qué papeles pedir a los postulantes, qué pedirle a ella como dueña y cómo blindar el arriendo con la ley nueva.'
  },
  {
    id: 'case-busqueda-red',
    title: 'Búsqueda en Red: Cliente con Crédito Aprobado',
    category: 'Canje / Búsqueda',
    badge: 'Comprador Listo',
    sampleMessage: 'Colegas red WhatsApp: Tengo matrimonio joven con carta de preaprobación bancaria de crédito hipotecario vigente por hasta 4.200 UF + subsidio o pie listo. Buscan departamento de 2 o 3 dormitorios en La Florida, Macul o San Miguel, cerca de metro. ¿Quién tiene opciones para canje inmediato?'
  },
  {
    id: 'case-herencia-sucesion',
    title: 'Venta de Casa en Sucesión / Herencia Familiar',
    category: 'Herencia & Legal',
    badge: 'Complejidad Legal',
    sampleMessage: 'Consulta colegas: Me llegó una casa en Ñuñoa para venta en 7.500 UF, pero el dueño falleció el año pasado. Están los 3 hijos y la viuda. Me dicen que quieren vender urgente, pero aún no inscriben la posesión efectiva en el Conservador. ¿Cómo inicio esto sin cometer errores?'
  },
  {
    id: 'case-parcela-rural',
    title: 'Venta de Parcela Rural 5.000 m² con Rol Propio',
    category: 'Terrenos & Parcelas',
    badge: 'Subdivisión SAG',
    sampleMessage: 'Vendo parcela de 5.000 m2 en sector Los Niches, Curicó. Con rol propio individual, portón de acceso, factibilidad de luz y derechos de agua de riego inscritos. 1.350 UF. ¿Qué documentos debo pedir al dueño antes de empezar a ofrecerla en la red para no tener problemas?'
  }
];

// -------------------------------------------------------------
// HELPER 1: CALCULADORA DE COMISIONES & REPARTO DE CANJE
// -------------------------------------------------------------
export function extractCommissionData(message: string, operationType: string): WhatsAppCommissionCalc {
  const isRent = operationType === 'Arriendo';
  
  // Buscar UF
  const ufMatch = message.match(/(\d+(?:[.,]\d+)?)\s*(?:uf|u\.f\.)/i);
  if (ufMatch) {
    const val = parseFloat(ufMatch[1].replace(',', '.'));
    if (!isNaN(val) && val > 0) {
      return {
        extractedValue: val,
        currency: 'UF',
        operation: isRent ? 'Arriendo' : 'Venta',
        captadorPct: isRent ? 50 : 2,
        colocadorPct: isRent ? 50 : 2,
        fullPct: isRent ? 100 : 4
      };
    }
  }

  // Buscar Pesos $
  const clpMatch = message.match(/\$\s*(\d{1,3}(?:\.\d{3})+|\d+)/);
  if (clpMatch) {
    const cleanStr = clpMatch[1].replace(/\./g, '');
    const val = parseInt(cleanStr, 10);
    if (!isNaN(val) && val > 0) {
      return {
        extractedValue: val,
        currency: 'CLP',
        operation: isRent ? 'Arriendo' : 'Venta',
        captadorPct: isRent ? 50 : 2,
        colocadorPct: isRent ? 50 : 2,
        fullPct: isRent ? 100 : 4
      };
    }
  }

  // Si no se encuentra explícito, asignar valores de mercado por defecto
  return {
    extractedValue: isRent ? 650000 : 5800,
    currency: isRent ? 'CLP' : 'UF',
    operation: isRent ? 'Arriendo' : 'Venta',
    captadorPct: isRent ? 50 : 2,
    colocadorPct: isRent ? 50 : 2,
    fullPct: isRent ? 100 : 4
  };
}

// -------------------------------------------------------------
// HELPER 2: ESCÁNER DE RIESGOS Y FILTRO ANTI-TRAMPAS
// -------------------------------------------------------------
export function generateRiskScan(message: string, operationType: string): WhatsAppRiskScanResult {
  const lower = message.toLowerCase();
  const risks: WhatsAppRiskItem[] = [];
  let score = 100;

  // 1. Detección de número o dirección exacta
  const addressMatch = message.match(/(?:calle|av|avenida|pasaje|n°|nro|#)\s*[\w\s]+\d{2,5}/i) || message.match(/\b\d{3,5}\b/);
  if (addressMatch) {
    score -= 30;
    risks.push({
      level: 'alta',
      title: 'Peligro de Salto de Comisión (Dirección o Numeración Expuesta)',
      detail: `El texto contiene datos o numeración que podrían identificar el inmueble exacto (${addressMatch[0]}).`,
      solution: 'NUNCA reenvíes el aviso con la dirección exacta a colegas o clientes sin antes tener firmado el Convenio de Canje o la Orden de Visita con cláusula penal.'
    });
  }

  // 2. Trato directo o sin comisión
  if (lower.includes('trato directo') || lower.includes('sin comision') || lower.includes('sin comisión') || lower.includes('dueño directo')) {
    score -= 35;
    risks.push({
      level: 'alta',
      title: 'Riesgo de Honorarios no Reconocidos ("Trato Directo")',
      detail: 'El aviso insinúa trato directo con dueño, lo que indica que el propietario podría no estar dispuesto a pagar el 2% o 50% de corretaje.',
      solution: 'Contacta al propietario únicamente para formalizar una Orden de Venta/Arriendo firmada antes de hacer cualquier gestión.'
    });
  }

  // 3. Cesión de derechos o terreno sin rol propio
  if (lower.includes('cesión de derecho') || lower.includes('cesion de derecho') || lower.includes('sin rol') || lower.includes('derechos sobre terreno')) {
    score -= 40;
    risks.push({
      level: 'alta',
      title: 'Alerta Legal Crítica: Posible Loteo Irregular (DL 3.516 / LGUC 138)',
      detail: 'Vender cesión de derechos sobre inmuebles que no tienen rol propio individual asignado por el SII está severamente sancionado por la ley chilena.',
      solution: 'Exige el Certificado de Asignación de Rol del SII y el Plano Archivado en el CBR. Si no tiene rol propio individual, descarta el negocio.'
    });
  }

  // 4. Venta con urgencia o apuro
  if (lower.includes('apurado') || lower.includes('urgente') || lower.includes('remate') || lower.includes('por viaje urgente')) {
    score -= 15;
    risks.push({
      level: 'media',
      title: 'Alerta por Apremio Financiero o Posible Deuda/Embargo',
      detail: 'Cuando un propietario está "apurado", suele haber deudas bancarias acumuladas, embargos en curso o remates judiciales inminentes.',
      solution: 'Revisa de inmediato el Certificado de Hipotecas, Gravámenes y Prohibiciones (GP) en el CBR para verificar si existe juicio ejecutivo o medida precautoria.'
    });
  }

  // 5. Falta de especificación de estacionamiento o bodega en departamento
  if ((lower.includes('depto') || lower.includes('departamento')) && !lower.includes('estacionamiento') && !lower.includes('bodega')) {
    score -= 10;
    risks.push({
      level: 'baja',
      title: 'Ficha Incompleta (Estacionamiento y Bodega no Claros)',
      detail: 'El aviso no aclara si el valor incluye estacionamiento y bodega (lo que altera el precio de mercado entre 300 y 500 UF).',
      solution: 'Pregunta al colega captador el desglose de roles de avalúo: si son roles independientes o si se venden por separado.'
    });
  }

  // 6. Si no hay exclusividad mencionada
  if (!lower.includes('exclusiv') && !lower.includes('mandato')) {
    score -= 10;
    risks.push({
      level: 'baja',
      title: 'Sin Exclusividad Declarada (Aviso Multilistado)',
      detail: 'Es probable que la propiedad esté publicada por 3 o más corredores con fotos distintas y hasta precios diferentes.',
      solution: 'Pregunta al captador: "¿Tienes la orden exclusiva firmada o es orden simple?" para saber qué tan blindado está el negocio.'
    });
  }

  const finalScore = Math.max(20, Math.min(100, score));
  let verdict: WhatsAppRiskScanResult['verdict'] = 'Seguro para Canje';
  if (finalScore < 60) {
    verdict = 'Alto Riesgo de Bypass o Problema Legal';
  } else if (finalScore < 85) {
    verdict = 'Riesgo Moderado';
  }

  return {
    securityScore: finalScore,
    verdict,
    risks
  };
}

// -------------------------------------------------------------
// HELPER 3: GENERADOR DE "FICHA CIEGA" PARA WHATSAPP
// -------------------------------------------------------------
export function generateBlindListingCopy(
  message: string, 
  analysis: WhatsAppCaseAnalysis,
  format: 'emoji' | 'symbols' | 'clean' = 'emoji'
): string {
  const isRent = analysis.operationType === 'Arriendo';
  
  // Extraer comuna o sector aproximado
  const comunaMatch = message.match(/(?:en|sector|comuna)\s+([A-ZÁÉÍÓÚÑ][a-záéíóúñ]+(?:\s+[A-ZÁÉÍÓÚÑ][a-záéíóúñ]+)?)/);
  const location = comunaMatch ? comunaMatch[1] : 'Excelente sector';

  // Extraer dormitorios y baños
  const dormMatch = message.match(/(\d+)\s*(?:d|dorm|dormitorios)/i);
  const bathMatch = message.match(/(\d+)\s*(?:b|bañ|baños)/i);
  const areaMatch = message.match(/(\d+)\s*(?:m2|m²|metros)/i);
  const priceMatch = message.match(/(\d+(?:[.,]\d+)?\s*uf|\$\s*[\d.]+|\d+\s*mil)/i);

  const dorms = dormMatch ? dormMatch[1] : '2 - 3';
  const baths = bathMatch ? bathMatch[1] : '2';
  const area = areaMatch ? `${areaMatch[1]} m²` : 'Superficie amplia y optimizada';
  const price = priceMatch ? priceMatch[0] : (isRent ? '$650.000 / mes' : 'Valor de Ocasión');

  if (format === 'symbols') {
    return `⭐ ¡NUEVA OPORTUNIDAD EN ${isRent ? 'ARRIENDO' : 'VENTA'}! ⭐
• Sector: ${location} (Conectividad total, barrio residencial seguro)

[CARACTERÍSTICAS PRINCIPALES]
✓ ${dorms} Dormitorios amplios y luminosos
✓ ${baths} Baños completos
✓ Superficie: ${area}
✓ Estacionamiento y Bodega incluidos
✓ Edificio con seguridad 24/7, accesos controlados y amenidades

• VALOR: ${price}
• ESTADO LEGAL: Títulos al día, sin trabas legales y listo para habitar.

• ¿Buscas una propiedad como esta o quieres coordinar visita privada?
Escríbeme directo por WhatsApp:
► [Tu Nombre | Tu Inmobiliaria]
► WhatsApp Directo: [Tu Teléfono]

*(Ficha protegida para clientes calificados. Coordinación con orden previa).*`;
  }

  if (format === 'clean') {
    return `OPORTUNIDAD INMOBILIARIA EN ${isRent ? 'ARRIENDO' : 'VENTA'}
Sector: ${location} (Conectividad y alta plusvalía)

CARACTERÍSTICAS:
- Dormitorios: ${dorms}
- Baños: ${baths}
- Superficie: ${area}
- Estacionamiento y Bodega: Incluidos
- Edificio / Seguridad: Accesos controlados 24/7 y amenidades

VALOR: ${price}
SITUACIÓN LEGAL: Títulos ajustados a derecho, disponible para coordinar visitas.

COORDINACIÓN DIRECTA:
[Tu Nombre | Tu Inmobiliaria]
Contacto / WhatsApp: [Tu Teléfono]

(Ficha confidencial para clientes calificados previa suscripción de Orden de Visita).`;
  }

  // Formato por defecto: Emojis inmobiliarios
  return `🌟 ¡NUEVA OPORTUNIDAD EN ${isRent ? 'ARRIENDO' : 'VENTA'}! 🌟
📍 Sector: ${location} (Conectividad total, barrio residencial seguro)

✨ CARACTERÍSTICAS PRINCIPALES:
🛌 ${dorms} Dormitorios amplios y luminosos
🚿 ${baths} Baños completos
📐 ${area}
🚗 Estacionamiento y Bodega incluidos
🏢 Edificio con seguridad 24/7, accesos controlados y amenidades

💰 VALOR: ${price}
📄 ESTADO LEGAL: Títulos al día, sin trabas legales y listo para habitar.

📲 ¿Buscas una propiedad como esta o quieres coordinar visita privada?
Escríbeme directo por WhatsApp al link:
👉 [Tu Nombre | Tu Inmobiliaria]
📞 WhatsApp Directo: [Tu Teléfono]

*(Ficha protegida para clientes calificados. Coordinación con orden previa).*`;
}

// -------------------------------------------------------------
// HELPER 4: GENERADOR DE "CONVENIO DE CANJE INMOBILIARIO" LISTO
// -------------------------------------------------------------
export function generateCanjeContract(analysis: WhatsAppCaseAnalysis, message: string): string {
  const today = new Date().toLocaleDateString('es-CL', { day: '2-digit', month: 'long', year: 'numeric' });
  const isRent = analysis.operationType === 'Arriendo';

  return `CONVENIO DE CANJE Y COLABORACIÓN INMOBILIARIA ENTRE CORREDORES

En Santiago de Chile, a ${today}, comparecen:

DE UNA PARTE, don/doña [NOMBRE DEL CORREDOR CAPTADOR], Cédula de Identidad N° [RUT], con domicilio en [DOMICILIO / COMUNA], en adelante el "CORREDOR CAPTADOR";

Y DE OTRA PARTE, don/doña [NOMBRE DEL CORREDOR COLOCADOR], Cédula de Identidad N° [RUT], con domicilio en [DOMICILIO / COMUNA], en adelante el "CORREDOR COLOCADOR";

Quienes convienen el siguiente acuerdo de canje profesional:

PRIMERO: OBJETO DEL CANJE
El CORREDOR CAPTADOR declara contar con la debida autorización (Orden de Venta / Mandato) por parte del propietario del inmueble tipología [TIPOLOGÍA / COMUNA REFERENCIAL OBJETO DEL AVISO], para su comercialización en ${analysis.operationType}.
Por su parte, el CORREDOR COLOCADOR declara contar con un cliente prospecto calificado, interesado en evaluar y eventualmente adquirir o arrendar dicho inmueble.

SEGUNDO: CONFIDENCIALIDAD Y BLINDAJE DE INFORMACIÓN
El CORREDOR COLOCADOR se compromete formalmente a no contactar directa ni indirectamente al propietario del inmueble, ni proporcionar a terceros los datos sensibles del inmueble (dirección exacta, Rol de Avalúo o antecedentes de dominio) sin la autorización expresa y por escrito del CORREDOR CAPTADOR.

TERCERO: REPARTO DE HONORARIOS (REGLA 50/50)
Las partes acuerdan que los honorarios profesionales por la intermediación se estructuran de la siguiente forma:
- El CORREDOR CAPTADOR percibirá íntegramente la comisión que corresponde al PROPIETARIO (${isRent ? '50% del primer mes de arriendo + IVA' : '2% + IVA del precio final de venta'}).
- El CORREDOR COLOCADOR percibirá íntegramente la comisión que corresponde al COMPRADOR / ARRENDATARIO (${isRent ? '50% del primer mes de arriendo + IVA' : '2% + IVA del precio final de venta'}).
Ambas partes responderán por la emisión de sus respectivas boletas de honorarios o facturas comerciales ante el SII.

CUARTO: ORDEN DE VISITA OBLIGATORIA
Toda visita presencial al inmueble deberá realizarse con la suscripción previa y obligatoria de la "Orden de Visita con Reconocimiento de Honorarios" por parte del cliente interesado traído por el CORREDOR COLOCADOR.

QUINTO: CLÁUSULA PENAL POR SALTO O BYPASS
Si cualquiera de las partes, o sus clientes vinculados, realiza la operación final eludiendo la participación o el cobro de honorarios de la otra parte, la parte infractora deberá pagar a la parte afectada una indemnización compensatoria equivalente al doble de la comisión que le hubiere correspondido, fijada desde ya en el equivalente a [100 UF / Monto Acordado], sin perjuicio de las acciones legales indemnizatorias correspondientes.

SEXTO: VIGENCIA
El presente convenio tendrá una vigencia de 180 días corridos a contar de esta fecha.

En comprobante de aceptación y conformidad, las partes suscriben el presente acuerdo en dos ejemplares del mismo tenor y fecha.


__________________________________          __________________________________
FIRMA: [CORREDOR CAPTADOR]                  FIRMA: [CORREDOR COLOCADOR]
RUT:                                        RUT:
TELÉFONO / WHATSAPP:                        TELÉFONO / WHATSAPP:`;
}

function getBaseAnalysis(message: string, operationHint?: string): WhatsAppCaseAnalysis {
  const lower = message.toLowerCase();

  // 1. Detectar tipo de operación
  let operationType: WhatsAppCaseAnalysis['operationType'] = 'Venta';
  
  if (lower.includes('arriend') || lower.includes('alquil') || operationHint === 'Arriendo') {
    operationType = 'Arriendo';
  } else if (lower.includes('herenci') || lower.includes('falleci') || lower.includes('posesión efectiva') || lower.includes('sucesió')) {
    operationType = 'Herencia / Sucesión';
  } else if (lower.includes('parcela') || lower.includes('terreno') || lower.includes('hectárea') || lower.includes('loteo') || lower.includes('sag')) {
    operationType = 'Terreno / Parcela';
  } else if (lower.includes('oficina') || lower.includes('local') || lower.includes('galpón') || lower.includes('bodega') || lower.includes('comercial')) {
    operationType = 'Comercial / Oficina';
  } else if (lower.includes('canje') || lower.includes('comparto comisión') || lower.includes('colega') || lower.includes('50/50') || lower.includes('busco') || lower.includes('tengo cliente')) {
    operationType = 'Canje Inmobiliario';
  }

  // Si es ARRIENDO
  if (operationType === 'Arriendo') {
    return {
      operationType: 'Arriendo',
      summary: 'Operación de corretaje de arriendo habitacional en Chile regulada por la Ley 18.101 y modificada por la Ley 21.461 (Devuélveme mi Casa). Requiere filtro riguroso de solvencia crediticia y blindaje de inventario notarial.',
      urgencyLevel: 'Alta',
      estimatedPriceInsight: 'Honorarios estándar del corredor: 50% de un mes de renta cobrado al Arrendador + 50% cobrado al Arrendatario (+ IVA con boleta/factura).',
      goldenRule: 'Regla de oro: NUNCA entregues las llaves ni permitas la mudanza sin el contrato de arriendo firmado en notaría (o firma digital avanzada certificada), el pago completo del primer mes de arriendo, mes de garantía y salvoconducto de mudanza.',
      commissionProtectionStrategy: 'Haz firmar la "Orden de Visita con Reconocimiento de Honorarios" al postulante antes de entrar a la propiedad y la "Orden de Arriendo con Exclusividad" al dueño. Si trabajas con un colega en WhatsApp, firmen el "Convenio de Canje 50/50" antes de revelar la dirección exacta.',
      firstActionSteps: [
        {
          phase: 'Paso 1',
          title: 'Blindaje con el Propietario (Mandato de Arriendo)',
          description: 'Reúnete o contacta a la dueña y hazle firmar la Orden de Arriendo. Fija el canon de arriendo, condiciones (si acepta mascotas, plazo de 1 año renovable) y tu comisión del 50% + IVA.',
          timing: 'Día 1 (Inmediato)',
          isCritical: true,
          actionScript: 'Estimada propietaria, para proteger su inmueble y trabajar de forma seria, formalizamos la Orden de Arriendo donde definimos el perfil ideal de arrendatario y las garantías.'
        },
        {
          phase: 'Paso 2',
          title: 'Recolección de Documentos del Inmueble',
          description: 'Pide al propietario el certificado de dominio vigente o escritura, últimas cuentas de servicios básicos (luz, agua, gas) pagadas y comprobante de gastos comunes al día emitido por la administración.',
          timing: 'Días 1 - 2',
          isCritical: true
        },
        {
          phase: 'Paso 3',
          title: 'Levantamiento Visual e Inventario Detallado',
          description: 'Visita la propiedad de día. Toma fotos profesionales en formato horizontal y vertical (para Instagram/Reels) y elabora el Acta de Inventario Inicial (estado de paredes, artefactos, llaves, medidores).',
          timing: 'Día 2',
          isCritical: false
        },
        {
          phase: 'Paso 4',
          title: 'Publicación y Filtro Estricto de Postulantes',
          description: 'No muestres a cualquiera. Exige por WhatsApp que los interesados envíen previamente sus antecedentes financieros. Regla chilena: Ingreso líquido demostrable de 3 veces el valor del arriendo (se puede complementar con pareja o aval).',
          timing: 'Días 3 - 7',
          isCritical: true
        },
        {
          phase: 'Paso 5',
          title: 'Cierre Notarial & Ley Devuélveme mi Casa',
          description: 'Redacta el contrato de arriendo incorporando la cláusula especial de sometimiento al procedimiento monitorio de la Ley 21.461, cláusula de Dicom por morosidad y firma del Codeudor Solidario (aval).',
          timing: 'Cierre',
          isCritical: true
        }
      ],
      requiredDocuments: [
        {
          id: 'doc-arr-1',
          category: 'Propietario',
          name: 'Copia de Cédula y Acreditación de Dominio',
          description: 'Cédula de identidad del dueño y Certificado de Dominio Vigente (o escritura de compraventa) que acredite facultad de arrendar.',
          validity: 'Vigente',
          whereToGet: 'Conservador de Bienes Raíces (CBR) o Carpeta del dueño',
          required: true
        },
        {
          id: 'doc-arr-2',
          category: 'Propietario',
          name: 'Certificado de Gastos Comunes y Cuentas al Día',
          description: 'Comprobante de administración de no adeudar gastos comunes y boletas pagadas de luz, agua y gas.',
          validity: 'Último mes emitido',
          whereToGet: 'Administración del edificio / Portales de servicios',
          required: true
        },
        {
          id: 'doc-arr-3',
          category: 'Postulante / Comprador',
          name: '3 Últimas Liquidaciones de Sueldo (o Carpeta Tributaria)',
          description: 'Para dependientes: 3 últimas liquidaciones (ingreso líquido 3x arriendo). Para independientes: Carpeta Tributaria para solicitar créditos del SII con últimos 12 IVA (F29) y última Declaración de Renta (F22).',
          validity: 'Últimos 3 meses',
          whereToGet: 'Empleador o Portal SII',
          required: true
        },
        {
          id: 'doc-arr-4',
          category: 'Postulante / Comprador',
          name: 'Certificado de Cotizaciones Previsionales AFP',
          description: 'Certificado histórico de los últimos 12 meses continuos de cotizaciones con RUT del empleador.',
          validity: 'Últimos 30 días',
          whereToGet: 'Sitio web de la AFP respectiva (gratuito)',
          required: true
        },
        {
          id: 'doc-arr-5',
          category: 'Postulante / Comprador',
          name: 'Certificado Dicom Platinum 360 / Equifax o Destácame',
          description: 'Informe comercial exhaustivo sin morosidades, protestos ni deudas vigentes en cobranza judicial.',
          validity: 'Máximo 15 días',
          whereToGet: 'Equifax, Destácame, o Sinacofi',
          required: true
        },
        {
          id: 'doc-arr-6',
          category: 'Postulante / Comprador',
          name: 'Antecedentes del Aval / Codeudor Solidario',
          description: 'El aval debe presentar exactamente la misma carpeta económica que el titular (liquidaciones, AFP y Dicom limpio).',
          validity: 'Al día',
          whereToGet: 'Proporcionado por el postulante',
          required: true
        },
        {
          id: 'doc-arr-7',
          category: 'Notarial',
          name: 'Salvoconducto de Mudanza (Ley 20.227)',
          description: 'Declaración jurada ante notario del propietario o arrendatario saliente autorizando el traslado de enseres.',
          validity: 'Fecha de mudanza',
          whereToGet: 'Notaría donde se ubica la propiedad o Notaría Digital',
          required: true
        }
      ],
      whatsAppTemplates: [
        {
          id: 'wa-arr-dueno',
          target: 'Propietario / Dueño',
          title: 'Mensaje para pedir la propiedad y antecedentes al Dueño',
          description: 'Tono profesional, cordial y enfocado en la seguridad y tranquilidad del propietario.',
          messageText: `¡Hola [Nombre del Dueño]! Qué gusto saludarte. Te escribe [Tu Nombre], corredor de propiedades.

Me alegra mucho que quieras poner en arriendo tu propiedad en [Comuna/Sector]. Para tu total tranquilidad, mi gestión incluye un filtro riguroso de los postulantes (revisión de Dicom 360, ingresos 3x demostrables, cotizaciones AFP y aval solidario), además de un contrato blindado con la Ley Devuélveme mi Casa (Ley 21.461).

Para comenzar con la ficha y la Orden de Arriendo, te pido por favor si me puedes enviar:
1. Copia de tu cédula de identidad por ambos lados.
2. Certificado de dominio vigente o copia simple de la escritura.
3. Últimas boletas pagadas de luz, agua y gastos comunes.

¿Te acomoda que coordinemos una visita breve mañana para tomar fotos profesionales y levantar el inventario? Quedo atento, ¡saludos cordiales!`
        },
        {
          id: 'wa-arr-postulante',
          target: 'Cliente Interesado',
          title: 'Filtro y Requisitos para enviar a postulantes por WhatsApp',
          description: 'Filtra de inmediato a personas no calificadas antes de perder tiempo en visitas.',
          messageText: `¡Hola! Gracias por tu interés en la propiedad en arriendo en [Comuna].

Para coordinar la visita a la propiedad, el propietario nos solicita una pre-evaluación financiera de los postulantes. Los requisitos estándar son:
✅ Renta líquida demostrable mínima de $[Valor 3x] (se puede complementar entre quienes habitarán).
✅ 3 últimas liquidaciones de sueldo y contrato de trabajo indefinido.
✅ Certificado histórico de 12 cotizaciones AFP.
✅ Certificado Dicom Platinum 360 (sin morosidades ni protestos).
✅ Aval o Codeudor Solidario que cumpla los mismos requisitos.

Al momento de concretar se cancela:
- 1 Mes de arriendo por adelantado.
- 1 Mes de garantía (custodiado).
- 50% de un mes de arriendo + IVA por concepto de corretaje.
- Gastos notariales de contrato ($15.000 a $20.000 aprox).

Si cuentas con estos antecedentes, confírmame para coordinar el horario de visita. ¡Quedo atento!`
        },
        {
          id: 'wa-arr-red',
          target: 'Colega de Red (WhatsApp)',
          title: 'Respuesta al grupo de WhatsApp para ofrecer o solicitar canje',
          description: 'Propuesta de canje formal y ético 50/50 respetando las normas del grupo.',
          messageText: `Colega [Nombre], ¡hola! Vi tu publicación sobre el arriendo en [Comuna]. 

Tengo un postulante muy bien calificado (renta sobre 3x arriendo, Dicom Platinum impecable y aval con respaldo patrimonial) buscando arriendo urgente en ese sector. 

¿Estás abierto a canje 50/50 de honorarios (tú cobras al propietario y yo al arrendatario)? Si es así, te escribo por privado para firmar el Convenio de Canje y coordinar la visita de inmediato. ¡Saludos!`
        }
      ],
      redFlags: [
        '⚠️ Postulantes que ofrecen pagar 3 o 6 meses por adelantado a cambio de NO presentar Dicom ni liquidaciones (alto riesgo de actividades ilícitas o subarriendo ilegal).',
        '⚠️ Publicar la dirección exacta y número de casa en grupos abiertos de WhatsApp (facilita que personas inescrupulosas contacten al dueño directamente por fuera).',
        '⚠️ No firmar el Acta de Entrega con inventario fotográfico de artefactos y estado de pintura.',
        '⚠️ Usar contratos genéricos de internet que no contengan la cláusula del procedimiento monitorio de la Ley 21.461.'
      ]
    };
  }

  // Si es HERENCIA / SUCESIÓN
  if (operationType === 'Herencia / Sucesión') {
    return {
      operationType: 'Herencia / Sucesión',
      summary: 'Venta de inmueble proveniente de una sucesión hereditaria. En Chile, nadie puede vender una propiedad heredada sin que se haya tramitado la Posesión Efectiva, el pago o exención del Impuesto a las Herencias ante el SII y las 3 inscripciones en el Conservador de Bienes Raíces (CBR).',
      urgencyLevel: 'Crítica',
      estimatedPriceInsight: 'Comisión estándar: 2% + IVA al vendedor y 2% + IVA al comprador. Requiere asesoría legal cercana.',
      goldenRule: 'Regla de oro: TODOS los herederos deben firmar de común acuerdo (la viuda/cónyuge sobreviviente y todos los hijos). Si uno solo se opone, NO se puede vender el 100% de la propiedad.',
      commissionProtectionStrategy: 'Haz firmar la Orden de Venta por TODOS los herederos o por quien tenga un mandato notarial amplio con facultad expresa de vender suscrito por los demás. Si un heredero vive en el extranjero o en otra región, requiere mandato por escritura pública.',
      firstActionSteps: [
        {
          phase: 'Paso 1',
          title: 'Verificar el Estado de la Posesión Efectiva',
          description: 'Pregunta si la posesión efectiva ya fue concedida por el Registro Civil (si no hay testamento) o por el Juzgado Civil (si hubo testamento). Solicita el Auto de Posesión Efectiva y el inventario de bienes.',
          timing: 'Día 1',
          isCritical: true,
          actionScript: 'Estimada familia: para que el banco del futuro comprador apruebe la compraventa, la ley exige que el dominio esté regularizado a nombre de todos los herederos en el Conservador. Revisemos juntos qué inscripciones faltan.'
        },
        {
          phase: 'Paso 2',
          title: 'Comprobar el Trámite en el SII (Impuesto a la Herencia)',
          description: 'Revisa si ya cuentan con el Certificado de Exención o Giro Pagado del Impuesto a las Asignaciones Hereditarias (Formulario F-4412 del SII). Sin esto, el Conservador no inscribe.',
          timing: 'Días 2 - 3',
          isCritical: true
        },
        {
          phase: 'Paso 3',
          title: 'Inscripciones en el Conservador (CBR)',
          description: 'Deben estar inscritas: 1) La Posesión Efectiva en el Registro de Propiedad. 2) La Inscripción Especial de Herencia del inmueble a nombre de la comunidad hereditaria.',
          timing: 'Días 3 - 5',
          isCritical: true
        },
        {
          phase: 'Paso 4',
          title: 'Firma de Orden de Venta por el 100% de la Comunidad',
          description: 'Nunca salgas a vender con la firma de un solo hermano si los otros no han autorizado por escrito. Fija el precio mediante un ACM realista y acuerda la forma de pago.',
          timing: 'Previo a publicar',
          isCritical: true
        }
      ],
      requiredDocuments: [
        {
          id: 'doc-her-1',
          category: 'Propietario',
          name: 'Resolución de Posesión Efectiva del Registro Civil',
          description: 'Documento oficial con el listado de herederos y el inventario solemne de bienes declarados.',
          validity: 'Vigente',
          whereToGet: 'Servicio de Registro Civil e Identificación (online)',
          required: true
        },
        {
          id: 'doc-her-2',
          category: 'SII & Tesorería',
          name: 'Certificado de Impuesto a la Herencia del SII (F-4412)',
          description: 'Certificado que acredita que la herencia pagó impuesto o se encuentra totalmente exenta.',
          validity: 'Definitivo',
          whereToGet: 'Servicio de Impuestos Internos (SII)',
          required: true
        },
        {
          id: 'doc-her-3',
          category: 'CBR',
          name: 'Inscripción Especial de Herencia',
          description: 'Inscripción en el Conservador de Bienes Raíces respectivo donde el inmueble queda a nombre de la comunidad de herederos.',
          validity: 'Últimos 30 días',
          whereToGet: 'Conservador de Bienes Raíces (CBR) de la comuna',
          required: true
        },
        {
          id: 'doc-her-4',
          category: 'CBR',
          name: 'Certificado de Dominio Vigente y GP a nombre de la Comunidad',
          description: 'Certificados que acreditan dominio y ausencia de gravámenes o embargos sobre los derechos hereditarios.',
          validity: 'Menor a 30 días',
          whereToGet: 'Conservador de Bienes Raíces (CBR)',
          required: true
        },
        {
          id: 'doc-her-5',
          category: 'Notarial',
          name: 'Mandato Notarial Especial (si algún heredero no asiste)',
          description: 'Poder por escritura pública otorgado ante notario con facultad expresa de prometer vender y transferir el inmueble.',
          validity: 'Al día',
          whereToGet: 'Notaría Pública',
          required: false
        }
      ],
      whatsAppTemplates: [
        {
          id: 'wa-her-dueno',
          target: 'Propietario / Dueño',
          title: 'Mensaje para orientar a la familia heredera con empatía y claridad',
          description: 'Explica los pasos legales sin asustar a los herederos y posicionándote como su asesor experto.',
          messageText: `¡Hola [Nombre del Contacto]! Un saludo muy cordial.

Respecto a la venta de la propiedad de [Comuna/Dirección]: entiendo perfectamente la situación familiar y que quieran resolver la venta con la mayor agilidad posible.

Como su corredor de confianza, les aseguro que el proceso se puede llevar con éxito, pero para que cualquier banco apruebe el crédito del futuro comprador (o un comprador al contado firme en notaría sin riesgos), debemos confirmar que tengamos al día 3 documentos clave de la sucesión:
1. La Resolución de Posesión Efectiva del Registro Civil con el inventario de la propiedad.
2. El Certificado de Exención o Pago de Impuesto a las Herencias del SII.
3. La Inscripción Especial de Herencia en el Conservador de Bienes Raíces.

¿Tienen ya estos documentos o los tramitó algún abogado? Si gustan, los reviso hoy mismo sin costo para decirles exactamente en qué etapa están y preparar la Orden de Venta. ¡Un gran saludo!`
        },
        {
          id: 'wa-her-red',
          target: 'Colega de Red (WhatsApp)',
          title: 'Aviso profesional en la red WhatsApp informando estado de títulos',
          description: 'Avisa a tus colegas de red que la propiedad está lista y con títulos limpios.',
          messageText: `Colegas: ¡Nueva captación en [Comuna]! 
Casa ideal para remodelar o habitar en sector [Barrio]. Terreno de [X] m², [N]D + [N]B. 
Precio: [UF o $].
ℹ️ Estado Legal: Propiedad en sucesión con Posesión Efectiva e Inscripción Especial de Herencia 100% terminada en el CBR, títulos al día y todos los herederos con acuerdo y firma disponible.
Aceptamos compradores con crédito hipotecario o contado. Abierto a Canje 50/50. Interesados con cliente precalificado, favor escribir por interno. ¡Éxito en sus gestiones!`
        }
      ],
      redFlags: [
        '⚠️ Si un heredero no quiere vender o está inubicable, no intentes forzar la venta; se requerirá un Juicio de Partición con un Juez Árbitro.',
        '⚠️ Si hay herederos menores de edad, se requiere autorización judicial con intervención de un defensor público (trámite de mayor plazo).',
        '⚠️ Cuidado con deudas que haya dejado el causante (fallecido): revisar si existía seguro de desgravamen en la hipoteca anterior.'
      ]
    };
  }

  // Si es TERRENO / PARCELA RURAL
  if (operationType === 'Terreno / Parcela') {
    return {
      operationType: 'Terreno / Parcela',
      summary: 'Venta de parcela de agrado o terreno rural (Decreto Ley 3.516 de 1980 en Chile). Exige verificar rol propio individual asignado por el SII, subdivisión aprobada por el SAG, plano archivado en el CBR y estatus de derechos de agua y factibilidad eléctrica.',
      urgencyLevel: 'Normal',
      estimatedPriceInsight: 'Comisión estándar: 2% + IVA por cada parte (o 3% en zonas rurales lejanas). En parcelas es clave aclarar si el precio incluye acciones de agua.',
      goldenRule: 'Regla de oro: NUNCA comercialices parcelas en "cesión de derechos" o loteos brujos sin rol propio individual (prohibido y sancionado penalmente por la Ley General de Urbanismo y Construcciones, Art. 138).',
      commissionProtectionStrategy: 'Exige la Orden de Venta con Rol y Plano SAG antes de publicar. No compartas coordenadas GPS ni planos con colegas de WhatsApp sin antes suscribir el Convenio de Canje.',
      firstActionSteps: [
        {
          phase: 'Paso 1',
          title: 'Verificación de Rol Propio Individual',
          description: 'Pide al dueño el número de Rol de Avalúo Fiscal del SII y el Certificado de Avalúo Fiscal. Corrobora que sea rol individual de la parcela y no un rol matriz compartido.',
          timing: 'Día 1',
          isCritical: true
        },
        {
          phase: 'Paso 2',
          title: 'Revisión de la Certificación SAG y Plano CBR',
          description: 'Solicita la Resolución de Certificación de Subdivisión Predial del SAG y la copia del plano con constancia de haber sido archivado en el Conservador de Bienes Raíces.',
          timing: 'Días 1 - 2',
          isCritical: true
        },
        {
          phase: 'Paso 3',
          title: 'Comprobación de Derechos de Aguas (DGA / CBR)',
          description: 'Revisa si la parcela cuenta con derechos de aprovechamiento de aguas superficiales o subterráneas inscritos en el Registro de Propiedad de Aguas del CBR.',
          timing: 'Día 2',
          isCritical: false
        },
        {
          phase: 'Paso 4',
          title: 'Factibilidad de Servicios Básicos',
          description: 'Aclara si tiene empalme de luz eléctrica (CGE, Chilquinta, Enel o cooperativa rural) o proyecto solar, y si el agua es por pozo profundo, APR (Agua Potable Rural) o camión aljibe.',
          timing: 'Días 2 - 3',
          isCritical: true
        }
      ],
      requiredDocuments: [
        {
          id: 'doc-parc-1',
          category: 'CBR',
          name: 'Certificado de Dominio Vigente y GP de la Parcela',
          description: 'Certificados emitidos por el CBR de la jurisdicción con no más de 30 días de antigüedad.',
          validity: 'Menor a 30 días',
          whereToGet: 'Conservador de Bienes Raíces respectivo',
          required: true
        },
        {
          id: 'doc-parc-2',
          category: 'Propietario',
          name: 'Certificado de Subdivisión SAG y Plano Archivado',
          description: 'Certificado de asignación de subdivisión conforme al DL 3.516 y copia del plano con sello de archivo del CBR.',
          validity: 'Permanente',
          whereToGet: 'SAG / Conservador de Bienes Raíces',
          required: true
        },
        {
          id: 'doc-parc-3',
          category: 'SII & Tesorería',
          name: 'Certificado de Avalúo Fiscal Detallado (Rol Propio)',
          description: 'Certificado emitido por el SII que indica destino agrícola y exención o monto de contribuciones.',
          validity: 'Semestre vigente',
          whereToGet: 'Sitio web del SII (gratuito con Clave Única)',
          required: true
        },
        {
          id: 'doc-parc-4',
          category: 'CBR',
          name: 'Inscripción de Derechos de Agua (si aplica)',
          description: 'Copia de inscripción con vigencia en el Registro de Propiedad de Aguas del CBR.',
          validity: 'Menor a 60 días',
          whereToGet: 'Registro de Aguas del CBR correspondiente',
          required: false
        }
      ],
      whatsAppTemplates: [
        {
          id: 'wa-parc-dueno',
          target: 'Propietario / Dueño',
          title: 'Mensaje para pedir los antecedentes de la parcela al Propietario',
          description: 'Solicita los datos técnicos de la subdivisión de forma profesional.',
          messageText: `¡Hola [Nombre del Dueño]! Gusto en saludarte.

Para promocionar tu parcela de 5.000 m² en [Comuna/Sector] con la máxima seguridad y filtrar a los mejores compradores (inversionistas o familias con fondos listos), necesito que me facilites los siguientes datos técnicos:
1. Número de Rol de Avalúo Fiscal individual (del SII).
2. Copia simple de la escritura de compraventa o dominio vigente.
3. Certificado de subdivisión aprobado por el SAG y número de plano archivado en el Conservador.
4. Información sobre factibilidad de luz y derechos de agua.

Con estos antecedentes armo la ficha profesional y el mapa satelital para comenzar la difusión en portales y en nuestra red de corredores. ¡Quedo muy atento!`
        }
      ],
      redFlags: [
        '⚠️ Loteos brujos: Vender "derechos" o acciones sobre un terreno matriz de 5.000 m² que pretenden subdividir en lotes de 500 m² o 1.000 m² (ilegal bajo el DL 3.516).',
        '⚠️ Caminos de servidumbre de paso que no estén legalmente constituidos por escritura pública inscrita en el CBR.',
        '⚠️ Terrenos con afectación a humedales protegidos, franjas fiscales de ríos o prohibiciones de la CONADI (tierras indígenas Ley 19.253).'
      ]
    };
  }

  // Caso por defecto: VENTA TRADICIONAL & CANJE EN RED WHATSAPP
  return {

    operationType: operationType === 'Canje Inmobiliario' ? 'Canje Inmobiliario' : 'Venta',
    summary: 'Operación de corretaje de venta de inmueble urbano en Chile. Exige una rigurosa auditoría de títulos de 10 años (Conservador de Bienes Raíces), comprobación de Recepción Final Municipal y acuerdo blindado de comisiones (2% + IVA por cada parte).',
    urgencyLevel: 'Alta',
    estimatedPriceInsight: 'Honorarios estándar en Chile: 2% + IVA pagado por el Vendedor y 2% + IVA pagado por el Comprador. En canje entre corredores: cada corredor cobra a su propio cliente (captador al dueño, colocador al comprador) o se reparte 50/50 según convenio.',
    goldenRule: 'Regla de oro: NUNCA compartas la dirección exacta, el rol ni la ficha completa en el grupo de WhatsApp sin haber firmado previamente la Orden de Venta con el propietario y tener firmado el Convenio de Canje con el colega.',
    commissionProtectionStrategy: '1) Si eres el captador: Asegura tu Orden de Venta con exclusividad por 60 o 90 días con cláusula penal del 2% si el dueño vende a espaldas tuyas. 2) Si eres el colocador: Haz firmar la Orden de Visita con Cláusula de Honorarios al comprador ANTES de pisar el inmueble.',
    firstActionSteps: [
      {
        phase: 'Paso 1',
        title: 'Blindaje de la Captación (Orden de Venta)',
        description: 'No gastes tiempo ni dinero en marketing sin una Orden de Venta o Mandato de Corretaje firmado por el dueño legal. Define precio de venta (en UF o $), comisión (2% + IVA) y plazo de exclusividad.',
        timing: 'Día 1 (Inmediato)',
        isCritical: true,
        actionScript: 'Estimado propietario: formalicemos la Orden de Venta con exclusividad por 90 días para que yo pueda invertir con tranquilidad en portales pagados, fotos profesionales y estudio de títulos preventivo.'
      },
      {
        phase: 'Paso 2',
        title: 'Auditoría Documental Rápida (Due Diligence Inicial)',
        description: 'Solicita al dueño: 1) Certificado de Dominio Vigente (CBR). 2) Certificado de Hipotecas y Gravámenes (CBR). 3) Certificado de Recepción Final (DOM). 4) Certificado de Avalúo Fiscal (SII).',
        timing: 'Días 1 - 3',
        isCritical: true
      },
      {
        phase: 'Paso 3',
        title: 'Tasación y Análisis Comparativo de Mercado (ACM)',
        description: 'No fijes el precio según las emociones del dueño. Compara 4 o 5 propiedades similares vendidas recientemente en el mismo sector para fijar un precio competitivo y evitar que la propiedad se queme en el mercado.',
        timing: 'Día 2',
        isCritical: false
      },
      {
        phase: 'Paso 4',
        title: 'Estrategia de Difusión y Presentación en Red de WhatsApp',
        description: 'Publica en la red de WhatsApp un aviso profesional: indica comuna, sector general (ej: Pocuro / Tobalaba), tipología (2D+2B), metraje y precio, pero NUNCA el número exacto ni el rol. Ofrece Canje 50/50 a colegas con compradores precalificados.',
        timing: 'Días 3 - 5',
        isCritical: true
      },
      {
        phase: 'Paso 5',
        title: 'Filtro de Compradores y Orden de Visita',
        description: 'Pregunta a los interesados o al colega: ¿El comprador viene con crédito hipotecario preaprobado o recursos propios? Antes de abrir la puerta, exige la firma física o digital de la Orden de Visita.',
        timing: 'Durante las visitas',
        isCritical: true
      },
      {
        phase: 'Paso 6',
        title: 'Cierre: Oferta, Promesa Notarial e Instrucciones de Pago',
        description: 'Al recibir una oferta formal, suscribe una Promesa de Compraventa ante Notario con arras o cláusula penal (10% del valor total) y depósito de cheques o vales vista bajo instrucciones notariales de custodia.',
        timing: 'Cierre',
        isCritical: true
      }
    ],
    requiredDocuments: [
      {
        id: 'doc-vta-1',
        category: 'CBR',
        name: 'Certificado de Dominio Vigente (CBR)',
        description: 'Acredita que el vendedor es el titular actual del inmueble según el Registro de Propiedad del Conservador.',
        validity: 'Máximo 30 días',
        whereToGet: 'Conservador de Bienes Raíces (online o mesón)',
        required: true
      },
      {
        id: 'doc-vta-2',
        category: 'CBR',
        name: 'Certificado de Hipotecas, Gravámenes y Prohibiciones (GP)',
        description: 'Informa si existen hipotecas vigentes, embargos judiciales, usufructos, servidumbres o prohibiciones de enajenar.',
        validity: 'Máximo 30 días (30 años de estudio)',
        whereToGet: 'Conservador de Bienes Raíces (CBR)',
        required: true
      },
      {
        id: 'doc-vta-3',
        category: 'CBR',
        name: 'Copia de la Escritura de Compraventa Anterior con Notas Marginales',
        description: 'Copia de la escritura pública donde el actual dueño adquirió el inmueble, con las constancias de inscripción al margen.',
        validity: 'Permanente',
        whereToGet: 'Notaría de origen o Archivo Judicial',
        required: true
      },
      {
        id: 'doc-vta-4',
        category: 'Municipalidad',
        name: 'Certificado de Recepción Definitiva de Obras (Recepción Final)',
        description: 'Documento fundamental emitido por la Dirección de Obras Municipales (DOM). Sin este certificado, ningún banco aprueba crédito hipotecario.',
        validity: 'Permanente',
        whereToGet: 'Dirección de Obras Municipales (DOM)',
        required: true
      },
      {
        id: 'doc-vta-5',
        category: 'Municipalidad',
        name: 'Certificado de Informaciones Previas (CIP)',
        description: 'Informa zona urbanística, usos de suelo permitidos, afectación a utilidad pública y normas de edificación.',
        validity: 'Semestre vigente',
        whereToGet: 'DOM de la Municipalidad',
        required: false
      },
      {
        id: 'doc-vta-6',
        category: 'SII & Tesorería',
        name: 'Certificado de Avalúo Fiscal y Certificado de Deuda de Contribuciones',
        description: 'Certificado del SII con desglose de terreno y construcciones, y comprobante de Tesorería General de la República (TGR) de no adeudar contribuciones.',
        validity: 'Al día',
        whereToGet: 'Sitio web SII y TGR (gratuito con clave)',
        required: true
      },
      {
        id: 'doc-vta-7',
        category: 'Propietario',
        name: 'Certificado de Deuda de Gastos Comunes (si es departamento o condominio)',
        description: 'Emitido y firmado por el Administrador del edificio o condominio (Ley 21.442 de Copropiedad Inmobiliaria).',
        validity: 'Al día de la firma',
        whereToGet: 'Administración del edificio',
        required: true
      }
    ],
    whatsAppTemplates: [
      {
        id: 'wa-vta-red',
        target: 'Colega de Red (WhatsApp)',
        title: 'Mensaje para ofrecer Canje en el grupo de WhatsApp sin revelar dirección',
        description: 'Protege tu captación, despierta interés y formaliza la colaboración.',
        messageText: `¡Hola colegas! Nueva captación disponible para Canje 50/50:

📍 Ubicación: [Comuna], sector [Barrio o Calle Principal de referencia].
🏢 Tipología: Departamento / Casa [N]D + [N]B + Estacionamiento + Bodega.
📐 Superficie: [X] m² útiles + [Y] m² terraza.
💰 Valor: [UF o $] (dentro de rango de mercado).
📄 Títulos: Dominio vigente, recepción final completa y documentación al día.

Si tienen clientes con crédito hipotecario aprobado o compra al contado, envíenme mensaje por privado. Firmamos convenio de canje y agendamos visita de inmediato. ¡Excelente jornada de ventas a todos!`
      },
      {
        id: 'wa-vta-dueno',
        target: 'Propietario / Dueño',
        title: 'Mensaje para pedir los antecedentes al Propietario',
        description: 'Transmite profesionalismo y explica por qué se requieren los certificados.',
        messageText: `Estimado [Nombre del Dueño], ¡buenos días!

Con el objetivo de blindar la venta de su propiedad en [Comuna] y adelantar el estudio de títulos que exigirá el banco del comprador (ahorrando entre 3 y 4 semanas en el proceso de escrituración), le solicito por favor que me comparta los siguientes documentos:

1. Copia simple de la escritura de compraventa anterior.
2. Certificado de Recepción Final de la Dirección de Obras Municipales.
3. Copia de su cédula de identidad por ambos lados.
4. Último cupón de pago de contribuciones (o certificado de exención del SII).

Si le falta alguno, no se preocupe: yo puedo gestionar directamente los certificados del Conservador de Bienes Raíces por usted. ¿A qué hora le viene bien que conversemos brevemente hoy? ¡Saludos!`
      },
      {
        id: 'wa-vta-comprador',
        target: 'Cliente Interesado',
        title: 'Filtro y coordinación con Comprador interesado por WhatsApp',
        description: 'Precalifica financieramente al interesado antes de agendar la visita.',
        messageText: `¡Hola [Nombre]! Muchas gracias por tu interés en la propiedad ubicada en [Comuna/Sector].

Para poder brindarte la mejor atención y coordinar un recorrido presencial:
1. ¿Cuentas con carta de preaprobación de crédito hipotecario vigente o la compra se realizará con fondos propios / al contado?
2. ¿Qué días y horarios te acomodan para la visita?

Ten en cuenta que por protocolo de seguridad de la comunidad y del propietario, antes de ingresar se suscribe la Orden de Visita respectiva. 

Quedo atento a tus comentarios para reservar tu cupo de visita privada. ¡Que tengas un excelente día!`
      }
    ],
    redFlags: [
      '⚠️ Propiedades sin Recepción Final: Si la casa tiene ampliaciones no regularizadas y el comprador va con crédito hipotecario, el tasador del banco rechazará la operación o castigará severamente el valor.',
      '⚠️ Hipotecas con cláusula de garantía general: Verificar si el saldo de la deuda bancaria del vendedor es menor al precio de venta pactado para asegurar el alzamiento en la escritura.',
      '⚠️ Compartir dirección exacta o fotos del frontis en grupos de WhatsApp: Corres el riesgo de que corredores no éticos busquen el timbre del citófono y se salten tu comisión.',
      '⚠️ Promesas de compraventa sin cláusula penal: Siempre incluir un 10% de multa con cheques o vales vista en custodia notarial en caso de desistimiento injustificado.'
    ]
  };
}

export function getCuratedCaseAnalysis(message: string, operationHint?: string): WhatsAppCaseAnalysis {
  const base = getBaseAnalysis(message, operationHint);
  base.commissionCalc = extractCommissionData(message, base.operationType);
  base.blindListingCopy = generateBlindListingCopy(message, base);
  base.riskScan = generateRiskScan(message, base.operationType);
  base.canjeContractTemplate = generateCanjeContract(base, message);
  return base;
}


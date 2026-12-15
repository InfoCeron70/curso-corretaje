import { LegalDocumentTemplate, DueDiligenceItem } from '../types';

export const LEGAL_TEMPLATES: LegalDocumentTemplate[] = [
  {
    id: 'doc-orden-venta-exclusiva',
    title: '1. Orden de Venta en Exclusiva (Mandato Comercial)',
    category: 'captacion',
    description: 'Documento legal del Módulo 1 (Diapositiva 10 y 42). Confiere mandato conforme a los artículos 233 y 241 del Código de Comercio, estipulando exclusividad por 90 días y 2% + IVA de comisión.',
    keyClauses: [
      'Mandato comercial fundado en Art. 233 y 241 del Código de Comercio',
      'Plazo forzoso de 90 días con prórroga automática salvo aviso escrito',
      'Comisión del 2% más IVA por cada parte sobre el precio de venta',
      'Penalidad del 100% de la comisión si el comitente vende a clientes presentados o suspende la orden',
      'Compromiso de entrega de títulos para carpeta legal en plazo de 10 días'
    ],
    placeholders: [
      { key: 'CIUDAD_FECHA', label: 'Ciudad y Fecha', defaultValue: 'Santiago, 29 de Agosto de 2026', type: 'text' },
      { key: 'NOMBRE_COMITENTE', label: 'Nombre Completo del Comitente (Dueño)', defaultValue: 'Juan Carlos Valenzuela Soto', type: 'text' },
      { key: 'RUT_COMITENTE', label: 'RUT del Comitente', defaultValue: '12.345.678-9', type: 'text' },
      { key: 'DOMICILIO_COMITENTE', label: 'Domicilio del Comitente', defaultValue: 'Av. Providencia 1234, Depto 502, Providencia', type: 'text' },
      { key: 'TELEFONO_COMITENTE', label: 'Teléfono de Contacto', defaultValue: '+56 9 9123 4567', type: 'text' },
      { key: 'NOMBRE_CORREDOR', label: 'Nombre del Corredor / Agencia', defaultValue: 'Félix San Martín Rebolledo', type: 'text' },
      { key: 'RUT_CORREDOR', label: 'RUT del Corredor', defaultValue: '14.533.535-3', type: 'text' },
      { key: 'DIRECCION_PROPIEDAD', label: 'Ubicación de la Propiedad en Venta', defaultValue: 'Manuel Rodríguez 881, Depto 508, Santiago Centro', type: 'text' },
      { key: 'COMUNA_PROPIEDAD', label: 'Comuna', defaultValue: 'Santiago', type: 'text' },
      { key: 'PRECIO_VENTA_UF', label: 'Precio de Venta (UF)', defaultValue: '3.850 UF', type: 'text' },
      { key: 'PLAZO_EXCLUSIVIDAD', label: 'Plazo de Vigencia (Días)', defaultValue: '90', type: 'number' }
    ],
    defaultContent: `ORDEN DE VENTA DE PROPIEDAD
N° [N_ORDEN]

1. Don/Doña [NOMBRE_COMITENTE], RUT N° [RUT_COMITENTE], en adelante el "Comitente", domiciliado para estos efectos en [DOMICILIO_COMITENTE], Fono [TELEFONO_COMITENTE], da a la oficina de corretaje de propiedades de Don [NOMBRE_CORREDOR], RUT N° [RUT_CORREDOR], que se denominará el "Corredor", la Orden de Venta de su propiedad situada en [DIRECCION_PROPIEDAD], Comuna de [COMUNA_PROPIEDAD].

2. El precio de Venta de la propiedad es UF [PRECIO_VENTA_UF].

3. El plazo de vigencia de esta Orden será de [PLAZO_EXCLUSIVIDAD] días, renovables automáticamente por períodos iguales, a menos que una de las partes comunique por escrito el deseo de no renovarla con 15 días de anticipación.

4. El "Comitente" pagará al "Corredor" por su intervención en la realización de este negocio, una comisión del 2% (dos por ciento) más impuestos sobre el importe en que se realice la venta. La comisión se pagará de la siguiente forma: al contado cincuenta por ciento el día de firma de promesa y el restante cincuenta por ciento al momento de firma de escritura de compraventa a nombre del Corredor.

5. Esta Orden se considera "Exclusiva": [X] SÍ    [ ] NO
5.a Si se considera "Exclusiva", sólo el "Corredor" podrá ofrecer la propiedad en el plazo establecido. Si el "Comitente" hiciere el negocio por su cuenta o por intermedio de otro corredor en este plazo, abonará al "Corredor" íntegramente su comisión y a la que corresponda al tercero con quien realice el negocio. Además, el Comitente pagará íntegramente la comisión si suspendiere esta Orden dentro del plazo fijado. Esta Orden constituye un mandato en los términos previstos en los artículos 233 y siguientes del Código de Comercio y en especial el artículo 241 del mismo cuerpo legal.
5.b Si no se considera exclusiva, el comitente pagará al corredor la comisión si hiciere el negocio con cualquier cliente enviado por él y al cual se le haya otorgado "Orden de Visita".

6. El "Comitente" se obliga a no entenderse directamente con ningún comprador enviado por el "Corredor". En caso de hacerlo prescindiendo de los derechos del "Corredor", pagará las dos comisiones (la suya y la del comprador).

7. El "Comitente" declara ser dueño exclusivo de la propiedad objeto de esta Orden, no tener imposibilidad legal para concretar sobre ella y contar con el consentimiento legal de su cónyuge.

8. Para todos los efectos del presente contrato las partes fijan su domicilio en [COMUNA_PROPIEDAD]. El "Comitente" se obliga a entregar al "Corredor" los títulos de la propiedad en el plazo de 10 días a contar de esta fecha para conformar la Carpeta Legal.

Santiago, [CIUDAD_FECHA]

_____________________________                _____________________________
     Firma "Comitente"                             Firma "Corredor"
RUT: [RUT_COMITENTE]                         RUT: [RUT_CORREDOR]`
  },
  {
    id: 'doc-orden-visita',
    title: '2. Orden de Visita y Registro de Interesados',
    category: 'captacion',
    description: 'Documento operativo del Módulo 1 (Diapositiva 11). Firma obligatoria antes de mostrar el inmueble. Protege la comisión del 2% en compraventa o 50% en arriendo ante cualquier intento de elusión directa.',
    keyClauses: [
      'Declaración expresa de haber conocido la propiedad mediante la oficina de corretaje',
      'Compromiso de pago de comisión (2% + IVA venta / 50% primer mes arriendo)',
      'Prohibición de trato directo con el propietario o a través de familiares/sociedades por 12 meses',
      'Pacto de arbitraje en caso de controversia mercantil'
    ],
    placeholders: [
      { key: 'FECHA_VISITA', label: 'Fecha de la Visita', defaultValue: '29 de Agosto de 2026', type: 'text' },
      { key: 'NOMBRE_VISITANTE', label: 'Nombre Completo del Interesado', defaultValue: 'Gonzalo Andrés Muñoz Rivera', type: 'text' },
      { key: 'RUT_VISITANTE', label: 'RUT del Interesado', defaultValue: '15.678.901-2', type: 'text' },
      { key: 'TELEFONO_VISITANTE', label: 'Teléfono', defaultValue: '+56 9 8888 7777', type: 'text' },
      { key: 'DIRECCION_VISITADA', label: 'Dirección del Inmueble Visitado', defaultValue: 'Av. Las Condes 9820, Depto 1204, Las Condes', type: 'text' },
      { key: 'PRECIO_REFERENCIAL', label: 'Precio Referencial', defaultValue: 'UF 5.200', type: 'text' },
      { key: 'NOMBRE_CORREDOR', label: 'Corredor / Oficina', defaultValue: 'Félix San Martín Rebolledo (Red Corredores)', type: 'text' }
    ],
    defaultContent: `ORDEN DE VISITA
Santiago, [FECHA_VISITA]

La Oficina de corretaje de propiedades de [NOMBRE_CORREDOR], extiende la presente orden de visita a favor de:
Don/Doña: [NOMBRE_VISITANTE]
RUT: [RUT_VISITANTE]          Teléfono: [TELEFONO_VISITANTE]

Para visitar la propiedad ubicada en: [DIRECCION_VISITADA]
Precio Referencial: [PRECIO_REFERENCIAL]

La orden de Visita se extiende al interesado bajo las siguientes condiciones:

1. En caso de manifestar su intención de formalizar el negocio de compraventa o arriendo, el interesado deberá hacerlo exclusivamente por intermedio de esta oficina de corretaje.
2. El interesado declara en este acto haber visitado la propiedad por intermedio de este corredor, comprometiéndose a concretarse el negocio a pagar la comisión de 2% más impuestos sobre el importe en que se realice la venta (o 50% de un mes en arriendo).
3. Esta obligación también se hace efectiva si la compra la realizan parientes de su grupo familiar o sociedades de personas o capital en que el interesado tenga participación.
4. El interesado se compromete a no entenderse directamente con el dueño por un período de 12 meses contados desde la presente visita.
5. Cualquier dificultad sobre la procedencia o monto de la comisión será resuelta en calidad de árbitro arbitrador por el Centro de Arbitraje de la Cámara de Comercio.

Firma del Solicitante / Visitante: ___________________________
Nombre: [NOMBRE_VISITANTE]
RUT: [RUT_VISITANTE]`
  },
  {
    id: 'doc-carta-oferta',
    title: '3. Carta de Oferta de Compra / Cierre de Negocios',
    category: 'compraventa',
    description: 'Documento operativo del Módulo 1 (Diapositiva 12). Propuesta vinculante del comprador con plazo de 30 días hábiles, forma de pago y reconocimiento de honorarios de corretaje condicionados a la Promesa.',
    keyClauses: [
      'Monto ofertado y especificación de forma de pago (crédito hipotecario o contado)',
      'Plazo de validez de 30 días hábiles sujeto a títulos de dominio ajustados a derecho',
      'Compromiso de otorgar Promesa de Compraventa en Notaría en caso de aceptación',
      'Honorarios de corretaje del 2% + IVA exigibles al firmar escritura pública'
    ],
    placeholders: [
      { key: 'CIUDAD_FECHA', label: 'Ciudad y Fecha', defaultValue: 'Santiago, 29 de Agosto de 2026', type: 'text' },
      { key: 'NOMBRE_OFERTANTE', label: 'Nombre Promitente Comprador (Ofertante)', defaultValue: 'Rodrigo Ignacio Morales Bravo', type: 'text' },
      { key: 'RUT_OFERTANTE', label: 'RUT Ofertante', defaultValue: '16.543.210-9', type: 'text' },
      { key: 'DIRECCION_PROPIEDAD', label: 'Ubicación de la Propiedad', defaultValue: 'Calle Santa Andrea 363, Villa Santa Luisa, Quilicura', type: 'text' },
      { key: 'PRECIO_OFERTADO', label: 'Precio Ofertado (UF o $)', defaultValue: 'UF 4.100', type: 'text' },
      { key: 'FORMA_PAGO', label: 'Forma de Pago Propuesta', defaultValue: '10% al contado a la promesa y 90% con Crédito Hipotecario Banco Santander', type: 'text' },
      { key: 'NOTARIA_DESIGNADA', label: 'Notaría para Cierre', defaultValue: 'Notaría Iván Torrealba Acevedo (Huérfanos 979 of 501)', type: 'text' }
    ],
    defaultContent: `OFERTA DE COMPRA O CIERRE DE NEGOCIOS

Por la presente, quien suscribe, tiene a bien proponer la OFERTA DE COMPRA siguiente:

1° UBICACIÓN DE LA PROPIEDAD: [DIRECCION_PROPIEDAD]
2° PRECIO OFERTADO: [PRECIO_OFERTADO]
3° FORMA DE PAGO: [FORMA_PAGO]

Esta Oferta de Compra tendrá un plazo de 30 días hábiles, durante el cual me comprometo a esperar la contestación del propietario y queda condicionada a que los títulos de dominio del inmueble se encuentren ajustados a derecho.

Si el propietario aprueba oportunamente esta Oferta de Compra, su aceptación se perfeccionará mediante una Promesa de Compraventa en [NOTARIA_DESIGNADA].

HONORARIOS DE CORRETAJE DE PROPIEDADES:
De concretarse la promesa de compraventa el promitente comprador quedará obligado a pagar unos Honorarios Profesionales equivalentes al 2% más impuestos sobre el precio de compraventa por los servicios de intermediación de corretaje de propiedades. Este Honorario se hará exigible el día de firma de escritura de compraventa en la Notaría correspondiente.

Santiago, [CIUDAD_FECHA]

_____________________________                _____________________________
   PROMITENTE COMPRADOR                         APROBACIÓN PROMITENTE VENDEDOR
Nombre: [NOMBRE_OFERTANTE]                   Nombre: 
RUT: [RUT_OFERTANTE]                         RUT:`
  },
  {
    id: 'doc-promesa-compraventa',
    title: '4. Contrato de Promesa de Compraventa Inmobiliaria',
    category: 'compraventa',
    description: 'Documento legal del Módulo 1 (Diapositiva 13). Redacción completa con individualización en el CBR, plazos fatales, condición resolutoria de títulos y crédito bancario, y cláusula penal con cheques en custodia notarial.',
    keyClauses: [
      'Individualización registral de la propiedad (fojas, número y año en el CBR)',
      'Precio total, pie/arras y saldo mediante financiamiento bancario',
      'Plazo fatal para suscribir la escritura pública definitiva',
      'Condición resolutoria de aprobación de títulos y crédito hipotecario',
      'Cláusula penal compensatoria del 10% por desistimiento injustificado',
      'Reconocimiento expreso de honorarios del 2% + IVA por cada parte'
    ],
    placeholders: [
      { key: 'CIUDAD_FECHA', label: 'Ciudad y Fecha', defaultValue: 'Santiago, 29 de Agosto de 2026', type: 'text' },
      { key: 'NOTARIO_PUBLICO', label: 'Nombre Notario Titular', defaultValue: 'Iván Torrealba Acevedo', type: 'text' },
      { key: 'PROMITENTE_VENDEDOR', label: 'Nombre Promitente Vendedor', defaultValue: 'Patricia del Carmen Casanova Burgos', type: 'text' },
      { key: 'RUT_VENDEDOR', label: 'RUT Vendedor', defaultValue: '9.876.543-2', type: 'text' },
      { key: 'ESTADO_CIVIL_VENDEDOR', label: 'Estado Civil y Profesión Vendedor', defaultValue: 'Chilena, viuda, dueña de casa', type: 'text' },
      { key: 'PROMITENTE_COMPRADOR', label: 'Nombre Promitente Comprador', defaultValue: 'Rodrigo Ignacio Morales Bravo', type: 'text' },
      { key: 'RUT_COMPRADOR', label: 'RUT Comprador', defaultValue: '16.543.210-9', type: 'text' },
      { key: 'ESTADO_CIVIL_COMPRADOR', label: 'Estado Civil y Profesión Comprador', defaultValue: 'Chileno, casado en separación de bienes, ingeniero comercial', type: 'text' },
      { key: 'DIRECCION_INMUEBLE', label: 'Dirección Inmueble', defaultValue: 'Agustinas N° 972, Depto 802, Santiago Centro', type: 'text' },
      { key: 'INSCRIPCION_CBR', label: 'Inscripción CBR (Fojas, N°, Año)', defaultValue: 'Fojas 978 N° 1493 del Registro de Propiedad del año 2011 del CBR de Santiago', type: 'text' },
      { key: 'ROL_AVALUO', label: 'Rol de Avalúo', defaultValue: '584-5', type: 'text' },
      { key: 'PRECIO_TOTAL', label: 'Precio Total de la Compraventa', defaultValue: '$141.500.000 (o su equivalente en UF a la fecha)', type: 'text' },
      { key: 'PIE_ARRAS', label: 'Pie o Garantía de Promesa (10%)', defaultValue: '$14.150.000', type: 'text' },
      { key: 'PLAZO_FATAL_DIAS', label: 'Plazo Fatal para Escriturar (Días)', defaultValue: '60', type: 'number' }
    ],
    defaultContent: `PROMESA DE COMPRAVENTA

En Santiago de Chile, a [CIUDAD_FECHA], ante mí, [NOTARIO_PUBLICO], Notario Público de la Trigésima Tercera Notaría de Santiago, comparecen:
Por una parte, doña [PROMITENTE_VENDEDOR], [ESTADO_CIVIL_VENDEDOR], cédula nacional de identidad N° [RUT_VENDEDOR], con domicilio en [DIRECCION_INMUEBLE], en adelante denominada "Promitente Vendedora"; y por la otra parte, don [PROMITENTE_COMPRADOR], [ESTADO_CIVIL_COMPRADOR], cédula nacional de identidad N° [RUT_COMPRADOR], con domicilio en Santiago, en adelante denominado "Promitente Comprador", exponen:

PRIMERO: Doña [PROMITENTE_VENDEDOR] es dueña del inmueble ubicado en [DIRECCION_INMUEBLE], Comuna de Santiago, Rol de Avalúo N° [ROL_AVALUO]. El dominio se encuentra inscrito a [INSCRIPCION_CBR].

SEGUNDO: Por el presente instrumento, la Promitente Vendedora promete vender, ceder y transferir al Promitente Comprador, quien promete comprar para sí, el inmueble individualizado en la cláusula primera, libre de gravámenes, embargos, hipotecas y prohibiciones.

TERCERO: El precio total y definitivo de la compraventa prometida es la suma de [PRECIO_TOTAL], el que se pagará de la siguiente forma:
a) Con la cantidad de [PIE_ARRAS] al momento de la firma de este contrato, dinero que queda en custodia bajo Instrucciones Notariales como garantía del cumplimiento de la promesa.
b) El saldo restante mediante el desembolso del Crédito Hipotecario tramitado por el comprador ante la institución bancaria correspondiente, a la firma de la escritura de compraventa definitiva.

CUARTO: La escritura definitiva de compraventa se suscribirá dentro del plazo fatal de [PLAZO_FATAL_DIAS] días corridos a contar de esta fecha. El contrato se encuentra sujeto a la condición de que los títulos de dominio se encuentren jurídicamente conformes según informe del banco y el crédito sea otorgado.

QUINTO: CLÁUSULA PENAL. Si cualquiera de las partes desistiere injustificadamente del cumplimiento del presente contrato, pagará a la otra a título de pena compensatoria la suma de [PIE_ARRAS], haciéndose efectivas las Instrucciones Notariales suscritas en este acto.

SEXTO: HONORARIOS. Ambas partes declaran que la intermediación fue efectuada por la corredora de propiedades, obligándose cada parte al pago del 2% más IVA sobre el precio de venta a la firma de la escritura definitiva.

_____________________________                _____________________________
    PROMITENTE VENDEDORA                         PROMITENTE COMPRADOR
RUT: [RUT_VENDEDOR]                          RUT: [RUT_COMPRADOR]`
  },
  {
    id: 'doc-instrucciones-promesa',
    title: '5. Instrucciones Notariales en Promesa de Compraventa',
    category: 'compraventa',
    description: 'Documento operativo del Módulo 1 (Diapositiva 14). Entrega de cheques en garantía en custodia del Notario Público para caucionar el cumplimiento recíproco de la promesa y el cobro de la cláusula penal.',
    keyClauses: [
      'Depósito de documentos mercantiles (cheques/vales vista) en poder del Notario',
      'Garantía del pago de la cláusula penal convenida en la Promesa',
      'Condiciones objetivas para la devolución de los documentos si la operación se frustra por títulos',
      'Plazo de vigencia de las instrucciones'
    ],
    placeholders: [
      { key: 'CIUDAD_FECHA', label: 'Ciudad y Fecha', defaultValue: 'Santiago, 29 de Agosto de 2026', type: 'text' },
      { key: 'NOTARIO_PUBLICO', label: 'Notario Público', defaultValue: 'Iván Torrealba Acevedo', type: 'text' },
      { key: 'VENDEDOR', label: 'Nombre Promitente Vendedor', defaultValue: 'Patricia del Carmen Casanova Burgos', type: 'text' },
      { key: 'RUT_VENDEDOR', label: 'RUT Vendedor', defaultValue: '9.876.543-2', type: 'text' },
      { key: 'COMPRADOR', label: 'Nombre Promitente Comprador', defaultValue: 'Rodrigo Ignacio Morales Bravo', type: 'text' },
      { key: 'RUT_COMPRADOR', label: 'RUT Comprador', defaultValue: '16.543.210-9', type: 'text' },
      { key: 'BANCO_CHEQUE', label: 'Banco Emisor del Cheque', defaultValue: 'Banco Santander Chile', type: 'text' },
      { key: 'NUMERO_CHEQUE', label: 'Número de Serie del Cheque', defaultValue: 'Serie N° 98765432', type: 'text' },
      { key: 'MONTO_CHEQUE', label: 'Monto del Cheque en Custodia', defaultValue: '$14.150.000', type: 'text' }
    ],
    defaultContent: `INSTRUCCIONES NOTARIALES EN PROMESA DE COMPRAVENTA

En Santiago de Chile, a [CIUDAD_FECHA], comparecen:
Don/Doña [VENDEDOR], RUT N° [RUT_VENDEDOR], como Promitente Vendedor; y don/doña [COMPRADOR], RUT N° [RUT_COMPRADOR], como Promitente Comprador, quienes vienen en otorgar las siguientes instrucciones al señor Notario [NOTARIO_PUBLICO], respecto del contrato de promesa celebrado con esta fecha:

1. Las Partes con el objeto de garantizar el pago de la cláusula penal convenida en la Cláusula Quinta del Contrato de Promesa, entregan al señor Notario en custodia los siguientes documentos:
a) El Promitente Comprador entrega el cheque [NUMERO_CHEQUE] del [BANCO_CHEQUE], extendido a nombre de don [VENDEDOR], sin fecha, por la suma de [MONTO_CHEQUE].

2. El señor Notario deberá hacer entrega de dicho documento al Promitente Vendedor si el Promitente Comprador se desistiere unilateral e injustificadamente de firmar la escritura de compraventa definitiva dentro del plazo fatal fijado.

3. En caso de que el crédito hipotecario no fuere aprobado por el banco o los títulos de dominio fueren rechazados por causas no imputables a negligencia del comprador, el señor Notario restituirá el cheque al Promitente Comprador contra la sola presentación del informe bancario o carta de rechazo.

4. Firman las partes en señal de conformidad.

_____________________________                _____________________________
     PROMITENTE VENDEDOR                          PROMITENTE COMPRADOR
RUT: [RUT_VENDEDOR]                          RUT: [RUT_COMPRADOR]`
  },
  {
    id: 'doc-instrucciones-compraventa',
    title: '6. Instrucciones Notariales en Compraventa Definitiva',
    category: 'cierre',
    description: 'Documento operativo del Módulo 1 (Diapositiva 16). Resguardo notarial de los Vales Vista del precio y de los honorarios de corretaje. Se liberan al vendedor y al corredor SOLO cuando la propiedad quede inscrita a nombre del comprador libre de hipotecas y gravámenes en el CBR.',
    keyClauses: [
      'Depósito de Vales Vista nominativos y endosados en blanco en Notaría',
      'Condición imperativa: Inscripción de dominio vigente en el CBR libre de gravámenes, embargos e hipotecas',
      'Instrucción de entrega de Vale Vista de comisión al Corredor de Propiedades',
      'Plazo máximo de 60 a 90 días para exhibir la copia de inscripción de dominio'
    ],
    placeholders: [
      { key: 'CIUDAD_FECHA', label: 'Ciudad y Fecha', defaultValue: 'Santiago, 29 de Agosto de 2026', type: 'text' },
      { key: 'NOTARIO_PUBLICO', label: 'Notario Público', defaultValue: 'Iván Torrealba Acevedo', type: 'text' },
      { key: 'REPERTORIO_NUMERO', label: 'Número de Repertorio Notarial', defaultValue: '1.308-2026', type: 'text' },
      { key: 'VENDEDOR', label: 'Nombre Vendedor', defaultValue: 'Patricia del Carmen Casanova Burgos', type: 'text' },
      { key: 'RUT_VENDEDOR', label: 'RUT Vendedor', defaultValue: '9.876.543-2', type: 'text' },
      { key: 'COMPRADOR', label: 'Nombre Comprador', defaultValue: 'Rodrigo Ignacio Morales Bravo', type: 'text' },
      { key: 'RUT_COMPRADOR', label: 'RUT Comprador', defaultValue: '16.543.210-9', type: 'text' },
      { key: 'VALE_VISTA_PRECIO', label: 'Monto y N° Vale Vista Saldo Precio Vendedor', defaultValue: 'Vale Vista N° 456789 por $127.350.000 Banco Santander', type: 'text' },
      { key: 'VALE_VISTA_COMISION', label: 'Monto y N° Vale Vista Comisión Corredor', defaultValue: 'Vale Vista N° 456790 por $3.367.700 (2% + IVA) a nombre del Corredor', type: 'text' },
      { key: 'CBR_RESPECTIVO', label: 'Conservador de Bienes Raíces', defaultValue: 'Conservador de Bienes Raíces de Santiago', type: 'text' }
    ],
    defaultContent: `INSTRUCCIONES NOTARIALES EN ESCRITURA DE COMPRAVENTA
REPERTORIO N° [REPERTORIO_NUMERO]

Por escritura pública de fecha [CIUDAD_FECHA], otorgada en esta Notaría bajo el repertorio citado, comparecen don/doña [VENDEDOR], RUT N° [RUT_VENDEDOR], como "Vendedor", y don/doña [COMPRADOR], RUT N° [RUT_COMPRADOR], como "Comprador", quienes vienen en dejar en poder del señor Notario [NOTARIO_PUBLICO], las siguientes instrucciones:

1. El Comprador deja en custodia del señor Notario los siguientes Vales Vista bancarios tomados a la orden del Vendedor y endosados en blanco:
a) [VALE_VISTA_PRECIO] para el pago del saldo de precio de compraventa.
b) [VALE_VISTA_COMISION] para el pago de los honorarios profesionales de corretaje de propiedades.

2. El señor Notario deberá entregar los referidos Vales Vista una vez que se le acredite fehacientemente, mediante la exhibición del respectivo Certificado de Dominio Vigente y Certificado de Hipotecas y Gravámenes (GP) emitidos por el [CBR_RESPECTIVO], que el inmueble se encuentra debidamente inscrito a nombre de la parte compradora, libre de todo gravamen, embargo, hipoteca o prohibición de enajenar (salvo las que el comprador hubiere constituido a favor del banco que financia su adquisición).

3. Si la inscripción registral no pudiera practicarse por reparos no subsanables imputables a los títulos del Vendedor dentro del plazo de 90 días, el señor Notario restituirá los documentos al Comprador.

Santiago, [CIUDAD_FECHA]

_____________________________                _____________________________
           VENDEDOR                                     COMPRADOR
RUT: [RUT_VENDEDOR]                          RUT: [RUT_COMPRADOR]`
  },
  {
    id: 'doc-control-cuentas',
    title: '7. Ficha de Especificaciones de la Propiedad & Formulario Control de Cuentas',
    category: 'captacion',
    description: 'Documento operativo del Módulo 1 (Diapositivas 43 y 45). Control exhaustivo de superficies, gastos comunes, dividendo y lecturas de medidores (agua, luz, gas) para la entrega del inmueble.',
    keyClauses: [
      'Registro de M² terreno, M² edificados, frente, fondo y año de construcción',
      'Verificación de gastos comunes y saldo de dividendo bancario',
      'Control de medidores y números de boletas de servicios básicos',
      'Constancia de pago de derechos de aseo municipal'
    ],
    placeholders: [
      { key: 'FECHA_INSPECCION', label: 'Fecha de Inspección', defaultValue: '29 de Agosto de 2026', type: 'text' },
      { key: 'DIRECCION_PROPIEDAD', label: 'Dirección Inmueble', defaultValue: 'Santa Andrea 363, Villa Santa Luisa Norte, Quilicura', type: 'text' },
      { key: 'M2_TERRENO', label: 'M² Terreno (Frente x Fondo)', defaultValue: '180 m² (10m frente x 18m fondo)', type: 'text' },
      { key: 'M2_EDIFICADOS', label: 'M² Edificados y Año', defaultValue: '110 m² construidos (Año 2014)', type: 'text' },
      { key: 'MEDIDOR_AGUA', label: 'N° Medidor Agua y Lectura Actual', defaultValue: 'Medidor N° AG-54321 - Lectura: 1.450 m³', type: 'text' },
      { key: 'MEDIDOR_LUZ', label: 'N° Medidor Electricidad (Enel/CGE) y Lectura', defaultValue: 'Medidor N° EL-98765 - Lectura: 32.140 kWh', type: 'text' },
      { key: 'MEDIDOR_GAS', label: 'N° Medidor Gas / Balón', defaultValue: 'Medidor Metrogas N° MG-1122 - Lectura: 450 m³', type: 'text' },
      { key: 'GASTOS_COMUNES_VALOR', label: 'Gastos Comunes Mensuales', defaultValue: '$0 (Propiedad individual fuera de condominio)', type: 'text' }
    ],
    defaultContent: `FORMULARIO DE ESPECIFICACIONES Y CONTROL DE CUENTAS
PROPIEDAD: [DIRECCION_PROPIEDAD]
Fecha de Levantamiento: [FECHA_INSPECCION]

I. FICHA DE ESPECIFICACIONES TÉCNICAS
• M² Terreno: [M2_TERRENO]
• M² Edificados: [M2_EDIFICADOS]
• Gastos Comunes: [GASTOS_COMUNES_VALOR]
• Destino: Habitacional
• Rol de Avalúo SII: Vigente y al día

II. CONTROL DE MEDIDORES Y SERVICIOS BÁSICOS
1. AGUA POTABLE:
   - Empresa: Aguas Andinas / SMAPA
   - Datos Medidor: [MEDIDOR_AGUA]
   - Estado de Pago: Al día (Comprobante verificado)

2. ENERGÍA ELÉCTRICA:
   - Empresa: Enel Distribución / CGE
   - Datos Medidor: [MEDIDOR_LUZ]
   - Estado de Pago: Al día

3. GAS DE RED / CILINDRO:
   - Empresa: [MEDIDOR_GAS]
   - Estado de Pago: Al día

4. ASEO MUNICIPAL & DERECHOS:
   - Municipalidad respectiva: Certificado de No Deuda emitido y verificado.

Observaciones del Corredor: Propiedad lista para entrega con cuentas saldadas a la fecha de firma de escritura.

Firma del Corredor: ________________________
Félix San Martín Rebolledo - Corredor de Propiedades`
  },
  {
    id: 'doc-arriendo-residencial',
    title: '8. Contrato de Arrendamiento Residencial con Inventario y Codeudor Solidario',
    category: 'arriendo',
    description: 'Documento legal del Módulo 6 (Diapositivas 98 a 102). Basado en Art. 1915 CC y Ley 18.101. Incluye inventario fotográfico, reajuste por IPC, codeudor solidario y prohibición estricta de subarriendo.',
    keyClauses: [
      'Contrato conforme a la Ley 18.101 de Arrendamiento de Predios Urbanos y Art. 1915 Código Civil',
      'Codeudor Solidario con renuncia al beneficio de excusión',
      'Prohibición expresa y absoluta de subarrendamiento (Airbnb) o cesión de derechos',
      'Mes de garantía en custodia con plazo de restitución de 30 días previa liquidación',
      'Inventario fotográfico firmado como anexo indivisible',
      'Cláusula de terminación ipso facto y procedimiento monitorio'
    ],
    placeholders: [
      { key: 'CIUDAD_FECHA', label: 'Ciudad y Fecha', defaultValue: 'Santiago, 29 de Agosto de 2026', type: 'text' },
      { key: 'ARRENDADOR', label: 'Nombre Arrendador', defaultValue: 'María Ignacia Torres Vega', type: 'text' },
      { key: 'RUT_ARRENDADOR', label: 'RUT Arrendador', defaultValue: '11.222.333-4', type: 'text' },
      { key: 'ARRENDATARIO', label: 'Nombre Arrendatario', defaultValue: 'Felipe Esteban Castro Soto', type: 'text' },
      { key: 'RUT_ARRENDATARIO', label: 'RUT Arrendatario', defaultValue: '17.888.999-0', type: 'text' },
      { key: 'CODEUDOR', label: 'Nombre Codeudor Solidario', defaultValue: 'Gonzalo Andrés Castro Soto', type: 'text' },
      { key: 'RUT_CODEUDOR', label: 'RUT Codeudor', defaultValue: '14.555.666-7', type: 'text' },
      { key: 'DIRECCION_DEPTO', label: 'Dirección Inmueble', defaultValue: 'Av. Vicuña Mackenna 450, Depto 803, Ñuñoa', type: 'text' },
      { key: 'RENTA_MENSUAL', label: 'Renta Mensual ($)', defaultValue: '$620.000 (seiscientos veinte mil pesos)', type: 'text' },
      { key: 'MES_GARANTIA', label: 'Mes de Garantía ($)', defaultValue: '$620.000', type: 'text' }
    ],
    defaultContent: `CONTRATO DE ARRENDAMIENTO RESIDENCIAL

En [CIUDAD_FECHA], entre don/doña [ARRENDADOR], RUT N° [RUT_ARRENDADOR], como "Arrendador"; don/doña [ARRENDATARIO], RUT N° [RUT_ARRENDATARIO], como "Arrendatario"; y don/doña [CODEUDOR], RUT N° [RUT_CODEUDOR], como "Codeudor Solidario", se conviene el presente contrato regido por la Ley 18.101 y el Código Civil:

PRIMERO: INMUEBLE Y DESTINO
El Arrendador entrega en arrendamiento el inmueble ubicado en [DIRECCION_DEPTO], el cual se destinará exclusivamente a la habitación familiar del Arrendatario.

SEGUNDO: RENTA Y REAJUSTE
La renta mensual de arrendamiento será de [RENTA_MENSUAL], pagadera en forma anticipada dentro de los primeros 5 días de cada mes. La renta se reajustará semestralmente conforme a la variación del IPC.

TERCERO: CODEUDOR SOLIDARIO
Don/doña [CODEUDOR] se constituye en fiador y codeudor solidario de todas las obligaciones contraídas por el Arrendatario, renunciando expresamente al beneficio de excusión.

CUARTO: GARANTÍA E INVENTARIO FOTOGRÁFICO
El Arrendatario entrega la suma de [MES_GARANTIA] como mes de garantía. La propiedad se entrega en el estado detallado en el Anexo de Inventario Fotográfico firmado por las partes.

QUINTO: PROHIBICIÓN ABSOLUTA DE SUBARRIENDO
Se prohíbe expresa y absolutamente el subarrendamiento total o parcial, el uso temporal mediante plataformas tipo Airbnb y cualquier cambio de destino sin consentimiento escrito del Arrendador.

____________________        ____________________        ____________________
     ARRENDADOR                  ARRENDATARIO             CODEUDOR SOLIDARIO
RUT: [RUT_ARRENDADOR]       RUT: [RUT_ARRENDATARIO]      RUT: [RUT_CODEUDOR]`
  },
  {
    id: 'doc-canje-corredores',
    title: '9. Acuerdo de Canje Inmobiliario entre Corredores',
    category: 'cierre',
    description: 'Documento operativo del Módulo 1, 5 y 6 (Diapositivas 9, 85, 95 y 98). Alianza estratégica formalizada entre Corredor Captador y Corredor Colocador para compartir el 50% de las comisiones del negocio.',
    keyClauses: [
      'Identificación del Corredor Captador (dueño del mandato) y Corredor Colocador (representante del cliente comprador/arrendatario)',
      'División pactada al 50% de los honorarios totales de la operación',
      'Prohibición de contacto directo sin presencia del corredor contraparte',
      'Vigencia del canje y confidencialidad de los prospectos'
    ],
    placeholders: [
      { key: 'CIUDAD_FECHA', label: 'Ciudad y Fecha', defaultValue: 'Santiago, 29 de Agosto de 2026', type: 'text' },
      { key: 'CORREDOR_CAPTADOR', label: 'Nombre / Agencia Corredor Captador', defaultValue: 'Félix San Martín Rebolledo (Red Corredores)', type: 'text' },
      { key: 'RUT_CAPTADOR', label: 'RUT Corredor Captador', defaultValue: '14.533.535-3', type: 'text' },
      { key: 'CORREDOR_COLOCADOR', label: 'Nombre / Agencia Corredor Colocador', defaultValue: 'Inversiones & Corretajes Valenzuela', type: 'text' },
      { key: 'RUT_COLOCADOR', label: 'RUT Corredor Colocador', defaultValue: '76.543.210-K', type: 'text' },
      { key: 'PROPIEDAD_CANJE', label: 'Propiedad Objeto del Canje', defaultValue: 'Depto 802, Agustinas 972, Santiago Centro', type: 'text' },
      { key: 'COMISION_TOTAL', label: 'Comisión Total Convenida', defaultValue: '2% Vendedor + 2% Comprador (+ IVA)', type: 'text' }
    ],
    defaultContent: `ACUERDO DE CANJE INMOBILIARIO
(Red Corredores de Propiedades - Canjeinmobiliario.cl)

En [CIUDAD_FECHA], entre [CORREDOR_CAPTADOR], RUT [RUT_CAPTADOR], en adelante el "Corredor Captador"; y [CORREDOR_COLOCADOR], RUT [RUT_COLOCADOR], en adelante el "Corredor Colocador", acuerdan:

1. El Corredor Captador declara tener Orden de Venta vigente y en exclusiva sobre el inmueble: [PROPIEDAD_CANJE].
2. El Corredor Colocador aporta un cliente comprador calificado con pre-aprobación bancaria para adquirir dicho inmueble.
3. Las partes acuerdan compartir en partes iguales (50% y 50%) la totalidad de los honorarios de corretaje percibidos en la operación ([COMISION_TOTAL]).
4. Ambas partes se comprometen a respetar la intermediación recíproca, prohibiéndose cualquier contacto directo con el cliente de la contraparte sin previo aviso.

_____________________________                _____________________________
     CORREDOR CAPTADOR                            CORREDOR COLOCADOR
RUT: [RUT_CAPTADOR]                          RUT: [RUT_COLOCADOR]`
  },
  {
    id: 'doc-finiquito-arriendo',
    title: '10. Finiquito de Contrato de Arriendo y Acta de Restitución',
    category: 'arriendo',
    description: 'Documento operativo del Módulo 6 (Diapositiva 98). Cierre formal de arriendo con devolución de llaves, verificación del estado del inmueble respecto al inventario fotográfico inicial y liquidación del mes de garantía.',
    keyClauses: [
      'Constancia de recepción de llaves y desocupación total del inmueble',
      'Inspección del estado de conservación contrastado con el inventario inicial',
      'Liquidación de consumos pendientes (luz, agua, gas, gastos comunes)',
      'Finiquito amplio y recíproco respecto a rentas devengadas'
    ],
    placeholders: [
      { key: 'CIUDAD_FECHA', label: 'Ciudad y Fecha', defaultValue: 'Santiago, 29 de Agosto de 2026', type: 'text' },
      { key: 'ARRENDADOR', label: 'Nombre Arrendador', defaultValue: 'María Ignacia Torres Vega', type: 'text' },
      { key: 'RUT_ARRENDADOR', label: 'RUT Arrendador', defaultValue: '11.222.333-4', type: 'text' },
      { key: 'ARRENDATARIO', label: 'Nombre Arrendatario', defaultValue: 'Felipe Esteban Castro Soto', type: 'text' },
      { key: 'RUT_ARRENDATARIO', label: 'RUT Arrendatario', defaultValue: '17.888.999-0', type: 'text' },
      { key: 'DIRECCION_INMUEBLE', label: 'Dirección Inmueble Restituido', defaultValue: 'Av. Vicuña Mackenna 450, Depto 803, Ñuñoa', type: 'text' },
      { key: 'SALDO_GARANTIA', label: 'Liquidación Final Saldo Garantía ($)', defaultValue: '$520.000 (descontados $100.000 por pintura y aseo)', type: 'text' }
    ],
    defaultContent: `ACTA DE RESTITUCIÓN MATERIAL Y FINIQUITO DE ARRENDAMIENTO

En [CIUDAD_FECHA], entre don/doña [ARRENDADOR], RUT [RUT_ARRENDADOR], y don/doña [ARRENDATARIO], RUT [RUT_ARRENDATARIO], convienen:

1. El Arrendatario hace entrega formal de las llaves y desocupación material del inmueble ubicado en [DIRECCION_INMUEBLE].
2. El Arrendador recibe la propiedad a entera satisfacción, habiéndose verificado el estado de pintura, artefactos y medidores de servicios básicos.
3. Se practica la liquidación del mes de garantía, entregándose al Arrendatario la suma de [SALDO_GARANTIA] como saldo final.
4. Las partes se otorgan recíproco y completo finiquito, declarando no adeudarse suma alguna por concepto de rentas, indemnizaciones o deterioros.

_____________________________                _____________________________
         ARRENDADOR                                   ARRENDATARIO
RUT: [RUT_ARRENDADOR]                        RUT: [RUT_ARRENDATARIO]`
  }
];

export const DUE_DILIGENCE_CHECKLIST: DueDiligenceItem[] = [
  {
    id: 'dd-1',
    category: 'Conservador de Bienes Raíces (CBR)',
    documentName: 'Copia de Inscripción de Dominio con Certificado de Vigencia ($4.600)',
    entity: 'Conservador de Bienes Raíces respectivo (Reglamento de 1857)',
    validityTime: 'Máximo 30 días requeridos por bancos',
    criticality: 'alta',
    whyItMatters: 'Indica quién es el actual dueño legítimo y si la inscripción no ha sido cancelada o transferida.',
    completed: false,
    notes: 'Solicitable online en cbrsantiago.cl con Fojas, Número y Año.'
  },
  {
    id: 'dd-2',
    category: 'Conservador de Bienes Raíces (CBR)',
    documentName: 'Certificado de Hipotecas, Gravámenes, Interdicciones y Prohibiciones - GP ($6.600)',
    entity: 'Conservador de Bienes Raíces respectivo',
    validityTime: 'Máximo 30 días (demora 4 días hábiles)',
    criticality: 'alta',
    whyItMatters: 'Acredita que la propiedad no tiene hipotecas, usufructos, embargos judiciales, litigios o impedimentos del SERVIU para vender.',
    completed: false,
    notes: 'Imprescindible para firmar promesa y redactar escritura pública.'
  },
  {
    id: 'dd-3',
    category: 'Títulos Históricos (10 Años)',
    documentName: 'Escrituras Públicas o Posesiones Efectivas de los últimos 10 años',
    entity: 'Notaría (si tiene < 1 año) o Archivo Judicial (hasta 80 años)',
    validityTime: 'Permanente',
    criticality: 'alta',
    whyItMatters: 'Se revisa la cadena de traspasos ininterrumpida de 10 años para sanear cualquier posible vicio o nulidad absoluta/relativa.',
    completed: false,
    notes: 'En Archivo Judicial de Santiago (Matucana) para escrituras con más de 1 año de antigüedad.'
  },
  {
    id: 'dd-4',
    category: 'Municipalidad (DOM)',
    documentName: 'Permiso de Edificación y Certificado de Recepción Final',
    entity: 'Dirección de Obras Municipales (DOM)',
    validityTime: 'Permanente',
    criticality: 'alta',
    whyItMatters: 'Permite definir ampliaciones regularizadas, regularizables o no regularizables. Sin recepción final los bancos rechazan el crédito.',
    completed: false,
    notes: 'Se compara la superficie del plano municipal vs lo construido físicamente.'
  },
  {
    id: 'dd-5',
    category: 'Municipalidad (DOM)',
    documentName: 'Certificado de Número Municipal',
    entity: 'Dirección de Obras Municipales (DOM)',
    validityTime: 'Permanente',
    criticality: 'media',
    whyItMatters: 'Acredita el número oficial municipal de acceso de la propiedad para la correcta individualización notarial.',
    completed: false,
    notes: 'Evita discrepancias entre el número de calle real y el del registro conservatorio.'
  },
  {
    id: 'dd-6',
    category: 'Urbanismo & Expropiación',
    documentName: 'Certificado de No Expropiación Municipal y Serviu (MINVU)',
    entity: 'DOM y Ministerio de Vivienda y Urbanismo (minvu.gob.cl)',
    validityTime: 'Máximo 60 días',
    criticality: 'alta',
    whyItMatters: 'Certifica que el predio no está afecto a declaración de utilidad pública para ensanche vial o apertura de calles.',
    completed: false,
    notes: 'El certificado MINVU se puede descargar gratis por internet con el Rol.'
  },
  {
    id: 'dd-7',
    category: 'Tributario & Fiscal',
    documentName: 'Certificado de Deuda de Tesorería (Contribuciones al día)',
    entity: 'Tesorería General de la República (tgr.cl)',
    validityTime: 'Al día del mes en curso',
    criticality: 'alta',
    whyItMatters: 'Las deudas del impuesto territorial gravan al inmueble; deben quedar pagadas antes de la firma en Notaría.',
    completed: false,
    notes: 'Solicitable online en tesoreria.cl con N° de Rol.'
  },
  {
    id: 'dd-8',
    category: 'Tributario & Fiscal',
    documentName: 'Certificado de Avalúo Fiscal Detallado',
    entity: 'Servicio de Impuestos Internos (sii.cl)',
    validityTime: 'Semestre vigente',
    criticality: 'media',
    whyItMatters: 'Muestra si la propiedad está exenta o afecta a contribuciones y desglosa el avalúo de terreno y construcciones.',
    completed: false,
    notes: 'Descargable con RUT y clave del propietario en portal SII.'
  },
  {
    id: 'dd-9',
    category: 'Estado Civil & Familia',
    documentName: 'Certificado de Matrimonio / No Matrimonio y Régimen Patrimonial',
    entity: 'Servicio de Registro Civil e Identificación (registrocivil.cl)',
    validityTime: 'Máximo 30 días',
    criticality: 'alta',
    whyItMatters: 'Determina si se requiere comparecencia y firma del cónyuge por Sociedad Conyugal o por el Artículo 150 del Código Civil.',
    completed: false,
    notes: 'Si es soltero, se adjunta Declaración Jurada Notarial de Estado Civil.'
  },
  {
    id: 'dd-10',
    category: 'Servicios & Aseo Municipal',
    documentName: 'Certificado de Deuda de Aseo Municipal y Comprobantes de Servicios',
    entity: 'Municipalidad respectiva y empresas distribuidoras (Agua, Luz, Gas)',
    validityTime: 'Mes en curso',
    criticality: 'media',
    whyItMatters: 'Garantiza que la entrega material se realiza con los suministros básicos al día y sin cortes programados.',
    completed: false,
    notes: 'Se adjuntan boletas con timbre de cancelado y lecturas de medidor.'
  }
];

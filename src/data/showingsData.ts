import { ShowingScenario } from '../types';

export const SHOWINGS_SCENARIOS: ShowingScenario[] = [
  {
    id: 'showing-dpto-las-condes',
    title: 'Visita Guiada: Departamento DFL-2 en Las Condes (Comprador Familia & Analítico)',
    propertyType: 'Departamento DFL-2',
    comuna: 'Las Condes (Metro Manquehue)',
    priceUF: 7400,
    commonExpensesCLP: 185000,
    orientation: 'Nor-Oriente',
    clientProfile: 'Matrimonio joven con 1 hijo de 3 años. El esposo es ingeniero muy analítico con los gastos comunes; la esposa valora la luz natural, seguridad y cercanía a colegios.',
    zones: [
      {
        id: 'z1_hall',
        zoneName: 'Acceso y Hall',
        propertyFeature: 'Hall de entrada con puerta de seguridad blindada, citofonía con cámara a conserjería y piso de porcelanato impecable.',
        buyerQuestion: 'El comprador mira el ascensor y pregunta: "¿El edificio es muy ruidoso? Veo que hay 4 departamentos por piso en este nivel."',
        buyerPersonality: 'Analítico',
        choices: [
          {
            id: 'z1_c1',
            text: 'Excelente observación. Este edificio cuenta con muros de hormigón armado de 20 cm con aislación termoacústica y puertas con sello perimetral. Además, los 4 departamentos están separados por el núcleo central de escaleras, por lo que no comparte muros con dormitorios vecinos. Pasemos al living para que sientan la tranquilidad.',
            buyerFeedback: '"Buen dato técnico. Me gusta que no compartan muro los dormitorios."',
            interestScoreDelta: 25,
            tacticExplanation: 'Respuesta con datos técnicos concretos de arquitectura y transición fluida a la siguiente zona.',
            isBestPractice: true
          },
          {
            id: 'z1_c2',
            text: 'No para nada, aquí nunca se escucha nada de nada, se lo juro.',
            buyerFeedback: '"Mmm, todos los corredores dicen lo mismo... suena poco creíble."',
            interestScoreDelta: -10,
            tacticExplanation: 'Afirmaciones absolutas y vacías sin fundamento técnico generan escepticismo en compradores analíticos.',
            isBestPractice: false
          }
        ]
      },
      {
        id: 'z2_living',
        zoneName: 'Living-Comedor y Terraza',
        propertyFeature: 'Espacioso living comedor conectado a terraza de 14 m² con malla de seguridad y orientación Nor-Oriente despejada hacia la cordillera.',
        buyerQuestion: 'La esposa se acerca al ventanal: "¿La luz de la mañana entra directo? ¿Cómo es la temperatura en verano e invierno?"',
        buyerPersonality: 'Emocional',
        choices: [
          {
            id: 'z2_c1',
            text: 'Al ser orientación Nor-Oriente, tienen la mejor combinación de Santiago: sol suave en la mañana que calienta el hogar y sombra fresca por la tarde en verano. Imaginen los desayunos de fin de semana aquí en la terraza con vista a la cordillera. ¿Cómo distribuirían su juego de terraza y comedor exterior en estos 14 metros?',
            buyerFeedback: '"¡Me encanta! Entraría perfecto nuestro juego de terraza y el niño tiene espacio seguro con la malla instalada."',
            interestScoreDelta: 30,
            tacticExplanation: 'Pregunta de amarre emocional + beneficio bioclimático real de la orientación Nor-Oriente.',
            isBestPractice: true
          },
          {
            id: 'z2_c2',
            text: 'Sí, tiene termopanel y sol en la mañana. Mide 14 metros cuadrados.',
            buyerFeedback: '"Ah, ok, está bien."',
            interestScoreDelta: 5,
            tacticExplanation: 'Respuesta plana que no invita al cliente a proyectarse habitando el espacio.',
            isBestPractice: false
          }
        ]
      },
      {
        id: 'z3_cocina',
        zoneName: 'Cocina y Logia',
        propertyFeature: 'Cocina equipada con encimera vitrocerámica, horno empotrado, cubierta de granito y logia cerrada con lavadero y espacio para lavasecadora.',
        buyerQuestion: 'El esposo abre los muebles y consulta: "¿Las cuentas de luz son muy altas con cocina eléctrica? ¿Tiene conexión para lavavajillas?"',
        buyerPersonality: 'Analítico',
        choices: [
          {
            id: 'z3_c1',
            text: 'Sí, cuenta con conexión lista para lavavajillas bajo la cubierta de granito. Respecto al consumo, al ser DFL-2 con sello de eficiencia energética clase A y termo individual programable, la cuenta de electricidad promedio familiar ronda los $45.000 mensuales, ahorrándose el cobro fijo y mantenciones de gas de cañería.',
            buyerFeedback: '"Muy claro, tener lavavajillas es indispensable para nosotros y el gasto eléctrico es bastante razonable."',
            interestScoreDelta: 25,
            tacticExplanation: 'Información precisa de conexiones y demostración del ahorro en gastos operativos mensuales.',
            isBestPractice: true
          },
          {
            id: 'z3_c2',
            text: 'No sé cuánto gastan de luz los dueños, tendría que preguntarles.',
            buyerFeedback: '"Debería saber los gastos básicos de la propiedad que está mostrando."',
            interestScoreDelta: -15,
            tacticExplanation: 'No conocer los datos operativos clave durante la visita resta autoridad profesional.',
            isBestPractice: false
          }
        ]
      },
      {
        id: 'z4_dormitorio',
        zoneName: 'Dormitorio Principal',
        propertyFeature: 'Dormitorio en suite para cama Super King, walk-in closet amplio y baño con ventilación natural y shower door de cristal templado.',
        buyerQuestion: 'Ambos entran al dormitorio: "¿Entrará una cama Super King con veladores anchos sin tapar el paso al walk-in closet?"',
        buyerPersonality: 'Emocional',
        choices: [
          {
            id: 'z4_c1',
            text: 'Exactamente. La pared de respaldo tiene 3,80 metros libres. Una cama Super King de 2x2 metros deja 90 centímetros a cada lado para veladores amplios y 1,20 metros de pasillo hacia el walk-in closet. Vengan a ver la profundidad del clóset para su ropa de invierno y verano.',
            buyerFeedback: '"¡Perfecto! Nos preocupaba tener que cambiar de cama. El baño con ventana exterior es un gran plus."',
            interestScoreDelta: 30,
            tacticExplanation: 'Manejo exacto de medidas y anticipación a objeciones espaciales.',
            isBestPractice: true
          },
          {
            id: 'z4_c2',
            text: 'Yo creo que sí entra, se ve bastante grande a simple vista.',
            buyerFeedback: '"Prefiero no arriesgarme sin estar seguro de las medidas."',
            interestScoreDelta: 0,
            tacticExplanation: 'La falta de precisión genera dudas en el comprador.',
            isBestPractice: false
          }
        ]
      },
      {
        id: 'z5_entorno',
        zoneName: 'Entorno y Áreas Comunes',
        propertyFeature: 'Edificio de 9 pisos con piscina en jardín, gimnasio equipado, salón gourmet, bicicletero y 15 estacionamientos de visitas.',
        buyerQuestion: 'Al bajar al lobby: "El gasto común de $185.000 se nos escapa un poco del presupuesto ideal de $150.000."',
        buyerPersonality: 'Regateador',
        choices: [
          {
            id: 'z5_c1',
            text: 'Comprendo su punto sobre el presupuesto. Sin embargo, en esos $185.000 está incluido el fondo de reserva, agua caliente de caldera central, conserjería 24/7 y la mantención de piscina y gimnasio, lo que les ahorra membresías externas de al menos $70.000 para dos personas. Además, al ser DFL-2, están exentos del 50% de contribuciones durante los próximos 8 años. Si les parece que este hogar cumple con lo que buscan, ¿les gustaría que redactemos una oferta formal sujeta a aprobación bancaria?',
            buyerFeedback: '"Visto así con el ahorro del gimnasio y las contribuciones DFL-2 hace mucho sentido. Sí, preparemos la oferta."',
            interestScoreDelta: 35,
            tacticExplanation: 'Desglose del valor vs costo (ahorro en gimnasio + franquicia DFL-2) y cierre directo de intención de compra.',
            isBestPractice: true
          },
          {
            id: 'z5_c2',
            text: 'Si le parece caro podemos buscar otro departamento más viejo en otra comuna.',
            buyerFeedback: '"Nos gustaba este sector, pero gracias..."',
            interestScoreDelta: -20,
            tacticExplanation: 'Rendirse ante la primera objeción de gastos comunes sin defender el valor del edificio.',
            isBestPractice: false
          }
        ]
      }
    ]
  },
  {
    id: 'showing-casa-condominio',
    title: 'Visita Guiada: Casa en Condominio Cerrado en Peñalolén (Comprador con Crédito Hipotecario)',
    propertyType: 'Casa en Condominio',
    comuna: 'Peñalolén Alto',
    priceUF: 9800,
    commonExpensesCLP: 95000,
    orientation: 'Oriente',
    clientProfile: 'Familia con 2 niños y mascota. Buscan seguridad de condominio, patio con quincho y estacionamiento para 2 vehículos.',
    zones: [
      {
        id: 'c_z1_acceso',
        zoneName: 'Acceso y Hall',
        propertyFeature: 'Control de acceso con guardia 24/7, cámaras CCTV y portón automático con lectura de patente.',
        buyerQuestion: 'El comprador pregunta: "¿Cuánto se demoran las visitas en ingresar en horas punta?"',
        buyerPersonality: 'Analítico',
        choices: [
          {
            id: 'c_z1_c1',
            text: 'El condominio cuenta con app móvil Safecard para pre-autorizar visitas con código QR instantáneo y carril independiente para residentes, por lo que no hay atochamientos. Vamos a ver el patio y el quincho que están pensados para disfrutar los fines de semana.',
            buyerFeedback: '"Excelente tecnología, me da mucha tranquilidad para mis hijos."',
            interestScoreDelta: 25,
            tacticExplanation: 'Respuesta con la tecnología real del condominio y redirección entusiasta al área recreativa.',
            isBestPractice: true
          }
        ]
      },
      {
        id: 'c_z2_quincho',
        zoneName: 'Living-Comedor y Terraza',
        propertyFeature: 'Quincho techado con parrilla empotrada, lavacopas, piso antideslizante y césped con riego automático.',
        buyerQuestion: 'La familia mira el patio: "¿Qué tal funciona el riego automático y el drenaje en invierno?"',
        buyerPersonality: 'Emocional',
        choices: [
          {
            id: 'c_z2_c1',
            text: 'Tiene programador digital Hunter de 4 zonas con sensor de lluvia y drenaje perimetral de grava hacia el colector. Imagínense haciendo un asado de cumpleaños con sus niños jugando en el pasto seguro. ¿Qué les parece el tamaño para instalar una piscina desmontable o juegos infantiles?',
            buyerFeedback: '"¡Está soñado! Justo lo que buscábamos para que jueguen los niños y el perro."',
            interestScoreDelta: 30,
            tacticExplanation: 'Pregunta de amarre sensorial proyectando a la familia en momentos felices.',
            isBestPractice: true
          }
        ]
      }
    ]
  }
];

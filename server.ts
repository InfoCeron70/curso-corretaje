import express from "express";
import fs from "fs";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { getDidacticQuestions } from "./src/data/didacticQuizBank";
import { 
  getCuratedCaseAnalysis,
  extractCommissionData,
  generateBlindListingCopy,
  generateRiskScan,
  generateCanjeContract
} from "./src/data/whatsappAgentKnowledge";
import { 
  MENTOR_SYSTEM_PROMPT, 
  CHILE_BROKERAGE_CORE_KNOWLEDGE 
} from "./src/data/mentorKnowledgeBase";
import {
  TOCTOC_PROPERTIES_DATABASE,
  CHILE_COMUNAS_MARKET,
  calculateTocTocValuation,
  CURRENT_UF_VALUE
} from "./src/data/toctocDatabase";

// Load .env.local first (higher precedence than .env, matching Vite/README convention)
for (const envFile of [".env.local", ".env"]) {
  const envPath = path.resolve(process.cwd(), envFile);
  if (fs.existsSync(envPath)) {
    dotenv.config({ path: envPath });
  }
}

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// Public Gemini API models (overridable via .env / .env.local)
const GEMINI_TEXT_MODEL = process.env.GEMINI_MODEL || "gemini-3.8-flash";
const GEMINI_TTS_MODEL = process.env.GEMINI_TTS_MODEL || "gemini-3.8-flash-lite-tts";
const GEMINI_TRANSCRIBE_MODEL = process.env.GEMINI_TRANSCRIBE_MODEL || "gemini-3.5-transcribe";

app.use(express.json({ limit: "50mb" }));

// Lazy Google GenAI initializer
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({ apiKey });
}

function logGeminiFallback(endpoint: string, reason: string) {
  console.warn(`[Gemini Fallback] ${endpoint}: ${reason}`);
}

function logGeminiError(endpoint: string, model: string, error: unknown) {
  const errObj = error as { status?: number; code?: string | number; errorDetails?: unknown } | undefined;
  const message = error instanceof Error ? error.message : String(error);
  console.error(
    `[Gemini Error] ${endpoint} (model=${model}):`,
    JSON.stringify({
      status: errObj?.status,
      code: errObj?.code,
      message,
      ...(errObj?.errorDetails ? { errorDetails: errObj.errorDetails } : {}),
    })
  );
}

// Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// AI Real Estate Mentor / Advisor endpoint
app.post("/api/ai/mentor", async (req, res) => {
  try {
    const question = req.body.question || req.body.query || req.body.prompt || "";
    const context = req.body.context || req.body.topic || "General";
    const customBaseInfo = req.body.customBaseInfo || req.body.baseInfo || "";
    const history = req.body.history || [];
    const manuals: Array<{ name: string; base64?: string; text?: string }> = req.body.manuals || [];
    const ai = getGeminiClient();

    const manualNames = manuals.length > 0 
      ? manuals.map(m => m.name).join(", ") 
      : "Manual Oficial de Corretaje Chile 2026";

    const fallbackReply = `[Respuesta del Mentor Inmobiliario - Basada en ${manualNames} & Legislación Chilena]\n\nEn corretaje de propiedades en Chile, respecto a tu consulta: "${question}", la recomendación profesional clave integrando los manuales activos es estructurar el proceso en los siguientes pasos:\n\n1. **Validación Documental & Due Diligence (CBR)**: Solicita de inmediato la Copia de Inscripción de Dominio Vigente (< 30 días) y el Certificado de Hipotecas, Gravámenes, Interdicciones y Prohibiciones (GP) en el Conservador de Bienes Raíces (CBR) para descartar embargos, litigios o prohibiciones de enajenar.\n2. **Exclusividad y Mandato Mercantil**: Formaliza siempre la gestión bajo los Arts. 233 y 241 del Código de Comercio mediante Orden de Venta en Exclusiva (60-90 días) con comisión pactada del 2% + IVA por cada parte, y haz firmar la Orden de Visita con protección de 12 meses antes de ingresar con prospectos.\n3. **Resguardo Notarial de Cierre**: La Promesa debe incluir la cláusula de "Títulos Conformes". En la escritura de compraventa definitiva, el precio de venta y tus honorarios se resguardan mediante Vales Vista nominativos bajo Instrucciones Notariales con condición suspensiva hasta la inscripción final en el CBR.\n\n*Consejo de Oro del Broker: Jamás entregues posesión material ni llaves antes de certificar que el inmueble se encuentra debidamente inscrito a nombre del comprador en el Conservador de Bienes Raíces.*`;

    if (!ai) {
      logGeminiFallback("/api/ai/mentor", "GEMINI_API_KEY no configurada o en placeholder");
      return res.json({
        reply: fallbackReply,
        response: fallbackReply,
        status: "fallback",
      });
    }

    try {
      const contentsPayload: any[] = [];

      // Add each manual inline if PDF base64 is present and size allows
      manuals.forEach((m) => {
        if (m.base64 && m.base64.length < 8000000) {
          contentsPayload.push({
            inlineData: {
              mimeType: "application/pdf",
              data: m.base64,
            },
          });
        }
      });

      // Build dynamic knowledge context from core database
      const knowledgeSummary = CHILE_BROKERAGE_CORE_KNOWLEDGE.map(k => 
        `[TEMA: ${k.title} (${k.category})]\nResumen: ${k.summary}\nNormas: ${k.articlesAndLaws.join(" | ")}\nReglas: ${k.keyRules.join(" | ")}`
      ).join("\n\n");

      let promptText = `BASE DE CONOCIMIENTO OFICIAL DEL PROGRAMA (7 MÓDULOS & LEYES CHILENAS):\n${knowledgeSummary}\n\n`;

      if (manuals.length > 0) {
        promptText += `MANUALES Y DOCUMENTOS SUBIDOS POR EL ALUMNO (BASE DE CONOCIMIENTO ACTIVA DEL AGENTE MANUAL):\n`;
        manuals.forEach((m, idx) => {
          promptText += `[MANUAL ${idx + 1}: ${m.name}]\n${m.text || "Documento indexado desde el Agente Manual."}\n\n`;
        });
        promptText += `INSTRUCCIÓN OBLIGATORIA: Como Mentor IA, incorpora todo el conocimiento, terminología, procedimientos y citas de estos manuales subidos para responder al alumno con máxima precisión técnica y legal chilena.\n\n`;
      }

      if (customBaseInfo && customBaseInfo.trim().length > 0) {
        promptText += `INFORMACIÓN BASE ADICIONAL PROPORCIONADA POR EL USUARIO / EXPEDIENTE DEL CASO:\n"""\n${customBaseInfo.trim()}\n"""\n\n(Aplica prioritariamente estos antecedentes al responder).\n\n`;
      }

      promptText += `CONSULTA O CASO DEL CORREDOR: "${question}"\nÁREA / ENFOQUE TEMÁTICO: ${context}\nMANUALES ACTIVOS: ${manualNames}\nHISTORIAL RECIENTE: ${JSON.stringify(history)}`;

      contentsPayload.push({ text: promptText });

      const mentorInstructionWithManuals = `${MENTOR_SYSTEM_PROMPT}\n\nTienes a tu disposición e incorporados como base de conocimiento los manuales de estudio subidos por el alumno: ${manualNames}. Cruza sus directrices y cita sus referencias cuando corresponda.`;

      const response = await ai.models.generateContent({
        model: GEMINI_TEXT_MODEL,
        contents: contentsPayload,
        config: {
          systemInstruction: mentorInstructionWithManuals,
          temperature: 0.65,
        },
      });

      const resultText = response.text || fallbackReply;
      res.json({ reply: resultText, response: resultText, status: "success" });
    } catch (aiErr) {
      logGeminiError("/api/ai/mentor", GEMINI_TEXT_MODEL, aiErr);
      res.json({ reply: fallbackReply, response: fallbackReply, status: "fallback" });
    }
  } catch (error: any) {
    console.error("AI Mentor Error:", error);
    res.json({
      reply: "En corretaje de propiedades, todo acuerdo y gestión debe sustentarse en documentación verificada del Conservador de Bienes Raíces y órdenes formales de visita o corretaje firmadas.",
      status: "fallback"
    });
  }
});

// AI Voice / Text-to-Speech endpoint
app.post("/api/ai/tts", async (req, res) => {
  try {
    const { text, voiceName = "Fenrir" } = req.body;
    if (!text || typeof text !== "string") {
      return res.status(400).json({ error: "Text is required" });
    }
    const ai = getGeminiClient();
    if (!ai) {
      logGeminiFallback("/api/ai/tts", "GEMINI_API_KEY no configurada o en placeholder");
      return res.status(503).json({ error: "Gemini API key not configured", fallbackToBrowser: true });
    }

    // Clean markdown and non-verbal tokens for fluid spoken delivery
    const cleanText = text
      .replace(/[*#_`>~]/g, "")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/https?:\/\/\S+/g, "")
      .replace(/[🎯⚖️📋💡🚨✅🟢🟡🔴🇨🇱]/g, "")
      .trim()
      .slice(0, 1200);

    const validVoices = ["Fenrir", "Puck", "Kore", "Zephyr", "Charon"];
    const selectedVoice = validVoices.includes(voiceName) ? voiceName : "Fenrir";

    const response = await ai.models.generateContent({
      model: GEMINI_TTS_MODEL,
      contents: cleanText,
      config: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: selectedVoice },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) {
      logGeminiFallback("/api/ai/tts", `La respuesta de ${GEMINI_TTS_MODEL} no incluyó audio inlineData`);
      return res.status(500).json({ error: "No audio data received", fallbackToBrowser: true });
    }

    res.json({
      audio: base64Audio,
      mimeType: "audio/wav",
      format: "wav",
      status: "success"
    });
  } catch (error: any) {
    logGeminiError("/api/ai/tts", GEMINI_TTS_MODEL, error);
    res.status(500).json({ error: error.message || "Failed to generate TTS", fallbackToBrowser: true });
  }
});

// AI Audio Transcription endpoint
app.post("/api/ai/transcribe", async (req, res) => {
  try {
    const { audioBase64, mimeType = "audio/webm" } = req.body;
    if (!audioBase64 || typeof audioBase64 !== "string") {
      return res.status(400).json({ error: "audioBase64 is required" });
    }
    const ai = getGeminiClient();
    if (!ai) {
      logGeminiFallback("/api/ai/transcribe", "GEMINI_API_KEY no configurada o en placeholder");
      return res.status(503).json({ error: "Gemini API key not configured", text: "" });
    }

    // Strip base64 data prefix if present (e.g. data:audio/webm;base64,...)
    const cleanBase64 = audioBase64.replace(/^data:[^;]+;base64,/, "");
    const cleanMimeType = (mimeType || "audio/webm").split(";")[0];

    const response = await ai.models.generateContent({
      model: GEMINI_TRANSCRIBE_MODEL,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: cleanMimeType,
              data: cleanBase64,
            },
          },
          {
            text: "Transcribe con máxima precisión lo que dice el usuario en este audio en español (con acento o terminología chilena de corretaje de propiedades o bienes raíces si aplica). Devuelve estrictamente el texto transcrito sin comentarios ni explicaciones adicionales.",
          },
        ],
      },
    });

    const transcribedText = (response.text || "").trim();
    res.json({ text: transcribedText, status: "success" });
  } catch (error: any) {
    logGeminiError("/api/ai/transcribe", GEMINI_TRANSCRIBE_MODEL, error);
    res.status(500).json({ error: error.message || "Failed to transcribe audio", text: "" });
  }
});

// AI Objection Roleplay / Rebuttal Evaluator
app.post("/api/ai/objection-roleplay", async (req, res) => {
  try {
    const { objection, userResponse, clientProfile } = req.body;
    const ai = getGeminiClient();

    const fallbackEvaluation = {
      score: 85,
      feedback: "Buena empatía inicial y defensa del valor del servicio. Se recomienda reforzar la mención del plan de inversión en marketing pagado y el filtro financiero de prospectos.",
      suggestedImprovement: "Entiendo su postura, Don Carlos. Sin embargo, el 2% no es un costo, sino una inversión donde nosotros financiamos la fotografía profesional, pauta digital y el estudio de títulos, garantizándole un comprador pre-calificado y sin riesgo de estafas.",
      scoreBreakdown: {
        empatia: 85,
        claridad: 80,
        propuestaValor: 90,
        cierre: 85,
      },
      proTip: "Nunca compitas por precio de comisión; compite por velocidad, seguridad jurídica y alcance de difusión publicitaria.",
      status: "fallback"
    };

    if (!ai) {
      logGeminiFallback("/api/ai/objection-roleplay", "GEMINI_API_KEY no configurada o en placeholder");
      return res.json(fallbackEvaluation);
    }

    try {
      const prompt = `Actúa como un Entrenador Experto en Ventas y Captación Inmobiliaria.
Evalúa la respuesta de un corredor de propiedades ante una objeción común de un cliente propietario.

PERFIL DEL CLIENTE: ${clientProfile || "Propietario escéptico de 50 años"}
OBJECIÓN DEL CLIENTE: "${objection}"
RESPUESTA DEL CORREDOR: "${userResponse}"

Analiza la respuesta y devuelve un JSON estricto con el siguiente esquema:
{
  "score": (número del 1 al 100),
  "feedback": "Análisis constructivo de qué hizo bien y qué debilidad tuvo",
  "suggestedImprovement": "El script mejorado ideal que debió decir palabra por palabra",
  "scoreBreakdown": {
    "empatia": (número 1-100),
    "claridad": (número 1-100),
    "propuestaValor": (número 1-100),
    "cierre": (número 1-100)
  },
  "proTip": "Un consejo psicológico o de negociación clave para este tipo de objeción"
}`;

      const response = await ai.models.generateContent({
        model: GEMINI_TEXT_MODEL,
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          temperature: 0.5,
        },
      });

      const parsed = JSON.parse(response.text || "{}");
      res.json(parsed);
    } catch (aiErr) {
      logGeminiError("/api/ai/objection-roleplay", GEMINI_TEXT_MODEL, aiErr);
      res.json(fallbackEvaluation);
    }
  } catch (error: any) {
    console.error("Roleplay Error:", error);
    res.json({
      score: 80,
      feedback: "Respuesta evaluada con éxito bajo criterios estándar de corretaje inmobiliario.",
      suggestedImprovement: "Recuerda argumentar siempre desde la seguridad legal y la precalificación de compradores.",
      scoreBreakdown: { empatia: 80, claridad: 80, propuestaValor: 80, cierre: 80 },
      proTip: "La exclusividad se gana demostrando un plan de inversión tangible.",
      status: "fallback"
    });
  }
});

// AI Marketing Copy Generator for Property Listings
app.post("/api/ai/marketing-copy", async (req, res) => {
  try {
    const { propertyType, operation, location, price, bedrooms, bathrooms, areaM2, keyFeatures, targetAudience, tone } = req.body;
    const ai = getGeminiClient();

    const fallbackCopy = {
      headline: `Impresionante ${propertyType || "Propiedad"} en ${location || "Ubicación Privilegiada"} | Iluminación Natural y Conectividad Total`,
      aidaCopy: {
        atencion: `¿Buscas el hogar perfecto en ${location || "el sector más demandado"}? Descubre esta exclusiva oportunidad de ${operation || "Venta"}.`,
        interes: `Con ${bedrooms || 3} amplios dormitorios, ${bathrooms || 2} baños y ${areaM2 || 120} m² construidos con finas terminaciones. Espacios optimizados para tu bienestar y el de tu familia.`,
        deseo: `Imagina disfrutar de atardeceres despejados, tranquilidad absoluta, seguridad 24/7 y acceso expedito a comercios y colegios de primer nivel.`,
        accion: `¡Agenda tu visita privada hoy mismo! Propiedades en este estado y valor (${price || "Valor mercado"}) se reservan rápido. Contáctanos por WhatsApp al enlace directo.`
      },
      instagramPost: `🏡 ¡NUEVA CAPTACIÓN EXCLUSIVA! 🌟\n\n📍 ${location || "Excelente ubicación"}\n✨ ${bedrooms || 3}D | 🚿 ${bathrooms || 2}B | 📐 ${areaM2 || 120} m²\n💰 ${price || "Consultar valor"}\n\nDestacados:\n${(keyFeatures || ["Estacionamiento", "Terraza", "Bodega"]).map((f: string) => `✔️ ${f}`).join("\n")}\n\n📲 Haz clic en el enlace de la bio para tour virtual o agendar visita.\n\n#BienesRaices #Inmobiliaria #PropiedadEnVenta #HogarIdeal #CorredordePropiedades`,
      bulletPoints: [
        `Superficie total: ${areaM2 || 120} m² útiles y terraza`,
        `${bedrooms || 3} Dormitorios y ${bathrooms || 2} Baños completos`,
        `Ubicación estratégica con alta plusvalía y conectividad`,
        `Documentación al día y lista para escriturar`
      ],
      targetInsight: "Familias jóvenes y profesionales que priorizan calidad de vida, seguridad y espacios para home office.",
      status: "fallback"
    };

    if (!ai) {
      logGeminiFallback("/api/ai/marketing-copy", "GEMINI_API_KEY no configurada o en placeholder");
      return res.json(fallbackCopy);
    }

    try {
      const prompt = `Genera un paquete de Marketing Inmobiliario de Alto Rendimiento para una propiedad con los siguientes datos:
- Tipo: ${propertyType}
- Operación: ${operation} (Venta / Arriendo)
- Ubicación / Sector: ${location}
- Precio: ${price}
- Dormitorios: ${bedrooms}, Baños: ${bathrooms}, Superficie: ${areaM2} m2
- Características clave / Amenidades: ${Array.isArray(keyFeatures) ? keyFeatures.join(", ") : keyFeatures}
- Público Objetivo: ${targetAudience || "Comprador final o inversionista"}
- Tono: ${tone || "Elegante, persuasivo y profesional"}

Devuelve un JSON estricto con:
{
  "headline": "Título impactante optimizado para portales inmobiliarios (máx 90 caracteres)",
  "aidaCopy": {
    "atencion": "Gancho inicial irresistible",
    "interes": "Descripción de características diferenciadoras",
    "deseo": "Storytelling de estilo de vida y beneficios emocionales/racionales",
    "accion": "Call to action urgente y claro para agendar visita"
  },
  "instagramPost": "Texto formateado para Instagram / Facebook con emojis, espaciado y hashtags relevantes",
  "portalFullDescription": "Descripción completa y pulida para portales como PortalInmobiliario, TocToc, Fincaraiz, Idealista, etc.",
  "bulletPoints": ["4 a 6 viñetas con los puntos fuertes"],
  "targetInsight": "Análisis de por qué este copy atraerá a ese comprador"
}`;

      const response = await ai.models.generateContent({
        model: GEMINI_TEXT_MODEL,
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          temperature: 0.7,
        },
      });

      const parsed = JSON.parse(response.text || "{}");
      res.json(parsed);
    } catch (aiErr) {
      logGeminiError("/api/ai/marketing-copy", GEMINI_TEXT_MODEL, aiErr);
      res.json(fallbackCopy);
    }
  } catch (error: any) {
    console.error("Marketing Copy Error:", error);
    res.json({
      headline: "Oportunidad Inmobiliaria Destacada",
      aidaCopy: {
        atencion: "Gran oportunidad en excelente sector.",
        interes: "Espacios amplios y excelente conectividad.",
        deseo: "Ideal para vivir o invertir con alta rentabilidad.",
        accion: "Contáctanos hoy para coordinar una visita."
      },
      bulletPoints: ["Excelente estado", "Alta plusvalía", "Documentación al día"],
      status: "fallback"
    });
  }
});

// AI Agent for "MANUAL-DEL-CURSO-DE-CORRETAJE-DE-PROPIEDADES.pdf"
// Handles querying the manual(s) with citations and generating 5+ didactic quiz questions per module/lesson
app.post("/api/ai/pdf-agent", async (req, res) => {
  try {
    const { 
      action, 
      question, 
      moduleId, 
      lessonTitle, 
      count = 5, 
      difficulty = "Intermedio", 
      pdfBase64, 
      pdfName, 
      manuals = [], 
      history = [] 
    } = req.body;
    const ai = getGeminiClient();

    // Prepare active manuals list
    interface ManualInput {
      name: string;
      base64?: string;
      text?: string;
    }
    const activeManuals: ManualInput[] = [];
    if (Array.isArray(manuals) && manuals.length > 0) {
      manuals.forEach((m: any) => {
        if (m && m.name) {
          activeManuals.push({
            name: m.name,
            base64: m.base64,
            text: m.text
          });
        }
      });
    }
    if (pdfBase64 && (!activeManuals.some(m => m.name === pdfName))) {
      activeManuals.push({
        name: pdfName || "MANUAL-DEL-CURSO-DE-CORRETAJE-DE-PROPIEDADES.pdf",
        base64: pdfBase64
      });
    }

    const manualNamesStr = activeManuals.length > 0 
      ? activeManuals.map(m => `"${m.name}"`).join(", ") 
      : '"Manual Oficial de Corretaje de Propiedades en Chile"';

    // -------------------------------------------------------------
    // ACTION: QUERY (Consultar el Manual)
    // -------------------------------------------------------------
    if (action === "query") {
      const userQuestion = question || "¿Cuáles son los aspectos legales más importantes del corretaje?";

      // High quality didactic fallback response
      const fallbackAnswer = {
        reply: `**Respuesta Didáctica del Manual de Corretaje:**\n\nRespecto a tu consulta: *"${userQuestion}"*\n\n1. **Concepto Clave**: En el mercado chileno, esta materia se rige por la normativa del Código Civil y leyes especiales (como la Ley 18.101 de Arrendamiento y la Ley 21.442 de Copropiedad Inmobiliaria).\n\n2. **Procedimiento del Corredor**:\n• **Verificación Previa**: Revisar siempre el Certificado de Dominio Vigente y de Hipotecas y Gravámenes (GP) con no más de 30 días de antigüedad.\n• **Formalización**: Todo acuerdo debe constar en una Orden de Venta con exclusividad al 2% + IVA por cada parte, o en una Promesa Notarial con cláusula penal clara.\n• **Resguardo**: Ninguna entrega material de llaves debe realizarse antes de la inscripción definitiva del dominio en el Conservador de Bienes Raíces (CBR).\n\n3. **Cita Normativa**: Artículos 1445, 1793 y 1801 del Código Civil Chileno, e instrucciones notariales de resguardo de fondos.`,
        citation: {
          moduleOrSection: moduleId ? `Módulo ${moduleId}` : "Manual General de Corretaje",
          lawOrArticle: "Código Civil Art. 1793 / Ley 18.101",
          pageEstimate: "Sección Documental & Procesal"
        },
        didacticTips: [
          "Solicita siempre la personería jurídica si la parte comparece en representación de una sociedad.",
          "Fija un plazo perentorio de 90 a 120 días en la promesa para la obtención del crédito hipotecario del comprador.",
          "Conserva siempre copias digitales de los comprobantes de transferencias y actas de recepción."
        ],
        status: "fallback"
      };

      if (!ai) {
        logGeminiFallback("/api/ai/pdf-agent:query", "GEMINI_API_KEY no configurada o en placeholder");
        return res.json(fallbackAnswer);
      }

      const systemInstruction = `Eres el "Agente Tutor Didáctico del Manual del Curso de Corretaje de Propiedades en Chile".
Tu misión es enseñar, resolver dudas y guiar a los alumnos corredores de propiedades con rigor técnico, precisión jurídica (legislación chilena vigente al 2026) y enfoque altamente didáctico y comercial.
Tienes a tu disposición y como base documental activa los siguientes manuales de conocimiento: ${manualNamesStr}.
Si hay varios manuales cargados, cruza y sintetiza la información de todos ellos para proporcionar la respuesta más profunda y precisa, citando de qué manual o ley proviene cada explicación.
Estructura tus respuestas con:
1. 📌 **Resumen Didáctico**: Explicación clara y directa.
2. 📖 **Fundamento Normativo & Cita de Manuales**: Referencia específica a los manuales activos (${manualNamesStr}) y a la ley chilena (Ley 18.101, Ley 21.442, Ley 19.913, Ley 21.461, Código Civil, DFL 2, DL 825).
3. 🏢 **Ejemplo Práctico en Chile**: Situación real en comunas o regiones chilenas.
4. 💡 **Consejo de Oro para el Corredor**: El truco profesional para proteger la operación o la comisión.`;

      const contentsPayload: any[] = [];
      // Add each manual inline if present and size is reasonable
      activeManuals.forEach((m) => {
        if (m.base64 && m.base64.length < 9000000) {
          contentsPayload.push({
            inlineData: {
              mimeType: "application/pdf",
              data: m.base64,
            },
          });
        }
        if (m.text) {
          contentsPayload.push({
            text: `[DOCUMENTO/MANUAL ADICIONAL: "${m.name}"]\n${m.text.slice(0, 40000)}`
          });
        }
      });

      contentsPayload.push({
        text: `Pregunta del alumno sobre los Manuales de Corretaje: "${userQuestion}"
Módulo/Lección de contexto: ${moduleId || "General"} - ${lessonTitle || ""}
Manuales activos consultados: ${manualNamesStr}
Historial previo: ${JSON.stringify(history)}`
      });

      try {
        const response = await ai.models.generateContent({
          model: GEMINI_TEXT_MODEL,
          contents: contentsPayload,
          config: {
            systemInstruction,
            temperature: 0.5,
          },
        });

        const text = response.text || "No se pudo generar respuesta del manual.";
        return res.json({
          reply: text,
          citation: {
            moduleOrSection: moduleId ? `Módulo ${moduleId}` : "Manuales Activos",
            lawOrArticle: manualNamesStr,
            pageEstimate: `Consulta Multi-Manual (${activeManuals.length || 1} activos)`
          },
          didacticTips: [
            "Repasa los conceptos clave en el simulador de objeciones.",
            "Verifica los documentos legales antes de firmar cualquier promesa.",
            "Prueba tus conocimientos generando 5 preguntas con el botón de Quiz."
          ],
          status: "success"
        });
      } catch (queryAiErr) {
        logGeminiError("/api/ai/pdf-agent:query", GEMINI_TEXT_MODEL, queryAiErr);
        return res.json(fallbackAnswer);
      }
    }

    // -------------------------------------------------------------
    // ACTION: QUIZ (Generar 5 o más preguntas didácticas por Módulo/Lección)
    // -------------------------------------------------------------
    if (action === "quiz") {
      const qCount = Math.min(Math.max(Number(count) || 5, 3), 10);
      const targetTopic = lessonTitle ? `la lección "${lessonTitle}" del módulo ${moduleId || ""}` : `el módulo ${moduleId || "general de Corretaje de Propiedades"}`;

      // If AI is not available, immediately provide module-specific curated didactic questions
      if (!ai) {
        logGeminiFallback("/api/ai/pdf-agent:quiz", "GEMINI_API_KEY no configurada o en placeholder");
        const questions = getDidacticQuestions(moduleId, qCount);
        return res.json({
          questions,
          topic: targetTopic,
          source: `Manuales: ${manualNamesStr}`,
          status: "fallback"
        });
      }

      const prompt = `Actúa como Diseñador Pedagógico y Entrenador Experto de Corretaje de Propiedades en Chile.
Genera exactamente ${qCount} preguntas didácticas de opción múltiple de alta calidad técnica y legal basadas en el ${targetTopic}, integrando los manuales de conocimiento activos: ${manualNamesStr}, con nivel de dificultad "${difficulty}".
Basado en las leyes chilenas (Código Civil, Ley 18.101, Ley 21.442, Ley 19.913 UAF, Ley 21.461 Devuélveme mi Casa, DFL 2, DL 825 IVA, etc.).

Cada pregunta DEBE contener obligatoriamente una respuesta didáctica clara y destacada.
Devuelve un JSON estricto con el siguiente esquema:
{
  "questions": [
    {
      "id": "q1",
      "question": "Enunciado claro, contextualizado y profesional de la pregunta",
      "options": [
        "Opción A",
        "Opción B",
        "Opción C",
        "Opción D"
      ],
      "correctIndex": 0,
      "didacticAnswer": "Resumen directo y didáctico de cuál es la respuesta correcta y qué significa",
      "explanation": "Explicación pedagógica profunda de por qué esta es la respuesta correcta y qué error o peligro cometen quienes eligen las otras opciones en el ejercicio real",
      "legalBasis": "Artículo y ley chilena específica (ej: Art. 1554 Código Civil, Ley 21.461 Art. 18-A)",
      "sourceManualRef": "Nombre del manual y sección de donde proviene",
      "practicalTip": "Consejo de oro del corredor para aplicar en terreno o notaría",
      "difficulty": "${difficulty}"
    }
  ]
}`;

      try {
        const contentsPayload: any[] = [];
        activeManuals.forEach((m) => {
          if (m.base64 && m.base64.length < 8000000) {
            contentsPayload.push({
              inlineData: {
                mimeType: "application/pdf",
                data: m.base64,
              },
            });
          }
          if (m.text) {
            contentsPayload.push({
              text: `[DOCUMENTO MANUAL: "${m.name}"]\n${m.text.slice(0, 30000)}`
            });
          }
        });
        contentsPayload.push({ text: prompt });

        const response = await ai.models.generateContent({
          model: GEMINI_TEXT_MODEL,
          contents: contentsPayload,
          config: {
            responseMimeType: "application/json",
            temperature: 0.5,
          },
        });

        let cleanText = (response.text || "").trim();
        if (cleanText.includes("```")) {
          cleanText = cleanText.replace(/```json/gi, "").replace(/```/g, "").trim();
        }

        let parsed: any = {};
        try {
          parsed = JSON.parse(cleanText);
        } catch (parseErr) {
          const match = cleanText.match(/\{[\s\S]*\}/);
          if (match) {
            parsed = JSON.parse(match[0]);
          }
        }

        const questionsList = Array.isArray(parsed?.questions) && parsed.questions.length > 0 
          ? parsed.questions 
          : getDidacticQuestions(moduleId, qCount);

        return res.json({
          questions: questionsList.slice(0, qCount),
          topic: targetTopic,
          source: `Manuales Activos: ${manualNamesStr}`,
          status: "success"
        });
      } catch (aiError) {
        logGeminiError("/api/ai/pdf-agent:quiz", GEMINI_TEXT_MODEL, aiError);
        const fallbackList = getDidacticQuestions(moduleId, qCount);
        return res.json({
          questions: fallbackList,
          topic: targetTopic,
          source: `Manuales Activos: ${manualNamesStr}`,
          status: "fallback"
        });
      }
    }

    return res.status(400).json({ error: "Acción no reconocida. Usa 'query' o 'quiz'." });
  } catch (error: any) {
    console.error("PDF Agent Error:", error);
    // Even in top level catch, deliver curated questions if action was quiz
    if (req.body?.action === "quiz") {
      const fallbackList = getDidacticQuestions(req.body?.moduleId, req.body?.count || 5);
      return res.json({
        questions: fallbackList,
        topic: "Corretaje de Propiedades en Chile",
        source: "Manual Oficial de Corretaje Pro Chile",
        status: "fallback"
      });
    }
    return res.json({
      reply: `**Respuesta del Manual de Corretaje:**\n\nEn el corretaje de propiedades en Chile, las materias legales se rigen prioritariamente por el Código Civil, la Ley 18.101 de Arrendamiento Urbano, la Ley 21.442 de Copropiedad Inmobiliaria y la Ley 21.461.\n\nSe recomienda siempre respaldar toda operación con órdenes de visita, órdenes de corretaje exclusivas y verificar los certificados de dominio vigente y de hipotecas y gravámenes (GP) en el Conservador de Bienes Raíces.`,
      citation: {
        moduleOrSection: "Manual Oficial de Corretaje",
        lawOrArticle: "Normativa Inmobiliaria Chilena",
        pageEstimate: "Manual de Estudio"
      },
      didacticTips: [
        "Revisa la vigencia de los certificados (máximo 30 días).",
        "Asegura la firma de orden de venta antes de realizar cualquier publicación.",
        "Formaliza el pago de comisión mediante contrato de corretaje."
      ],
      status: "fallback"
    });
  }
});

// AI Agent for Real Estate Broker WhatsApp Network & Operations
app.post("/api/ai/whatsapp-broker-agent", async (req, res) => {
  try {
    const { action = "analyze_case", message = "", operationHint = "", question = "", contextCase, history = [] } = req.body;
    const ai = getGeminiClient();

    // -------------------------------------------------------------
    // ACTION: ANALYZE_CASE (Analizar caso o aviso pegado desde WhatsApp)
    // -------------------------------------------------------------
    if (action === "analyze_case") {
      const userMessage = (message || "").trim();
      if (!userMessage) {
        return res.status(400).json({ error: "El mensaje o aviso de la propiedad es requerido." });
      }

      const curatedFallback = getCuratedCaseAnalysis(userMessage, operationHint);

      if (!ai) {
        logGeminiFallback("/api/ai/whatsapp-broker-agent:analyze_case", "GEMINI_API_KEY no configurada o en placeholder");
        return res.json({
          analysis: curatedFallback,
          source: "Base de Conocimiento Experta Corretaje Pro Chile",
          status: "fallback"
        });
      }

      try {
        const prompt = `Actúa como Broker Senior, Abogado Especialista en Derecho Inmobiliario Chileno y Administrador de Redes de Canje de Corredores de Propiedades en Chile (año 2026).
Un corredor de propiedades te comparte el siguiente mensaje o aviso publicado en un grupo de WhatsApp de Red de Corredores:

MENSAJE DE WHATSAPP:
"""${userMessage}"""

HINT / TIPO SUGERIDO: "${operationHint || "Automático"}"

Tu objetivo es desmenuzar este caso y darle una guía definitiva paso a paso para abordar la gestión con total seguridad legal, comercial y protegiendo sus comisiones (2% + IVA venta por parte / 50% mes arriendo por parte).
Legislación aplicable en Chile: Código Civil (estudio de títulos 10 años, compraventa, promesa, arras), Ley 18.101 y Ley 21.461 (Arriendos y procedimiento monitorio Devuélveme mi Casa), Ley 21.442 (Copropiedad Inmobiliaria y gastos comunes), DL 3.516 (Subdivisión de predios rústicos), normas del Conservador de Bienes Raíces (CBR), DOM (Recepción final y CIP) y SII/Tesorería (Contribuciones y Avalúo).

Devuelve EXCLUSIVAMENTE un objeto JSON estricto con el siguiente esquema:
{
  "operationType": "Venta" | "Arriendo" | "Canje Inmobiliario" | "Herencia / Sucesión" | "Terreno / Parcela" | "Comercial / Oficina",
  "summary": "Resumen ejecutivo claro de la oportunidad y del desafío legal/comercial en 2 o 3 oraciones",
  "urgencyLevel": "Normal" | "Alta" | "Crítica",
  "estimatedPriceInsight": "Comentario experto sobre comisiones estándar en Chile y rango de honorarios",
  "goldenRule": "La regla de oro inquebrantable para este caso particular",
  "commissionProtectionStrategy": "Estrategia concreta para blindar la comisión y no ser puenteado (bypassed) por colegas de WhatsApp o clientes",
  "firstActionSteps": [
    {
      "phase": "Paso 1" (hasta Paso 5 o 6),
      "title": "Nombre de la acción inmediata",
      "description": "Explicación detallada de qué hacer y cómo ejecutarlo",
      "timing": "Cuándo hacerlo (ej: Inmediato / Día 1 / Día 2 / Cierre)",
      "isCritical": true | false,
      "actionScript": "Frase exacta o argumento que el corredor debe decir al dueño o colega"
    }
  ],
  "requiredDocuments": [
    {
      "id": "doc-1",
      "category": "CBR" | "Municipalidad" | "SII & Tesorería" | "Propietario" | "Postulante / Comprador" | "Notarial",
      "name": "Nombre exacto del documento",
      "description": "Para qué sirve y por qué es indispensable",
      "validity": "Vigencia requerida (ej: Máximo 30 días, Permanente, Semestre vigente)",
      "whereToGet": "Dónde se solicita en Chile (ej: Conservador de Bienes Raíces online, DOM, SII)",
      "required": true | false
    }
  ],
  "whatsAppTemplates": [
    {
      "id": "wa-1",
      "target": "Colega de Red (WhatsApp)" | "Propietario / Dueño" | "Cliente Interesado",
      "title": "Título descriptivo de la plantilla",
      "description": "Cuándo y cómo utilizar este mensaje",
      "messageText": "Texto completo y formateado para WhatsApp con emojis, saltos de línea claros y tono profesional listo para enviar"
    }
  ],
  "redFlags": [
    "Lista de 3 a 5 alertas rojas o trampas críticas que el corredor novato comete en este tipo de operación"
  ]
}`;

        const response = await ai.models.generateContent({
          model: GEMINI_TEXT_MODEL,
          contents: prompt,
          config: {
            responseMimeType: "application/json",
            temperature: 0.4,
          },
        });

        let clean = (response.text || "").trim();
        if (clean.includes("```")) {
          clean = clean.replace(/```json/gi, "").replace(/```/g, "").trim();
        }

        const parsed = JSON.parse(clean);
        parsed.commissionCalc = parsed.commissionCalc || extractCommissionData(userMessage, parsed.operationType);
        parsed.blindListingCopy = parsed.blindListingCopy || generateBlindListingCopy(userMessage, parsed);
        parsed.riskScan = parsed.riskScan || generateRiskScan(userMessage, parsed.operationType);
        parsed.canjeContractTemplate = parsed.canjeContractTemplate || generateCanjeContract(parsed, userMessage);

        return res.json({
          analysis: parsed,
          source: `Agente Experto (${GEMINI_TEXT_MODEL}) + Legislación Inmobiliaria Chile`,
          status: "success"
        });
      } catch (aiErr) {
        logGeminiError("/api/ai/whatsapp-broker-agent:analyze_case", GEMINI_TEXT_MODEL, aiErr);
        return res.json({
          analysis: curatedFallback,
          source: "Base de Conocimiento Experta Corretaje Pro Chile",
          status: "fallback"
        });
      }
    }

    // -------------------------------------------------------------
    // ACTION: CHAT (Consultas libres o de seguimiento sobre la red WhatsApp)
    // -------------------------------------------------------------
    if (action === "chat") {
      const userQuestion = (question || "").trim();
      const fallbackChat = {
        reply: `**Consejo del Asesor de Redes de Corredores:**\n\nRespecto a tu duda: *"${userQuestion}"*\n\n1. **Blindaje de Comisión**: En grupos de WhatsApp de corredores, nunca envíes el rol, la dirección con número ni fotos del frontis exterior sin antes haber suscrito el **Convenio de Canje Inmobiliario** con el colega y contar con tu **Orden de Venta o Arriendo** firmada por el dueño.\n2. **Regla de Canje 50/50**: Lo estándar y ético en Chile es que el corredor captador atiende y cobra sus honorarios al propietario (2% + IVA en venta o 50% de un mes en arriendo) y el corredor colocador atiende y cobra a su comprador o arrendatario.\n3. **Orden de Visita Previa**: Jamás permitas que un colega o interesado ingrese al inmueble sin firmar la Orden de Visita con cláusula de reconocimiento de comisión.`,
        tips: [
          "Verifica si el colega está dispuesto a firmar el convenio antes de pedir llaves.",
          "Exige certificado de pre-aprobación bancaria antes de coordinar visitas.",
          "No te involucres en canjes donde la otra parte no tenga orden formal del propietario."
        ],
        status: "fallback"
      };

      if (!ai) {
        logGeminiFallback("/api/ai/whatsapp-broker-agent:chat", "GEMINI_API_KEY no configurada o en placeholder");
        return res.json(fallbackChat);
      }

      try {
        const systemInstruction = `Eres el "Agente Experto de Canje y Redes de Corredores de Chile".
Asesoras a corredores de propiedades sobre cómo gestionar ventas, arriendos, negociaciones y canjes provenientes de grupos de WhatsApp y redes de colaboración.
Tus respuestas son pragmáticas, estratégicas, éticas y jurídicamente impecables según la legislación chilena (Código Civil, Ley 18.101, Ley 21.461, etc.).
Ofrece siempre:
1. Diagnóstico rápido del problema o consulta.
2. Recomendación táctica directa.
3. Frase o script sugerido para WhatsApp o llamada.
4. Alerta de riesgo (cómo no perder la comisión).`;

        const promptText = `Pregunta del corredor: "${userQuestion}"
Contexto de la operación: ${JSON.stringify(contextCase || {})}
Historial de conversación: ${JSON.stringify(history)}`;

        const response = await ai.models.generateContent({
          model: GEMINI_TEXT_MODEL,
          contents: promptText,
          config: {
            systemInstruction,
            temperature: 0.6,
          },
        });

        return res.json({
          reply: response.text || fallbackChat.reply,
          tips: [
            "Formaliza siempre por escrito antes de transferir datos confidenciales.",
            "Utiliza el Convenio de Canje disponible en la sección de Contratos.",
            "Verifica la personería si alguna de las partes comparece en representación de una SpA o SRL."
          ],
          status: "success"
        });
      } catch (chatErr) {
        logGeminiError("/api/ai/whatsapp-broker-agent:chat", GEMINI_TEXT_MODEL, chatErr);
        return res.json(fallbackChat);
      }
    }

    return res.status(400).json({ error: "Acción no soportada. Usa 'analyze_case' o 'chat'." });
  } catch (error: any) {
    console.error("WhatsApp Broker Agent error:", error);
    res.status(500).json({ error: "Error procesando solicitud con el agente experto." });
  }
});

// =========================================================================
// TOCTOC PORTAL & REAL ESTATE DATABASE API
// =========================================================================

// 1. Query properties in TocToc database with multi-criteria filtering
app.get("/api/toctoc/properties", (req, res) => {
  try {
    const { 
      operation, 
      propertyType, 
      comuna, 
      minPrice, 
      maxPrice, 
      bedrooms, 
      bathrooms,
      searchQuery,
      sortBy 
    } = req.query;

    let results = [...TOCTOC_PROPERTIES_DATABASE];

    if (operation && operation !== "todos") {
      results = results.filter(p => p.operation.toLowerCase() === (operation as string).toLowerCase());
    }

    if (propertyType && propertyType !== "todos") {
      results = results.filter(p => p.propertyType.toLowerCase() === (propertyType as string).toLowerCase());
    }

    if (comuna && comuna !== "todas") {
      results = results.filter(p => p.comuna.toLowerCase().includes((comuna as string).toLowerCase()));
    }

    if (minPrice) {
      const min = parseFloat(minPrice as string);
      if (!isNaN(min)) {
        results = results.filter(p => (p.operation === "arriendo" ? p.priceCLP : p.priceUF) >= min);
      }
    }

    if (maxPrice) {
      const max = parseFloat(maxPrice as string);
      if (!isNaN(max)) {
        results = results.filter(p => (p.operation === "arriendo" ? p.priceCLP : p.priceUF) <= max);
      }
    }

    if (bedrooms) {
      const beds = parseInt(bedrooms as string, 10);
      if (!isNaN(beds) && beds > 0) {
        results = results.filter(p => p.bedrooms >= beds);
      }
    }

    if (bathrooms) {
      const baths = parseInt(bathrooms as string, 10);
      if (!isNaN(baths) && baths > 0) {
        results = results.filter(p => p.bathrooms >= baths);
      }
    }

    if (searchQuery && typeof searchQuery === "string" && searchQuery.trim().length > 0) {
      const query = searchQuery.toLowerCase().trim();
      results = results.filter(p => 
        p.title.toLowerCase().includes(query) ||
        p.comuna.toLowerCase().includes(query) ||
        p.address.toLowerCase().includes(query) ||
        p.sector.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.code.toLowerCase().includes(query)
      );
    }

    // Sort results
    if (sortBy === "price_asc") {
      results.sort((a, b) => a.priceUF - b.priceUF);
    } else if (sortBy === "price_desc") {
      results.sort((a, b) => b.priceUF - a.priceUF);
    } else if (sortBy === "m2_desc") {
      results.sort((a, b) => b.usefulAreaM2 - a.usefulAreaM2);
    } else if (sortBy === "cap_rate_desc") {
      results.sort((a, b) => b.capRatePercent - a.capRatePercent);
    }

    res.json({
      status: "success",
      totalCount: results.length,
      currentUF: CURRENT_UF_VALUE,
      properties: results
    });
  } catch (error: any) {
    console.error("Error in /api/toctoc/properties:", error);
    res.status(500).json({ error: "Error consultando base de datos de TocToc." });
  }
});

// 2. Comuna market benchmarks (TocToc Intelligence)
app.get("/api/toctoc/benchmarks", (req, res) => {
  res.json({
    status: "success",
    currentUF: CURRENT_UF_VALUE,
    benchmarks: CHILE_COMUNAS_MARKET
  });
});

// 3. Automated Valuation Model (AVM TocToc) & Property Appraisal
app.post("/api/toctoc/tasar", async (req, res) => {
  try {
    const {
      comuna = "Las Condes",
      address = "",
      propertyType = "departamento",
      operation = "venta",
      usefulM2 = 70,
      totalM2 = 80,
      bedrooms = 2,
      bathrooms = 2,
      parkingSpots = 1,
      storageUnits = 1,
      yearBuilt = 2020,
      condition = "excelente",
      ufValue
    } = req.body;

    const ufRateCLP = Number(ufValue) > 0 ? Number(ufValue) : CURRENT_UF_VALUE;

    const baseValuation = calculateTocTocValuation({
      comuna,
      address,
      propertyType,
      operation,
      usefulM2: Number(usefulM2),
      totalM2: Number(totalM2),
      bedrooms: Number(bedrooms),
      bathrooms: Number(bathrooms),
      parkingSpots: Number(parkingSpots),
      storageUnits: Number(storageUnits),
      yearBuilt: Number(yearBuilt),
      condition
    }, ufRateCLP);

    const ai = getGeminiClient();
    if (!ai) {
      logGeminiFallback("/api/toctoc/tasar", "GEMINI_API_KEY no configurada o en placeholder");
    } else {
      try {
        const prompt = `Actúa como el motor de Inteligencia de Mercado y Tasaciones de TocToc Chile (toctoc.com).
El usuario consulta por la tasación comercial de una propiedad en Chile con los siguientes datos:
- Comuna: ${comuna}
- Dirección / Sector: ${address || "Sector residencial consolidado"}
- Tipo de propiedad: ${propertyType}
- Operación consultada: ${operation}
- Superficie útil: ${usefulM2} m² | Superficie total: ${totalM2} m²
- Dormitorios: ${bedrooms} | Baños: ${bathrooms}
- Estacionamientos: ${parkingSpots} | Bodegas: ${storageUnits}
- Año de construcción: ${yearBuilt} | Estado de conservación: ${condition}

Datos algorítmicos preliminares de TocToc AVM:
- Valor estimado: ${baseValuation.estimatedValueUF} UF ($${baseValuation.estimatedValueCLP} CLP)
- Rango: ${baseValuation.rangeMinUF} UF a ${baseValuation.rangeMaxUF} UF
- Valor m² estimado: ${baseValuation.avgPricePerM2UF} UF/m²
- Arriendo sugerido: $${baseValuation.suggestedMonthlyRentCLP} CLP
- Cap Rate: ${baseValuation.estimatedCapRate}%

Entrega un informe profesional breve de tasación para un corredor de propiedades de élite en Chile, estructurado en:
1. Resumen ejecutivo de valoración TocToc.
2. 3 Recomendaciones estratégicas de precio (precio de captación en exclusiva, precio de publicación, margen de negociación).
3. Análisis de liquidez y velocidad esperada de venta/arriendo en la comuna.
4. Nota técnica para el Conservador de Bienes Raíces (CBR) e impuestos (SII).`;

        const response = await ai.models.generateContent({
          model: GEMINI_TEXT_MODEL,
          contents: prompt,
          config: {
            temperature: 0.4,
          }
        });

        if (response.text) {
          baseValuation.summary = response.text;
        }
      } catch (aiErr) {
        logGeminiError("/api/toctoc/tasar", GEMINI_TEXT_MODEL, aiErr);
      }
    }

    res.json({
      status: "success",
      valuation: baseValuation
    });
  } catch (error: any) {
    console.error("Error in /api/toctoc/tasar:", error);
    res.status(500).json({ error: "Error generando tasación TocToc." });
  }
});

// Start server and mount Vite
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true, host: "0.0.0.0", port: PORT },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Real Estate Academy server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

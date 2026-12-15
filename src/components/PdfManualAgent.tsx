import React, { useState, useRef } from 'react';
import { 
  FileText, 
  Upload, 
  Bot, 
  HelpCircle, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  BookOpen, 
  Send, 
  RefreshCw, 
  Award, 
  Layers, 
  Scale, 
  Check, 
  X, 
  ChevronRight, 
  Clock, 
  ShieldCheck, 
  Lightbulb, 
  Zap,
  Bookmark,
  TrendingUp,
  FileCheck,
  Eye,
  EyeOff,
  ChevronDown,
  ChevronUp,
  ListFilter,
  Plus,
  Trash2,
  ExternalLink,
  Mic,
  Square,
  FileAudio,
  Volume2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { COURSE_MODULES } from '../data/courseModules';
import { getDidacticQuestions } from '../data/didacticQuizBank';
import { PdfChatMessage, PdfGeneratedQuizQuestion, ManualDocument } from '../types';

interface PdfManualAgentProps {
  onEarnXP?: (xp: number, actionName: string) => void;
  manuals?: ManualDocument[];
  onUpdateManuals?: (manuals: ManualDocument[]) => void;
}

const TOTAL_MODULES_COUNT = COURSE_MODULES.length;
const TOTAL_LESSONS_COUNT = COURSE_MODULES.reduce((acc, m) => acc + m.lessons.length, 0);

const INITIAL_MANUALS: ManualDocument[] = [
  {
    id: 'manual-oficial-1',
    name: 'MANUAL-DEL-CURSO-DE-CORRETAJE-DE-PROPIEDADES.pdf (Oficial 2026)',
    sizeFormatted: `${TOTAL_MODULES_COUNT} Módulos / ${TOTAL_LESSONS_COUNT} Lecciones (Completo)`,
    uploadedAt: 'Preinstalado en Memoria',
    isActive: true,
    type: 'preloaded',
    description: 'Syllabus base y normativa chilena: CBR, Ley 18.101, Ley 21.442, Tasación ACM, Tributario 8.000 UF y UAF.',
    pageEstimate: 'Syllabus Integral'
  }
];

export const PdfManualAgent: React.FC<PdfManualAgentProps> = ({ 
  onEarnXP,
  manuals: propManuals,
  onUpdateManuals
}) => {
  // Multi-Manual Library state (synced with App parent or local)
  const [localManuals, setLocalManuals] = useState<ManualDocument[]>(INITIAL_MANUALS);
  const manuals = propManuals || localManuals;
  
  const setManuals = (updater: ManualDocument[] | ((prev: ManualDocument[]) => ManualDocument[])) => {
    if (onUpdateManuals) {
      if (typeof updater === 'function') {
        const next = updater(manuals);
        onUpdateManuals(next);
      } else {
        onUpdateManuals(updater);
      }
    } else {
      setLocalManuals(updater as any);
    }
  };

  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'quiz' | 'chat'>('quiz');
  const [selectedManualFilter, setSelectedManualFilter] = useState<string>('all');
  const [showManualsLibrary, setShowManualsLibrary] = useState<boolean>(true);

  // Chat Consultation state
  const [chatMessages, setChatMessages] = useState<PdfChatMessage[]>([
    {
      id: 'msg-intro-1',
      sender: 'agent',
      text: '¡Hola! Soy tu **Agente Tutor Didáctico** de Corretaje de Propiedades en Chile.\n\nTengo activa la base documental de tus manuales de estudio. Puedes consultarme cualquier duda técnica, legal o comercial, o subir **más manuales adicionales** en la sección superior para potenciar mi conocimiento.\n\nTambién puedes ir al **"Generador de Preguntas"** para resolver **5 o más preguntas didácticas** formuladas a partir de tus manuales.',
      timestamp: 'Ahora',
      citation: {
        moduleOrSection: 'Manual Oficial de Corretaje 2026',
        lawOrArticle: 'Legislación Chilena Vigente (Código Civil, Ley 18.101, Ley 21.442, Ley 21.461)',
        pageEstimate: 'Syllabus Completo'
      },
      didacticTips: [
        'Prueba preguntando por los plazos de la Ley Devuélveme mi Casa (Ley 21.461).',
        'Consulta cómo blindar tu comisión del 2% + IVA con instrucciones notariales.'
      ]
    }
  ]);
  const [inputQuestion, setInputQuestion] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);

  // Voice recording & transcription state for PdfManualAgent
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [isTranscribing, setIsTranscribing] = useState<boolean>(false);
  const [showMicGuideModal, setShowMicGuideModal] = useState<boolean>(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const audioStreamRef = useRef<MediaStream | null>(null);
  const audioFileInputRef = useRef<HTMLInputElement>(null);

  // Quiz Generator state
  const [selectedModuleId, setSelectedModuleId] = useState<string>('modulo-1');
  const [selectedLessonId, setSelectedLessonId] = useState<string>('all');
  const [questionCount, setQuestionCount] = useState<number>(5);
  const [quizDifficulty, setQuizDifficulty] = useState<'Básico' | 'Intermedio' | 'Avanzado'>('Intermedio');
  // Initialize with Module 1 didactic questions so questions are always immediately visible
  const [generatedQuiz, setGeneratedQuiz] = useState<PdfGeneratedQuizQuestion[]>(() => getDidacticQuestions('modulo-1', 5));
  const [currentQuizIndex, setCurrentQuizIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState<boolean>(false);
  const [userScore, setUserScore] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);
  const [isQuizLoading, setIsQuizLoading] = useState<boolean>(false);
  const [quizHistory, setQuizHistory] = useState<{ questionId: string; chosen: number; correct: number; isCorrect: boolean }[]>([]);

  // Didactic view modes & answer controls
  const [quizViewMode, setQuizViewMode] = useState<'study' | 'interactive'>('study');
  const [allAnswersVisible, setAllAnswersVisible] = useState<boolean>(true);
  const [revealedAnswers, setRevealedAnswers] = useState<Record<string, boolean>>({});
  const [interactiveDidacticRevealed, setInteractiveDidacticRevealed] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const quizSectionRef = useRef<HTMLDivElement>(null);

  // Calculated active manuals & knowledge power
  const activeManuals = manuals.filter(m => m.isActive);
  const knowledgePowerPercent = Math.min(100 + (activeManuals.length - 1) * 75, 350);

  // Quick prompt presets
  const quickQuestions = [
    { title: 'Plazos Ley 21.461', q: '¿Cuál es el procedimiento y plazo de 10 días de la Ley "Devuélveme mi Casa" (Ley 21.461)?' },
    { title: 'Estudio de Títulos (10 años)', q: '¿Por qué el estudio de títulos en Chile debe cubrir exactamente 10 años en el CBR?' },
    { title: 'Ganancia de Capital (8.000 UF)', q: '¿Cómo opera la exención de 8.000 UF de por vida en la venta de propiedades según el Art. 17 N°8?' },
    { title: 'Cláusula Penal Notarial', q: '¿Qué precauciones debe tener la cláusula penal en la promesa de compraventa para evitar juicios?' },
    { title: 'Lavado de Activos UAF', q: '¿Cuáles son los deberes del corredor ante la UAF (Ley 19.913) respecto al ROE y ROS?' },
    { title: 'Homologación ACM', q: '¿Cómo se aplican los coeficientes de superficie, piso y orientación en la tasación ACM?' }
  ];

  // Handle adding another manual from file upload
  const handleFileSelected = (file: File) => {
    if (!file) return;
    setIsUploading(true);

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      const base64Data = result.split(',')[1] || result;

      const newManual: ManualDocument = {
        id: `manual-upload-${Date.now()}`,
        name: file.name,
        sizeFormatted: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
        uploadedAt: 'Recién Subido',
        isActive: true,
        base64: base64Data,
        type: 'user-pdf',
        description: `Manual de consulta adicional cargado por el alumno (${file.name}).`,
        pageEstimate: 'Documento Completo'
      };

      setManuals(prev => [...prev, newManual]);
      setIsUploading(false);
      confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });

      // Add announcement in chat
      const announcement: PdfChatMessage = {
        id: `upload-${Date.now()}`,
        sender: 'agent',
        text: `🚀 **¡Nuevo Manual Incorporado para Potenciar Conocimiento!**\n\nHe indexado exitosamente el archivo \`${file.name}\` (${(file.size / (1024 * 1024)).toFixed(2)} MB).\n\nAhora cuentas con **${activeManuals.length + 1} manuales activos**. Tanto tus consultas como las **5 preguntas didácticas** cruzarán la información de todos tus manuales para darte máxima profundidad técnica y legal.`,
        timestamp: 'Ahora',
        citation: {
          moduleOrSection: 'Base de Conocimiento Multi-Manual',
          lawOrArticle: file.name,
          pageEstimate: 'Lectura Activa en Memoria'
        }
      };
      setChatMessages(prev => [...prev, announcement]);
      if (onEarnXP) onEarnXP(25, 'Subida de nuevo Manual de Conocimiento');
    };

    reader.onerror = () => {
      setIsUploading(false);
      alert('Error al leer el archivo. Intenta nuevamente.');
    };
    reader.readAsDataURL(file);
  };

  // Add specialized pre-packaged manuals to boost knowledge immediately
  const handleAddSpecializedManual = (type: 'tasaciones' | 'copropiedad' | 'arriendos') => {
    let specManual: ManualDocument;
    if (type === 'tasaciones') {
      specManual = {
        id: `spec-tasaciones-${Date.now()}`,
        name: 'Manual Especializado de Tasaciones Urbanas y Métodos MINVU.pdf',
        sizeFormatted: '48 Páginas / 12 Fórmulas',
        uploadedAt: 'Añadido por alumno',
        isActive: true,
        type: 'user-text',
        description: 'Estudio de cabida, coeficientes de constructibilidad, asoleamiento, rasantes, vida útil y método de comparación de mercado (ACM).'
      };
    } else if (type === 'copropiedad') {
      specManual = {
        id: `spec-copropiedad-${Date.now()}`,
        name: 'Manual Integral de Copropiedad Inmobiliaria (Nueva Ley 21.442).pdf',
        sizeFormatted: '62 Páginas / Normativa y Reglamentos',
        uploadedAt: 'Añadido por alumno',
        isActive: true,
        type: 'user-text',
        description: 'Asambleas telemáticas, registro de copropietarios, quórums de acuerdo, sanciones, cortes de suministro eléctrico y fondo de reserva.'
      };
    } else {
      specManual = {
        id: `spec-arriendos-${Date.now()}`,
        name: 'Manual de Juicios de Arriendo y Ley Devuélveme mi Casa (Ley 21.461).pdf',
        sizeFormatted: '35 Páginas / Guía Procesal Notarial',
        uploadedAt: 'Añadido por alumno',
        isActive: true,
        type: 'user-text',
        description: 'Procedimiento monitorio de cobro y restitución en 10 días corridos, actas notariales e instrucciones notariales de entrega.'
      };
    }

    setManuals(prev => [...prev, specManual]);
    confetti({ particleCount: 50, spread: 60 });
    const announcement: PdfChatMessage = {
      id: `spec-added-${Date.now()}`,
      sender: 'agent',
      text: `⚡ **¡Manual Especializado Añadido a tu Base!**\n\n\`${specManual.name}\`\n\n📌 *${specManual.description}*\n\n¡La potencia de conocimiento del Agente aumentó a **${Math.min(knowledgePowerPercent + 75, 350)}%**!`,
      timestamp: 'Ahora',
      citation: {
        moduleOrSection: 'Base Especializada',
        lawOrArticle: specManual.name,
        pageEstimate: 'Especialidad Activa'
      }
    };
    setChatMessages(prev => [...prev, announcement]);
    if (onEarnXP) onEarnXP(20, 'Añadido manual especializado');
  };

  const toggleManualActive = (id: string) => {
    setManuals(prev => prev.map(m => m.id === id ? { ...m, isActive: !m.isActive } : m));
  };

  const removeManual = (id: string) => {
    setManuals(prev => prev.filter(m => m.id !== id));
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      handleFileSelected(file);
    }
  };

  // Voice recording logic for PdfManualAgent
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioStreamRef.current = stream;
      audioChunksRef.current = [];

      let mimeType = 'audio/webm';
      if (typeof MediaRecorder.isTypeSupported === 'function' && MediaRecorder.isTypeSupported('audio/webm;codecs=opus')) {
        mimeType = 'audio/webm;codecs=opus';
      }

      const recorder = new MediaRecorder(stream, { mimeType });
      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) audioChunksRef.current.push(e.data);
      };

      recorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: mimeType });
        if (audioBlob.size > 1000) {
          await processAudioBlob(audioBlob, mimeType);
        }
        if (audioStreamRef.current) {
          audioStreamRef.current.getTracks().forEach(t => t.stop());
          audioStreamRef.current = null;
        }
      };

      mediaRecorderRef.current = recorder;
      recorder.start(250);
      setIsRecording(true);
    } catch (err) {
      console.warn('Microphone error in PdfManualAgent:', err);
      setShowMicGuideModal(true);
      setIsRecording(false);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
  };

  const processAudioBlob = async (blob: Blob, mimeType: string) => {
    setIsTranscribing(true);
    const reader = new FileReader();
    reader.readAsDataURL(blob);
    reader.onloadend = async () => {
      const base64Audio = reader.result as string;
      try {
        const res = await fetch('/api/ai/transcribe', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ audioBase64: base64Audio, mimeType })
        });
        if (res.ok) {
          const data = await res.json();
          if (data.text) {
            setInputQuestion(data.text);
            handleSendQuestion(data.text);
          }
        }
      } catch (e) {
        console.warn('Transcription failed:', e);
      } finally {
        setIsTranscribing(false);
      }
    };
  };

  const handleAudioFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    processAudioBlob(file, file.type || 'audio/webm');
    if (audioFileInputRef.current) audioFileInputRef.current.value = '';
  };

  // Send question to AI Agent (synthesizing across all active manuals)
  const handleSendQuestion = async (customQ?: string) => {
    const questionText = customQ || inputQuestion;
    if (!questionText.trim()) return;

    const userMsg: PdfChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: questionText,
      timestamp: 'Ahora'
    };

    setChatMessages(prev => [...prev, userMsg]);
    if (!customQ) setInputQuestion('');
    setIsChatLoading(true);

    try {
      const activeDocs = manuals.filter(m => m.isActive);
      const res = await fetch('/api/ai/pdf-agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'query',
          question: questionText,
          moduleId: selectedModuleId,
          manuals: activeDocs.map(d => ({
            name: d.name,
            base64: d.base64,
            text: d.description
          })),
          pdfName: activeDocs[0]?.name || 'Manual Oficial de Corretaje',
          pdfBase64: activeDocs.find(d => d.base64)?.base64,
          history: chatMessages.slice(-4).map(m => ({ sender: m.sender, text: m.text }))
        })
      });

      const data = await res.json();
      const agentMsg: PdfChatMessage = {
        id: `agent-${Date.now()}`,
        sender: 'agent',
        text: data.reply || 'No se obtuvo respuesta del manual.',
        timestamp: 'Ahora',
        citation: data.citation || {
          moduleOrSection: `Multi-Manual (${activeDocs.length} activos)`,
          lawOrArticle: activeDocs.map(d => d.name).join(' | '),
          pageEstimate: 'Consulta Integrada'
        },
        didacticTips: data.didacticTips
      };
      setChatMessages(prev => [...prev, agentMsg]);
      if (onEarnXP) onEarnXP(15, 'Consulta didáctica a Manuales');
    } catch (err) {
      console.error(err);
      const errorMsg: PdfChatMessage = {
        id: `err-${Date.now()}`,
        sender: 'agent',
        text: 'Ocurrió un error al procesar la consulta. Por favor verifica la conexión o intenta nuevamente.',
        timestamp: 'Ahora'
      };
      setChatMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsChatLoading(false);
    }
  };

  // Generate 5+ didactic questions
  const handleGenerateQuiz = async () => {
    setIsQuizLoading(true);
    setCurrentQuizIndex(0);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    setUserScore(0);
    setQuizFinished(false);
    setQuizHistory([]);
    setInteractiveDidacticRevealed(false);

    const moduleObj = COURSE_MODULES.find(m => m.id === selectedModuleId);
    const lessonObj = moduleObj?.lessons.find(l => l.id === selectedLessonId);
    const lessonTitle = lessonObj ? lessonObj.title : (selectedLessonId === 'all' ? `Todo el ${moduleObj?.title || 'Módulo'}` : undefined);

    const activeDocs = selectedManualFilter === 'all'
      ? manuals.filter(m => m.isActive)
      : manuals.filter(m => m.id === selectedManualFilter);

    try {
      const res = await fetch('/api/ai/pdf-agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'quiz',
          moduleId: selectedModuleId,
          lessonTitle,
          count: questionCount,
          difficulty: quizDifficulty,
          manuals: activeDocs.map(d => ({
            name: d.name,
            base64: d.base64,
            text: d.description
          })),
          pdfName: activeDocs[0]?.name || 'Manual Oficial de Corretaje',
          pdfBase64: activeDocs.find(d => d.base64)?.base64
        })
      });

      const data = await res.json();
      if (data.questions && Array.isArray(data.questions) && data.questions.length > 0) {
        setGeneratedQuiz(data.questions);
      } else {
        const fallback = getDidacticQuestions(selectedModuleId, questionCount);
        setGeneratedQuiz(fallback);
      }
    } catch (err) {
      console.warn('Network issue fetching AI quiz, serving curated didactic bank:', err);
      const fallback = getDidacticQuestions(selectedModuleId, questionCount);
      setGeneratedQuiz(fallback);
    } finally {
      setIsQuizLoading(false);
      setTimeout(() => {
        quizSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  const handleSelectOption = (index: number) => {
    if (isAnswerSubmitted) return;
    setSelectedOption(index);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null || isAnswerSubmitted) return;
    setIsAnswerSubmitted(true);
    setInteractiveDidacticRevealed(true);

    const currentQ = generatedQuiz[currentQuizIndex];
    const isCorrect = selectedOption === currentQ.correctIndex;

    if (isCorrect) {
      setUserScore(prev => prev + 1);
      confetti({ particleCount: 40, spread: 60, origin: { y: 0.7 } });
    }

    setQuizHistory(prev => [
      ...prev,
      {
        questionId: currentQ.id,
        chosen: selectedOption,
        correct: currentQ.correctIndex,
        isCorrect
      }
    ]);
  };

  const handleNextQuestion = () => {
    if (currentQuizIndex < generatedQuiz.length - 1) {
      setCurrentQuizIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswerSubmitted(false);
      setInteractiveDidacticRevealed(false);
    } else {
      setQuizFinished(true);
      const totalScore = userScore + (selectedOption === generatedQuiz[currentQuizIndex].correctIndex ? 1 : 0);
      if (totalScore >= Math.ceil(generatedQuiz.length * 0.7)) {
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.5 }
        });
      }
      if (onEarnXP) {
        onEarnXP(50 + (totalScore * 10), `Completado Quiz didáctico de ${generatedQuiz.length} preguntas`);
      }
    }
  };

  const selectedModuleObj = COURSE_MODULES.find(m => m.id === selectedModuleId);

  return (
    <div className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 pt-6 pb-12 space-y-6">
      
      {/* Header Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-amber-500/15 via-orange-500/10 to-slate-900 border border-amber-500/30 p-6 sm:p-8 backdrop-blur-md shadow-xl relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                Agente Multi-Manual de Estudio
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700 text-xs font-medium">
                Gemini 3.8 Flash Activo
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-950/70 text-emerald-400 border border-emerald-500/40 text-xs font-bold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                {activeManuals.length} Manual{activeManuals.length !== 1 ? 'es' : ''} Activo{activeManuals.length !== 1 ? 's' : ''}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Agente del Manual & Biblioteca de Conocimiento
            </h1>
            <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
              Consulta en lenguaje natural o genera <strong className="text-amber-400">5 preguntas didácticas</strong> con explicaciones paso a paso. Puedes <strong className="text-emerald-400">subir otro manual</strong> (.pdf, .txt) para potenciar exponencialmente el conocimiento del agente.
            </p>
          </div>

          {/* Knowledge Power Meter & Quick Upload Button */}
          <div className="w-full lg:w-auto shrink-0 bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl flex flex-col gap-3 min-w-[290px]">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                Potencia de Conocimiento
              </span>
              <span className="text-xs font-extrabold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-md border border-amber-500/30">
                {knowledgePowerPercent}%
              </span>
            </div>

            {/* Power Progress Bar */}
            <div className="space-y-1">
              <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                <div 
                  className="h-full bg-gradient-to-r from-amber-500 via-orange-500 to-emerald-400 transition-all duration-500 rounded-full shadow-sm"
                  style={{ width: `${Math.min(knowledgePowerPercent / 3.5, 100)}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[10px] text-slate-400">
                <span>{activeManuals.length} fuente{activeManuals.length !== 1 ? 's' : ''} sincronizada{activeManuals.length !== 1 ? 's' : ''}</span>
                <span className="text-amber-300 font-bold">
                  {activeManuals.length > 1 ? '🔥 Multi-Manual Potenciado' : 'Base Oficial'}
                </span>
              </div>
            </div>

            {/* Quick Upload Action Buttons */}
            <div className="flex items-center gap-2 pt-1">
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading}
                className="flex-1 px-3 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all shadow-md active:scale-95 cursor-pointer disabled:opacity-50"
              >
                {isUploading ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Cargando...</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-3.5 h-3.5 stroke-[3]" />
                    <span>Subir Otro Manual</span>
                  </>
                )}
              </button>

              <button
                onClick={() => setShowManualsLibrary(!showManualsLibrary)}
                className="px-2.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs border border-slate-700 flex items-center gap-1 transition-colors cursor-pointer"
                title="Ver o gestionar lista de manuales activos"
              >
                <Layers className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden sm:inline">Biblioteca ({manuals.length})</span>
                {showManualsLibrary ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Hidden File Input for PDF / Document uploads */}
      <input 
        type="file" 
        ref={fileInputRef} 
        accept=".pdf,.txt,.docx" 
        className="hidden" 
        onChange={(e) => {
          if (e.target.files && e.target.files[0]) {
            handleFileSelected(e.target.files[0]);
          }
        }} 
      />

      {/* Hidden file input for audio voice questions */}
      <input 
        type="file" 
        ref={audioFileInputRef} 
        accept="audio/*" 
        className="hidden" 
        onChange={handleAudioFileInput} 
      />

      {/* ========================================================================= */}
      {/* MULTI-MANUAL KNOWLEDGE LIBRARY TRAY                                       */}
      {/* ========================================================================= */}
      {showManualsLibrary && (
        <div className="bg-slate-900/95 border border-amber-500/40 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4 animate-fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/40">
                <BookOpen className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <span>Biblioteca de Manuales de Conocimiento</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-extrabold border border-amber-500/40">
                    {manuals.length} Documentos
                  </span>
                </h3>
                <p className="text-[11px] text-slate-400">
                  Activa o desactiva manuales para orientar las consultas y la generación de preguntas didácticas.
                </p>
              </div>
            </div>

            {/* Quick add specialized preset manual buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] text-slate-400 font-medium">Añadir Especialidad:</span>
              <button
                onClick={() => handleAddSpecializedManual('tasaciones')}
                className="px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 hover:border-amber-500 text-amber-300 text-[11px] font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                title="Añadir Manual de Tasaciones Urbanas MINVU"
              >
                <Plus className="w-3 h-3" />
                <span>Tasaciones MINVU</span>
              </button>
              <button
                onClick={() => handleAddSpecializedManual('copropiedad')}
                className="px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 hover:border-amber-500 text-amber-300 text-[11px] font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                title="Añadir Manual de Copropiedad Ley 21.442"
              >
                <Plus className="w-3 h-3" />
                <span>Copropiedad 21.442</span>
              </button>
              <button
                onClick={() => handleAddSpecializedManual('arriendos')}
                className="px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 hover:border-amber-500 text-amber-300 text-[11px] font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                title="Añadir Manual Ley Devuélveme mi Casa"
              >
                <Plus className="w-3 h-3" />
                <span>Arriendos 21.461</span>
              </button>
            </div>
          </div>

          {/* Cards Grid for Loaded Manuals */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {manuals.map((man) => (
              <div 
                key={man.id}
                className={`p-4 rounded-xl border transition-all text-xs flex flex-col justify-between gap-3 ${
                  man.isActive 
                    ? 'bg-slate-950/80 border-amber-500/50 shadow-md ring-1 ring-amber-500/20' 
                    : 'bg-slate-950/40 border-slate-800 opacity-60'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                        man.type === 'preloaded'
                          ? 'bg-amber-500/20 text-amber-400'
                          : 'bg-indigo-500/20 text-indigo-400'
                      }`}>
                        <FileText className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-bold text-white text-xs leading-tight line-clamp-2" title={man.name}>
                        {man.name}
                      </span>
                    </div>

                    {/* Toggle active button */}
                    <button
                      type="button"
                      onClick={() => toggleManualActive(man.id)}
                      className={`px-2 py-0.5 rounded-md font-extrabold text-[10px] transition-colors cursor-pointer shrink-0 ${
                        man.isActive 
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' 
                          : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {man.isActive ? 'Activo' : 'Pausado'}
                    </button>
                  </div>

                  <p className="text-[11px] text-slate-400 line-clamp-2">
                    {man.description || 'Manual de referencia inmobiliaria chilena.'}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-[10px] text-slate-500">
                  <span>{man.sizeFormatted}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400">{man.uploadedAt}</span>
                    {man.type !== 'preloaded' && (
                      <button
                        onClick={() => removeManual(man.id)}
                        className="text-rose-400 hover:text-rose-300 p-1 hover:bg-rose-950/30 rounded transition-colors cursor-pointer"
                        title="Eliminar este manual de la base"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* Dropzone Card to Add More Manuals */}
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className="p-4 rounded-xl border-2 border-dashed border-slate-700 hover:border-amber-400 bg-slate-950/30 hover:bg-amber-500/5 transition-all flex flex-col items-center justify-center gap-2 text-center cursor-pointer min-h-[120px] group"
            >
              <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Upload className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-white group-hover:text-amber-300 block">
                  + Subir Otro Manual (.pdf)
                </span>
                <span className="text-[10px] text-slate-400">
                  Arrastra aquí o haz clic para incorporar
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Primary Navigation Tabs */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('quiz')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeTab === 'quiz'
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/30'
                : 'bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            <span>Generador de 5 Preguntas Didácticas</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded-md bg-black/20 font-extrabold">Recomendado</span>
          </button>

          <button
            onClick={() => setActiveTab('chat')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeTab === 'chat'
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/30'
                : 'bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <Bot className="w-4 h-4" />
            <span>Consultar al Manual (Tutor IA)</span>
          </button>
        </div>

        <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400">
          <BookOpen className="w-4 h-4 text-amber-400" />
          <span>{activeManuals.length} Manual{activeManuals.length !== 1 ? 'es' : ''} en Consulta Activa</span>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: GENERADOR DE PREGUNTAS DIDÁCTICAS (5 o más preguntas por Módulo)   */}
      {/* ========================================================================= */}
      {activeTab === 'quiz' && (
        <div className="space-y-6">
          
          {/* Configurator Card */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-amber-400" />
                  Configura tu Entrenamiento Didáctico
                </h2>
                <p className="text-xs text-slate-400">
                  Selecciona el módulo, la fuente de manuales y la cantidad de preguntas para resolver hoy.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 font-medium">Dificultad:</span>
                {(['Básico', 'Intermedio', 'Avanzado'] as const).map((diff) => (
                  <button
                    key={diff}
                    onClick={() => setQuizDifficulty(diff)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
                      quizDifficulty === diff
                        ? 'bg-amber-500 text-slate-950'
                        : 'bg-slate-800 text-slate-300 hover:text-white border border-slate-700'
                    }`}
                  >
                    {diff}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              {/* Select Module */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">1. Seleccionar Módulo:</label>
                <select
                  value={selectedModuleId}
                  onChange={(e) => {
                    setSelectedModuleId(e.target.value);
                    setSelectedLessonId('all');
                  }}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-amber-500"
                >
                  {COURSE_MODULES.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Select Lesson or Specific Manual */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">2. Fuente de Manual:</label>
                <select
                  value={selectedManualFilter}
                  onChange={(e) => setSelectedManualFilter(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-amber-500"
                >
                  <option value="all">⚡ Todos los Manuales Activos ({activeManuals.length})</option>
                  {manuals.map((man) => (
                    <option key={man.id} value={man.id}>
                      {man.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Number of Questions */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">3. Cantidad de Preguntas:</label>
                <div className="flex items-center gap-2">
                  {[5, 7, 10].map((num) => (
                    <button
                      key={num}
                      onClick={() => setQuestionCount(num)}
                      className={`flex-1 py-2.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                        questionCount === num
                          ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                          : 'bg-slate-950 text-slate-300 hover:text-white border border-slate-700'
                      }`}
                    >
                      {num} {num === 5 ? '⭐' : ''}
                    </button>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="space-y-1.5 flex flex-col justify-end">
                <button
                  onClick={handleGenerateQuiz}
                  disabled={isQuizLoading}
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg shadow-amber-500/25 active:scale-95 transition-all cursor-pointer disabled:opacity-50"
                >
                  {isQuizLoading ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Generando {questionCount} Preguntas...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Generar {questionCount} Preguntas Didácticas</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Quick Context info */}
            <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-950/60 p-3 rounded-xl border border-slate-800/80">
              <Lightbulb className="w-4 h-4 text-amber-400 shrink-0" />
              <span>
                <strong>Enfoque didáctico multi-manual:</strong> Cada pregunta contiene retroalimentación detallada explicando por qué una opción es correcta, citando leyes chilenas (Ley 18.101, Ley 21.442, Ley 21.461, etc.) y consejos de oro extraídos de tus manuales activos.
              </span>
            </div>
          </div>

          {/* Quiz Container Anchor */}
          <div ref={quizSectionRef} className="space-y-6">

            {/* Loading Banner */}
            {isQuizLoading && (
              <div className="bg-slate-900/90 border border-amber-500/40 rounded-2xl p-8 text-center space-y-4 shadow-2xl animate-pulse">
                <div className="w-14 h-14 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto border border-amber-500/50">
                  <RefreshCw className="w-7 h-7 animate-spin text-amber-400" />
                </div>
                <div className="space-y-1.5 max-w-md mx-auto">
                  <h3 className="text-lg font-black text-white">
                    Generando {questionCount} Preguntas Didácticas...
                  </h3>
                  <p className="text-xs text-amber-300 font-medium">
                    Consultando {activeManuals.length} manual{activeManuals.length !== 1 ? 'es' : ''} activo{activeManuals.length !== 1 ? 's' : ''} y la normativa chilena vigente
                  </p>
                  <p className="text-xs text-slate-400">
                    Construyendo retroalimentación didáctica profunda, leyes aplicables y consejos de corretaje.
                  </p>
                </div>
              </div>
            )}

            {/* View Mode Toolbar when Quiz is Available */}
            {generatedQuiz.length > 0 && !isQuizLoading && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-black text-base border border-amber-500/40">
                    {generatedQuiz.length}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">
                      Batería Didáctica Activa: {selectedModuleObj?.title || 'Módulo'}
                    </h3>
                    <span className="text-xs text-slate-400">
                      Preguntas elaboradas con fundamento normativo de tus manuales activos
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800">
                    <button
                      onClick={() => setQuizViewMode('study')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        quizViewMode === 'study'
                          ? 'bg-amber-500 text-slate-950 shadow-sm'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Modo Estudio Completo (Recomendado)
                    </button>
                    <button
                      onClick={() => setQuizViewMode('interactive')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        quizViewMode === 'interactive'
                          ? 'bg-amber-500 text-slate-950 shadow-sm'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Paso a Paso Interactivo
                    </button>
                  </div>

                  {quizViewMode === 'study' && (
                    <button
                      onClick={() => setAllAnswersVisible(!allAnswersVisible)}
                      className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold flex items-center gap-1.5 border border-slate-700 transition-colors cursor-pointer"
                    >
                      {allAnswersVisible ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      <span>{allAnswersVisible ? 'Ocultar Respuestas' : 'Mostrar Todas'}</span>
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* ============================================================= */}
            {/* VIEW MODE A: MODO ESTUDIO COMPLETO (Lista Didáctica)         */}
            {/* ============================================================= */}
            {quizViewMode === 'study' && generatedQuiz.length > 0 && !isQuizLoading && (
              <div className="space-y-4">
                {generatedQuiz.map((q, qIndex) => {
                  const isRevealed = allAnswersVisible || revealedAnswers[q.id];

                  return (
                    <div 
                      key={q.id || qIndex}
                      className="bg-slate-900/90 border border-slate-800 hover:border-amber-500/40 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4 transition-all"
                    >
                      {/* Question Header */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 font-extrabold text-sm flex items-center justify-center border border-amber-500/30">
                            {qIndex + 1}
                          </span>
                          <div>
                            <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">
                              Pregunta {qIndex + 1} de {generatedQuiz.length} • {q.difficulty}
                            </span>
                            <h3 className="text-sm sm:text-base font-bold text-white mt-0.5">
                              {q.question}
                            </h3>
                          </div>
                        </div>

                        <span className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-950 text-slate-400 border border-slate-800 font-mono hidden sm:inline">
                          {q.sourceManualRef || `Manual Activo`}
                        </span>
                      </div>

                      {/* Options List */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                        {q.options.map((opt, optIndex) => {
                          const isCorrectOption = optIndex === q.correctIndex;
                          
                          return (
                            <div
                              key={optIndex}
                              className={`p-3 rounded-xl border text-xs sm:text-sm flex items-start gap-2.5 transition-colors ${
                                isRevealed && isCorrectOption
                                  ? 'bg-emerald-950/80 border-emerald-500 text-emerald-100 font-bold ring-2 ring-emerald-500/30'
                                  : isRevealed
                                  ? 'bg-slate-950/50 border-slate-800/80 text-slate-400'
                                  : 'bg-slate-950 border-slate-800 text-slate-200'
                              }`}
                            >
                              <span className={`w-6 h-6 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${
                                isRevealed && isCorrectOption
                                  ? 'bg-emerald-500 text-slate-950'
                                  : 'bg-slate-800 text-slate-400'
                              }`}>
                                {isRevealed && isCorrectOption ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : String.fromCharCode(65 + optIndex)}
                              </span>
                              <span className="leading-snug">{opt}</span>
                            </div>
                          );
                        })}
                      </div>

                      {/* Toggle Answer Button */}
                      {!allAnswersVisible && (
                        <button
                          onClick={() => {
                            setRevealedAnswers(prev => ({ ...prev, [q.id]: !prev[q.id] }));
                          }}
                          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          {isRevealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          <span>{isRevealed ? 'Ocultar Fundamento' : 'Ver Respuesta Didáctica & Ley Aplicable'}</span>
                        </button>
                      )}

                      {/* Didactic Solution Card */}
                      {isRevealed && (
                        <div className="bg-slate-950 rounded-xl border-2 border-emerald-500/50 p-4 sm:p-5 space-y-3.5 animate-fade-in shadow-lg">
                          
                          {/* Direct Didactic Answer */}
                          <div className="flex items-start gap-2.5 bg-emerald-950/60 p-3 rounded-xl border border-emerald-500/40">
                            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                            <div>
                              <span className="text-xs font-extrabold text-emerald-400 uppercase tracking-wider block">
                                Respuesta Correcta: Opción {String.fromCharCode(65 + q.correctIndex)}
                              </span>
                              <p className="text-xs sm:text-sm text-white font-medium mt-0.5">
                                {q.didacticAnswer || q.options[q.correctIndex]}
                              </p>
                            </div>
                          </div>

                          {/* Pedagogical Explanation */}
                          <div className="space-y-1 text-xs sm:text-sm text-slate-300 leading-relaxed">
                            <span className="font-bold text-amber-400 flex items-center gap-1.5 text-xs uppercase tracking-wider">
                              <BookOpen className="w-3.5 h-3.5" />
                              🎓 Explicación Pedagógica del Manual:
                            </span>
                            <p className="bg-slate-900/80 p-3 rounded-lg border border-slate-800 text-slate-200">
                              {q.explanation}
                            </p>
                          </div>

                          {/* Legal Basis & Practical Tip */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs">
                            {q.legalBasis && (
                              <div className="bg-slate-900/90 border border-slate-800 rounded-lg p-2.5 space-y-1">
                                <span className="font-bold text-sky-400 flex items-center gap-1 text-[11px] uppercase tracking-wider">
                                  <Scale className="w-3 h-3" /> Base Legal en Chile:
                                </span>
                                <p className="text-slate-300 font-mono text-[11px]">
                                  {q.legalBasis}
                                </p>
                              </div>
                            )}

                            {q.practicalTip && (
                              <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-2.5 space-y-1">
                                <span className="font-bold text-amber-400 flex items-center gap-1 text-[11px] uppercase tracking-wider">
                                  <Lightbulb className="w-3 h-3" /> Consejo de Oro para el Corredor:
                                </span>
                                <p className="text-amber-200/90 text-[11px]">
                                  {q.practicalTip}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* ============================================================= */}
            {/* VIEW MODE B: INTERACTIVO PASO A PASO                         */}
            {/* ============================================================= */}
            {quizViewMode === 'interactive' && generatedQuiz.length > 0 && !isQuizLoading && !quizFinished && (
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
                
                {/* Step Header */}
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold text-xs">
                      Pregunta {currentQuizIndex + 1} de {generatedQuiz.length}
                    </span>
                    <span className="text-xs text-slate-400">
                      Puntaje: <strong className="text-emerald-400">{userScore}</strong> aciertos
                    </span>
                  </div>

                  <span className="text-xs font-mono text-slate-400">
                    {generatedQuiz[currentQuizIndex].sourceManualRef || 'Manual de Corretaje'}
                  </span>
                </div>

                {/* Question */}
                <div className="space-y-2">
                  <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                    {generatedQuiz[currentQuizIndex].question}
                  </h3>
                </div>

                {/* Options */}
                <div className="space-y-3">
                  {generatedQuiz[currentQuizIndex].options.map((opt, idx) => {
                    const isSelected = selectedOption === idx;
                    const isCorrect = idx === generatedQuiz[currentQuizIndex].correctIndex;

                    let btnClass = 'bg-slate-950 border-slate-800 text-slate-200 hover:border-amber-500/50 hover:bg-slate-800';
                    if (isAnswerSubmitted) {
                      if (isCorrect) {
                        btnClass = 'bg-emerald-950 border-emerald-500 text-emerald-100 font-bold ring-2 ring-emerald-500/40';
                      } else if (isSelected) {
                        btnClass = 'bg-rose-950 border-rose-500 text-rose-100 font-bold ring-2 ring-rose-500/40';
                      } else {
                        btnClass = 'bg-slate-950/50 border-slate-900 text-slate-500';
                      }
                    } else if (isSelected) {
                      btnClass = 'bg-amber-500/20 border-amber-500 text-amber-200 ring-2 ring-amber-500/40';
                    }

                    return (
                      <button
                        key={idx}
                        disabled={isAnswerSubmitted}
                        onClick={() => handleSelectOption(idx)}
                        className={`w-full text-left p-4 rounded-xl border transition-all text-xs sm:text-sm flex items-start gap-3 cursor-pointer disabled:cursor-default ${btnClass}`}
                      >
                        <span className={`w-6 h-6 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${
                          isSelected ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-400'
                        }`}>
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span className="leading-snug">{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Pedagogical Explanation Reveal */}
                {interactiveDidacticRevealed && (
                  <div className="bg-slate-950 rounded-xl border-2 border-emerald-500/40 p-4 sm:p-5 space-y-3 animate-fade-in">
                    <span className="font-extrabold text-emerald-400 text-xs uppercase tracking-wider block">
                      🎓 Fundamento Didáctico de la Respuesta:
                    </span>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {generatedQuiz[currentQuizIndex].explanation}
                    </p>
                    {generatedQuiz[currentQuizIndex].practicalTip && (
                      <p className="text-xs text-amber-300 font-medium bg-amber-500/10 p-2.5 rounded-lg border border-amber-500/30">
                        💡 <strong>Consejo del Corredor:</strong> {generatedQuiz[currentQuizIndex].practicalTip}
                      </p>
                    )}
                  </div>
                )}

                {/* Footer Controls */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                  <span className="text-xs text-slate-400">
                    {isAnswerSubmitted ? 'Respuesta verificada' : 'Selecciona una opción para validar'}
                  </span>

                  {!isAnswerSubmitted ? (
                    <button
                      onClick={handleSubmitAnswer}
                      disabled={selectedOption === null}
                      className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm shadow-md transition-all disabled:opacity-40 cursor-pointer"
                    >
                      Confirmar Respuesta
                    </button>
                  ) : (
                    <button
                      onClick={handleNextQuestion}
                      className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold text-xs sm:text-sm shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>{currentQuizIndex < generatedQuiz.length - 1 ? 'Siguiente Pregunta' : 'Ver Resultado Final'}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Final Results in Interactive Mode */}
            {quizViewMode === 'interactive' && quizFinished && (
              <div className="bg-slate-900/90 border border-amber-500/40 rounded-2xl p-8 text-center space-y-6 shadow-2xl">
                <div className="w-16 h-16 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto border border-amber-500/40">
                  <Award className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-2xl font-black text-white">
                    ¡Entrenamiento Didáctico Finalizado!
                  </h3>
                  <p className="text-sm text-slate-300">
                    Obtuviste <strong className="text-amber-400">{userScore}</strong> de <strong>{generatedQuiz.length}</strong> respuestas correctas.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    onClick={() => {
                      setQuizFinished(false);
                      setCurrentQuizIndex(0);
                      setSelectedOption(null);
                      setIsAnswerSubmitted(false);
                      setUserScore(0);
                    }}
                    className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Reintentar este Quiz</span>
                  </button>

                  <button
                    onClick={() => setQuizViewMode('study')}
                    className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-2 shadow-md transition-all cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Ver Todas las Respuestas en Modo Estudio</span>
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: CONSULTAR AL MANUAL (Chat & Tutor Pedagógico con Citas)             */}
      {/* ========================================================================= */}
      {activeTab === 'chat' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Main Chat Conversation (2 cols) */}
          <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl flex flex-col h-[650px] shadow-xl overflow-hidden">
            
            {/* Chat Header */}
            <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/70">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/40">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">Tutor de Consultas de tus Manuales</h3>
                  <span className="text-[11px] text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Consultando {activeManuals.length} manual{activeManuals.length !== 1 ? 'es' : ''} con citas normativas
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowMicGuideModal(true)}
                  className="px-2.5 py-1 rounded-lg border border-amber-500/40 bg-amber-500/10 text-amber-300 text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                  title="¿Problemas para dar permiso al micrófono? Clic aquí"
                >
                  <Mic className="w-3 h-3" />
                  <span className="hidden sm:inline">Permisos Mic</span>
                </button>
              </div>
            </div>

            {/* Messages Thread */}
            <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 scrollbar-thin scrollbar-thumb-slate-700">
              {chatMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.sender === 'agent' && (
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-500 text-slate-950 flex items-center justify-center font-bold text-xs shrink-0 mt-1 shadow-md">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}

                  <div className={`max-w-[85%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed space-y-3 ${
                    msg.sender === 'user'
                      ? 'bg-amber-500 text-slate-950 font-medium rounded-tr-sm shadow-md'
                      : 'bg-slate-950 border border-slate-800 text-slate-200 rounded-tl-sm shadow-lg'
                  }`}>
                    {/* Message body */}
                    <div className="whitespace-pre-line">
                      {msg.text}
                    </div>

                    {/* Citations Box */}
                    {msg.citation && (
                      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 text-xs space-y-1">
                        <div className="flex items-center gap-1.5 text-amber-400 font-bold">
                          <Bookmark className="w-3.5 h-3.5" />
                          <span>Fuentes Consultadas:</span>
                        </div>
                        <p className="text-slate-300 font-mono text-[11px]">
                          {msg.citation.moduleOrSection} • {msg.citation.lawOrArticle}
                        </p>
                      </div>
                    )}

                    {/* Didactic Tips */}
                    {msg.didacticTips && msg.didacticTips.length > 0 && (
                      <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3 text-xs space-y-1.5">
                        <span className="font-bold text-amber-400 flex items-center gap-1">
                          <Lightbulb className="w-3.5 h-3.5" /> Tips Didácticos para el Corredor:
                        </span>
                        <ul className="list-disc list-inside space-y-1 text-slate-300">
                          {msg.didacticTips.map((tip, i) => (
                            <li key={i}>{tip}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <span className="text-[10px] text-slate-400 block text-right">
                      {msg.timestamp}
                    </span>
                  </div>
                </div>
              ))}

              {isChatLoading && (
                <div className="flex gap-3 justify-start">
                  <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  </div>
                  <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 text-xs text-slate-400 flex items-center gap-2">
                    <span>Consultando {activeManuals.length} manual{activeManuals.length !== 1 ? 'es' : ''} y la legislación chilena...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Input Bar with Mic & Audio Upload */}
            <div className="p-3 sm:p-4 border-t border-slate-800 bg-slate-950/90 space-y-2">
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendQuestion();
                }}
                className="flex items-center gap-2"
              >
                {/* Mic button */}
                <button
                  type="button"
                  onClick={() => {
                    if (isRecording) {
                      stopRecording();
                    } else {
                      startRecording();
                    }
                  }}
                  disabled={isChatLoading || isTranscribing}
                  className={`p-2.5 rounded-xl font-bold transition-all relative shrink-0 cursor-pointer ${
                    isRecording
                      ? 'bg-rose-500 text-white animate-pulse'
                      : 'bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700'
                  }`}
                  title={isRecording ? 'Detener grabación' : 'Consultar con tu voz'}
                >
                  {isRecording ? <Square className="w-4 h-4 fill-current" /> : <Mic className="w-4 h-4" />}
                </button>

                {/* Audio file upload button */}
                <button
                  type="button"
                  onClick={() => audioFileInputRef.current?.click()}
                  disabled={isChatLoading || isRecording || isTranscribing}
                  className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-amber-400 border border-slate-700 shrink-0 transition-colors cursor-pointer"
                  title="Subir nota de voz o audio grabado (.mp3, .m4a, .wav)"
                >
                  <FileAudio className="w-4 h-4" />
                </button>

                <input
                  type="text"
                  value={inputQuestion}
                  onChange={(e) => setInputQuestion(e.target.value)}
                  placeholder={
                    isRecording 
                      ? "🔴 Grabando tu voz... Habla y haz clic en detener" 
                      : isTranscribing 
                      ? "Transcribiendo audio..." 
                      : "Escribe tu consulta o usa el micrófono..."
                  }
                  disabled={isRecording || isTranscribing}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-amber-500"
                />

                <button
                  type="submit"
                  disabled={!inputQuestion.trim() || isChatLoading || isRecording || isTranscribing}
                  className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm flex items-center gap-1.5 transition-all disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <span>Consultar</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>

              <div className="flex items-center justify-between text-[10px] text-slate-500 px-1">
                <span>🎤 Puedes hablar con tu voz o subir una nota de voz de audio</span>
                <button
                  type="button"
                  onClick={() => setShowMicGuideModal(true)}
                  className="text-amber-400/80 hover:text-amber-300 underline cursor-pointer"
                >
                  ¿Por qué no sale el permiso de micrófono?
                </button>
              </div>
            </div>

          </div>

          {/* Quick Questions Sidebar (1 col) */}
          <div className="space-y-4">
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3">
              <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                Preguntas Frecuentes al Manual
              </h3>
              <p className="text-xs text-slate-400">
                Haz clic en cualquiera de estas consultas clave para ver la respuesta didáctica del agente:
              </p>

              <div className="space-y-2">
                {quickQuestions.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendQuestion(item.q)}
                    className="w-full text-left p-3 rounded-xl bg-slate-950 hover:bg-slate-800/90 border border-slate-800 hover:border-amber-500/40 text-xs text-slate-200 transition-all flex items-start justify-between gap-2 group cursor-pointer"
                  >
                    <div>
                      <span className="font-bold text-white group-hover:text-amber-400 block">
                        {item.title}
                      </span>
                      <span className="text-[11px] text-slate-400 line-clamp-2">
                        {item.q}
                      </span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400 shrink-0 mt-1 transition-transform group-hover:translate-x-0.5" />
                  </button>
                ))}
              </div>
            </div>

            {/* Quick action to switch to Quiz */}
            <div className="bg-gradient-to-br from-amber-500/10 to-slate-900 border border-amber-500/30 rounded-2xl p-5 shadow-lg space-y-3">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                <HelpCircle className="w-4 h-4" />
                <span>¿Quieres que te evalúe?</span>
              </div>
              <p className="text-xs text-slate-300">
                Pasa al modo evaluativo para que el agente te formule 5 preguntas interactivas por lección o módulo basadas en todos tus manuales activos.
              </p>
              <button
                onClick={() => setActiveTab('quiz')}
                className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow-md transition-all active:scale-95 cursor-pointer"
              >
                <span>Ir al Generador de 5 Preguntas</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* MIC ACCESS & PERMISSION RESOLUTION MODAL OVERLAY                           */}
      {/* ========================================================================= */}
      {showMicGuideModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-slate-900 border-2 border-amber-500/70 rounded-3xl max-w-lg w-full p-5 sm:p-6 shadow-2xl space-y-4 text-left">
            <div className="flex items-start justify-between gap-3 border-b border-slate-800 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0 shadow-md">
                  <Mic className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white leading-tight">
                    ¿Por qué no sale la opción para dar acceso?
                  </h3>
                  <span className="text-[11px] text-amber-300 font-medium">
                    Explicación y Solución Inmediata
                  </span>
                </div>
              </div>
              <button
                onClick={() => setShowMicGuideModal(false)}
                className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-3.5 text-xs text-amber-200/90 leading-relaxed">
              <p>
                <strong className="text-white">Causa técnica:</strong> Los navegadores modernos (Chrome, Edge, Safari) bloquean por seguridad las ventanas emergentes de permisos de micrófono cuando una página web está dentro de un marco embebido (<code className="bg-black/30 px-1 py-0.5 rounded text-amber-300">iframe</code>). Por eso no ves la ventana nativa de <em>"Permitir"</em>.
              </p>
            </div>

            <div className="space-y-3 text-xs">
              <h4 className="font-bold text-slate-200 uppercase tracking-wider text-[11px]">
                Soluciones directas:
              </h4>

              {/* Option 1: Open in full tab */}
              <a
                href={window.location.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setShowMicGuideModal(false)}
                className="w-full p-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold flex items-center justify-between shadow-lg shadow-amber-500/20 transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-slate-950/20 flex items-center justify-center">
                    <ExternalLink className="w-4 h-4 text-slate-950" />
                  </div>
                  <div>
                    <span className="block text-sm">Opción 1: Abrir en Pestaña Completa</span>
                    <span className="text-[11px] font-normal text-slate-900/90 block">
                      Aquí tu navegador SÍ te mostrará la ventana emergente para pulsar "Permitir".
                    </span>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-950 group-hover:translate-x-1 transition-transform shrink-0" />
              </a>

              {/* Option 2: Upload Audio / Voice Note */}
              <button
                type="button"
                onClick={() => {
                  setShowMicGuideModal(false);
                  audioFileInputRef.current?.click();
                }}
                className="w-full p-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700/90 border border-slate-700 hover:border-amber-500/40 text-white font-bold flex items-center justify-between transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-3 text-left">
                  <div className="w-8 h-8 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0">
                    <FileAudio className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-sm">Opción 2: Subir Nota de Voz Directa</span>
                    <span className="text-[11px] font-normal text-slate-400 block">
                      Sube un audio grabado con tu celular (.m4a, .mp3, .wav, audio de WhatsApp). Se transcribe con IA en 2 segundos.
                    </span>
                  </div>
                </div>
                <Upload className="w-4 h-4 text-slate-400 group-hover:text-amber-400 transition-colors shrink-0" />
              </button>

              {/* Option 3: Manual Browser Permissions */}
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/80 text-[11px] text-slate-400 space-y-1.5">
                <span className="font-semibold text-slate-300 block">
                  Opción 3: Desbloqueo manual en la barra de direcciones:
                </span>
                <p>
                  1. En la barra superior de tu navegador, haz clic en el <strong>candado 🔒</strong> o icono de ajustes de sitio junto al URL (<code className="text-slate-300 text-[10px]">https://...</code>).
                </p>
                <p>
                  2. Busca <strong>"Micrófono"</strong> y cámbialo de "Bloqueado" a <strong>"Permitir"</strong>.
                </p>
                <p>
                  3. Recarga la página (<kbd className="bg-slate-800 px-1 py-0.5 rounded text-amber-400 font-mono">F5</kbd>).
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end pt-2 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setShowMicGuideModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                Entendido, cerrar
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

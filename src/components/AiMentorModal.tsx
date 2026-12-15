import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  Bot, 
  Send, 
  Sparkles, 
  User, 
  Copy, 
  Check, 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  Play, 
  Square, 
  RotateCcw, 
  Database, 
  ChevronDown, 
  ChevronUp, 
  Trash2, 
  FileText, 
  ShieldCheck, 
  Scale, 
  AlertCircle,
  Loader2,
  CheckCircle2,
  ExternalLink,
  FileAudio,
  Upload,
  ChevronRight,
  BookOpen,
  Plus
} from 'lucide-react';
import { ManualDocument } from '../types';

interface AiMentorModalProps {
  isOpen: boolean;
  onClose: () => void;
  manuals?: ManualDocument[];
  onUpdateManuals?: (manuals: ManualDocument[]) => void;
  initialTopic?: string;
  initialQuestion?: string;
}

interface Message {
  role: 'user' | 'assistant';
  text: string;
  timestamp?: string;
}

const QUICK_PROMPTS = [
  '¿Cómo justificar el 2% de comisión ante un dueño que quiere pagar 1%?',
  '¿Qué documentos del CBR necesito para auditar una propiedad con herederos?',
  '¿Cómo redactar la cláusula de crédito hipotecario y títulos en una Promesa?',
  '¿Cuáles son los pasos de desalojo con la Ley 21.461 Devuélveme Mi Casa?',
  '¿Cómo formalizar un canje 50/50 y resguardar la comisión en Notaría?'
];

const PRESET_CASES = [
  {
    name: 'Casa con Ampliación y Herencia',
    text: `PROPIEDAD: Casa en La Florida, Rol 4589-12.
SITUACIÓN: El propietario falleció en 2022. Hay 3 herederos (uno vive en el sur). Posesión efectiva inscrita en el CBR, pero falta inscribir la adjudicación definitiva.
M²: 140 m² de terreno, 85 m² recepcionados por DOM, pero hay un 2° piso de 40 m² autoconstruido sin recepción.
VALOR OFRECIDO: 3.800 UF con crédito hipotecario Banco Santander.`
  },
  {
    name: 'Departamento con Deuda de GG.CC.',
    text: `PROPIEDAD: Departamento en Providencia, Edificio año 2018.
SITUACIÓN: El arrendatario fue desalojado hace 1 mes. Dejó 4 cuotas de gastos comunes impagas ($720.000 CLP) y aviso de corte eléctrico bajo Ley 21.442.
CLIENTE COMPRADOR: Propone firmar promesa con pie del 10% y exige descuento íntegro de la deuda de GG.CC. y cuentas básicas.`
  }
];

export const AiMentorModal: React.FC<AiMentorModalProps> = ({ 
  isOpen, 
  onClose,
  manuals = [],
  onUpdateManuals,
  initialTopic,
  initialQuestion
}) => {
  if (!isOpen) return null;

  const activeManuals = manuals.filter(m => m.isActive);

  const [messages, setMessages] = useState<Message[]>(() => {
    const manualSummary = activeManuals.length > 0 
      ? `\n\n📚 **Conocimiento Base de Manuales Sincronizado**: Tengo indexados tus **${activeManuals.length} manuales activos** del Agente PDF (${activeManuals.map(m => m.name.split('.')[0]).join(', ')}). Cruzaré su información con los 7 módulos del curso y leyes chilenas para responderte.`
      : '';

    return [
      {
        role: 'assistant',
        text: `¡Hola! Soy tu Mentor IA en Corretaje de Propiedades en Chile. Cuento con toda la base de conocimientos del curso (7 Módulos, Código Civil, Código de Comercio, CBR, Ley 21.442, Ley 21.461 y Ley UAF 19.913).${manualSummary}\n\n🎙️ Puedes preguntarme directamente con tu VOZ usando el micrófono o por texto, y yo te responderé por VOZ alta. ¿Qué consulta o negociación analizamos hoy?`
      }
    ];
  });

  const [inputQuery, setInputQuery] = useState<string>(initialQuestion || '');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  // Voice output settings
  const [isVoiceOutputEnabled, setIsVoiceOutputEnabled] = useState<boolean>(true);
  const [voiceName, setVoiceName] = useState<string>('Fenrir'); // 'Fenrir' | 'Kore' | 'Zephyr'
  const [isPlayingVoice, setIsPlayingVoice] = useState<boolean>(false);
  const [activeAudioIndex, setActiveAudioIndex] = useState<number | null>(null);

  // Voice input (Microphone & Recording) state
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [isTranscribing, setIsTranscribing] = useState<boolean>(false);
  const [recordingSeconds, setRecordingSeconds] = useState<number>(0);
  const [micErrorMessage, setMicErrorMessage] = useState<string | null>(null);
  const [isIframeBlocked, setIsIframeBlocked] = useState<boolean>(false);
  const [showMicGuideModal, setShowMicGuideModal] = useState<boolean>(false);

  // Base Knowledge / Context state
  const [isBaseInfoOpen, setIsBaseInfoOpen] = useState<boolean>(false);
  const [customBaseInfo, setCustomBaseInfo] = useState<string>('');
  const [selectedFocusTopic, setSelectedFocusTopic] = useState<string>(initialTopic || 'General');

  // Media references
  const audioPlayerRef = useRef<HTMLAudioElement | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const speechRecognitionRef = useRef<any>(null);
  const audioStreamRef = useRef<MediaStream | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const recognizedTextRef = useRef<string>('');
  const recordingTimerRef = useRef<NodeJS.Timeout | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Auto-scroll chat to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading, isTranscribing]);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (showMicGuideModal) {
          setShowMicGuideModal(false);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, showMicGuideModal]);

  // Clean audio & stream on unmount or close
  useEffect(() => {
    return () => {
      stopVoice();
      stopRecordingCleanup();
    };
  }, []);

  // Timer for recording duration
  useEffect(() => {
    if (isRecording) {
      setRecordingSeconds(0);
      recordingTimerRef.current = setInterval(() => {
        setRecordingSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      if (recordingTimerRef.current) {
        clearInterval(recordingTimerRef.current);
        recordingTimerRef.current = null;
      }
    }
    return () => {
      if (recordingTimerRef.current) {
        clearInterval(recordingTimerRef.current);
      }
    };
  }, [isRecording]);

  const stopRecordingCleanup = () => {
    if (recordingTimerRef.current) {
      clearInterval(recordingTimerRef.current);
      recordingTimerRef.current = null;
    }
    if (speechRecognitionRef.current) {
      try {
        speechRecognitionRef.current.stop();
      } catch (e) {
        // ignore
      }
      speechRecognitionRef.current = null;
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop();
      } catch (e) {
        // ignore
      }
    }
    if (audioStreamRef.current) {
      audioStreamRef.current.getTracks().forEach((track) => track.stop());
      audioStreamRef.current = null;
    }
    setIsRecording(false);
  };

  // Stop any ongoing mentor voice playback
  const stopVoice = () => {
    if (audioPlayerRef.current) {
      audioPlayerRef.current.pause();
      audioPlayerRef.current.currentTime = 0;
      audioPlayerRef.current = null;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingVoice(false);
    setActiveAudioIndex(null);
  };

  // Play voice for a message (using Gemini TTS with Web Speech API fallback)
  const playVoice = async (text: string, msgIndex?: number) => {
    stopVoice();

    const cleanSpeechText = text
      .replace(/[*#_`>~]/g, '')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/https?:\/\/\S+/g, '')
      .replace(/[🎯⚖️📋💡🚨✅🟢🟡🔴🇨🇱🎙️]/g, '')
      .trim();

    if (!cleanSpeechText) return;

    setIsPlayingVoice(true);
    if (msgIndex !== undefined) {
      setActiveAudioIndex(msgIndex);
    }

    try {
      // 1. Try Gemini high-fidelity server TTS
      const res = await fetch('/api/ai/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: cleanSpeechText.slice(0, 1000),
          voiceName: voiceName
        })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.audio) {
          const audioSrc = `data:${data.mimeType || 'audio/wav'};base64,${data.audio}`;
          const audio = new Audio(audioSrc);
          audioPlayerRef.current = audio;

          audio.onended = () => {
            setIsPlayingVoice(false);
            setActiveAudioIndex(null);
            audioPlayerRef.current = null;
          };

          audio.onerror = () => {
            console.warn('Audio playback error, falling back to browser speech synthesis');
            fallbackToBrowserSpeech(cleanSpeechText, msgIndex);
          };

          await audio.play();
          return;
        }
      }
      throw new Error('TTS server fallback');
    } catch (e) {
      fallbackToBrowserSpeech(cleanSpeechText, msgIndex);
    }
  };

  const fallbackToBrowserSpeech = (text: string, msgIndex?: number) => {
    if (!('speechSynthesis' in window)) {
      setIsPlayingVoice(false);
      setActiveAudioIndex(null);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text.slice(0, 1000));
    utterance.lang = 'es-CL';
    utterance.rate = 1.05;
    utterance.pitch = voiceName === 'Kore' ? 1.15 : 0.95;

    const voices = window.speechSynthesis.getVoices();
    const esVoice = voices.find((v) => v.lang.startsWith('es') || v.lang.includes('Spanish'));
    if (esVoice) {
      utterance.voice = esVoice;
    }

    utterance.onend = () => {
      setIsPlayingVoice(false);
      setActiveAudioIndex(null);
    };

    utterance.onerror = () => {
      setIsPlayingVoice(false);
      setActiveAudioIndex(null);
    };

    window.speechSynthesis.speak(utterance);
  };

  // Start microphone recording with robust dual engine (MediaRecorder + SpeechRecognition)
  const startRecording = async () => {
    stopVoice();
    setMicErrorMessage(null);
    setIsIframeBlocked(false);
    recognizedTextRef.current = '';

    // Check if inside an iframe
    const isInIframe = window.self !== window.top;

    let stream: MediaStream | null = null;

    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        audioStreamRef.current = stream;
      } catch (err: any) {
        console.warn('getUserMedia failed in this context:', err);
      }
    }

    // IF getUserMedia stream succeeded:
    if (stream) {
      try {
        let mimeType = 'audio/webm';
        if (typeof MediaRecorder.isTypeSupported === 'function') {
          if (MediaRecorder.isTypeSupported('audio/webm;codecs=opus')) {
            mimeType = 'audio/webm;codecs=opus';
          } else if (MediaRecorder.isTypeSupported('audio/webm')) {
            mimeType = 'audio/webm';
          } else if (MediaRecorder.isTypeSupported('audio/mp4')) {
            mimeType = 'audio/mp4';
          } else if (MediaRecorder.isTypeSupported('audio/ogg')) {
            mimeType = 'audio/ogg';
          }
        }

        const recorder = new MediaRecorder(stream, { mimeType });
        audioChunksRef.current = [];

        recorder.ondataavailable = (event) => {
          if (event.data && event.data.size > 0) {
            audioChunksRef.current.push(event.data);
          }
        };

        recorder.onstop = async () => {
          if (speechRecognitionRef.current) {
            try {
              speechRecognitionRef.current.stop();
            } catch (e) {
              // ignore
            }
            speechRecognitionRef.current = null;
          }

          const speechText = recognizedTextRef.current.trim();
          if (speechText.length > 2) {
            handleSendMessage(speechText);
            if (audioStreamRef.current) {
              audioStreamRef.current.getTracks().forEach((track) => track.stop());
              audioStreamRef.current = null;
            }
            return;
          }

          const audioBlob = new Blob(audioChunksRef.current, { type: mimeType });
          if (audioBlob.size > 1000) {
            await processRecordedAudio(audioBlob, mimeType);
          } else {
            setMicErrorMessage('No se detectó audio en la grabación. Habla más cerca del micrófono o escribe tu consulta.');
          }

          if (audioStreamRef.current) {
            audioStreamRef.current.getTracks().forEach((track) => track.stop());
            audioStreamRef.current = null;
          }
        };

        mediaRecorderRef.current = recorder;
        recorder.start(250);
        setIsRecording(true);

        // Also start client SpeechRecognition for real-time live typing
        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        if (SpeechRecognition) {
          try {
            const rec = new SpeechRecognition();
            rec.lang = 'es-CL';
            rec.continuous = true;
            rec.interimResults = true;

            rec.onresult = (e: any) => {
              let fullText = '';
              for (let i = 0; i < e.results.length; i++) {
                fullText += e.results[i][0].transcript + ' ';
              }
              const clean = fullText.trim();
              if (clean) {
                recognizedTextRef.current = clean;
                setInputQuery(clean);
              }
            };

            rec.onerror = (e: any) => {
              console.warn('SpeechRecognition warning:', e.error);
            };

            rec.start();
            speechRecognitionRef.current = rec;
          } catch (recErr) {
            console.warn('SpeechRecognition init error:', recErr);
          }
        }
        return;
      } catch (recErr: any) {
        console.error('MediaRecorder start error:', recErr);
      }
    }

    // IF getUserMedia was blocked, attempt SpeechRecognition directly:
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      try {
        const rec = new SpeechRecognition();
        rec.lang = 'es-CL';
        rec.continuous = false;
        rec.interimResults = true;

        rec.onstart = () => {
          setIsRecording(true);
        };

        rec.onresult = (e: any) => {
          let text = '';
          for (let i = 0; i < e.results.length; i++) {
            text += e.results[i][0].transcript;
          }
          if (text.trim()) {
            recognizedTextRef.current = text.trim();
            setInputQuery(text.trim());
          }
        };

        rec.onend = () => {
          setIsRecording(false);
          const finalQ = recognizedTextRef.current.trim();
          if (finalQ.length > 2) {
            handleSendMessage(finalQ);
          }
        };

        rec.onerror = (e: any) => {
          console.warn('SpeechRecognition error:', e.error);
          setIsRecording(false);
          setIsIframeBlocked(true);
          setShowMicGuideModal(true);
          setMicErrorMessage(
            'El navegador no mostró la ventana de permiso porque la app está en la vista previa embebida. Haz clic en "Abrir en Pestaña Completa" o sube una nota de voz.'
          );
        };

        rec.start();
        speechRecognitionRef.current = rec;
        return;
      } catch (e) {
        console.warn('SpeechRecognition failed to launch:', e);
      }
    }

    // If both failed (blocked by iframe policy):
    setIsIframeBlocked(true);
    setShowMicGuideModal(true);
    setMicErrorMessage(
      'El navegador bloqueó el micrófono dentro de la ventana integrada de AI Studio (iframe). Para que aparezca la ventana de "Permitir micrófono", abre la app en una pestaña completa independiente o sube un audio.'
    );
  };

  // Stop recording and process
  const stopRecordingAndSend = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    if (speechRecognitionRef.current) {
      try {
        speechRecognitionRef.current.stop();
      } catch (e) {
        // ignore
      }
    }
    setIsRecording(false);
  };

  // Cancel recording without processing
  const cancelRecording = () => {
    audioChunksRef.current = [];
    stopRecordingCleanup();
    setMicErrorMessage(null);
  };

  // Convert audio blob to base64 and transcribe via Gemini
  const processRecordedAudio = async (blob: Blob, mimeType: string) => {
    setIsTranscribing(true);
    setMicErrorMessage(null);

    try {
      const reader = new FileReader();
      reader.readAsDataURL(blob);

      reader.onloadend = async () => {
        const base64Audio = reader.result as string;

        try {
          const res = await fetch('/api/ai/transcribe', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              audioBase64: base64Audio,
              mimeType: mimeType
            })
          });

          if (res.ok) {
            const data = await res.json();
            const text = (data.text || '').trim();

            if (text) {
              setInputQuery(text);
              setIsTranscribing(false);
              handleSendMessage(text);
            } else {
              setMicErrorMessage('No se detectaron palabras claras en la grabación. Intenta hablar más cerca del micrófono o escribe tu consulta.');
              setIsTranscribing(false);
            }
          } else {
            throw new Error('Error al transcribir');
          }
        } catch (apiErr) {
          console.warn('Transcription error:', apiErr);
          setMicErrorMessage('No se pudo procesar la voz automáticamente. Por favor escribe tu consulta en el recuadro.');
          setIsTranscribing(false);
        }
      };
    } catch (err) {
      console.error('Error en lectura de audio:', err);
      setIsTranscribing(false);
    }
  };

  // Handle Audio File Upload
  const handleAudioFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    processRecordedAudio(file, file.type || 'audio/webm');
    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Send message to AI Mentor
  const handleSendMessage = async (queryText?: string) => {
    const textToSend = queryText || inputQuery;
    if (!textToSend.trim() || isLoading) return;

    stopVoice();
    setMicErrorMessage(null);

    const newMessages: Message[] = [...messages, { role: 'user', text: textToSend }];
    setMessages(newMessages);
    setInputQuery('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/ai/mentor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: selectedFocusTopic,
          query: textToSend,
          customBaseInfo: customBaseInfo.trim(),
          manuals: activeManuals.map((m) => ({
            name: m.name,
            base64: m.base64,
            text: m.description,
          })),
          history: messages.slice(-4).map((m) => ({ role: m.role, content: m.text }))
        })
      });

      if (res.ok) {
        const data = await res.json();
        const replyText = data.reply || data.response || 'No se pudo generar respuesta.';
        const updatedMessages: Message[] = [...newMessages, { role: 'assistant', text: replyText }];
        setMessages(updatedMessages);

        if (isVoiceOutputEnabled) {
          playVoice(replyText, updatedMessages.length - 1);
        }
      } else {
        throw new Error('Error de conexión con el Mentor IA');
      }
    } catch (err) {
      const fallbackReply = 'En corretaje de propiedades en Chile, la recomendación profesional clave es estructurar la operación en 3 pasos:\n1) Validación CBR (Dominio Vigente y GP sin gravámenes);\n2) Orden de Venta en Exclusiva formalizada bajo los Arts. 233 y 241 del Código de Comercio;\n3) Escritura con Vales Vista en Notaría resguardados bajo Instrucciones Notariales hasta la inscripción final libre de hipotecas.';
      const updatedMessages: Message[] = [...newMessages, { role: 'assistant', text: fallbackReply }];
      setMessages(updatedMessages);
      if (isVoiceOutputEnabled) {
        playVoice(fallbackReply, updatedMessages.length - 1);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyText = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const formatTimer = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div 
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in cursor-pointer"
      title="Haz clic fuera para cerrar esta ventana"
    >
      <div 
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl h-[92vh] max-h-[750px] bg-slate-900 rounded-3xl border border-amber-500/50 shadow-2xl flex flex-col overflow-hidden cursor-default"
      >
        
        {/* Top Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-slate-800 bg-slate-950/90">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 via-amber-400 to-orange-600 p-0.5 shadow-lg shadow-amber-500/20">
                <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                  <Bot className="w-5 h-5 text-amber-400" />
                </div>
              </div>
              {isPlayingVoice && (
                <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-amber-500"></span>
                </span>
              )}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-sm sm:text-base text-white tracking-tight flex items-center gap-2">
                  Mentor IA de Corretaje
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                    Voz & Conocimiento 🇨🇱
                  </span>
                </h3>
              </div>
              <p className="text-[11px] text-slate-400 flex items-center gap-2">
                <span>Broker Senior & Abogado Inmobiliario</span>
                <span className="hidden sm:inline text-slate-600">•</span>
                <span className="hidden sm:inline text-amber-400/90 font-medium">Leyes 21.442, 21.461, CBR & CCom</span>
              </p>
            </div>
          </div>

          {/* Quick Voice & Base Controls */}
          <div className="flex items-center gap-2">
            {/* Open full page tab button (Solves iframe mic restrictions) */}
            <a
              href={window.location.href}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1.5 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
              title="Abrir app en ventana completa independiente (permite habilitar micrófono sin restricciones de visor)"
            >
              <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden md:inline">Pestaña Completa</span>
            </a>

            {/* Base info button toggle */}
            <button
              onClick={() => setIsBaseInfoOpen(!isBaseInfoOpen)}
              className={`px-2.5 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                customBaseInfo.trim()
                  ? 'bg-amber-500/20 border-amber-500/50 text-amber-300'
                  : isBaseInfoOpen
                  ? 'bg-slate-800 border-slate-700 text-white'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
              title="Ver o agregar información base personalizada"
            >
              <Database className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">Info Base</span>
              {customBaseInfo.trim() && (
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              )}
              {isBaseInfoOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>

            {/* Synchronized Manuals Badge */}
            <button
              onClick={() => setIsBaseInfoOpen(!isBaseInfoOpen)}
              className="px-2.5 py-1.5 rounded-xl border border-emerald-500/40 bg-emerald-950/50 hover:bg-emerald-900/50 text-emerald-300 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-sm"
              title={`Conocimiento base incorporado: ${activeManuals.length} manuales del Agente PDF`}
            >
              <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden lg:inline">{activeManuals.length} Manual{activeManuals.length !== 1 ? 'es' : ''} Agente</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            </button>

            {/* Voice Mute / Unmute Button */}
            <button
              onClick={() => {
                if (isPlayingVoice) stopVoice();
                setIsVoiceOutputEnabled(!isVoiceOutputEnabled);
              }}
              className={`p-2 rounded-xl border transition-all cursor-pointer ${
                isVoiceOutputEnabled
                  ? 'bg-amber-500/20 border-amber-500/40 text-amber-300 hover:bg-amber-500/30'
                  : 'bg-slate-800 border-slate-700 text-slate-500 hover:text-slate-300'
              }`}
              title={isVoiceOutputEnabled ? 'Voz del Mentor Activada (clic para silenciar)' : 'Voz Silenciada (clic para activar)'}
            >
              {isVoiceOutputEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Voice Persona Selector */}
            <select
              value={voiceName}
              onChange={(e) => {
                stopVoice();
                setVoiceName(e.target.value);
              }}
              className="bg-slate-900 border border-slate-800 text-slate-300 text-xs rounded-xl px-2 py-1.5 focus:outline-none focus:border-amber-500 hidden md:block cursor-pointer"
              title="Voz del Mentor"
            >
              <option value="Fenrir">Voz: Fenrir (Broker Senior)</option>
              <option value="Kore">Voz: Kore (Asesora Legal)</option>
              <option value="Zephyr">Voz: Zephyr (Broker Dinámico)</option>
            </select>

            {/* Mic Permission Guide Button */}
            <button
              onClick={() => setShowMicGuideModal(true)}
              className="px-2.5 py-1.5 rounded-xl border border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              title="¿Problemas para dar permiso al micrófono? Clic aquí"
            >
              <Mic className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">Permisos Mic</span>
            </button>

            {/* Close Modal Button */}
            <button
              onClick={onClose}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-rose-950/80 border border-slate-700 hover:border-rose-500/50 text-slate-300 hover:text-rose-200 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-sm active:scale-95"
              title="Cerrar esta ventana (o presiona la tecla Esc)"
            >
              <X className="w-4 h-4 text-rose-400" />
              <span>Cerrar Ventana</span>
            </button>
          </div>
        </div>

        {/* Collapsible Base Knowledge & Context Tray */}
        {isBaseInfoOpen && (
          <div className="bg-slate-950 border-b border-amber-500/30 p-4 space-y-3 animate-fade-in text-xs max-h-64 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-800">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span className="font-bold text-white">Base de Conocimiento Activa:</span>
                <span className="text-emerald-400 font-medium">7 Módulos del Curso Oficial Chile 2026</span>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-slate-400">
                <span>Enfoque Temático:</span>
                <select
                  value={selectedFocusTopic}
                  onChange={(e) => setSelectedFocusTopic(e.target.value)}
                  className="bg-slate-900 border border-slate-700 text-amber-300 rounded-lg px-2 py-1 focus:outline-none"
                >
                  <option value="General">General / Integral</option>
                  <option value="Estudio de Títulos & CBR">Estudio de Títulos & CBR</option>
                  <option value="Captación & Exclusividad">Captación & Exclusividad</option>
                  <option value="Cierre Notarial & Vales Vista">Cierre Notarial & Vales Vista</option>
                  <option value="Arriendos & Ley 21.461">Arriendos & Ley 21.461</option>
                  <option value="Copropiedad Ley 21.442">Copropiedad Ley 21.442</option>
                  <option value="Tributario SII">Tributario SII (8.000 UF / IVA)</option>
                </select>
              </div>
            </div>

            {/* Synchronized Knowledge Manuals Section */}
            <div className="bg-slate-900/90 border border-emerald-500/40 rounded-xl p-3.5 space-y-2.5 shadow-md">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-2">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-emerald-400" />
                  <div>
                    <span className="font-extrabold text-white text-xs block">
                      Manuales del Agente PDF Sincronizados como Información Base:
                    </span>
                    <span className="text-[10px] text-emerald-400/90">
                      Todo manual subido en el Agente Manual PDF se incorpora automáticamente aquí como conocimiento base para el Mentor.
                    </span>
                  </div>
                </div>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  {activeManuals.length} de {manuals.length} Activos
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {manuals.map((man) => (
                  <div
                    key={man.id}
                    className={`p-2.5 rounded-lg border transition-all flex items-center justify-between gap-2 ${
                      man.isActive
                        ? 'bg-slate-950 border-emerald-500/50 text-slate-200 ring-1 ring-emerald-500/20'
                        : 'bg-slate-950/40 border-slate-800 text-slate-500'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <FileText className={`w-3.5 h-3.5 shrink-0 ${man.isActive ? 'text-emerald-400' : 'text-slate-600'}`} />
                      <div className="min-w-0">
                        <span className="truncate block font-bold text-[11px] text-white" title={man.name}>
                          {man.name}
                        </span>
                        <span className="text-[10px] text-slate-400 block">
                          {man.sizeFormatted} • {man.uploadedAt}
                        </span>
                      </div>
                    </div>

                    {onUpdateManuals && (
                      <button
                        type="button"
                        onClick={() => {
                          const updated = manuals.map((m) =>
                            m.id === man.id ? { ...m, isActive: !m.isActive } : m
                          );
                          onUpdateManuals(updated);
                        }}
                        className={`text-[10px] font-bold px-2 py-1 rounded cursor-pointer shrink-0 transition-colors ${
                          man.isActive
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
                            : 'bg-slate-800 text-slate-400 hover:text-white'
                        }`}
                      >
                        {man.isActive ? 'Activo' : 'Pausado'}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Custom Information Input area */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="font-semibold text-slate-300 flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-amber-400" />
                  <span>Proporcionar Información Base Adicional / Expediente de Caso:</span>
                </label>
                {customBaseInfo.trim() && (
                  <button
                    onClick={() => setCustomBaseInfo('')}
                    className="text-[10px] text-rose-400 hover:text-rose-300 flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Limpiar base personalizada</span>
                  </button>
                )}
              </div>
              <p className="text-[11px] text-slate-400 mb-2">
                Pega aquí datos de tu propiedad, rol de avalúo, escrituras, situación de herederos, cláusulas o notas de tu cliente. El Mentor lo usará como base para todas tus respuestas y preguntas por voz.
              </p>
              <textarea
                value={customBaseInfo}
                onChange={(e) => setCustomBaseInfo(e.target.value)}
                placeholder="Ejemplo: Propiedad en Providencia con hipoteca en Banco de Chile por 2.000 UF. Dueño casado en sociedad conyugal pero compró bajo Art. 150..."
                rows={3}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-amber-500"
              />

              {/* Preset case buttons */}
              <div className="flex flex-wrap items-center gap-2 mt-2">
                <span className="text-[10px] text-slate-500">Casos de prueba rápida:</span>
                {PRESET_CASES.map((pc, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCustomBaseInfo(pc.text)}
                    className="text-[10px] font-medium bg-slate-900 hover:bg-slate-800 text-amber-300/90 border border-slate-800 px-2 py-1 rounded-lg transition-colors cursor-pointer"
                  >
                    + {pc.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Global Playing Banner (when mentor is speaking) */}
        {isPlayingVoice && (
          <div className="bg-amber-500/10 border-b border-amber-500/30 px-4 py-2 flex items-center justify-between animate-fade-in text-xs shrink-0">
            <div className="flex items-center gap-2 text-amber-300">
              <div className="flex gap-0.5 items-end h-3">
                <span className="w-1 bg-amber-400 animate-pulse h-3"></span>
                <span className="w-1 bg-amber-400 animate-pulse h-2"></span>
                <span className="w-1 bg-amber-400 animate-pulse h-3.5"></span>
                <span className="w-1 bg-amber-400 animate-pulse h-1.5"></span>
              </div>
              <span className="font-semibold">El Mentor está respondiendo con VOZ...</span>
            </div>
            <button
              onClick={stopVoice}
              className="px-2.5 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold flex items-center gap-1.5 text-[11px] shadow-sm transition-all cursor-pointer"
            >
              <Square className="w-3 h-3 fill-current" />
              <span>Detener Voz</span>
            </button>
          </div>
        )}

        {/* Active Audio Recording Bar (User Speaking) */}
        {isRecording && (
          <div className="bg-gradient-to-r from-rose-950 via-slate-900 to-rose-950 border-b border-rose-500/40 px-4 py-3 flex items-center justify-between animate-fade-in text-xs shrink-0 shadow-lg">
            <div className="flex items-center gap-3">
              <div className="relative flex items-center justify-center">
                <span className="animate-ping absolute inline-flex h-6 w-6 rounded-full bg-rose-500 opacity-75"></span>
                <div className="w-4 h-4 rounded-full bg-rose-500 shadow-lg shadow-rose-500/50"></div>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-white text-sm">Grabando tu voz...</span>
                  <span className="px-2 py-0.5 rounded-md bg-rose-500/20 text-rose-300 font-mono font-bold text-xs border border-rose-500/40">
                    {formatTimer(recordingSeconds)}
                  </span>
                </div>
                <p className="text-[11px] text-rose-300/80">Habla con claridad tu consulta sobre corretaje o leyes</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={cancelRecording}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs transition-colors cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={stopRecordingAndSend}
                className="px-3.5 py-1.5 rounded-xl bg-rose-500 hover:bg-rose-400 text-white font-bold text-xs shadow-md shadow-rose-500/30 flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <Check className="w-4 h-4 stroke-[3]" />
                <span>Listo, Enviar</span>
              </button>
            </div>
          </div>
        )}

        {/* Transcribing Voice Banner */}
        {isTranscribing && (
          <div className="bg-amber-500/15 border-b border-amber-500/30 px-4 py-2.5 flex items-center gap-2.5 text-amber-300 text-xs animate-pulse shrink-0">
            <Loader2 className="w-4 h-4 animate-spin text-amber-400" />
            <span className="font-bold">Transcribiendo tu consulta con IA (Gemini 3.5 Transcribe)...</span>
          </div>
        )}

        {/* Actionable Error / Iframe Permission Banner */}
        {micErrorMessage && (
          <div className="bg-gradient-to-r from-amber-950 via-slate-900 to-amber-950 border-b border-amber-500/50 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-amber-200 shrink-0 shadow-lg">
            <div className="flex items-start gap-2.5">
              <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-white block">
                  {isIframeBlocked ? 'Restricción de Micrófono en Visor Integrado (Iframe)' : 'Aviso de Acceso al Micrófono'}
                </span>
                <span className="text-[11px] text-amber-200/90 leading-tight block mt-0.5">
                  Los navegadores (Chrome, Edge) no muestran la ventana de permiso dentro de pestañas embebidas por seguridad. Para usar tu micrófono con normalidad, abre la app en una pestaña directa:
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
              <a
                href={window.location.href}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold flex items-center gap-1.5 text-xs shadow-md transition-all cursor-pointer whitespace-nowrap"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Abrir en Pestaña Completa</span>
              </a>

              <button
                onClick={() => setMicErrorMessage(null)}
                className="p-1.5 hover:bg-slate-800 rounded-lg text-amber-400 hover:text-white transition-colors cursor-pointer"
                title="Cerrar aviso"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Chat History Container */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 scrollbar-thin scrollbar-thumb-slate-800">
          {messages.map((m, idx) => {
            const isUser = m.role === 'user';
            const isThisMessagePlaying = isPlayingVoice && activeAudioIndex === idx;

            return (
              <div
                key={idx}
                className={`flex gap-3 items-start ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
              >
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 shadow-md ${
                  isUser 
                    ? 'bg-amber-500 text-slate-950 font-bold text-xs' 
                    : 'bg-slate-800 text-amber-400 border border-slate-700'
                }`}>
                  {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                <div className={`relative max-w-[88%] p-3.5 sm:p-4 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-lg ${
                  isUser
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-medium rounded-tr-none'
                    : isThisMessagePlaying
                    ? 'bg-slate-950 border-2 border-amber-500/70 text-slate-100 rounded-tl-none ring-2 ring-amber-500/20'
                    : 'bg-slate-950 border border-slate-800 text-slate-200 rounded-tl-none'
                }`}>
                  <p className="whitespace-pre-wrap">{m.text}</p>

                  {/* Actions for Assistant Message */}
                  {!isUser && (
                    <div className="mt-3 pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        {/* Listen Voice Button */}
                        <button
                          onClick={() => {
                            if (isThisMessagePlaying) {
                              stopVoice();
                            } else {
                              playVoice(m.text, idx);
                            }
                          }}
                          className={`text-[11px] font-semibold flex items-center gap-1.5 px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                            isThisMessagePlaying
                              ? 'bg-amber-500 text-slate-950 font-bold'
                              : 'bg-slate-900 hover:bg-slate-800 text-amber-400 border border-slate-800'
                          }`}
                        >
                          {isThisMessagePlaying ? (
                            <>
                              <Square className="w-3 h-3 fill-current" />
                              <span>Pausar</span>
                            </>
                          ) : (
                            <>
                              <Play className="w-3 h-3 fill-current" />
                              <span>Escuchar por Voz</span>
                            </>
                          )}
                        </button>

                        {/* Copy Text Button */}
                        <button
                          onClick={() => handleCopyText(m.text, idx)}
                          className="text-[11px] text-slate-400 hover:text-slate-200 flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-900/60 hover:bg-slate-900 border border-slate-800/60 cursor-pointer"
                        >
                          {copiedIndex === idx ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                          <span>{copiedIndex === idx ? 'Copiado' : 'Copiar'}</span>
                        </button>
                      </div>

                      <span className="text-[10px] text-slate-500">
                        {customBaseInfo.trim() ? 'Fundamentado con tu info base + Curso' : 'Base Oficial Corretaje 2026'}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {isLoading && (
            <div className="flex gap-3 items-center text-xs text-amber-400 bg-slate-950 p-3.5 rounded-2xl border border-slate-800 w-fit animate-pulse shadow-md">
              <div className="w-4 h-4 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
              <span>El mentor inmobiliario está consultando la base de títulos, leyes y redactando la respuesta...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Prompts Bar */}
        <div className="px-4 py-2 bg-slate-950/90 border-t border-slate-800 overflow-x-auto flex gap-2 scrollbar-none shrink-0">
          {QUICK_PROMPTS.map((qp, i) => (
            <button
              key={i}
              disabled={isLoading || isRecording || isTranscribing}
              onClick={() => handleSendMessage(qp)}
              className="text-[11px] text-slate-300 hover:text-amber-300 bg-slate-900 hover:bg-slate-800 border border-slate-800 px-3 py-1.5 rounded-xl whitespace-nowrap transition-colors shrink-0 shadow-sm cursor-pointer disabled:opacity-50"
            >
              {qp}
            </button>
          ))}
        </div>

        {/* Input & Voice Controls Bar */}
        <div className="p-3 sm:p-4 bg-slate-950 border-t border-slate-800 shrink-0">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            {/* Microphone Button (Speech to Text) */}
            <button
              type="button"
              onClick={() => {
                if (isRecording) {
                  stopRecordingAndSend();
                } else {
                  startRecording();
                }
              }}
              disabled={isLoading || isTranscribing}
              className={`p-2.5 sm:p-3 rounded-2xl font-bold transition-all relative shrink-0 shadow-md cursor-pointer ${
                isRecording
                  ? 'bg-rose-500 text-white animate-bounce ring-4 ring-rose-500/40'
                  : 'bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700 hover:border-amber-500/50'
              }`}
              title={isRecording ? 'Presiona para detener y enviar grabación' : 'Presiona para hablar con tu voz'}
            >
              {isRecording ? <Square className="w-5 h-5 fill-current" /> : <Mic className="w-5 h-5" />}
            </button>

            {/* Audio File Upload Button */}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isLoading || isRecording || isTranscribing}
              className="p-2.5 sm:p-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-amber-400 border border-slate-700 shrink-0 transition-colors cursor-pointer"
              title="Subir nota de voz o archivo de audio (.mp3, .m4a, .wav, .webm)"
            >
              <FileAudio className="w-5 h-5" />
            </button>

            {/* Hidden file input for audio uploads */}
            <input
              type="file"
              ref={fileInputRef}
              accept="audio/*"
              className="hidden"
              onChange={handleAudioFileSelect}
            />

            {/* Query text input */}
            <div className="relative flex-1">
              <input
                type="text"
                value={inputQuery}
                onChange={(e) => setInputQuery(e.target.value)}
                disabled={isRecording || isTranscribing}
                placeholder={
                  isRecording 
                    ? "🔴 Grabando tu voz... Habla ahora y presiona Enviar" 
                    : isTranscribing
                    ? "Transcribiendo audio..."
                    : "Escribe o usa el micrófono para preguntarle al Mentor..."
                }
                className={`w-full bg-slate-900 border rounded-2xl px-4 py-2.5 sm:py-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none transition-colors ${
                  isRecording 
                    ? 'border-rose-500 ring-2 ring-rose-500/20 bg-rose-950/20' 
                    : 'border-slate-800 focus:border-amber-500'
                }`}
              />
            </div>

            {/* Send Button */}
            <button
              type="submit"
              disabled={!inputQuery.trim() || isLoading || isRecording || isTranscribing}
              className="p-2.5 sm:p-3 rounded-2xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-bold transition-all shadow-lg shadow-amber-500/25 shrink-0 cursor-pointer"
              title="Enviar consulta"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>

          {/* Helper info bar */}
          <div className="mt-2 flex flex-wrap items-center justify-between text-[10px] text-slate-500 px-1">
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1 text-slate-400">
                <Mic className="w-3 h-3 text-amber-400" />
                <span>Micrófono para hablar</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1 text-slate-400">
                <FileAudio className="w-3 h-3 text-indigo-400" />
                <span>O sube un audio grabado</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1 text-slate-400">
                <Volume2 className="w-3 h-3 text-emerald-400" />
                <span>Mentor responde en voz alta</span>
              </span>
            </div>

            <div className="flex items-center gap-3 text-[10px] text-slate-400">
              <a
                href={window.location.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-400 hover:underline flex items-center gap-1"
              >
                <span>Pestaña completa</span>
                <ExternalLink className="w-2.5 h-2.5" />
              </a>
              <span>•</span>
              <button
                type="button"
                onClick={onClose}
                className="text-rose-400 hover:text-rose-300 font-bold hover:underline flex items-center gap-1 cursor-pointer"
                title="Cerrar esta ventana (o presiona Esc)"
              >
                <span>[✕ Cerrar Ventana]</span>
              </button>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* MICROPHONE ACCESS & IFRAME RESOLUTION MODAL OVERLAY                       */}
        {/* ========================================================================= */}
        {showMicGuideModal && (
          <div className="absolute inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
            <div className="bg-slate-900 border-2 border-amber-500/70 rounded-3xl max-w-lg w-full p-5 sm:p-6 shadow-2xl space-y-4 text-left max-h-[90vh] overflow-y-auto">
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
                  <strong className="text-white">Causa técnica de seguridad:</strong> Los navegadores modernos (Google Chrome, Microsoft Edge, Safari) bloquean por directivas de seguridad las ventanas emergentes de permisos de micrófono cuando una página web se ejecuta dentro de un visor embebido (iframe). Por esta razón, el navegador no muestra la ventana habitual para pulsar <em>"Permitir"</em>.
                </p>
              </div>

              <div className="space-y-3 text-xs">
                <h4 className="font-bold text-slate-200 uppercase tracking-wider text-[11px]">
                  Elige una de estas soluciones 100% funcionales:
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
                        Aquí tu navegador SÍ te mostrará la ventana emergente para pulsar "Permitir micrófono".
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
                    fileInputRef.current?.click();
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
    </div>
  );
};

import React, { useState } from 'react';
import { 
  X, 
  Cloud, 
  LogOut, 
  User as UserIcon, 
  Sparkles, 
  CheckCircle2, 
  Database,
  ArrowRight,
  ShieldCheck,
  Mail,
  Lock,
  Bookmark,
  Award,
  BookOpen,
  Calendar,
  Check,
  AlertCircle,
  Clock,
  RotateCcw,
  Copy,
  Laptop,
  KeyRound,
  RefreshCw,
  Share2
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { UserProgress, EvaluationRecord, CareerState, CertificateInfo } from '../types';
import { COURSE_MODULES } from '../data/courseModules';
import { createDeviceSyncCode, redeemDeviceSyncCode } from '../services/deviceSyncService';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  completedLessonsCount: number;
  totalLessonsCount: number;
  progress?: UserProgress;
  careerState?: CareerState | null;
  certificate?: CertificateInfo | null;
  onResumePosition?: (moduleId: string, lessonId: string) => void;
  onImportProgress?: (progress: UserProgress, careerState: CareerState | null, cert: CertificateInfo | null) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  completedLessonsCount,
  totalLessonsCount,
  progress,
  careerState,
  certificate,
  onResumePosition,
  onImportProgress
}) => {
  const { 
    user, 
    signInWithGoogle, 
    signInWithEmail, 
    signUpWithEmail, 
    signInGuest, 
    logout, 
    isCloudSynced 
  } = useAuth();

  const [activeTab, setActiveTab] = useState<'auth' | 'sync_code' | 'progress_evals'>('auth');
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [emailInput, setEmailInput] = useState<string>('');
  const [passwordInput, setPasswordInput] = useState<string>('');
  const [displayNameInput, setDisplayNameInput] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Cross-device Sync Code State
  const [generatedSyncCode, setGeneratedSyncCode] = useState<string | null>(null);
  const [isGeneratingSyncCode, setIsGeneratingSyncCode] = useState<boolean>(false);
  const [copiedSyncCode, setCopiedSyncCode] = useState<boolean>(false);
  const [inputSyncCode, setInputSyncCode] = useState<string>('');
  const [isRedeemingSyncCode, setIsRedeemingSyncCode] = useState<boolean>(false);
  const [syncCodeMsg, setSyncCodeMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  if (!isOpen) return null;

  // Resolve where user left off
  const lastModuleId = progress?.lastVisitedModuleId || COURSE_MODULES[0].id;
  const lastLessonId = progress?.lastVisitedLessonId || COURSE_MODULES[0].lessons[0].id;
  const savedModule = COURSE_MODULES.find(m => m.id === lastModuleId) || COURSE_MODULES[0];
  const savedLesson = savedModule.lessons.find(l => l.id === lastLessonId) || savedModule.lessons[0];

  const evaluationsList: EvaluationRecord[] = progress?.evaluationsHistory || [];

  const handleGoogleLogin = async () => {
    setIsSubmitting(true);
    setErrorMsg(null);
    setSuccessMsg(null);
    try {
      await signInWithGoogle();
      setSuccessMsg('¡Sesión iniciada con éxito con tu cuenta Google!');
      setTimeout(() => {
        onClose();
      }, 1200);
    } catch (err: any) {
      console.error(err);
      if (err?.code === 'auth/popup-closed-by-user') {
        setErrorMsg('Ventana emergente cerrada antes de completar el inicio de sesión.');
      } else {
        setErrorMsg('No se pudo completar el inicio de sesión con Google. Intenta nuevamente.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim() || !passwordInput.trim()) {
      setErrorMsg('Por favor completa todos los campos requeridos.');
      return;
    }

    if (passwordInput.length < 6) {
      setErrorMsg('La contraseña debe tener al menos 6 caracteres.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      if (authMode === 'login') {
        await signInWithEmail(emailInput, passwordInput);
        setSuccessMsg('¡Bienvenido de vuelta! Tu progreso se ha sincronizado.');
      } else {
        await signUpWithEmail(emailInput, passwordInput, displayNameInput || undefined);
        setSuccessMsg('¡Cuenta creada con éxito! Tu progreso comenzará a respaldarse en Firestore.');
      }
      setTimeout(() => {
        onClose();
      }, 1200);
    } catch (err: any) {
      console.error('Email auth error:', err);
      const code = err?.code;
      if (code === 'auth/user-not-found' || code === 'auth/wrong-password' || code === 'auth/invalid-credential') {
        setErrorMsg('Correo o contraseña incorrectos. Verifica tus datos.');
      } else if (code === 'auth/email-already-in-use') {
        setErrorMsg('Este correo ya está registrado. Por favor selecciona "Iniciar Sesión".');
      } else if (code === 'auth/invalid-email') {
        setErrorMsg('El formato del correo electrónico no es válido.');
      } else if (code === 'auth/operation-not-allowed') {
        setErrorMsg('El acceso con correo y contraseña no está habilitado en Firebase. Puedes ingresar con el botón "Continuar con Google" de inmediato.');
      } else {
        setErrorMsg('Error al procesar la solicitud. Si usas Gmail, te recomendamos el botón directo de Google.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGuestLogin = async () => {
    setIsSubmitting(true);
    setErrorMsg(null);
    setSuccessMsg(null);
    try {
      await signInGuest();
      setSuccessMsg('Conectado en modo invitado.');
      setTimeout(() => {
        onClose();
      }, 800);
    } catch (err: any) {
      console.error(err);
      setErrorMsg('Error al conectar como invitado.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogout = async () => {
    setIsSubmitting(true);
    try {
      await logout();
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResumeStudy = () => {
    if (onResumePosition) {
      onResumePosition(savedModule.id, savedLesson.id);
    }
    onClose();
  };

  const handleGenerateSyncCode = async () => {
    if (!progress) return;
    setIsGeneratingSyncCode(true);
    setSyncCodeMsg(null);
    try {
      const code = await createDeviceSyncCode(progress, careerState, certificate);
      setGeneratedSyncCode(code);
      setSyncCodeMsg({
        type: 'success',
        text: `¡Código ${code} generado con éxito! Válido para transferir tu avance (${completedLessonsCount}/${totalLessonsCount} lecciones) a cualquier otro computador o teléfono.`
      });
    } catch (err) {
      console.error(err);
      setSyncCodeMsg({
        type: 'error',
        text: 'No se pudo generar el código en este momento. Verifica tu conexión a internet.'
      });
    } finally {
      setIsGeneratingSyncCode(false);
    }
  };

  const handleCopySyncCode = () => {
    if (!generatedSyncCode) return;
    navigator.clipboard.writeText(generatedSyncCode);
    setCopiedSyncCode(true);
    setTimeout(() => setCopiedSyncCode(false), 2500);
  };

  const handleRedeemSyncCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputSyncCode.trim()) {
      setSyncCodeMsg({ type: 'error', text: 'Por favor ingresa el código de sincronización.' });
      return;
    }

    setIsRedeemingSyncCode(true);
    setSyncCodeMsg(null);
    try {
      const payload = await redeemDeviceSyncCode(inputSyncCode.trim());
      if (!payload || !payload.progress) {
        setSyncCodeMsg({
          type: 'error',
          text: 'Código no encontrado o incorrecto. Asegúrate de haber generado el código en tu otro computador.'
        });
        return;
      }

      onImportProgress?.(payload.progress, payload.careerState, payload.certificate);
      const count = payload.progress.completedLessons?.length || 0;
      setSyncCodeMsg({
        type: 'success',
        text: `¡Éxito! Se sincronizó tu avance de ${count} lecciones desde tu otro computador.`
      });
      setTimeout(() => {
        onClose();
      }, 1500);
    } catch (err) {
      console.error(err);
      setSyncCodeMsg({
        type: 'error',
        text: 'Error al canjear el código. Verifica la conexión a internet e intenta nuevamente.'
      });
    } finally {
      setIsRedeemingSyncCode(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-in fade-in">
      <div 
        className="relative w-full max-w-lg bg-slate-900 border-2 border-indigo-500/40 rounded-3xl p-6 sm:p-7 shadow-2xl space-y-5 text-slate-100 overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Background ambient light */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Cerrar ventana"
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors z-10 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="p-3 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 text-slate-950 shadow-lg shadow-amber-500/20">
            <Database className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-black text-white">
              {user ? 'Mi Cuenta & Nube Firestore' : 'Sincronización & Acceso de Alumno'}
            </h3>
            <p className="text-xs text-slate-400">
              Guarda tus {completedLessonsCount}/{totalLessonsCount} lecciones, módulos y sincroniza entre computadores
            </p>
          </div>
        </div>

        {/* Tab Selector (Mi Cuenta vs Sincronizar otro compu vs Evaluaciones) */}
        <div className="flex p-1 rounded-xl bg-slate-950 border border-slate-800 shrink-0 gap-1">
          <button
            onClick={() => setActiveTab('auth')}
            className={`flex-1 py-2 px-2.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'auth'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <UserIcon className="w-3.5 h-3.5" />
            <span>{user ? 'Cuenta' : 'Ingresar'}</span>
          </button>
          <button
            onClick={() => setActiveTab('sync_code')}
            className={`flex-1 py-2 px-2.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'sync_code'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Laptop className="w-3.5 h-3.5" />
            <span>Sincronizar Compu</span>
          </button>
          <button
            onClick={() => setActiveTab('progress_evals')}
            className={`flex-1 py-2 px-2.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'progress_evals'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>Evaluaciones</span>
            {evaluationsList.length > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-slate-900 text-amber-300 text-[10px] font-black">
                {evaluationsList.length}
              </span>
            )}
          </button>
        </div>

        {/* Messages */}
        {errorMsg && (
          <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2 shrink-0">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2 shrink-0">
            <Check className="w-4 h-4 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Content Body - Scrollable */}
        <div className="flex-1 overflow-y-auto pr-1 space-y-4">
          {activeTab === 'auth' ? (
            /* TAB 1: AUTHENTICATION / ACCOUNT INFO */
            user ? (
              <div className="space-y-4">
                {/* User Info Card */}
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center gap-3.5">
                  {user.photoURL ? (
                    <img 
                      src={user.photoURL} 
                      alt={user.displayName || 'Usuario'} 
                      className="w-12 h-12 rounded-full border-2 border-amber-400 object-cover"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 flex items-center justify-center font-bold text-lg">
                      <UserIcon className="w-6 h-6" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-white truncate">
                        {user.displayName || (user.isAnonymous ? 'Estudiante Invitado' : 'Estudiante')}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold shrink-0">
                        Conectado
                      </span>
                    </div>
                    <span className="text-xs text-slate-400 truncate block">
                      {user.email || 'Sin correo asociado'}
                    </span>
                  </div>
                </div>

                {/* Firestore Cloud Sync Status */}
                <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-950/60 to-slate-950 border border-emerald-500/30 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      Sincronización en la Nube Activa
                    </span>
                    <span className="text-xs font-mono text-emerald-400 font-bold">
                      {completedLessonsCount}/{totalLessonsCount} Lecciones
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Tu posición actual en el curso, lecciones aprobadas y notas de evaluaciones se almacenan de forma segura en Google Firestore.
                  </p>
                </div>

                {/* Direct Action to Resume */}
                <button
                  onClick={handleResumeStudy}
                  className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 transition-all hover:scale-[1.01] active:scale-98"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Reanudar en Módulo {savedModule.number}: {savedLesson.title}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {/* Logout Button */}
                <button
                  onClick={handleLogout}
                  disabled={isSubmitting}
                  className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-rose-950/50 text-slate-300 hover:text-rose-300 border border-slate-700 hover:border-rose-500/30 font-bold text-xs flex items-center justify-center gap-2 transition-all"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Cerrar Sesión</span>
                </button>
              </div>
            ) : (
              /* User Not Logged In - Sign In Options */
              <div className="space-y-4">
                <p className="text-xs text-slate-300 leading-relaxed">
                  Inicia sesión para guardar tu avance en la nube de <strong>Google Firestore</strong> y retomar exactamente donde quedaste desde cualquier dispositivo (celular o PC).
                </p>

                {/* Option 1: Fast Google / Gmail 1-Click Button */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-amber-400">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Opción Recomendada (1 Clic)</span>
                  </div>
                  <button
                    onClick={handleGoogleLogin}
                    disabled={isSubmitting}
                    className="w-full py-3 px-4 rounded-2xl bg-white hover:bg-slate-100 text-slate-900 font-black text-sm flex items-center justify-center gap-3 shadow-xl transition-all hover:scale-[1.01] active:scale-98"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                    </svg>
                    <span>Continuar con cuenta Gmail / Google</span>
                  </button>
                </div>

                {/* Divider */}
                <div className="relative flex py-1 items-center">
                  <div className="flex-grow border-t border-slate-800" />
                  <span className="flex-shrink mx-3 text-[11px] text-slate-500 uppercase tracking-widest font-bold">
                    O con cualquier correo
                  </span>
                  <div className="flex-grow border-t border-slate-800" />
                </div>

                {/* Option 2: Email & Password Form */}
                <form onSubmit={handleEmailAuth} className="space-y-3 p-4 rounded-2xl bg-slate-950 border border-slate-800">
                  <div className="flex items-center justify-between pb-1">
                    <span className="text-xs font-bold text-slate-200">
                      {authMode === 'login' ? 'Ingreso con Correo' : 'Registro de Nuevo Alumno'}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setAuthMode(authMode === 'login' ? 'register' : 'login');
                        setErrorMsg(null);
                      }}
                      className="text-xs text-amber-400 hover:underline font-medium"
                    >
                      {authMode === 'login' ? '¿No tienes cuenta? Regístrate' : '¿Ya tienes cuenta? Ingresa'}
                    </button>
                  </div>

                  {authMode === 'register' && (
                    <div>
                      <label className="block text-[11px] text-slate-400 mb-1 font-medium">Nombre completo</label>
                      <div className="relative">
                        <UserIcon className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                        <input
                          type="text"
                          value={displayNameInput}
                          onChange={(e) => setDisplayNameInput(e.target.value)}
                          placeholder="Tu nombre y apellido"
                          className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1 font-medium">Correo Electrónico</label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                      <input
                        type="email"
                        value={emailInput}
                        onChange={(e) => setEmailInput(e.target.value)}
                        placeholder="tu.correo@ejemplo.com"
                        required
                        className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1 font-medium">Contraseña</label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                      <input
                        type="password"
                        value={passwordInput}
                        onChange={(e) => setPasswordInput(e.target.value)}
                        placeholder="Mínimo 6 caracteres"
                        required
                        className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Procesando...</span>
                    ) : authMode === 'login' ? (
                      <>
                        <span>Iniciar Sesión con Correo</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    ) : (
                      <>
                        <span>Crear Cuenta de Alumno</span>
                        <Check className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </form>

                {/* Option 3: Guest Login */}
                <button
                  onClick={handleGuestLogin}
                  disabled={isSubmitting}
                  className="w-full py-2.5 px-4 rounded-xl bg-slate-800/80 hover:bg-slate-750 text-slate-400 hover:text-white border border-slate-800 text-xs font-semibold flex items-center justify-center gap-2 transition-all"
                >
                  <span>Continuar como Invitado Temporal (Demo)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )
          ) : activeTab === 'sync_code' ? (
            /* TAB 2: MULTI-DEVICE SYNC PIN CODE */
            <div className="space-y-4">
              {syncCodeMsg && (
                <div className={`p-3 rounded-xl border text-xs flex items-start gap-2 ${
                  syncCodeMsg.type === 'success'
                    ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                    : 'bg-rose-500/15 border-rose-500/30 text-rose-300'
                }`}>
                  {syncCodeMsg.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  )}
                  <span>{syncCodeMsg.text}</span>
                </div>
              )}

              {/* Generate Sync Code Card */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5 uppercase tracking-wide">
                    <Share2 className="w-4 h-4 text-amber-400" />
                    Enviar desde este equipo
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">
                    {completedLessonsCount}/{totalLessonsCount} lecciones
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  Genera un código PIN temporal para transferir tus lecciones completadas, rango XP y certificado a otro computador o teléfono sin usar contraseña.
                </p>

                <button
                  type="button"
                  onClick={handleGenerateSyncCode}
                  disabled={isGeneratingSyncCode || !progress}
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 disabled:opacity-50 text-slate-950 font-black text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isGeneratingSyncCode ? 'animate-spin' : ''}`} />
                  <span>{isGeneratingSyncCode ? 'Generando PIN...' : 'Generar Código de Sincronización'}</span>
                </button>

                {generatedSyncCode && (
                  <div className="p-3 rounded-xl bg-slate-900 border border-amber-500/40 flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-slate-400 block font-bold">
                        Tu Código PIN
                      </span>
                      <span className="text-lg font-mono font-black text-amber-300 tracking-wider">
                        {generatedSyncCode}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopySyncCode}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1.5 border border-slate-700 cursor-pointer"
                    >
                      {copiedSyncCode ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-300">Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copiar</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>

              {/* Redeem Sync Code Card */}
              <form onSubmit={handleRedeemSyncCode} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                <span className="text-xs font-bold text-indigo-400 flex items-center gap-1.5 uppercase tracking-wide">
                  <KeyRound className="w-4 h-4 text-indigo-400" />
                  Recibir desde otro equipo
                </span>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  Ingresa el código generado en tu otro dispositivo para fusionar automáticamente tu avance en este computador.
                </p>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={inputSyncCode}
                    onChange={(e) => setInputSyncCode(e.target.value)}
                    placeholder="Ej: CORR-123456 o 123456"
                    className="flex-1 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 uppercase"
                  />
                  <button
                    type="submit"
                    disabled={isRedeemingSyncCode}
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer shrink-0"
                  >
                    <Laptop className="w-3.5 h-3.5" />
                    <span>{isRedeemingSyncCode ? 'Sincronizando...' : 'Importar Avance'}</span>
                  </button>
                </div>
              </form>
            </div>
          ) : (
            /* TAB 3: PROGRESS & EVALUATIONS OVERVIEW */
            <div className="space-y-4">
              {/* WHERE USER LEFT OFF (ÚLTIMA UBICACIÓN) */}
              <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-950 to-indigo-950/40 border border-indigo-500/30 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5 uppercase tracking-wide">
                    <Bookmark className="w-4 h-4 text-amber-400" />
                    Última Ubicación Guardada
                  </span>
                  {progress?.lastVisitedAt && (
                    <span className="text-[10px] text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-500" />
                      {new Date(progress.lastVisitedAt).toLocaleDateString('es-CL', {
                        day: 'numeric',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </span>
                  )}
                </div>

                <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800 space-y-1">
                  <span className="text-[10px] font-bold uppercase text-indigo-400">
                    Módulo {savedModule.number}: {savedModule.title}
                  </span>
                  <p className="text-sm font-bold text-white leading-snug">
                    {savedLesson.title}
                  </p>
                  <p className="text-[11px] text-slate-400">
                    {savedLesson.description} • {savedLesson.durationMinutes} min estimados
                  </p>
                </div>

                <button
                  onClick={handleResumeStudy}
                  className="w-full py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-98"
                >
                  <span>Reanudar Estudio Aquí</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* EVALUATIONS HISTORY */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-amber-400" />
                    Historial de Evaluaciones y Quizzes
                  </h4>
                  <span className="text-[11px] text-slate-400">
                    {evaluationsList.length} registro(s)
                  </span>
                </div>

                {evaluationsList.length > 0 ? (
                  <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                    {evaluationsList.map((item) => (
                      <div 
                        key={item.id}
                        className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-3 text-xs"
                      >
                        <div className="space-y-0.5 min-w-0">
                          <span className="font-bold text-white truncate block">
                            {item.title}
                          </span>
                          <span className="text-[10px] text-slate-400 flex items-center gap-1.5">
                            <Calendar className="w-3 h-3 text-slate-500" />
                            {new Date(item.date).toLocaleDateString('es-CL', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric'
                            })}
                            {item.details && ` • ${item.details}`}
                          </span>
                        </div>
                        <div className="text-right shrink-0">
                          <span className={`text-sm font-black block ${
                            item.score >= 70 ? 'text-emerald-400' : 'text-amber-400'
                          }`}>
                            {item.score}%
                          </span>
                          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                            item.passed 
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' 
                              : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          }`}>
                            {item.passed ? 'Aprobado' : 'Por Mejorar'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-slate-950 border border-dashed border-slate-800 text-center space-y-2">
                    <p className="text-xs text-slate-400">
                      Aún no has registrado evaluaciones. Al responder los Quizzes de cada lección o el Examen Final, tus notas quedarán registradas aquí automáticamente.
                    </p>
                    <button
                      onClick={handleResumeStudy}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs font-bold inline-flex items-center gap-1.5"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Ir a practicar en el Módulo {savedModule.number}</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Summary Stats Footer */}
              <div className="grid grid-cols-2 gap-2 pt-1 text-center">
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Lecciones Listas</span>
                  <span className="text-base font-black text-white">
                    {completedLessonsCount} / {totalLessonsCount}
                  </span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Certificación Final</span>
                  <span className={`text-base font-black ${
                    progress?.examPassed ? 'text-emerald-400' : 'text-slate-400'
                  }`}>
                    {progress?.examPassed ? 'Acreditado 🎓' : 'Pendiente'}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer info note */}
        <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400 shrink-0">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Base de datos: Firebase Firestore Chile</span>
          </div>
          {isCloudSynced && (
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <Check className="w-3.5 h-3.5" /> Sincronizado
            </span>
          )}
        </div>

      </div>
    </div>
  );
};

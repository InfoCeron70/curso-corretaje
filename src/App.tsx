import React, { useState, useEffect, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { EconomicTicker } from './components/EconomicTicker';
import { CourseAcademy } from './components/CourseAcademy';
import { FlashcardsDeck } from './components/FlashcardsDeck';
import { ObjectionSimulator } from './components/ObjectionSimulator';
import { LegalHub } from './components/LegalHub';
import { MarketingStudio } from './components/MarketingStudio';
import { CalculatorsHub } from './components/CalculatorsHub';
import { SpeedQuizSimulator } from './components/SpeedQuizSimulator';
import { FinalExam } from './components/FinalExam';
import { UserManualHub } from './components/UserManualHub';
import { PdfManualAgent } from './components/PdfManualAgent';
import { WhatsAppBrokerAgent } from './components/WhatsAppBrokerAgent';
import { CertificateModal } from './components/CertificateModal';
import { AiMentorModal } from './components/AiMentorModal';
import { GlossaryModal } from './components/GlossaryModal';
import { AuthModal } from './components/AuthModal';
import { ColdCallingGym } from './components/ColdCallingGym';
import { ShowingsTrainer } from './components/ShowingsTrainer';
import { ListingPitchDeck } from './components/ListingPitchDeck';
import { MortgageClosingStudio } from './components/MortgageClosingStudio';
import { MasterPlanExplorer } from './components/MasterPlanExplorer';
import { CareerModeHub } from './components/CareerModeHub';
import { TitleAuditLab } from './components/TitleAuditLab';
import { ContractsGenerator } from './components/ContractsGenerator';
import { DealsPipelineCRM } from './components/DealsPipelineCRM';
import { RentalsAndMLSStudio } from './components/RentalsAndMLSStudio';
import { RealEstateTaxHub } from './components/RealEstateTaxHub';
import { InvestmentAndFlippingStudio } from './components/InvestmentAndFlippingStudio';
import { UrbanCIPAndDevelopmentLab } from './components/UrbanCIPAndDevelopmentLab';
import { JudicialAuctionsAndHereditaryStudio } from './components/JudicialAuctionsAndHereditaryStudio';
import { FinalDegreeExam } from './components/FinalDegreeExam';
import { LearningArtifactsHub } from './components/LearningArtifactsHub';
import { SituationsPlaybook } from './components/SituationsPlaybook';
import { TocTocPropertyExplorer } from './components/TocTocPropertyExplorer';
import { COURSE_MODULES } from './data/courseModules';
import { TabType, UserProgress, CertificateInfo, CareerState, CareerTier, EvaluationRecord, ManualDocument } from './types';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { EconomicIndicators, FALLBACK_INDICATORS, fetchLiveEconomicIndicators } from './services/economicIndicators';
import { Building2, Sun, Moon, CheckCircle2 } from 'lucide-react';

const STORAGE_KEY_PROGRESS = 'corretaje_pro_progress_v1';
const STORAGE_KEY_LAST_SESSION = 'corretaje_pro_last_session_v1';
const STORAGE_KEY_CERT = 'corretaje_pro_certificate_v1';
const STORAGE_KEY_CAREER = 'corretaje_pro_career_v1';
const STORAGE_KEY_MANUALS = 'corretaje_pro_manuals_v2';

const TOTAL_COURSE_MODULES = COURSE_MODULES.length;
const TOTAL_COURSE_LESSONS = COURSE_MODULES.reduce((acc, m) => acc + m.lessons.length, 0);

const normalizeModuleId = (id?: string | null): string => {
  if (!id) return 'modulo-1';
  if (id.startsWith('modulo-')) return id;
  const match = id.match(/^m(\d+)$/i);
  if (match) return `modulo-${match[1]}`;
  return id;
};

const DEFAULT_MANUALS: ManualDocument[] = [
  {
    id: 'manual-oficial-1',
    name: 'MANUAL-DEL-CURSO-DE-CORRETAJE-DE-PROPIEDADES.pdf (Oficial 2026)',
    sizeFormatted: `${TOTAL_COURSE_MODULES} Módulos / ${TOTAL_COURSE_LESSONS} Lecciones (Completo)`,
    uploadedAt: 'Preinstalado en Memoria',
    isActive: true,
    type: 'preloaded',
    description: 'Syllabus base y normativa chilena: CBR, Ley 18.101, Ley 21.442, Tasación ACM, Tributario 8.000 UF y UAF.',
    pageEstimate: 'Syllabus Integral'
  }
];

function AppContent() {
  const { theme, toggleTheme } = useTheme();
  const { 
    user, 
    syncProgressToCloud, 
    fetchCloudProgress, 
    subscribeToCloudProgress,
    saveLastPosition, 
    recordEvaluation 
  } = useAuth();
  const [currentTab, setCurrentTab] = useState<TabType>('academy');
  const [selectedFlashcardModule, setSelectedFlashcardModule] = useState<string | null>(null);
  const [isAiMentorOpen, setIsAiMentorOpen] = useState<boolean>(false);
  const [isGlossaryOpen, setIsGlossaryOpen] = useState<boolean>(false);
  const [isCertModalOpen, setIsCertModalOpen] = useState<boolean>(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [mentorContext, setMentorContext] = useState<{ topic?: string; question?: string }>({});
  const [isCloudLoaded, setIsCloudLoaded] = useState<boolean>(false);
  const [isManualSyncing, setIsManualSyncing] = useState<boolean>(false);
  const [syncToastMessage, setSyncToastMessage] = useState<string | null>(null);
  // Guards to prevent cloud-applied snapshots from echoing back to Firestore
  const lastCloudProgressRef = useRef<UserProgress | null>(null);
  const lastCloudCertRef = useRef<CertificateInfo | null>(null);

  const handleForceSync = async () => {
    setIsManualSyncing(true);
    try {
      if (user) {
        // 1. Force push current progress and certificate to Firestore
        await syncProgressToCloud(progress, certificate);

        // 2. Refresh from Firestore to ensure bi-directional consistency
        const { progress: cloudData, certificate: cloudCert } = await fetchCloudProgress();
        if (cloudData) {
          setProgress(prev => {
            const merged = {
              ...prev,
              ...cloudData,
              completedLessons: Array.from(new Set([...prev.completedLessons, ...cloudData.completedLessons])),
              lastLessonByModule: { ...(prev.lastLessonByModule || {}), ...(cloudData.lastLessonByModule || {}) },
              lastVisitedAt: new Date().toISOString()
            };
            try {
              localStorage.setItem(STORAGE_KEY_PROGRESS, JSON.stringify(merged));
              localStorage.setItem(STORAGE_KEY_LAST_SESSION, JSON.stringify({
                lastVisitedModuleId: merged.lastVisitedModuleId,
                lastVisitedLessonId: merged.lastVisitedLessonId,
                lastLessonByModule: merged.lastLessonByModule,
                lastVisitedAt: merged.lastVisitedAt
              }));
            } catch (err) {
              console.warn(err);
            }
            lastCloudProgressRef.current = merged;
            return merged;
          });
        }
        if (cloudCert && !certificate) {
          lastCloudCertRef.current = cloudCert;
          setCertificate(cloudCert);
        }
        setSyncToastMessage('¡Sincronización forzada con Firebase completada con éxito!');
      } else {
        // If not logged in, prompt Auth modal
        setIsAuthModalOpen(true);
        setSyncToastMessage('Conecta tu cuenta en Firebase para sincronizar tu avance entre computadores.');
      }
    } catch (err) {
      console.error('Error durante sincronización forzada:', err);
      setSyncToastMessage('Error al conectar con la nube. Comprueba tu conexión a internet.');
    } finally {
      setIsManualSyncing(false);
      setTimeout(() => setSyncToastMessage(null), 5000);
    }
  };

  const handleOpenAiMentorWithContext = (topic: string, question?: string) => {
    setMentorContext({ topic, question });
    setIsAiMentorOpen(true);
  };

  // Shared Multi-Manuals Knowledge Base state (synchronized across Agente Manual PDF and Mentor IA)
  const [manuals, setManuals] = useState<ManualDocument[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_MANUALS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map((m: ManualDocument) =>
            m.id === 'manual-oficial-1'
              ? { ...m, sizeFormatted: DEFAULT_MANUALS[0].sizeFormatted }
              : m
          );
        }
      }
    } catch (e) {
      console.warn('Failed to load manuals from localStorage:', e);
    }
    return DEFAULT_MANUALS;
  });

  // Persist manuals metadata to localStorage
  useEffect(() => {
    try {
      const toSave = manuals.map(m => ({
        id: m.id,
        name: m.name,
        sizeFormatted: m.sizeFormatted,
        uploadedAt: m.uploadedAt,
        isActive: m.isActive,
        type: m.type,
        description: m.description,
        pageEstimate: m.pageEstimate,
        base64: m.base64 && m.base64.length < 1500000 ? m.base64 : undefined
      }));
      localStorage.setItem(STORAGE_KEY_MANUALS, JSON.stringify(toSave));
    } catch (e) {
      console.warn('LocalStorage save error for manuals:', e);
    }
  }, [manuals]);

  // User progress state with multi-module session persistence and dedicated last-session fallback
  const [progress, setProgress] = useState<UserProgress>(() => {
    let initialLastMod = 'modulo-1';
    let initialLastLesson = 'm1-l1';
    let initialLastByMod: Record<string, string> = { 'modulo-1': 'm1-l1' };

    try {
      const savedSession = localStorage.getItem(STORAGE_KEY_LAST_SESSION);
      if (savedSession) {
        const parsedSession = JSON.parse(savedSession);
        if (parsedSession.lastVisitedModuleId) {
          initialLastMod = normalizeModuleId(parsedSession.lastVisitedModuleId);
        }
        if (parsedSession.lastVisitedLessonId) {
          initialLastLesson = parsedSession.lastVisitedLessonId;
        }
        if (parsedSession.lastLessonByModule) {
          initialLastByMod = { ...initialLastByMod, ...parsedSession.lastLessonByModule };
        }
      }
    } catch (e) {
      console.warn('Error reading STORAGE_KEY_LAST_SESSION:', e);
    }

    try {
      const saved = localStorage.getItem(STORAGE_KEY_PROGRESS);
      if (saved) {
        const parsed = JSON.parse(saved);
        const normMod = normalizeModuleId(parsed.lastVisitedModuleId || initialLastMod);
        const normLesson = parsed.lastVisitedLessonId || initialLastLesson;
        const mergedByMod = {
          ...initialLastByMod,
          ...(parsed.lastLessonByModule || {})
        };
        mergedByMod[normMod] = normLesson;

        return {
          ...parsed,
          completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : ['m1-l1'],
          lastVisitedModuleId: normMod,
          lastVisitedLessonId: normLesson,
          lastLessonByModule: mergedByMod,
          lastVisitedAt: parsed.lastVisitedAt || new Date().toISOString()
        };
      }
    } catch (e) {
      console.error('Error reading STORAGE_KEY_PROGRESS:', e);
    }

    return {
      completedLessons: ['m1-l1'], // Start with first lesson checked as friendly intro
      lastVisitedModuleId: initialLastMod,
      lastVisitedLessonId: initialLastLesson,
      lastLessonByModule: initialLastByMod,
      lastVisitedAt: new Date().toISOString(),
      quizScores: {},
      simulationScores: {},
      evaluationsHistory: [],
      examPassed: false
    };
  });

  // Career Gamification State
  const [careerState, setCareerState] = useState<CareerState>(() => {
    const defaultCareer: CareerState = {
      currentXP: 320,
      tier: 'novato' as CareerTier,
      completedMissions: ['dm-1'],
      achievements: ['ach-1'],
      totalSimulationsDone: 1,
      contractsGenerated: 0,
      dealsClosed: 0
    };
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CAREER);
      if (saved) {
        return { ...defaultCareer, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.error(e);
    }
    return defaultCareer;
  });

  const [studentName, setStudentName] = useState<string>('');

  const [certificate, setCertificate] = useState<CertificateInfo | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CERT);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return null;
  });

  // Save career state locally
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_CAREER, JSON.stringify(careerState));
    } catch (e) {
      console.error(e);
    }
  }, [careerState]);

  // XP Award Handler
  const handleEarnXP = (xp: number, actionName: string) => {
    setCareerState(prev => {
      const newXP = prev.currentXP + xp;
      let newTier: CareerTier = prev.tier;

      if (newXP >= 2500) newTier = 'broker_owner';
      else if (newXP >= 1500) newTier = 'top_producer';
      else if (newXP >= 800) newTier = 'senior';
      else if (newXP >= 350) newTier = 'junior';

      return {
        ...prev,
        currentXP: newXP,
        tier: newTier,
        totalSimulationsDone: prev.totalSimulationsDone + 1
      };
    });
  };

  const handleClaimMissionReward = (missionId: string, xpReward: number) => {
    if (!careerState.completedMissions.includes(missionId)) {
      setCareerState(prev => ({
        ...prev,
        currentXP: prev.currentXP + xpReward,
        completedMissions: [...prev.completedMissions, missionId]
      }));
    }
  };

  // Sync with Firestore when user logs in with real-time cross-device listener
  useEffect(() => {
    if (user) {
      setIsCloudLoaded(false);

      if (user.displayName && !studentName.trim()) {
        setStudentName(user.displayName);
      }

      const applyCloudData = (cloudProgress: UserProgress, cloudCert?: CertificateInfo | null) => {
        setProgress(prev => {
          const mergedCompleted = Array.from(new Set([...prev.completedLessons, ...cloudProgress.completedLessons]));
          
          const localTime = prev.lastVisitedAt ? new Date(prev.lastVisitedAt).getTime() : 0;
          const cloudTime = cloudProgress.lastVisitedAt ? new Date(cloudProgress.lastVisitedAt).getTime() : 0;
          const useCloudPosition = cloudTime >= localTime && !!cloudProgress.lastVisitedModuleId;

          const finalModuleId = normalizeModuleId(
            useCloudPosition 
              ? (cloudProgress.lastVisitedModuleId || prev.lastVisitedModuleId)
              : (prev.lastVisitedModuleId || cloudProgress.lastVisitedModuleId)
          );

          const finalLessonId = useCloudPosition
            ? (cloudProgress.lastVisitedLessonId || prev.lastVisitedLessonId)
            : (prev.lastVisitedLessonId || cloudProgress.lastVisitedLessonId);

          const mergedLastLessons = {
            ...(cloudProgress.lastLessonByModule || {}),
            ...(prev.lastLessonByModule || {})
          };
          if (finalModuleId && finalLessonId) {
            mergedLastLessons[finalModuleId] = finalLessonId;
          }

          const mergedQuizzes = { ...prev.quizScores, ...cloudProgress.quizScores };
          const mergedSims = { ...prev.simulationScores, ...cloudProgress.simulationScores };
          const nextTab = useCloudPosition ? (cloudProgress.lastVisitedTab || prev.lastVisitedTab) : prev.lastVisitedTab;
          const nextHistory = cloudProgress.evaluationsHistory || prev.evaluationsHistory;
          const nextExamPassed = prev.examPassed || cloudProgress.examPassed;
          const nextExamScore = cloudProgress.examScore ?? prev.examScore;

          const isUnchanged =
            mergedCompleted.length === prev.completedLessons.length &&
            mergedCompleted.every((id, idx) => prev.completedLessons[idx] === id) &&
            finalModuleId === prev.lastVisitedModuleId &&
            finalLessonId === prev.lastVisitedLessonId &&
            nextTab === prev.lastVisitedTab &&
            nextExamPassed === prev.examPassed &&
            nextExamScore === prev.examScore &&
            JSON.stringify(prev.lastLessonByModule || {}) === JSON.stringify(mergedLastLessons) &&
            JSON.stringify(prev.quizScores || {}) === JSON.stringify(mergedQuizzes) &&
            JSON.stringify(prev.simulationScores || {}) === JSON.stringify(mergedSims) &&
            JSON.stringify(prev.evaluationsHistory || []) === JSON.stringify(nextHistory || []);

          if (isUnchanged) {
            lastCloudProgressRef.current = prev;
            return prev;
          }

          const updated: UserProgress = {
            ...prev,
            completedLessons: mergedCompleted,
            lastVisitedModuleId: finalModuleId,
            lastVisitedLessonId: finalLessonId,
            lastVisitedTab: nextTab,
            lastVisitedAt: useCloudPosition ? cloudProgress.lastVisitedAt : (prev.lastVisitedAt || new Date().toISOString()),
            lastLessonByModule: mergedLastLessons,
            quizScores: mergedQuizzes,
            simulationScores: mergedSims,
            evaluationsHistory: nextHistory,
            examPassed: nextExamPassed,
            examScore: nextExamScore
          };

          try {
            localStorage.setItem(STORAGE_KEY_PROGRESS, JSON.stringify(updated));
            localStorage.setItem(STORAGE_KEY_LAST_SESSION, JSON.stringify({
              lastVisitedModuleId: finalModuleId,
              lastVisitedLessonId: finalLessonId,
              lastLessonByModule: mergedLastLessons,
              lastVisitedAt: updated.lastVisitedAt
            }));
          } catch (err) {
            console.warn(err);
          }

          // Mark this state reference as cloud-originated so the sync effect won't echo it back
          lastCloudProgressRef.current = updated;
          return updated;
        });

        if (cloudCert) {
          setCertificate(prevCert => {
            if (prevCert) {
              if (prevCert.code === cloudCert.code && prevCert.score === cloudCert.score) {
                lastCloudCertRef.current = prevCert;
              }
              return prevCert;
            }
            lastCloudCertRef.current = cloudCert;
            return cloudCert;
          });
        }
      };

      // 1. Initial Fetch
      fetchCloudProgress()
        .then(({ progress: cloudProgress, certificate: cloudCert }) => {
          if (cloudProgress) {
            applyCloudData(cloudProgress, cloudCert);
          }
        })
        .catch(err => {
          console.warn('Error fetching cloud progress on login:', err);
        })
        .finally(() => {
          setIsCloudLoaded(true);
        });

      // 2. Real-time Cross-device onSnapshot Listener
      const unsubscribe = subscribeToCloudProgress(({ progress: cloudProgress, certificate: cloudCert }) => {
        if (cloudProgress) {
          applyCloudData(cloudProgress, cloudCert);
        }
      });

      return () => {
        unsubscribe();
      };
    } else {
      lastCloudProgressRef.current = null;
      lastCloudCertRef.current = null;
      setIsCloudLoaded(false);
    }
  }, [user]);

  const handleImportSyncPayload = (
    importedProgress: UserProgress, 
    importedCareer?: CareerState | null, 
    importedCert?: CertificateInfo | null
  ) => {
    setProgress(prev => {
      const mergedCompleted = Array.from(new Set([...prev.completedLessons, ...(importedProgress.completedLessons || [])]));
      const normMod = normalizeModuleId(importedProgress.lastVisitedModuleId || prev.lastVisitedModuleId);
      const normLesson = importedProgress.lastVisitedLessonId || prev.lastVisitedLessonId || 'm1-l1';
      const mergedByMod = {
        ...(prev.lastLessonByModule || {}),
        ...(importedProgress.lastLessonByModule || {})
      };
      mergedByMod[normMod] = normLesson;

      const updated: UserProgress = {
        ...prev,
        ...importedProgress,
        completedLessons: mergedCompleted,
        lastVisitedModuleId: normMod,
        lastVisitedLessonId: normLesson,
        lastLessonByModule: mergedByMod,
        lastVisitedAt: new Date().toISOString()
      };

      try {
        localStorage.setItem(STORAGE_KEY_PROGRESS, JSON.stringify(updated));
        localStorage.setItem(STORAGE_KEY_LAST_SESSION, JSON.stringify({
          lastVisitedModuleId: normMod,
          lastVisitedLessonId: normLesson,
          lastLessonByModule: mergedByMod,
          lastVisitedAt: updated.lastVisitedAt
        }));
      } catch (e) {
        console.error(e);
      }
      return updated;
    });

    if (importedCareer) {
      setCareerState(importedCareer);
      try {
        localStorage.setItem(STORAGE_KEY_CAREER, JSON.stringify(importedCareer));
      } catch (e) {
        console.error(e);
      }
    }

    if (importedCert) {
      setCertificate(importedCert);
      try {
        localStorage.setItem(STORAGE_KEY_CERT, JSON.stringify(importedCert));
      } catch (e) {
        console.error(e);
      }
    }
  };

  // Real-time Chilean Economic Indicators (UF, UTM, Dólar, IPC)
  const [economicIndicators, setEconomicIndicators] = useState<EconomicIndicators>(FALLBACK_INDICATORS);
  const [isLoadingIndicators, setIsLoadingIndicators] = useState<boolean>(false);

  const loadIndicators = async () => {
    setIsLoadingIndicators(true);
    try {
      const data = await fetchLiveEconomicIndicators();
      setEconomicIndicators(data);
    } catch (err) {
      console.error('Error cargando indicadores económicos', err);
    } finally {
      setIsLoadingIndicators(false);
    }
  };

  useEffect(() => {
    loadIndicators();
  }, []);

  // Save progress locally and to Firestore only AFTER cloud check has completed
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_PROGRESS, JSON.stringify(progress));
      if (progress.lastVisitedModuleId && progress.lastVisitedLessonId) {
        localStorage.setItem(STORAGE_KEY_LAST_SESSION, JSON.stringify({
          lastVisitedModuleId: progress.lastVisitedModuleId,
          lastVisitedLessonId: progress.lastVisitedLessonId,
          lastLessonByModule: progress.lastLessonByModule,
          lastVisitedAt: progress.lastVisitedAt || new Date().toISOString()
        }));
      }
    } catch (e) {
      console.error('Error saving progress to localStorage:', e);
    }
    // Critical: Do NOT sync to Firestore until we have loaded existing cloud progress
    // and skip echoing back updates that originated from Firestore itself
    if (user && isCloudLoaded) {
      if (lastCloudProgressRef.current === progress) {
        lastCloudProgressRef.current = null;
      } else {
        syncProgressToCloud(progress, certificate);
      }
    }
  }, [progress, user, isCloudLoaded]);

  // Save certificate locally and to Firestore
  useEffect(() => {
    if (certificate) {
      try {
        localStorage.setItem(STORAGE_KEY_CERT, JSON.stringify(certificate));
      } catch (e) {
        console.error(e);
      }
      if (user && isCloudLoaded) {
        if (lastCloudCertRef.current === certificate) {
          lastCloudCertRef.current = null;
        } else {
          syncProgressToCloud(progress, certificate);
        }
      }
    }
  }, [certificate, user, isCloudLoaded]);

  const totalLessonsCount = COURSE_MODULES.reduce((acc, m) => acc + m.lessons.length, 0);

  const handleToggleLessonComplete = (lessonId: string, moduleId?: string) => {
    const parentMod = moduleId || COURSE_MODULES.find(m => m.lessons.some(l => l.id === lessonId))?.id || 'modulo-1';
    const normModId = normalizeModuleId(parentMod);
    const nowIso = new Date().toISOString();

    setProgress(prev => {
      const exists = prev.completedLessons.includes(lessonId);
      const updatedLessons = exists 
        ? prev.completedLessons.filter(id => id !== lessonId)
        : [...prev.completedLessons, lessonId];
      
      const updatedLastByMod = {
        ...(prev.lastLessonByModule || {}),
        [normModId]: lessonId
      };

      const updated: UserProgress = {
        ...prev,
        completedLessons: updatedLessons,
        lastVisitedModuleId: normModId,
        lastVisitedLessonId: lessonId,
        lastVisitedAt: nowIso,
        lastLessonByModule: updatedLastByMod
      };

      try {
        localStorage.setItem(STORAGE_KEY_PROGRESS, JSON.stringify(updated));
        localStorage.setItem(STORAGE_KEY_LAST_SESSION, JSON.stringify({
          lastVisitedModuleId: normModId,
          lastVisitedLessonId: lessonId,
          lastLessonByModule: updatedLastByMod,
          lastVisitedAt: nowIso
        }));
      } catch (e) {
        console.error(e);
      }
      return updated;
    });

    saveLastPosition(normModId, lessonId, currentTab);
  };

  const handleUpdateLastPosition = (moduleId: string, lessonId: string) => {
    const normModId = normalizeModuleId(moduleId);
    const nowIso = new Date().toISOString();
    
    setProgress(prev => {
      const updatedLastByMod = {
        ...(prev.lastLessonByModule || {}),
        [normModId]: lessonId
      };

      const updated: UserProgress = {
        ...prev,
        lastVisitedModuleId: normModId,
        lastVisitedLessonId: lessonId,
        lastVisitedAt: nowIso,
        lastLessonByModule: updatedLastByMod
      };

      try {
        localStorage.setItem(STORAGE_KEY_PROGRESS, JSON.stringify(updated));
        localStorage.setItem(STORAGE_KEY_LAST_SESSION, JSON.stringify({
          lastVisitedModuleId: normModId,
          lastVisitedLessonId: lessonId,
          lastLessonByModule: updatedLastByMod,
          lastVisitedAt: nowIso
        }));
      } catch (e) {
        console.error(e);
      }
      return updated;
    });

    saveLastPosition(normModId, lessonId, currentTab);
  };

  const handleRecordQuizEvaluation = (lessonTitle: string, moduleId: string, lessonId: string, scorePct: number, passed: boolean) => {
    const newEval: EvaluationRecord = {
      id: `eval-quiz-${lessonId}-${Date.now()}`,
      type: 'lesson_quiz',
      title: `Quiz: ${lessonTitle}`,
      moduleId,
      lessonId,
      score: scorePct,
      passed,
      details: `${scorePct}% de aciertos en evaluación de lección`,
      date: new Date().toISOString()
    };
    setProgress(prev => ({
      ...prev,
      quizScores: { ...prev.quizScores, [lessonId]: scorePct },
      evaluationsHistory: [newEval, ...(prev.evaluationsHistory || [])].slice(0, 50)
    }));
    recordEvaluation(newEval);
  };

  const handleResumePosition = (moduleId: string, lessonId: string) => {
    setCurrentTab('academy');
    setProgress(prev => ({
      ...prev,
      lastVisitedModuleId: moduleId,
      lastVisitedLessonId: lessonId
    }));
  };

  const handleExamPassed = (score: number, name: string) => {
    const certCode = `CORR-${Math.floor(100000 + Math.random() * 900000)}-${new Date().getFullYear()}`;
    const newCert: CertificateInfo = {
      studentName: name.trim() || studentName.trim() || user?.displayName || 'Corredor Inmobiliario',
      date: new Date().toISOString(),
      score,
      code: certCode
    };

    const newEval: EvaluationRecord = {
      id: `eval-exam-${Date.now()}`,
      type: 'final_exam',
      title: 'Examen de Grado & Certificación Oficial',
      score,
      passed: score >= 80,
      details: `Código de Acreditación: #${certCode}`,
      date: new Date().toISOString()
    };

    setCertificate(newCert);
    setProgress(prev => ({ 
      ...prev, 
      examPassed: true,
      examScore: score,
      evaluationsHistory: [newEval, ...(prev.evaluationsHistory || [])].slice(0, 50)
    }));
    recordEvaluation(newEval);
    setIsCertModalOpen(true);
  };

  return (
    <div className="app-wrapper min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950 transition-colors duration-200">
      
      {/* Top Navbar */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        progress={progress}
        careerState={careerState}
        totalLessonsCount={totalLessonsCount}
        onOpenAiMentor={() => setIsAiMentorOpen(true)}
        onOpenGlossary={() => setIsGlossaryOpen(true)}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onForceSync={handleForceSync}
        isSyncingCloud={isManualSyncing}
      />

      {/* Synchronization Feedback Toast */}
      {syncToastMessage && (
        <div className="bg-indigo-950/95 border-b border-indigo-500/50 text-indigo-200 px-4 py-2.5 text-xs shadow-lg transition-all animate-in fade-in">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
            <span className="font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              {syncToastMessage}
            </span>
            <button 
              onClick={() => setSyncToastMessage(null)}
              className="text-slate-400 hover:text-white text-xs font-bold px-2 py-0.5 rounded cursor-pointer transition-colors"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}

      {/* Real-time Economic Ticker Bar (UF / UTM / Dólar) */}
      <EconomicTicker
        indicators={economicIndicators}
        onRefresh={loadIndicators}
        isLoading={isLoadingIndicators}
      />

      {/* Main View Area */}
      <main className="flex-1 pb-16">
        {currentTab === 'academy' && (
          <CourseAcademy
            completedLessons={progress.completedLessons}
            onToggleLessonComplete={handleToggleLessonComplete}
            onNavigateToTab={(tab) => setCurrentTab(tab)}
            onNavigateToFlashcards={(moduleId) => {
              setSelectedFlashcardModule(moduleId);
              setCurrentTab('flashcards');
            }}
            lastVisitedModuleId={progress.lastVisitedModuleId}
            lastVisitedLessonId={progress.lastVisitedLessonId}
            lastLessonByModule={progress.lastLessonByModule}
            onUpdateLastPosition={handleUpdateLastPosition}
            onRecordQuizEvaluation={handleRecordQuizEvaluation}
          />
        )}

        {currentTab === 'toctoc' && (
          <TocTocPropertyExplorer liveUfValue={economicIndicators.uf} />
        )}

        {currentTab === 'situaciones' && (
          <SituationsPlaybook
            onEarnXP={handleEarnXP}
            onOpenAiMentorWithContext={handleOpenAiMentorWithContext}
          />
        )}

        {currentTab === 'artifacts' && (
          <LearningArtifactsHub 
            onEarnXP={handleEarnXP} 
            liveUfValue={economicIndicators.uf}
          />
        )}

        {currentTab === 'whatsappagent' && (
          <WhatsAppBrokerAgent
            onEarnXP={handleEarnXP}
            liveUfValue={economicIndicators.uf}
          />
        )}

        {currentTab === 'pdfagent' && (
          <PdfManualAgent 
            manuals={manuals}
            onUpdateManuals={setManuals}
            onEarnXP={handleEarnXP} 
          />
        )}

        {currentTab === 'career' && (
          <CareerModeHub
            careerState={careerState}
            onSelectTab={(tab) => setCurrentTab(tab)}
            onClaimMissionReward={handleClaimMissionReward}
          />
        )}

        {currentTab === 'coldcalling' && (
          <ColdCallingGym onEarnXP={handleEarnXP} />
        )}

        {currentTab === 'showings' && (
          <ShowingsTrainer onEarnXP={handleEarnXP} />
        )}

        {currentTab === 'pitchdeck' && (
          <ListingPitchDeck onEarnXP={handleEarnXP} />
        )}

        {currentTab === 'mortgage' && (
          <MortgageClosingStudio
            onEarnXP={handleEarnXP}
            liveUfValue={economicIndicators.uf}
          />
        )}

        {currentTab === 'masterplan' && (
          <MasterPlanExplorer onEarnXP={handleEarnXP} />
        )}

        {currentTab === 'titleaudit' && (
          <TitleAuditLab onEarnXP={handleEarnXP} />
        )}

        {currentTab === 'contracts' && (
          <ContractsGenerator onEarnXP={handleEarnXP} />
        )}

        {currentTab === 'crmpipeline' && (
          <DealsPipelineCRM
            onEarnXP={handleEarnXP}
            liveUfValue={economicIndicators.uf}
          />
        )}

        {currentTab === 'rentalsmls' && (
          <RentalsAndMLSStudio onEarnXP={handleEarnXP} />
        )}

        {currentTab === 'taxhub' && (
          <RealEstateTaxHub
            onEarnXP={handleEarnXP}
            liveUfValue={economicIndicators.uf}
          />
        )}

        {currentTab === 'investment' && (
          <InvestmentAndFlippingStudio
            onEarnXP={handleEarnXP}
            liveUfValue={economicIndicators.uf}
          />
        )}

        {currentTab === 'urbancip' && (
          <UrbanCIPAndDevelopmentLab onEarnXP={handleEarnXP} />
        )}

        {currentTab === 'auctions' && (
          <JudicialAuctionsAndHereditaryStudio onEarnXP={handleEarnXP} />
        )}

        {currentTab === 'finaldegree' && (
          <FinalDegreeExam
            onEarnXP={handleEarnXP}
            studentName={studentName || user?.displayName || ''}
          />
        )}

        {currentTab === 'speedquiz' && (
          <div className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 pt-6">
            <SpeedQuizSimulator />
          </div>
        )}

        {currentTab === 'flashcards' && (
          <div className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 pt-6">
            <FlashcardsDeck
              initialModuleId={selectedFlashcardModule}
              onGoToAcademyModule={(moduleId) => {
                setCurrentTab('academy');
              }}
            />
          </div>
        )}

        {currentTab === 'roleplay' && (
          <ObjectionSimulator />
        )}

        {currentTab === 'legal' && (
          <LegalHub />
        )}

        {currentTab === 'marketing' && (
          <MarketingStudio liveUfValue={economicIndicators.uf} />
        )}

        {currentTab === 'calculators' && (
          <CalculatorsHub liveUfValue={economicIndicators.uf} />
        )}

        {currentTab === 'manual' && (
          <div className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 pt-6">
            <UserManualHub onNavigateToPdfAgent={() => setCurrentTab('pdfagent')} />
          </div>
        )}

        {currentTab === 'exam' && (
          <FinalExam
            onExamPassed={handleExamPassed}
            onOpenCertificate={() => setIsCertModalOpen(true)}
            hasCertificate={!!certificate}
            studentName={studentName}
            setStudentName={setStudentName}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-850 bg-slate-950/90 text-xs text-slate-400 py-8 px-4 sm:px-8 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Building2 className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-white block">Corretaje Pro Masterclass 2026</span>
              <span className="text-[11px] text-slate-400">Captación al 2% • Gestión Legal CBR • Base de Datos Firestore Activa</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            <button 
              onClick={toggleTheme}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/60 transition-colors"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span>Visual: Oscuro (Cambiar a Claro)</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-indigo-500" />
                  <span>Visual: Claro (Cambiar a Oscuro)</span>
                </>
              )}
            </button>
            <button 
              onClick={() => setCurrentTab('situaciones')}
              className="hover:text-amber-400 font-semibold transition-colors flex items-center gap-1 text-amber-300"
            >
              <span>📋 Situaciones & Pasos</span>
            </button>
            <button 
              onClick={() => setIsGlossaryOpen(true)}
              className="hover:text-amber-400 transition-colors"
            >
              Glosario Inmobiliario
            </button>
            <button 
              onClick={() => setIsAiMentorOpen(true)}
              className="hover:text-amber-400 transition-colors"
            >
              Consultar Mentor IA
            </button>
            <button 
              onClick={() => setCurrentTab('exam')}
              className="hover:text-amber-400 transition-colors"
            >
              Certificación Oficial
            </button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <CertificateModal
        isOpen={isCertModalOpen}
        onClose={() => setIsCertModalOpen(false)}
        certificate={certificate}
      />

      <AiMentorModal
        isOpen={isAiMentorOpen}
        onClose={() => {
          setIsAiMentorOpen(false);
          setMentorContext({});
        }}
        manuals={manuals}
        onUpdateManuals={setManuals}
        initialTopic={mentorContext.topic}
        initialQuestion={mentorContext.question}
      />

      <GlossaryModal
        isOpen={isGlossaryOpen}
        onClose={() => setIsGlossaryOpen(false)}
      />

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        completedLessonsCount={progress.completedLessons.length}
        totalLessonsCount={totalLessonsCount}
        progress={progress}
        careerState={careerState}
        certificate={certificate}
        onResumePosition={handleResumePosition}
        onImportProgress={handleImportSyncPayload}
      />

    </div>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;


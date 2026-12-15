import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  User, 
  onAuthStateChanged, 
  signInWithPopup, 
  signInAnonymously, 
  signOut as fbSignOut,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile
} from 'firebase/auth';
import { 
  auth, 
  googleProvider, 
  db, 
  doc, 
  setDoc, 
  getDoc, 
  onSnapshot,
  serverTimestamp,
  handleFirestoreError,
  OperationType
} from '../lib/firebase';
import { UserProgress, CertificateInfo, EvaluationRecord, TabType } from '../types';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isCloudSynced: boolean;
  signInWithGoogle: () => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (email: string, password: string, displayName?: string) => Promise<void>;
  signInGuest: () => Promise<void>;
  logout: () => Promise<void>;
  syncProgressToCloud: (progress: UserProgress, certificate: CertificateInfo | null) => Promise<void>;
  fetchCloudProgress: () => Promise<{ progress: UserProgress | null; certificate: CertificateInfo | null }>;
  subscribeToCloudProgress: (callback: (data: { progress: UserProgress; certificate: CertificateInfo | null }) => void) => () => void;
  saveLastPosition: (moduleId: string, lessonId: string, tab?: TabType) => Promise<void>;
  recordEvaluation: (evaluation: EvaluationRecord) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isCloudSynced, setIsCloudSynced] = useState<boolean>(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setLoading(false);

      if (currentUser) {
        // Update user profile in Firestore
        try {
          const userRef = doc(db, 'users', currentUser.uid);
          await setDoc(userRef, {
            id: currentUser.uid,
            email: currentUser.email || 'anonimo@corretajepro.cl',
            displayName: currentUser.displayName || (currentUser.isAnonymous ? 'Estudiante Invitado' : 'Estudiante'),
            photoURL: currentUser.photoURL || '',
            role: 'student',
            lastLoginAt: serverTimestamp()
          }, { merge: true });
        } catch (err) {
          console.warn('Firestore user profile sync warning:', err);
        }
      }
    });

    return () => unsubscribe();
  }, []);

  const signInWithGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error('Error signing in with Google:', error);
      throw error;
    }
  };

  const signInWithEmail = async (email: string, password: string) => {
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (error) {
      console.error('Error signing in with email:', error);
      throw error;
    }
  };

  const signUpWithEmail = async (email: string, password: string, displayName?: string) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email.trim(), password);
      if (displayName && userCredential.user) {
        await updateProfile(userCredential.user, {
          displayName: displayName.trim()
        });
      }
    } catch (error) {
      console.error('Error signing up with email:', error);
      throw error;
    }
  };

  const signInGuest = async () => {
    try {
      await signInAnonymously(auth);
    } catch (error) {
      console.error('Error signing in anonymously:', error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await fbSignOut(auth);
      setIsCloudSynced(false);
    } catch (error) {
      console.error('Error logging out:', error);
      throw error;
    }
  };

  const syncProgressToCloud = async (progress: UserProgress, certificate: CertificateInfo | null) => {
    if (!auth.currentUser) return;
    const path = `user_progress/${auth.currentUser.uid}`;
    try {
      const progressRef = doc(db, 'user_progress', auth.currentUser.uid);
      await setDoc(progressRef, {
        userId: auth.currentUser.uid,
        completedLessons: progress.completedLessons || [],
        lastVisitedModuleId: progress.lastVisitedModuleId || null,
        lastVisitedLessonId: progress.lastVisitedLessonId || null,
        lastVisitedTab: progress.lastVisitedTab || 'academy',
        lastVisitedAt: progress.lastVisitedAt || new Date().toISOString(),
        lastLessonByModule: progress.lastLessonByModule || {},
        quizScores: progress.quizScores || {},
        simulationScores: progress.simulationScores || {},
        evaluationsHistory: progress.evaluationsHistory || [],
        examPassed: !!progress.examPassed,
        examScore: progress.examScore ?? null,
        certificate: certificate || null,
        updatedAt: serverTimestamp()
      }, { merge: true });
      setIsCloudSynced(true);
    } catch (error) {
      console.warn('Error syncing progress to Firestore:', error);
    }
  };

  const fetchCloudProgress = async (): Promise<{ progress: UserProgress | null; certificate: CertificateInfo | null }> => {
    if (!auth.currentUser) return { progress: null, certificate: null };
    const path = `user_progress/${auth.currentUser.uid}`;
    try {
      const progressRef = doc(db, 'user_progress', auth.currentUser.uid);
      const snapshot = await getDoc(progressRef);
      if (snapshot.exists()) {
        const data = snapshot.data();
        
        // Recover both nested lastLessonByModule AND any legacy dot-keyed "lastLessonByModule.modulo-X" fields
        const recoveredLastLessonByModule: Record<string, string> = { ...(data.lastLessonByModule || {}) };
        Object.keys(data).forEach(key => {
          if (key.startsWith('lastLessonByModule.')) {
            const modId = key.replace('lastLessonByModule.', '');
            if (data[key] && typeof data[key] === 'string') {
              recoveredLastLessonByModule[modId] = data[key];
            }
          }
        });

        return {
          progress: {
            completedLessons: data.completedLessons || [],
            lastVisitedModuleId: data.lastVisitedModuleId || undefined,
            lastVisitedLessonId: data.lastVisitedLessonId || undefined,
            lastVisitedTab: data.lastVisitedTab || undefined,
            lastVisitedAt: data.lastVisitedAt || undefined,
            lastLessonByModule: recoveredLastLessonByModule,
            quizScores: data.quizScores || {},
            simulationScores: data.simulationScores || {},
            evaluationsHistory: data.evaluationsHistory || [],
            examScore: data.examScore ?? null,
            examPassed: !!data.examPassed
          },
          certificate: data.certificate || null
        };
      }
    } catch (error) {
      console.warn('Error fetching progress from Firestore:', error);
    }
    return { progress: null, certificate: null };
  };

  const subscribeToCloudProgress = (callback: (data: { progress: UserProgress; certificate: CertificateInfo | null }) => void) => {
    if (!auth.currentUser) return () => {};
    try {
      const progressRef = doc(db, 'user_progress', auth.currentUser.uid);
      const unsubscribe = onSnapshot(progressRef, (snapshot) => {
        if (snapshot.metadata.hasPendingWrites) {
          return;
        }
        if (snapshot.exists()) {
          const data = snapshot.data();
          const recoveredLastLessonByModule: Record<string, string> = { ...(data.lastLessonByModule || {}) };
          Object.keys(data).forEach(key => {
            if (key.startsWith('lastLessonByModule.')) {
              const modId = key.replace('lastLessonByModule.', '');
              if (data[key] && typeof data[key] === 'string') {
                recoveredLastLessonByModule[modId] = data[key];
              }
            }
          });

          callback({
            progress: {
              completedLessons: data.completedLessons || [],
              lastVisitedModuleId: data.lastVisitedModuleId || undefined,
              lastVisitedLessonId: data.lastVisitedLessonId || undefined,
              lastVisitedTab: data.lastVisitedTab || undefined,
              lastVisitedAt: data.lastVisitedAt || undefined,
              lastLessonByModule: recoveredLastLessonByModule,
              quizScores: data.quizScores || {},
              simulationScores: data.simulationScores || {},
              evaluationsHistory: data.evaluationsHistory || [],
              examScore: data.examScore ?? null,
              examPassed: !!data.examPassed
            },
            certificate: data.certificate || null
          });
          setIsCloudSynced(true);
        }
      }, (err) => {
        console.warn('Realtime subscription error on user_progress:', err);
      });

      return unsubscribe;
    } catch (e) {
      console.warn('Error setting up snapshot on user_progress:', e);
      return () => {};
    }
  };

  const saveLastPosition = async (moduleId: string, lessonId: string, tab: TabType = 'academy') => {
    if (!auth.currentUser) return;
    try {
      const progressRef = doc(db, 'user_progress', auth.currentUser.uid);
      await setDoc(progressRef, {
        userId: auth.currentUser.uid,
        lastVisitedModuleId: moduleId,
        lastVisitedLessonId: lessonId,
        lastVisitedTab: tab,
        lastVisitedAt: new Date().toISOString(),
        lastLessonByModule: {
          [moduleId]: lessonId
        },
        updatedAt: serverTimestamp()
      }, { merge: true });
      setIsCloudSynced(true);
    } catch (error) {
      console.warn('Could not save last position to Firestore:', error);
    }
  };

  const recordEvaluation = async (evaluation: EvaluationRecord) => {
    if (!auth.currentUser) return;
    const path = `user_progress/${auth.currentUser.uid}`;
    try {
      const progressRef = doc(db, 'user_progress', auth.currentUser.uid);
      const snapshot = await getDoc(progressRef);
      const currentHistory: EvaluationRecord[] = snapshot.exists() ? (snapshot.data().evaluationsHistory || []) : [];
      const updatedHistory = [evaluation, ...currentHistory].slice(0, 50); // Keep last 50 evaluations

      await setDoc(progressRef, {
        userId: auth.currentUser.uid,
        evaluationsHistory: updatedHistory,
        updatedAt: serverTimestamp()
      }, { merge: true });
    } catch (error) {
      console.warn('Could not record evaluation to Firestore:', error);
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      isCloudSynced,
      signInWithGoogle,
      signInWithEmail,
      signUpWithEmail,
      signInGuest,
      logout,
      syncProgressToCloud,
      fetchCloudProgress,
      subscribeToCloudProgress,
      saveLastPosition,
      recordEvaluation
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

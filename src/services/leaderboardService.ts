import { 
  db, 
  auth, 
  collection, 
  doc, 
  setDoc, 
  onSnapshot, 
  query, 
  orderBy, 
  limit, 
  serverTimestamp 
} from '../lib/firebase';
import { SpeedQuizLeaderboardEntry } from '../types';

const LEADERBOARD_COLLECTION = 'leaderboard';
const LOCAL_LEADERBOARD_KEY = 'corretaje_local_leaderboard';

// Default initial high scores for Chilean Corretaje
export const DEFAULT_LEADERBOARD: SpeedQuizLeaderboardEntry[] = [
  {
    id: 'seed-1',
    userId: 'bot-1',
    userName: 'Gonzalo Mardones (CChC)',
    userPhoto: null,
    score: 10,
    totalCards: 10,
    scorePercentage: 100,
    bestStreak: 10,
    mode: 'timetrial',
    timeSpentSeconds: 42,
    badgeTitle: '🏆 Máster del Código Civil',
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString()
  },
  {
    id: 'seed-2',
    userId: 'bot-2',
    userName: 'Camila Valenzuela C.',
    userPhoto: null,
    score: 10,
    totalCards: 10,
    scorePercentage: 100,
    bestStreak: 10,
    mode: 'timetrial',
    timeSpentSeconds: 56,
    badgeTitle: '⚡ Asesor Relámpago CBR',
    createdAt: new Date(Date.now() - 3600000 * 6).toISOString()
  },
  {
    id: 'seed-3',
    userId: 'bot-3',
    userName: 'Felipe Errázuriz B.',
    userPhoto: null,
    score: 9,
    totalCards: 10,
    scorePercentage: 90,
    bestStreak: 8,
    mode: 'timetrial',
    timeSpentSeconds: 61,
    badgeTitle: '🎯 Estratega Inmobiliario',
    createdAt: new Date(Date.now() - 3600000 * 14).toISOString()
  },
  {
    id: 'seed-4',
    userId: 'bot-4',
    userName: 'Javiera Morales Soler',
    userPhoto: null,
    score: 9,
    totalCards: 10,
    scorePercentage: 90,
    bestStreak: 7,
    mode: 'timetrial',
    timeSpentSeconds: 74,
    badgeTitle: '📐 Perito en Cabida & ROL',
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString()
  },
  {
    id: 'seed-5',
    userId: 'bot-5',
    userName: 'Matías Larraín Vial',
    userPhoto: null,
    score: 8,
    totalCards: 10,
    scorePercentage: 80,
    bestStreak: 6,
    mode: 'timetrial',
    timeSpentSeconds: 79,
    badgeTitle: '⚖️ Auditor Due Diligence',
    createdAt: new Date(Date.now() - 3600000 * 48).toISOString()
  }
];

export const LeaderboardService = {
  // Determine badge title
  computeBadge(scorePercentage: number, bestStreak: number): string {
    if (scorePercentage === 100 && bestStreak >= 10) return '🏆 Máster del Código Civil';
    if (scorePercentage >= 90) return '⚡ Asesor Relámpago CBR';
    if (scorePercentage >= 80) return '🎯 Estratega Inmobiliario';
    if (scorePercentage >= 70) return '⚖️ Auditor Due Diligence';
    return '🎓 Corredor en Formación';
  },

  // Save score entry
  async submitScore(entry: Omit<SpeedQuizLeaderboardEntry, 'id' | 'createdAt' | 'badgeTitle'> & { id?: string }): Promise<string> {
    const user = auth.currentUser;
    const now = new Date().toISOString();
    const entryId = entry.id || `score_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const badgeTitle = this.computeBadge(entry.scorePercentage, entry.bestStreak);

    const fullEntry: SpeedQuizLeaderboardEntry = {
      ...entry,
      id: entryId,
      userId: user ? user.uid : 'guest',
      userName: entry.userName || (user?.displayName ? user.displayName : 'Estudiante Anónimo'),
      userPhoto: user?.photoURL || null,
      badgeTitle,
      createdAt: now
    };

    // Save in LocalStorage
    try {
      const local = JSON.parse(localStorage.getItem(LOCAL_LEADERBOARD_KEY) || '[]');
      const filtered = local.filter((e: SpeedQuizLeaderboardEntry) => e.id !== entryId);
      const updated = [fullEntry, ...filtered].sort((a, b) => b.score - a.score || a.timeSpentSeconds - b.timeSpentSeconds);
      localStorage.setItem(LOCAL_LEADERBOARD_KEY, JSON.stringify(updated.slice(0, 50)));
    } catch (e) {
      console.warn('LocalStorage leaderboard error:', e);
    }

    // Save in Firestore if logged in
    if (user) {
      try {
        const entryRef = doc(db, LEADERBOARD_COLLECTION, entryId);
        await setDoc(entryRef, {
          ...fullEntry,
          createdAt: serverTimestamp()
        }, { merge: true });
      } catch (err) {
        console.error('Firestore save leaderboard error:', err);
      }
    }

    return entryId;
  },

  // Get local entries
  getLocalLeaderboard(): SpeedQuizLeaderboardEntry[] {
    try {
      const saved = localStorage.getItem(LOCAL_LEADERBOARD_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.length > 0) return parsed;
      }
      return DEFAULT_LEADERBOARD;
    } catch {
      return DEFAULT_LEADERBOARD;
    }
  },

  // Subscribe to real-time high scores
  subscribeLeaderboard(onUpdate: (entries: SpeedQuizLeaderboardEntry[]) => void): () => void {
    const localEntries = this.getLocalLeaderboard();
    onUpdate(localEntries);

    try {
      const q = query(
        collection(db, LEADERBOARD_COLLECTION),
        orderBy('score', 'desc'),
        limit(20)
      );

      const unsubscribe = onSnapshot(q, (snapshot) => {
        if (!snapshot.empty) {
          const cloudEntries: SpeedQuizLeaderboardEntry[] = [];
          snapshot.forEach((docSnap) => {
            const data = docSnap.data();
            cloudEntries.push({
              id: docSnap.id,
              userId: data.userId || 'unknown',
              userName: data.userName || 'Corredor',
              userPhoto: data.userPhoto || null,
              score: Number(data.score) || 0,
              totalCards: Number(data.totalCards) || 10,
              scorePercentage: Number(data.scorePercentage) || 0,
              bestStreak: Number(data.bestStreak) || 0,
              mode: data.mode || 'timetrial',
              timeSpentSeconds: Number(data.timeSpentSeconds) || 60,
              badgeTitle: data.badgeTitle || 'Corredor Pro',
              createdAt: data.createdAt?.toDate ? data.createdAt.toDate().toISOString() : new Date().toISOString()
            });
          });

          // Merge cloud with defaults/local
          const mergedMap = new Map<string, SpeedQuizLeaderboardEntry>();
          DEFAULT_LEADERBOARD.forEach(e => mergedMap.set(e.id, e));
          cloudEntries.forEach(e => mergedMap.set(e.id, e));

          const sorted = Array.from(mergedMap.values()).sort((a, b) => {
            if (b.score !== a.score) return b.score - a.score;
            return a.timeSpentSeconds - b.timeSpentSeconds;
          }).slice(0, 15);

          onUpdate(sorted);
        }
      }, (error) => {
        console.warn('Firestore leaderboard subscription note:', error);
      });

      return unsubscribe;
    } catch (e) {
      console.warn('Leaderboard subscription error:', e);
      return () => {};
    }
  }
};

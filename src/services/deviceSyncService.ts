import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { UserProgress, CareerState, CertificateInfo } from '../types';

export interface DeviceSyncPayload {
  code: string;
  progress: UserProgress;
  careerState?: CareerState | null;
  certificate?: CertificateInfo | null;
  createdAt: string;
  deviceInfo?: string;
}

/**
 * Generates an instant 6-character multi-device sync PIN (e.g. 748291 or CORR-482)
 * and uploads the current progress to Firestore sync_codes.
 */
export async function createDeviceSyncCode(
  progress: UserProgress,
  careerState?: CareerState | null,
  certificate?: CertificateInfo | null
): Promise<string> {
  // Generate a 6-digit PIN that is easy to type on another computer
  const randomNum = Math.floor(100000 + Math.random() * 900000);
  const syncCode = `CORR-${randomNum}`;

  const payload = {
    code: syncCode,
    progress: {
      ...progress,
      lastVisitedAt: progress.lastVisitedAt || new Date().toISOString()
    },
    careerState: careerState || null,
    certificate: certificate || null,
    createdAt: new Date().toISOString(),
    serverTime: serverTimestamp()
  };

  const syncDocRef = doc(db, 'sync_codes', syncCode);
  await setDoc(syncDocRef, payload);

  return syncCode;
}

/**
 * Reads a sync code from Firestore and returns the progress payload to import
 */
export async function redeemDeviceSyncCode(code: string): Promise<{
  progress: UserProgress;
  careerState: CareerState | null;
  certificate: CertificateInfo | null;
} | null> {
  const cleanCode = code.trim().toUpperCase();
  // Support both "123456" and "CORR-123456"
  const formattedCode = cleanCode.startsWith('CORR-') ? cleanCode : `CORR-${cleanCode}`;

  try {
    const syncDocRef = doc(db, 'sync_codes', formattedCode);
    const snapshot = await getDoc(syncDocRef);

    if (snapshot.exists()) {
      const data = snapshot.data();
      return {
        progress: data.progress,
        careerState: data.careerState || null,
        certificate: data.certificate || null
      };
    }
  } catch (error) {
    console.error('Error redeeming sync code from Firestore:', error);
    throw error;
  }

  return null;
}

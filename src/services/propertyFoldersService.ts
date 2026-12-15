import { 
  db, 
  auth, 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  onSnapshot, 
  query, 
  where,
  deleteDoc,
  serverTimestamp 
} from '../lib/firebase';
import { PropertyFolder, SavedLegalDocument } from '../types';

// Collection references
const FOLDERS_COLLECTION = 'property_folders';
const DOCUMENTS_COLLECTION = 'saved_documents';

// Local storage backup keys
const LOCAL_FOLDERS_KEY = 'corretaje_local_property_folders';
const LOCAL_DOCS_KEY = 'corretaje_local_saved_docs';

export const PropertyFoldersService = {
  // Save or update property folder
  async saveFolder(folder: Omit<PropertyFolder, 'id' | 'userId' | 'createdAt' | 'updatedAt'> & { id?: string }): Promise<string> {
    const user = auth.currentUser;
    const now = new Date().toISOString();
    const folderId = folder.id || `prop_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    
    const folderData: PropertyFolder = {
      ...folder,
      id: folderId,
      userId: user ? user.uid : 'guest',
      createdAt: now,
      updatedAt: now
    };

    // Save in LocalStorage always for fast offline access
    try {
      const local = JSON.parse(localStorage.getItem(LOCAL_FOLDERS_KEY) || '[]');
      const filtered = local.filter((f: PropertyFolder) => f.id !== folderId);
      localStorage.setItem(LOCAL_FOLDERS_KEY, JSON.stringify([folderData, ...filtered]));
    } catch (e) {
      console.warn('LocalStorage error:', e);
    }

    // If authenticated, sync to Firestore
    if (user) {
      try {
        const folderRef = doc(db, FOLDERS_COLLECTION, folderId);
        await setDoc(folderRef, {
          ...folderData,
          updatedAt: serverTimestamp()
        }, { merge: true });
      } catch (err) {
        console.error('Firestore save error:', err);
      }
    }

    return folderId;
  },

  // Delete folder
  async deleteFolder(folderId: string): Promise<void> {
    const user = auth.currentUser;
    
    // Remove from LocalStorage
    try {
      const local = JSON.parse(localStorage.getItem(LOCAL_FOLDERS_KEY) || '[]');
      const filtered = local.filter((f: PropertyFolder) => f.id !== folderId);
      localStorage.setItem(LOCAL_FOLDERS_KEY, JSON.stringify(filtered));
    } catch (e) {
      console.warn('LocalStorage delete error:', e);
    }

    // Remove from Firestore
    if (user) {
      try {
        const folderRef = doc(db, FOLDERS_COLLECTION, folderId);
        await deleteDoc(folderRef);
      } catch (err) {
        console.error('Firestore delete error:', err);
      }
    }
  },

  // Get local initial folders
  getLocalFolders(): PropertyFolder[] {
    try {
      return JSON.parse(localStorage.getItem(LOCAL_FOLDERS_KEY) || '[]');
    } catch {
      return [];
    }
  },

  // Subscribe to real-time folders (from Firestore if logged in, otherwise local)
  subscribeFolders(onUpdate: (folders: PropertyFolder[]) => void): () => void {
    const user = auth.currentUser;
    
    // Provide local immediate state
    const localFolders = this.getLocalFolders();
    onUpdate(localFolders);

    if (!user) {
      return () => {};
    }

    try {
      const q = query(
        collection(db, FOLDERS_COLLECTION),
        where('userId', '==', user.uid)
      );

      const unsubscribe = onSnapshot(q, (snapshot) => {
        const cloudFolders: PropertyFolder[] = [];
        snapshot.forEach((docSnap) => {
          cloudFolders.push(docSnap.data() as PropertyFolder);
        });

        // Merge with local
        const mergedMap = new Map<string, PropertyFolder>();
        localFolders.forEach(f => mergedMap.set(f.id, f));
        cloudFolders.forEach(f => mergedMap.set(f.id, f));
        
        const merged = Array.from(mergedMap.values()).sort(
          (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
        );
        
        // Update local backup
        localStorage.setItem(LOCAL_FOLDERS_KEY, JSON.stringify(merged));
        onUpdate(merged);
      }, (error) => {
        console.warn('Firestore subscription error:', error);
      });

      return unsubscribe;
    } catch (e) {
      console.warn('Error subscribing to folders:', e);
      return () => {};
    }
  }
};

export const SavedDocumentsService = {
  // Save or update document
  async saveDocument(docData: Omit<SavedLegalDocument, 'id' | 'userId' | 'createdAt' | 'updatedAt'> & { id?: string }): Promise<string> {
    const user = auth.currentUser;
    const now = new Date().toISOString();
    const docId = docData.id || `doc_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

    const savedItem: SavedLegalDocument = {
      ...docData,
      id: docId,
      userId: user ? user.uid : 'guest',
      createdAt: now,
      updatedAt: now
    };

    // Save in LocalStorage
    try {
      const local = JSON.parse(localStorage.getItem(LOCAL_DOCS_KEY) || '[]');
      const filtered = local.filter((d: SavedLegalDocument) => d.id !== docId);
      localStorage.setItem(LOCAL_DOCS_KEY, JSON.stringify([savedItem, ...filtered]));
    } catch (e) {
      console.warn('LocalStorage error:', e);
    }

    // If authenticated, sync to Firestore
    if (user) {
      try {
        const docRef = doc(db, DOCUMENTS_COLLECTION, docId);
        await setDoc(docRef, {
          ...savedItem,
          updatedAt: serverTimestamp()
        }, { merge: true });
      } catch (err) {
        console.error('Firestore save document error:', err);
      }
    }

    return docId;
  },

  // Delete document
  async deleteDocument(docId: string): Promise<void> {
    const user = auth.currentUser;

    try {
      const local = JSON.parse(localStorage.getItem(LOCAL_DOCS_KEY) || '[]');
      const filtered = local.filter((d: SavedLegalDocument) => d.id !== docId);
      localStorage.setItem(LOCAL_DOCS_KEY, JSON.stringify(filtered));
    } catch (e) {
      console.warn('LocalStorage delete doc error:', e);
    }

    if (user) {
      try {
        const docRef = doc(db, DOCUMENTS_COLLECTION, docId);
        await deleteDoc(docRef);
      } catch (err) {
        console.error('Firestore delete doc error:', err);
      }
    }
  },

  // Get local initial documents
  getLocalDocuments(): SavedLegalDocument[] {
    try {
      return JSON.parse(localStorage.getItem(LOCAL_DOCS_KEY) || '[]');
    } catch {
      return [];
    }
  },

  // Subscribe to real-time documents
  subscribeDocuments(onUpdate: (docs: SavedLegalDocument[]) => void): () => void {
    const user = auth.currentUser;
    const localDocs = this.getLocalDocuments();
    onUpdate(localDocs);

    if (!user) {
      return () => {};
    }

    try {
      const q = query(
        collection(db, DOCUMENTS_COLLECTION),
        where('userId', '==', user.uid)
      );

      const unsubscribe = onSnapshot(q, (snapshot) => {
        const cloudDocs: SavedLegalDocument[] = [];
        snapshot.forEach((docSnap) => {
          cloudDocs.push(docSnap.data() as SavedLegalDocument);
        });

        const mergedMap = new Map<string, SavedLegalDocument>();
        localDocs.forEach(d => mergedMap.set(d.id, d));
        cloudDocs.forEach(d => mergedMap.set(d.id, d));

        const merged = Array.from(mergedMap.values()).sort(
          (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
        );

        localStorage.setItem(LOCAL_DOCS_KEY, JSON.stringify(merged));
        onUpdate(merged);
      }, (error) => {
        console.warn('Firestore docs subscription error:', error);
      });

      return unsubscribe;
    } catch (e) {
      console.warn('Error subscribing to documents:', e);
      return () => {};
    }
  }
};

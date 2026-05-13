'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { signInAnonymously, onAuthStateChanged, User } from 'firebase/auth';
import {
  doc, onSnapshot, setDoc, collection,
  addDoc, updateDoc, deleteDoc
} from 'firebase/firestore';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { auth, db, storage, APP_ID } from '@/lib/firebase';
import { DEFAULT_CONTENT, SiteContent, Project, Service } from '@/lib/defaultContent';

interface AppContextValue {
  lang: 'ka' | 'en' | 'ru';
  setLang: (l: 'ka' | 'en' | 'ru') => void;
  user: User | null;
  content: SiteContent;
  setContent: (c: SiteContent) => void;
  services: Service[];
  projects: Project[];
  loading: boolean;
  uploading: boolean;
  uploadProgress: number;
  isAdminAuthenticated: boolean;
  setIsAdminAuthenticated: (v: boolean) => void;
  saveGeneralContent: () => Promise<void>;
  updateProject: (id: string, data: Record<string, unknown>) => Promise<void>;
  addProject: () => Promise<string>;
  deleteProject: (id: string) => Promise<void>;
  updateService: (id: string, data: Record<string, unknown>) => Promise<void>;
  addService: () => Promise<string>;
  deleteService: (id: string) => Promise<void>;
  handleFileUploadToStorage: (e: React.ChangeEvent<HTMLInputElement>, callback: (url: string) => void) => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<'ka' | 'en' | 'ru'>('ka');
  const [user, setUser] = useState<User | null>(null);
  const [content, setContent] = useState<SiteContent>(DEFAULT_CONTENT as SiteContent);
  const [services, setServices] = useState<Service[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);

  useEffect(() => {
    signInAnonymously(auth).catch(console.error);
    const unsub = onAuthStateChanged(auth, u => setUser(u));
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!user) return;

    const contentRef = doc(db, 'artifacts', APP_ID, 'public', 'data', 'site', 'content');
    const unsubContent = onSnapshot(contentRef, snap => {
      if (snap.exists()) {
        const data = snap.data();
        setContent({
          hero: { ...DEFAULT_CONTENT.hero, ...data.hero },
          about: { ...DEFAULT_CONTENT.about, ...data.about },
          whyUs: { ...DEFAULT_CONTENT.whyUs, ...data.whyUs },
          contact: { ...DEFAULT_CONTENT.contact, ...data.contact }
        } as SiteContent);
      } else {
        setDoc(contentRef, DEFAULT_CONTENT);
      }
    }, console.error);

    const servicesCol = collection(db, 'artifacts', APP_ID, 'public', 'data', 'services');
    const unsubServices = onSnapshot(servicesCol, snap => {
      setServices(snap.docs.map(d => ({ id: d.id, ...d.data() } as Service)));
    }, console.error);

    const projectsCol = collection(db, 'artifacts', APP_ID, 'public', 'data', 'projects');
    const unsubProjects = onSnapshot(projectsCol, snap => {
      setProjects(snap.docs.map(d => ({ id: d.id, ...d.data() } as Project)));
      setLoading(false);
    }, console.error);

    return () => { unsubContent(); unsubServices(); unsubProjects(); };
  }, [user]);

  const uploadFileToStorage = (file: File, path: string): Promise<string> => {
    setUploading(true);
    setUploadProgress(0);
    return new Promise((resolve, reject) => {
      const storageRef = ref(storage, path);
      const task = uploadBytesResumable(storageRef, file);
      task.on('state_changed',
        snap => setUploadProgress((snap.bytesTransferred / snap.totalBytes) * 100),
        err => { setUploading(false); setUploadProgress(0); alert('Upload failed: ' + err.message); reject(err); },
        async () => {
          const url = await getDownloadURL(task.snapshot.ref);
          setUploading(false);
          setUploadProgress(0);
          resolve(url);
        }
      );
    });
  };

  const handleFileUploadToStorage = async (
    e: React.ChangeEvent<HTMLInputElement>,
    callback: (url: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 100 * 1024 * 1024) { alert('ფაილი ძალიან დიდია (მაქს. 100MB)'); return; }
    try {
      const path = `${APP_ID}/uploads/${Date.now()}_${file.name}`;
      const url = await uploadFileToStorage(file, path);
      callback(url);
    } catch {}
    e.target.value = '';
  };

  const saveGeneralContent = async () => {
    try {
      const contentRef = doc(db, 'artifacts', APP_ID, 'public', 'data', 'site', 'content');
      await setDoc(contentRef, content);
      alert('მონაცემები წარმატებით განახლდა!');
    } catch (e: unknown) {
      alert('შეცდომა: ' + (e as Error).message);
    }
  };

  const updateProject = async (id: string, data: Record<string, unknown>) => {
    await updateDoc(doc(db, 'artifacts', APP_ID, 'public', 'data', 'projects', id), data);
  };

  const addProject = async (): Promise<string> => {
    const newP = {
      name: { ka: "ახალი პროექტი", en: "New Project", ru: "Новый проект" },
      category: { ka: "კატეგორია", en: "Category", ru: "Категория" },
      location: { ka: "თბილისი", en: "Tbilisi", ru: "Тბილиси" },
      mainImage: "https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=800",
      details: { ka: "აღწერა...", en: "Description...", ru: "Описание..." },
      gallery: []
    };
    const res = await addDoc(collection(db, 'artifacts', APP_ID, 'public', 'data', 'projects'), newP);
    return res.id;
  };

  const deleteProject = async (id: string) => {
    await deleteDoc(doc(db, 'artifacts', APP_ID, 'public', 'data', 'projects', id));
  };

  const updateService = async (id: string, data: Record<string, unknown>) => {
    await updateDoc(doc(db, 'artifacts', APP_ID, 'public', 'data', 'services', id), data);
  };

  const addService = async (): Promise<string> => {
    const newS = {
      icon: 'home',
      name: { ka: "ახალი სერვისი", en: "New Service", ru: "Новая услуга" },
      desc: { ka: "აღწერა...", en: "Description...", ru: "Описание..." }
    };
    const res = await addDoc(collection(db, 'artifacts', APP_ID, 'public', 'data', 'services'), newS);
    return res.id;
  };

  const deleteService = async (id: string) => {
    await deleteDoc(doc(db, 'artifacts', APP_ID, 'public', 'data', 'services', id));
  };

  return (
    <AppContext.Provider value={{
      lang, setLang, user, content, setContent, services, projects, loading,
      uploading, uploadProgress, isAdminAuthenticated, setIsAdminAuthenticated,
      saveGeneralContent, updateProject, addProject, deleteProject,
      updateService, addService, deleteService, handleFileUploadToStorage
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be inside AppProvider');
  return ctx;
}

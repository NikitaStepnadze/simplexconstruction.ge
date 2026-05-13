import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyBTvN6Zj2O1y9R9AFPHrbQVDSTAacHHOec",
  authDomain: "lukamanager-98019.firebaseapp.com",
  projectId: "lukamanager-98019",
  storageBucket: "lukamanager-98019.firebasestorage.app",
  messagingSenderId: "411139904073",
  appId: "1:411139904073:web:6a3ee09c922d9ce731e598"
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const APP_ID = 'simplex-construction-pro-final';

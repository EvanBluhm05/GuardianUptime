// /uptime-monitor-frontend/src/firebaseConfig.js
// No changes needed here.

import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getFunctions } from 'firebase/functions';

const firebaseConfig = {
  apiKey: "AIzaSyA08k0-Y2stgvQPZNiEdQUYB6PnqzmWvNM",
  authDomain: "guardianuptime.firebaseapp.com",
  projectId: "guardianuptime",
  storageBucket: "guardianuptime.firebasestorage.app",
  messagingSenderId: "814323264971",
  appId: "1:814323264971:web:a8771cd76298b24dd5da4e",
  measurementId: "G-PW2NDK3MJC"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const functions = getFunctions(app);

export const googleProvider = new GoogleAuthProvider();
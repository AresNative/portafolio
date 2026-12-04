// src/lib/firebase.ts
import { initializeApp, getApps } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_APP_FB_APIKEY,
  authDomain: import.meta.env.VITE_APP_FB_AUTHDOMAIN,
  projectId: import.meta.env.VITE_APP_FB_PROJECTID,
  storageBucket: import.meta.env.VITE_APP_FB_STORAGEBUCKET,
  messagingSenderId: import.meta.env.VITE_APP_FB_MESSAGINGSENDERID,
  appId: import.meta.env.VITE_APP_FB_APPID,
  measurementId: import.meta.env.VITE_APP_FB_MEASUREMENTID,
};

// Evita inicializar dos veces (HMR de Vite + StrictMode)
const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();

// Analytics solo si el navegador lo soporta (evita warnings en SSR/entornos raros)
isSupported().then((ok:any) => {
  if (ok) getAnalytics(app);
});

import { initializeApp, getApps } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_APP_FB_APIKEY,
  authDomain: import.meta.env.VITE_APP_FB_AUTHDOMAIN,
  projectId: import.meta.env.VITE_APP_FB_PROJECTID,
  storageBucket: import.meta.env.VITE_APP_FB_STORAGEBUCKET,
  messagingSenderId: import.meta.env.VITE_APP_FB_MESSAGINGSENDERID,
  appId: import.meta.env.VITE_APP_FB_APPID,
  measurementId: import.meta.env.VITE_APP_FB_MEASUREMENTID,
};

const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();

// Solo intentar cargar Analytics si el measurementId existe y no estamos bloqueados
if (firebaseConfig.measurementId) {
  import("firebase/analytics")
    .then(({ getAnalytics, isSupported }) => {
      isSupported().then((ok) => {
        if (ok) getAnalytics(app);
      });
    })
    .catch(() => {
      // Ignorar bloqueos de AdBlockers silenciosamente
    });
}

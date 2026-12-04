import { useEffect, useState } from "react";
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from "firebase/auth";
// Ajustado a la ruta real: ../services/firebase
import { auth, googleProvider } from "../services/firebase";

const ADMIN_EMAIL: string = import.meta.env.VITE_APP_ADMIN_EMAIL ?? "";

if (!ADMIN_EMAIL && import.meta.env.DEV) {
  console.warn(
    "[useAdminAuth] VITE_APP_ADMIN_EMAIL no está definido en .env — nadie podrá publicar.",
  );
}

interface AdminAuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
  isAdmin: boolean;
  login: () => Promise<void>;
  logout: () => Promise<void>;
}

export function useAdminAuth(): AdminAuthState {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (u) => {
      if (u && u.email !== ADMIN_EMAIL) {
        await signOut(auth);
        setError("Este panel solo está disponible para el administrador.");
        setUser(null);
      } else {
        setUser(u);
        setError(null);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const login = async (): Promise<void> => {
    try {
      setError(null);
      const result = await signInWithPopup(auth, googleProvider);
      if (result.user.email !== ADMIN_EMAIL) {
        await signOut(auth);
        setError("Acceso denegado. Solo el administrador puede publicar.");
      }
    } catch {
      setError("No se pudo iniciar sesión con Google.");
    }
  };

  const logout = (): Promise<void> => signOut(auth);

  return {
    user,
    loading,
    error,
    isAdmin: !!user && user.email === ADMIN_EMAIL,
    login,
    logout,
  };
}

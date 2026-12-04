import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { onAuthStateChanged, signInWithPopup, signOut, User } from "firebase/auth";
import { auth, googleProvider } from "../services/firebase";

const ADMIN_EMAIL = import.meta.env.VITE_APP_ADMIN_EMAIL ?? "";

interface AuthContextType {
    user: User | null;
    isAdmin: boolean;
    loading: boolean;
    error: string | null;
    login: () => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        // onAuthStateChanged se dispara en TODAS las pestañas abiertas
        const unsubscribe = onAuthStateChanged(auth, async (u) => {
            if (u && u.email !== ADMIN_EMAIL) {
                await signOut(auth);
                setError("Acceso restringido al administrador.");
                setUser(null);
            } else {
                setUser(u);
                setError(null);
            }
            setLoading(false);
        });
        return unsubscribe;
    }, []);

    const login = async () => {
        try {
            setError(null);
            const res = await signInWithPopup(auth, googleProvider);
            if (res.user.email !== ADMIN_EMAIL) {
                await signOut(auth);
                setError("Esta cuenta no tiene permisos de administrador.");
            }
        } catch {
            setError("Error al iniciar sesión con Google.");
        }
    };

    const logout = () => signOut(auth);

    return (
        <AuthContext.Provider value={{ user, isAdmin: user?.email === ADMIN_EMAIL, loading, error, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error("useAuth debe usarse dentro de AuthProvider");
    return context;
};
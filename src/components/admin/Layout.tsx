import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { FileText, Code2, ArrowLeft } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useEffect } from "react";

export default function AdminLayout() {
    const { isAdmin, loading } = useAuth();
    const navigate = useNavigate();

    // Protección de ruta
    useEffect(() => {
        if (!loading && !isAdmin) {
            navigate("/");
        }
    }, [isAdmin, loading, navigate]);

    if (loading || !isAdmin) {
        return <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center text-gray-900 dark:text-white">Verificando credenciales...</div>;
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col md:flex-row">
            {/* Sidebar de Administración */}
            <aside className="w-full md:w-64 bg-white dark:bg-gray-900 border-b md:border-b-0 md:border-r border-gray-200 dark:border-gray-800 flex flex-col">

                <nav className="flex-1 p-4 space-y-2">
                    <NavLink
                        to="/admin/blog"
                        className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${isActive ? 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 font-medium' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'}`}
                    >
                        <FileText className="w-5 h-5" /> Artículos del Blog
                    </NavLink>
                    <NavLink
                        to="/admin/code"
                        className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${isActive ? 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 font-medium' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'}`}
                    >
                        <Code2 className="w-5 h-5" /> Proyectos
                    </NavLink>
                </nav>

                <div className="p-4 border-t border-gray-200 dark:border-gray-800">
                    <button onClick={() => navigate("/")} className="flex items-center gap-3 px-4 py-3 w-full text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800">
                        <ArrowLeft className="w-5 h-5" /> Volver al Portafolio
                    </button>
                </div>
            </aside>

            {/* Contenido Dinámico */}
            <main className="flex-1 p-4 md:p-8 overflow-y-auto">
                <Outlet />
            </main>
        </div>
    );
}
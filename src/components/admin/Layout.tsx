import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { FileText, Code2, ArrowLeft, LogOut } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useEffect } from "react";

export default function AdminLayout() {
    const { isAdmin, loading, logout } = useAuth();
    const navigate = useNavigate();

    // Protección de ruta
    useEffect(() => {
        if (!loading && !isAdmin) {
            navigate("/");
        }
    }, [isAdmin, loading, navigate]);

    if (loading || !isAdmin) {
        return <div className="min-h-screen bg-gray-950 flex items-center justify-center text-white">Verificando credenciales...</div>;
    }

    return (
        <div className="min-h-screen bg-gray-950 flex flex-col md:flex-row">
            {/* Sidebar de Administración */}
            <aside className="w-full md:w-64 bg-gray-900 border-r border-gray-800 flex flex-col">

                <nav className="flex-1 p-4 space-y-2">
                    <NavLink
                        to="/admin/blog"
                        className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${isActive ? 'bg-cyan-500/10 text-cyan-400 font-medium' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}
                    >
                        <FileText className="w-5 h-5" /> Artículos del Blog
                    </NavLink>
                    <NavLink
                        to="/admin/code"
                        className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${isActive ? 'bg-cyan-500/10 text-cyan-400 font-medium' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}
                    >
                        <Code2 className="w-5 h-5" /> Proyectos
                    </NavLink>
                </nav>

                <div className="p-4 border-t border-gray-800">
                    <button onClick={() => navigate("/")} className="flex items-center gap-3 px-4 py-3 w-full text-gray-400 hover:text-white transition-colors rounded-xl hover:bg-gray-800">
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
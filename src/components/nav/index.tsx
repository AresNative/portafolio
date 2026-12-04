import { Menu, X, Home, Briefcase, GraduationCap, Code, BookOpen, LogIn, LogOut, LayoutDashboard } from 'lucide-react';
import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
// Ajusta la ruta de importación si tu SwitchToggle está en otra carpeta
import { SwitchToggle } from './hooks/switch-togle';

function Nav() {
    const [isOpen, setIsOpen] = useState(false);
    const { isAdmin, login, logout, loading } = useAuth();
    const location = useLocation();

    const isBlogPage = location.pathname.startsWith('/blog');

    const navItems = [
        { path: '/', label: 'Inicio', icon: <Home className="w-5 h-5" /> },
        { path: '/experience', label: 'Experiencia', icon: <Briefcase className="w-5 h-5" /> },
        { path: '/educacion', label: 'Educación', icon: <GraduationCap className="w-5 h-5" /> },
        { path: '/code', label: 'Proyectos', icon: <Code className="w-5 h-5" /> },
        { path: '/blog', label: 'Blog', icon: <BookOpen className="w-5 h-5" /> },
    ];

    const AuthIcon = () => {
        if (loading) return <div className="w-9 h-9 animate-pulse bg-gray-200 dark:bg-gray-700 rounded-full" />;

        // Solo ocultar si estamos en el blog Y NO estamos logueados
        if (isBlogPage && !isAdmin) return null;

        return (
            <div className="flex items-center gap-1">
                {isAdmin ? (
                    <>
                        <div className="relative group flex items-center justify-center">
                            <NavLink to="/admin/blog" className="p-2 rounded-lg text-cyan-600 dark:text-cyan-400 hover:bg-cyan-50 dark:hover:bg-cyan-900/20 transition-colors">
                                <LayoutDashboard className="w-5 h-5" />
                            </NavLink>
                            <span className="absolute top-full mt-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50">
                                Panel Admin
                            </span>
                        </div>
                        <div className="relative group flex items-center justify-center">
                            <button onClick={logout} className="p-2 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                                <LogOut className="w-5 h-5" />
                            </button>
                            <span className="absolute top-full mt-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50">
                                Cerrar Sesión
                            </span>
                        </div>
                    </>
                ) : (
                    <div className="relative group flex items-center justify-center">
                        <button onClick={login} className="p-2 rounded-lg text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors">
                            <LogIn className="w-5 h-5" />
                        </button>
                        <span className="absolute top-full mt-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50">
                            Iniciar Sesión
                        </span>
                    </div>
                )}
            </div>
        );
    };

    return (
        <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">

                    {/* Logo */}
                    <div className="flex-shrink-0">
                        <NavLink to="/" className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center">
                                <Code className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-xl font-bold text-gray-900 dark:text-white">
                                Eusebio<span className="text-blue-600">Dev</span>
                            </span>
                        </NavLink>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-1">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={({ isActive }) => `flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'}`}
                            >
                                {item.icon} {item.label}
                            </NavLink>
                        ))}

                        {/* Contenedor de Acciones (Tema + Auth) */}
                        <div className="flex items-center gap-3 ml-4 pl-4 border-l border-gray-200 dark:border-gray-700">
                            <SwitchToggle />
                            <AuthIcon />
                        </div>
                    </div>

                    {/* Mobile Actions & Menu Button */}
                    <div className="md:hidden flex items-center gap-2">
                        <SwitchToggle />
                        <AuthIcon />
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            aria-label="Abrir menú"
                            className="p-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                        >
                            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation Menu */}
                {isOpen && (
                    <div className="md:hidden pb-4">
                        <div className="px-2 pt-2 pb-3 space-y-1">
                            {navItems.map((item) => (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    onClick={() => setIsOpen(false)}
                                    className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-lg text-base font-medium ${isActive ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'}`}
                                >
                                    {item.icon} {item.label}
                                </NavLink>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}

export default Nav;
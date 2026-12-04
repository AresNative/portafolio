import { useEffect, useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { Link } from "react-router-dom";
import { ExternalLink, Github, Code2, AlertCircle } from "lucide-react";
import { db } from "../../services/firebase";
import { type Project, isTimestamp } from "./types";

export default function CodePortfolio() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let cancelled = false;
        (async () => {
            try {
                // Filtro público obligatorio
                const q = query(collection(db, "projects"), where("published", "==", true));
                const snap = await getDocs(q);

                const all = snap.docs
                    .map((d) => ({ id: d.id, ...d.data() }) as Project)
                    .sort((a, b) => {
                        const ta = isTimestamp(a.createdAt) ? a.createdAt.toMillis() : 0;
                        const tb = isTimestamp(b.createdAt) ? b.createdAt.toMillis() : 0;
                        return tb - ta;
                    });

                if (!cancelled) setProjects(all);
            } catch (e) {
                if (!cancelled) setError(e instanceof Error ? e.message : "Error al cargar proyectos");
            } finally {
                if (!cancelled) setLoading(false);
            }
        })();
        return () => { cancelled = true; };
    }, []);

    if (loading) return <div className="min-h-screen bg-white dark:bg-gray-900 flex items-center justify-center text-gray-900 dark:text-white">Cargando proyectos...</div>;

    return (
        <main className="min-h-screen bg-gradient-to-br from-gray-50 dark:from-gray-900 to-gray-100 dark:to-black py-16 px-4">
            <div className="max-w-6xl mx-auto">
                <header className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                        Mis <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 dark:from-cyan-400 to-purple-600 dark:to-purple-400">Proyectos</span>
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
                        Una selección de aplicaciones web y móviles que he construido.
                    </p>
                </header>

                {error && (
                    <div className="mb-8 p-4 bg-red-500/10 border border-red-500/30 rounded-xl flex items-center gap-3 text-red-700 dark:text-red-300">
                        <AlertCircle className="w-5 h-5" /> {error}
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project) => (
                        <article key={project.id} className="bg-white shadow-sm dark:shadow-none dark:bg-gray-800/50 rounded-2xl border border-gray-200 dark:border-white/10 overflow-hidden hover:border-cyan-400/30 transition-all flex flex-col">
                            {project.imageUrl && (
                                <div className="h-48 overflow-hidden bg-gray-100 dark:bg-gray-900/50">
                                    <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover" />
                                </div>
                            )}
                            <div className="p-6 flex-1 flex flex-col">
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{project.title}</h3>
                                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3 flex-1">{project.description}</p>

                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.technologies.map(t => (
                                        <span key={t} className="px-2 py-1 bg-gray-900/5 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded text-xs text-cyan-700 dark:text-cyan-300">
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex items-center gap-4 pt-4 border-t border-gray-200 dark:border-white/10 mt-auto">
                                    {project.repoUrl && (
                                        <a href={project.repoUrl} target="_blank" rel="noreferrer" className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white flex items-center gap-2 text-sm">
                                            <Github className="w-4 h-4" /> Código
                                        </a>
                                    )}
                                    {project.liveUrl && (
                                        <a href={project.liveUrl} target="_blank" rel="noreferrer" className="text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 flex items-center gap-2 text-sm font-medium">
                                            <ExternalLink className="w-4 h-4" /> Ver Demo
                                        </a>
                                    )}
                                    <Link to={`/code/${project.slug}`} className="ml-auto text-gray-500 hover:text-gray-900 dark:hover:text-white">
                                        <Code2 className="w-5 h-5" />
                                    </Link>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </main>
    );
}
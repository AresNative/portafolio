import { useEffect, useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { Calendar, User, Clock, Search, BookOpen, AlertCircle } from "lucide-react";
import { Link } from "react-router-dom";
// Ajustado a rutas reales
import { db } from "../../services/firebase";
import { type BlogPost, toDateString, isTimestamp } from "./types";

export default function Blog() {
    const [posts, setPosts] = useState<BlogPost[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [search, setSearch] = useState<string>("");
    const [category, setCategory] = useState<string>("all");

    useEffect(() => {
        let cancelled = false;
        (async () => {
            try {
                // ⚠️ ESTE WHERE ES OBLIGATORIO PARA QUE FIRESTORE NO DE PERMISSION-DENIED
                const q = query(
                    collection(db, "posts"),
                    where("published", "==", true),
                );
                const snap = await getDocs(q);

                const all = snap.docs
                    .map((d) => ({ id: d.id, ...d.data() }) as BlogPost)
                    .sort((a, b) => {
                        const ta = isTimestamp(a.createdAt) ? a.createdAt.toMillis() : 0;
                        const tb = isTimestamp(b.createdAt) ? b.createdAt.toMillis() : 0;
                        return tb - ta;
                    });

                if (!cancelled) {
                    setPosts(all);
                    setError(null);
                }
            } catch (e) {
                console.error("[Blog] Error cargando posts:", e);
                if (!cancelled) {
                    const msg = e instanceof Error ? e.message : String(e);
                    setError(msg);
                }
            } finally {
                if (!cancelled) setLoading(false);
            }
        })();
        return () => {
            cancelled = true;
        };
    }, []);

    const categories: string[] = Array.from(
        new Set<string>(["all", ...posts.map((p) => p.category)]),
    );

    const filtered: BlogPost[] = posts.filter((p) => {
        const okCat = category === "all" || p.category === category;
        const q = search.toLowerCase();
        const okSearch =
            p.title.toLowerCase().includes(q) ||
            p.excerpt.toLowerCase().includes(q) ||
            p.tags.some((t) => t.toLowerCase().includes(q));
        return okCat && okSearch;
    });

    return (
        <main className="min-h-screen bg-gradient-to-br from-gray-50 dark:from-gray-900 to-gray-100 dark:to-black py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <header className="text-center mb-12">
                    <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                        Blog{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 dark:from-cyan-400 to-purple-600 dark:to-purple-400">
                            Personal
                        </span>
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400 text-lg max-w-3xl mx-auto">
                        Experiencias, aprendizajes y reflexiones sobre desarrollo web y tecnología.
                    </p>
                </header>

                {error && (
                    <div className="mb-6 flex items-start gap-3 p-4 bg-red-500/10 border border-red-500/30 rounded-xl">
                        <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                        <div>
                            <p className="text-red-700 dark:text-red-300 font-medium">Error cargando posts</p>
                            <p className="text-red-800/80 dark:text-red-200/80 text-sm font-mono mt-1 break-all">
                                {error}
                            </p>
                        </div>
                    </div>
                )}

                <div className="mb-8 flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Buscar artículos..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 bg-white shadow-sm dark:shadow-none dark:bg-gray-800/50 border border-gray-200 dark:border-white/10 rounded-xl text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        />
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {categories.map((c) => (
                            <button
                                key={c}
                                onClick={() => setCategory(c)}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition ${category === c
                                    ? "bg-gradient-to-r from-cyan-500 to-purple-500 text-white"
                                    : "bg-white shadow-sm dark:shadow-none dark:bg-gray-800/50 border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700/50"
                                    }`}
                            >
                                {c === "all" ? "Todos" : c}
                            </button>
                        ))}
                    </div>
                </div>

                {loading ? (
                    <p className="text-center text-gray-600 dark:text-gray-400 py-20">Cargando artículos...</p>
                ) : filtered.length === 0 ? (
                    <div className="text-center py-20">
                        <BookOpen className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                        <p className="text-gray-600 dark:text-gray-400">
                            {posts.length === 0
                                ? "No hay artículos publicados todavía."
                                : "Ningún artículo coincide con tu búsqueda."}
                        </p>
                        {posts.length === 0 && (
                            <div className="mt-4 space-y-2">
                                <p className="text-gray-500 text-sm">
                                    Si ya creaste posts, verifica que estén marcados como
                                    "Publicado" en el panel.
                                </p>
                                <Link
                                    to="/admin"
                                    className="inline-block px-4 py-2 bg-cyan-500 text-white rounded-lg text-sm"
                                >
                                    Ir al panel de administración
                                </Link>
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filtered.map((post) => (
                            <article
                                key={post.id}
                                className="group bg-white dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-200 dark:border-white/10 hover:border-cyan-400/30 hover:shadow-2xl transition-all"
                            >
                                {post.coverImageUrl && (
                                    <div className="relative h-48 overflow-hidden">
                                        <img
                                            src={post.coverImageUrl}
                                            alt={post.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                        />
                                        <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-medium bg-cyan-500 text-white">
                                            {post.category}
                                        </span>
                                    </div>
                                )}
                                <div className="p-6">
                                    <div className="flex flex-wrap items-center gap-3 text-xs text-gray-600 dark:text-gray-400 mb-3">
                                        <span className="flex items-center gap-1">
                                            <User className="w-3.5 h-3.5" /> {post.authorName}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Calendar className="w-3.5 h-3.5" />
                                            {toDateString(post.createdAt)}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Clock className="w-3.5 h-3.5" /> {post.readTimeMin} min
                                        </span>
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">
                                        {post.title}
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3">
                                        {post.excerpt}
                                    </p>
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {post.tags.map((t) => (
                                            <span
                                                key={t}
                                                className="px-2 py-0.5 bg-gray-900/5 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-full text-xs text-gray-700 dark:text-gray-300"
                                            >
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                    <Link
                                        to={`/blog/${post.slug}`}
                                        className="text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 font-medium text-sm"
                                    >
                                        Leer más →
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
}
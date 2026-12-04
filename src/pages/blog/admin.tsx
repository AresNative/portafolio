// src/pages/AdminBlog.tsx
import { useEffect, useState } from "react";
import MDEditor from "@uiw/react-md-editor";
import {
    collection,
    addDoc,
    updateDoc,
    deleteDoc,
    doc,
    serverTimestamp,
    onSnapshot,
    orderBy,
    query,
} from "firebase/firestore";
import { LogOut, Save, Trash2, Edit, Eye, EyeOff } from "lucide-react";
import { db } from "../../services/firebase";
import { useAdminAuth } from "../../hooks/useAdminAuth";
import { type BlogPost, type BlogPostInput } from "./types";

const EMPTY: BlogPostInput = {
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    category: "frontend",
    tags: [],
    coverImageUrl: "",
    published: false,
    authorEmail: "juanerpgr@gmail.com",
    authorName: "Juan José",
    readTimeMin: 1,
};

export default function AdminBlog() {
    const { user, loading, error, login, logout, isAdmin } = useAdminAuth();
    const [posts, setPosts] = useState<BlogPost[]>([]);
    const [draft, setDraft] = useState<BlogPostInput>(EMPTY);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [saving, setSaving] = useState<boolean>(false);

    useEffect(() => {
        if (!isAdmin) return;
        const q = query(collection(db, "posts"), orderBy("createdAt", "desc"));
        return onSnapshot(q, (snap:any) => {
            setPosts(
                snap.docs.map((d:any) => ({ id: d.id, ...d.data() }) as BlogPost),
            );
        });
    }, [isAdmin]);

    if (loading) {
        return <p className="text-white text-center py-20">Comprobando sesión...</p>;
    }

    if (!isAdmin) {
        return (
            <main className="min-h-screen bg-gradient-to-br from-gray-900 to-black flex items-center justify-center p-4">
                <div className="bg-gray-800/50 backdrop-blur-sm rounded-3xl p-8 border border-white/10 max-w-md w-full text-center">
                    <h1 className="text-2xl font-bold text-white mb-2">
                        Panel de Administración
                    </h1>
                    <p className="text-gray-400 mb-6">
                        Inicia sesión con tu cuenta de Google autorizada.
                    </p>
                    {error && <p className="text-red-400 text-sm mb-4">{error}</p>}
                    <button
                        onClick={login}
                        className="w-full px-6 py-3 bg-white text-gray-900 font-semibold rounded-xl hover:bg-gray-100 transition flex items-center justify-center gap-3"
                    >
                        <GoogleIcon />
                        Continuar con Google
                    </button>
                </div>
            </main>
        );
    }

    const reset = (): void => {
        setDraft(EMPTY);
        setEditingId(null);
    };

    const handleSave = async (): Promise<void> => {
        if (!draft.title.trim() || !draft.content.trim()) {
            alert("Título y contenido son obligatorios.");
            return;
        }
        setSaving(true);

        const slug: string =
            draft.slug.trim() ||
            draft.title
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/^-|-$/g, "");

        const readTimeMin: number = Math.max(
            1,
            Math.ceil(draft.content.split(/\s+/).length / 200),
        );

        const payload = {
            ...draft,
            slug,
            readTimeMin,
            updatedAt: serverTimestamp(),
        };

        try {
            if (editingId) {
                await updateDoc(doc(db, "posts", editingId), payload);
            } else {
                await addDoc(collection(db, "posts"), {
                    ...payload,
                    createdAt: serverTimestamp(),
                });
            }
            reset();
        } catch (e) {
            console.error(e);
            alert("Error al guardar. Revisa las reglas de Firestore.");
        } finally {
            setSaving(false);
        }
    };

    const handleEdit = (p: BlogPost): void => {
        setEditingId(p.id);
        setDraft({
            title: p.title,
            slug: p.slug,
            excerpt: p.excerpt,
            content: p.content,
            category: p.category,
            tags: p.tags,
            coverImageUrl: p.coverImageUrl,
            published: p.published,
            authorEmail: p.authorEmail,
            authorName: p.authorName,
            readTimeMin: p.readTimeMin,
        });
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleDelete = async (id: string): Promise<void> => {
        if (!confirm("¿Eliminar este artículo?")) return;
        await deleteDoc(doc(db, "posts", id));
    };

    return (
        <main className="min-h-screen bg-gradient-to-br from-gray-900 to-black py-8">
            <div className="max-w-6xl mx-auto px-4">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-white">Panel de Blog</h1>
                        <p className="text-sm text-gray-400">{user?.email}</p>
                    </div>
                    <button
                        onClick={logout}
                        className="flex items-center gap-2 text-red-400 hover:text-red-300"
                    >
                        <LogOut className="w-4 h-4" /> Salir
                    </button>
                </div>

                <div className="grid lg:grid-cols-2 gap-6">
                    <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-white/10 space-y-4">
                        <h2 className="text-lg font-semibold text-white">
                            {editingId ? "Editar artículo" : "Nuevo artículo"}
                        </h2>

                        <input
                            placeholder="Título"
                            value={draft.title}
                            onChange={(e) =>
                                setDraft((d:any) => ({ ...d, title: e.target.value }))
                            }
                            className="w-full px-4 py-2 bg-gray-900/50 border border-white/10 rounded-lg text-white"
                        />
                        <input
                            placeholder="Slug (opcional, se genera del título)"
                            value={draft.slug}
                            onChange={(e) =>
                                setDraft((d:any) => ({ ...d, slug: e.target.value }))
                            }
                            className="w-full px-4 py-2 bg-gray-900/50 border border-white/10 rounded-lg text-white text-sm"
                        />
                        <textarea
                            placeholder="Resumen (excerpt)"
                            value={draft.excerpt}
                            onChange={(e) =>
                                setDraft((d:any) => ({ ...d, excerpt: e.target.value }))
                            }
                            rows={2}
                            className="w-full px-4 py-2 bg-gray-900/50 border border-white/10 rounded-lg text-white text-sm"
                        />
                        <div className="grid grid-cols-2 gap-3">
                            <input
                                placeholder="Categoría"
                                value={draft.category}
                                onChange={(e) =>
                                    setDraft((d:any) => ({ ...d, category: e.target.value }))
                                }
                                className="px-4 py-2 bg-gray-900/50 border border-white/10 rounded-lg text-white text-sm"
                            />
                            <input
                                placeholder="Tags (separados por coma)"
                                value={draft.tags.join(", ")}
                                onChange={(e) =>
                                    setDraft((d:any) => ({
                                        ...d,
                                        tags: e.target.value
                                            .split(",")
                                            .map((t) => t.trim())
                                            .filter(Boolean),
                                    }))
                                }
                                className="px-4 py-2 bg-gray-900/50 border border-white/10 rounded-lg text-white text-sm"
                            />
                        </div>
                        <input
                            placeholder="URL de imagen de portada"
                            value={draft.coverImageUrl}
                            onChange={(e) =>
                                setDraft((d:any) => ({ ...d, coverImageUrl: e.target.value }))
                            }
                            className="w-full px-4 py-2 bg-gray-900/50 border border-white/10 rounded-lg text-white text-sm"
                        />

                        <div data-color-mode="dark">
                            <MDEditor
                                value={draft.content}
                                onChange={(v) =>
                                    setDraft((d:any) => ({ ...d, content: v ?? "" }))
                                }
                                height={400}
                            />
                        </div>

                        <div className="flex items-center justify-between pt-2">
                            <label className="flex items-center gap-2 text-sm text-gray-300">
                                <input
                                    type="checkbox"
                                    checked={draft.published}
                                    onChange={(e) =>
                                        setDraft((d:any) => ({
                                            ...d,
                                            published: e.target.checked,
                                        }))
                                    }
                                />
                                Publicado
                            </label>
                            <div className="flex gap-2">
                                {editingId && (
                                    <button
                                        onClick={reset}
                                        className="px-4 py-2 text-gray-400 hover:text-white text-sm"
                                    >
                                        Cancelar
                                    </button>
                                )}
                                <button
                                    onClick={handleSave}
                                    disabled={saving}
                                    className="px-5 py-2 bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-semibold rounded-lg flex items-center gap-2 disabled:opacity-50"
                                >
                                    <Save className="w-4 h-4" />
                                    {saving
                                        ? "Guardando..."
                                        : editingId
                                            ? "Actualizar"
                                            : "Publicar"}
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                        <h2 className="text-lg font-semibold text-white mb-4">
                            Artículos ({posts.length})
                        </h2>
                        <ul className="space-y-3 max-h-[70vh] overflow-y-auto pr-1">
                            {posts.length === 0 && (
                                <p className="text-gray-500 text-sm">
                                    Aún no hay artículos. Crea el primero.
                                </p>
                            )}
                            {posts.map((p) => (
                                <li
                                    key={p.id}
                                    className="flex items-start justify-between gap-3 p-3 bg-gray-900/40 rounded-xl border border-white/5"
                                >
                                    <div className="min-w-0">
                                        <p className="font-medium text-white truncate">
                                            {p.title}
                                        </p>
                                        <p className="text-xs text-gray-400 flex items-center gap-2 mt-1">
                                            {p.published ? (
                                                <span className="flex items-center gap-1 text-emerald-400">
                                                    <Eye className="w-3 h-3" /> Publicado
                                                </span>
                                            ) : (
                                                <span className="flex items-center gap-1 text-yellow-400">
                                                    <EyeOff className="w-3 h-3" /> Borrador
                                                </span>
                                            )}
                                            · {p.category}
                                        </p>
                                    </div>
                                    <div className="flex gap-1 flex-shrink-0">
                                        <button
                                            onClick={() => handleEdit(p)}
                                            className="p-2 text-cyan-400 hover:bg-cyan-500/10 rounded-lg"
                                            aria-label="Editar"
                                        >
                                            <Edit className="w-4 h-4" />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(p.id)}
                                            className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg"
                                            aria-label="Eliminar"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </main>
    );
}

function GoogleIcon() {
    return (
        <svg className="w-5 h-5" viewBox="0 0 48 48" aria-hidden="true">
            <path
                fill="#FFC107"
                d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.3-.4-3.5z"
            />
            <path
                fill="#FF3D00"
                d="M6.3 14.7l6.6 4.8C14.7 15.1 18.9 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"
            />
            <path
                fill="#4CAF50"
                d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.3 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"
            />
            <path
                fill="#1976D2"
                d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.3-4.1 5.6l6.2 5.2C36.9 40.4 44 35 44 24c0-1.3-.1-2.3-.4-3.5z"
            />
        </svg>
    );
}
import { useEffect, useState } from "react";
import { collection, addDoc, updateDoc, deleteDoc, doc, serverTimestamp, onSnapshot, orderBy, query, writeBatch } from "firebase/firestore";
import MDEditor from "@uiw/react-md-editor";
import { Save, Trash2, Edit, Eye, EyeOff, Database, CheckCircle2 } from "lucide-react";
import { db } from "../../services/firebase";
import { useCurrentTheme } from "../../hooks/useCurrentTheme";
import { type Project, type ProjectInput } from "./types";

const EMPTY: ProjectInput = {
    title: "", slug: "", description: "", content: "", technologies: [], repoUrl: "", liveUrl: "", imageUrl: "", published: false,
};

const SEED_PROJECTS: ProjectInput[] = [
    {
        title: "Mercado Liz Ecosistema", slug: "mercado-liz", description: "Arquitectura y desarrollo del ecosistema digital interno.",
        content: "Implementación de sistemas para monitoreo en tiempo real de ventas.", technologies: ["React", ".NET 8", "SQL Server", "Ionic"], repoUrl: "", liveUrl: "https://mercadosliz.com", imageUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80", published: true,
    },
    {
        title: "Pick Up Liz App", slug: "pickup-liz", description: "App móvil de venta online desarrollada con Ionic + React.", content: "Publicada en Google Play.", technologies: ["Ionic", "React", "TypeScript"], repoUrl: "", liveUrl: "https://pick-up.mercadosliz.com/", imageUrl: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80", published: true,
    },
    {
        title: "DevClimbers Auctions", slug: "devclimbers-auctions", description: "Plataforma de subastas online en tiempo real.", content: "Interfaces UI reutilizables.", technologies: ["React", "TypeScript", "Next.js"], repoUrl: "", liveUrl: "https://www.ctauctions.com/", imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80", published: true,
    }
];

export default function AdminProjects() {
    const theme = useCurrentTheme();
    const [projects, setProjects] = useState<Project[]>([]);
    const [draft, setDraft] = useState<ProjectInput>(EMPTY);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [saving, setSaving] = useState(false);
    const [seeding, setSeeding] = useState(false);
    const [seedSuccess, setSeedSuccess] = useState(false);

    useEffect(() => {
        const q = query(collection(db, "projects"), orderBy("createdAt", "desc"));
        return onSnapshot(q, (snap) => setProjects(snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Project)));
    }, []);

    const handleSave = async () => {
        if (!draft.title.trim()) return alert("El título es obligatorio");
        setSaving(true);
        const slug = draft.slug.trim() || draft.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
        const payload = { ...draft, slug, updatedAt: serverTimestamp() };

        try {
            if (editingId) await updateDoc(doc(db, "projects", editingId), payload);
            else await addDoc(collection(db, "projects"), { ...payload, createdAt: serverTimestamp() });
            setDraft(EMPTY);
            setEditingId(null);
        } catch (e) {
            alert("Error al guardar");
        } finally {
            setSaving(false);
        }
    };

    const handleSeed = async () => {
        if (!confirm("¿Importar proyectos de ejemplo?")) return;
        setSeeding(true);
        try {
            const batch = writeBatch(db);
            SEED_PROJECTS.forEach((p) => {
                const newRef = doc(collection(db, "projects"));
                batch.set(newRef, { ...p, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
            });
            await batch.commit();
            setSeedSuccess(true);
        } catch (e) {
            alert("Error al importar");
        } finally {
            setSeeding(false);
        }
    };

    return (
        <div className="max-w-6xl mx-auto space-y-6">
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-white/10 flex items-center justify-between">
                <div>
                    <h3 className="text-gray-900 dark:text-white font-semibold flex items-center gap-2"><Database className="text-cyan-600 dark:text-cyan-400 w-5 h-5" /> Carga Rápida</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Importa los proyectos base de tu currículum.</p>
                </div>
                {seedSuccess ? (
                    <span className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 text-sm font-medium"><CheckCircle2 className="w-4 h-4" /> Importados</span>
                ) : (
                    <button onClick={handleSeed} disabled={seeding} className="px-4 py-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-900 dark:text-white text-sm rounded-lg border border-gray-300 dark:border-gray-700 transition">
                        {seeding ? "Cargando..." : "Cargar Demo"}
                    </button>
                )}
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
                {/* Formulario */}
                <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-white/10 space-y-4">
                    <h2 className="text-lg font-bold text-gray-900 dark:text-white">{editingId ? "Editar Proyecto" : "Nuevo Proyecto"}</h2>
                    <input placeholder="Título" value={draft.title} onChange={e => setDraft({ ...draft, title: e.target.value })} className="w-full bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white rounded-lg p-2 text-sm" />
                    <input placeholder="URL Imagen" value={draft.imageUrl} onChange={e => setDraft({ ...draft, imageUrl: e.target.value })} className="w-full bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white rounded-lg p-2 text-sm" />
                    <textarea placeholder="Descripción corta" value={draft.description} onChange={e => setDraft({ ...draft, description: e.target.value })} rows={2} className="w-full bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white rounded-lg p-2 text-sm" />

                    <div className="grid grid-cols-2 gap-2">
                        <input placeholder="URL Demo" value={draft.liveUrl} onChange={e => setDraft({ ...draft, liveUrl: e.target.value })} className="bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white rounded-lg p-2 text-sm" />
                        <input placeholder="URL Repo (GitHub)" value={draft.repoUrl} onChange={e => setDraft({ ...draft, repoUrl: e.target.value })} className="bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white rounded-lg p-2 text-sm" />
                    </div>

                    <input placeholder="Tecnologías (separadas por coma)" value={draft.technologies.join(", ")} onChange={e => setDraft({ ...draft, technologies: e.target.value.split(",").map(t => t.trim()).filter(Boolean) })} className="w-full bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white rounded-lg p-2 text-sm" />

                    <div data-color-mode={theme}>
                        <MDEditor value={draft.content} onChange={v => setDraft({ ...draft, content: v || "" })} height={200} />
                    </div>

                    <div className="flex justify-between items-center pt-2">
                        <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer">
                            <input type="checkbox" checked={draft.published} onChange={e => setDraft({ ...draft, published: e.target.checked })} className="rounded bg-gray-100 dark:bg-gray-800 border-gray-300 dark:border-gray-700" /> Publicado
                        </label>
                        <button onClick={handleSave} disabled={saving} className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-medium rounded-lg flex items-center gap-2 transition">
                            <Save className="w-4 h-4" /> {saving ? "Guardando..." : "Guardar"}
                        </button>
                    </div>
                </div>

                {/* Lista */}
                <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-white/10">
                    <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Proyectos ({projects.length})</h2>
                    <ul className="space-y-3 max-h-[600px] overflow-y-auto">
                        {projects.map(p => (
                            <li key={p.id} className="flex justify-between items-center bg-gray-100 dark:bg-gray-800 p-3 rounded-xl border border-gray-300 dark:border-gray-700">
                                <div className="min-w-0">
                                    <p className="text-gray-900 dark:text-white text-sm font-medium truncate">{p.title}</p>
                                    <p className="text-xs text-gray-600 dark:text-gray-400 flex items-center gap-1 mt-1">
                                        {p.published ? <Eye className="w-3 h-3 text-emerald-600 dark:text-emerald-400" /> : <EyeOff className="w-3 h-3 text-yellow-600 dark:text-yellow-400" />} {p.technologies.slice(0, 2).join(", ")}
                                    </p>
                                </div>
                                <div className="flex gap-2 shrink-0">
                                    <button onClick={() => { setEditingId(p.id); setDraft(p); window.scrollTo(0, 0); }} className="p-2 text-cyan-600 dark:text-cyan-400 hover:bg-cyan-100 dark:hover:bg-cyan-900/30 rounded-lg"><Edit className="w-4 h-4" /></button>
                                    <button onClick={() => { if (confirm("¿Eliminar?")) deleteDoc(doc(db, "projects", p.id)) }} className="p-2 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}
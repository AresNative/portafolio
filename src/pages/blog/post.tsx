import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { collection, query, where, getDocs } from "firebase/firestore";
import ReactMarkdown from "react-markdown";
import { ArrowLeft } from "lucide-react";
import { db } from "../../services/firebase";
import { type BlogPost, toDateString } from "./types";

export default function BlogPostPage() {
    const { slug } = useParams<{ slug: string }>();
    const [post, setPost] = useState<BlogPost | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        if (!slug) {
            setLoading(false);
            return;
        }
        (async () => {
            try {
                const q = query(
                    collection(db, "posts"),
                    where("published", "==", true),
                    where("slug", "==", slug),
                );
                const snap = await getDocs(q);
                if (!snap.empty) {
                    const doc0 = snap.docs[0];
                    setPost({ id: doc0.id, ...doc0.data() } as BlogPost);
                }
            } catch (e) {
                console.error("[BlogPost] Error:", e);
            } finally {
                setLoading(false);
            }
        })();
    }, [slug]);

    if (loading) {
        return <p className="text-gray-900 dark:text-white text-center py-20">Cargando...</p>;
    }

    if (!post) {
        return (
            <div className="min-h-screen bg-white dark:bg-gray-900 flex flex-col items-center justify-center">
                <p className="text-gray-900 dark:text-white text-xl mb-4">Artículo no encontrado.</p>
                <Link to="/blog" className="text-cyan-600 dark:text-cyan-400 hover:underline">Volver al blog</Link>
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-white dark:bg-gray-900 py-12 px-4">
            <article className="max-w-3xl mx-auto prose dark:prose-invert prose-cyan">
                <Link to="/blog" className="inline-flex items-center gap-2 text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 text-sm no-underline mb-8">
                    <ArrowLeft className="w-4 h-4" /> Volver a los artículos
                </Link>

                <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">{post.title}</h1>

                <div className="flex items-center gap-4 text-gray-600 dark:text-gray-400 text-sm mb-8 pb-8 border-b border-gray-200 dark:border-white/10">
                    <span>Por {post.authorName}</span>
                    <span>•</span>
                    <span>{toDateString(post.createdAt)}</span>
                    <span>•</span>
                    <span>{post.readTimeMin} min de lectura</span>
                </div>

                <ReactMarkdown>{post.content}</ReactMarkdown>
            </article>
        </main>
    );
}
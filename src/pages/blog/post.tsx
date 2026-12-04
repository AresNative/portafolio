// src/pages/BlogPost.tsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { collection, query, where, getDocs } from "firebase/firestore";
import ReactMarkdown from "react-markdown";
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
                    where("slug", "==", slug),
                    where("published", "==", true),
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
        return <p className="text-white text-center py-20">Cargando...</p>;
    }

    if (!post) {
        return <p className="text-white text-center py-20">Artículo no encontrado.</p>;
    }

    return (
        <main className="min-h-screen bg-gray-900 py-12 px-4">
            <article className="max-w-3xl mx-auto prose prose-invert prose-cyan">
                <h1 className="text-4xl font-bold text-white">{post.title}</h1>
                <p className="text-gray-400 text-sm">
                    {post.authorName} · {toDateString(post.createdAt)} ·{" "}
                    {post.readTimeMin} min
                </p>
                <ReactMarkdown>{post.content}</ReactMarkdown>
            </article>
        </main>
    );
}
// src/types/blog.ts
import type { Timestamp, FieldValue } from "firebase/firestore";

/** Lectura: lo que devuelve Firestore */
export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  coverImageUrl: string;
  published: boolean;
  createdAt: Timestamp | FieldValue;
  updatedAt: Timestamp | FieldValue;
  authorEmail: string;
  authorName: string;
  readTimeMin: number;
}

/** Escritura: campos editables (sin id ni timestamps auto) */
export type BlogPostInput = Omit<BlogPost, "id" | "createdAt" | "updatedAt">;

/** Helper para formatear un Timestamp de Firestore de forma segura */
export function toDateString(
  value: Timestamp | FieldValue | undefined,
  locale = "es-ES",
): string {
  if (!value) return "—";
  // FieldValue (serverTimestamp pendiente) no tiene toDate
  if (typeof (value as Timestamp).toDate === "function") {
    return (value as Timestamp).toDate().toLocaleDateString(locale, {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }
  return "—";
}

/** Tipo guard para saber si ya se resolvió un serverTimestamp */
export function isTimestamp(
  v: Timestamp | FieldValue | undefined,
): v is Timestamp {
  return !!v && typeof (v as Timestamp).toDate === "function";
}

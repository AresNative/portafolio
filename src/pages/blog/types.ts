import type { Timestamp, FieldValue } from "firebase/firestore";

/** Documento leído desde Firestore */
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

/** Campos editables al crear/actualizar */
export type BlogPostInput = Omit<BlogPost, "id" | "createdAt" | "updatedAt">;

/** Guard: saber si un Timestamp ya se resolvió */
export function isTimestamp(
  v: Timestamp | FieldValue | undefined,
): v is Timestamp {
  return !!v && typeof (v as Timestamp).toDate === "function";
}

/** Formatear un Timestamp de Firestore de forma segura */
export function toDateString(
  value: Timestamp | FieldValue | undefined,
  locale = "es-ES",
): string {
  if (!isTimestamp(value)) return "—";
  return value.toDate().toLocaleDateString(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

import type { Timestamp, FieldValue } from "firebase/firestore";

export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  content: string; // Markdown para detalles
  technologies: string[];
  repoUrl: string;
  liveUrl: string;
  imageUrl: string;
  published: boolean;
  createdAt: Timestamp | FieldValue;
  updatedAt: Timestamp | FieldValue;
}

export type ProjectInput = Omit<Project, "id" | "createdAt" | "updatedAt">;

export function isTimestamp(
  v: Timestamp | FieldValue | undefined,
): v is Timestamp {
  return !!v && typeof (v as Timestamp).toDate === "function";
}

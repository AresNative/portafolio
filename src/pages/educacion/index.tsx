import { useState } from "react";
import {
    GraduationCap, BookOpen, Award, Calendar, CheckCircle,
    Clock, Code, Star, ChevronRight, ExternalLink, Trophy,
} from "lucide-react";
import { SvgPdf } from "../../assets/pdf";

// =====================================================================
// CONFIG — agrega aquí nuevas entradas cuando completes más formación
// =====================================================================
type EduStatus = "completed" | "in-progress";

interface EducationItem {
    institution: string;
    degree: string;
    subtitle: string;
    period: string;
    duration: string;
    status: EduStatus;
    description: string;
    skills: string[];
    highlights: string[];
    certificateUrl?: string;
}

const CV_PATH = "/cv-2026.html";

const EDUCATION: EducationItem[] = [
    {
        institution: "CECyTE B.C.",
        degree: "Carrera Técnica en Programación",
        subtitle: "Preparatoria Técnica — Ensenada",
        period: "2017 – 2020",
        duration: "3 años",
        status: "completed",
        description:
            "Formación técnica profesional con validez oficial. Bases sólidas en programación orientada a objetos, bases de datos relacionales y desarrollo web. Proyecto final en Java (checador con notificaciones SMS) que obtuvo 2° lugar en concurso estatal.",
        skills: ["Java (POO)", "SQL Server", "HTML/CSS", "JavaScript", "PHP", "Algoritmos"],
        highlights: ["Título técnico obtenido", "2° lugar en concurso estatal de programación"],
    },
    {
        institution: "SoloLearn",
        degree: "Certificación en PHP",
        subtitle: "Plataforma de educación online",
        period: "2020",
        duration: "2 meses",
        status: "completed",
        description:
            "Certificación en fundamentos de PHP y desarrollo back-end: sintaxis, POO, manejo de formularios y conexión con bases de datos.",
        certificateUrl: "https://www.sololearn.com/Certificate/CT-ODGW32UY/png",
        skills: ["PHP", "POO", "MySQL"],
        highlights: ["Certificado oficial con validación internacional"],
    },
];

// Estadísticas reales, calculadas
const COMPLETED = EDUCATION.filter((e) => e.status === "completed").length;
const UNIQUE_SKILLS = new Set(EDUCATION.flatMap((e) => e.skills)).size;

// ---------- Config de estado ----------
const STATUS_CONFIG: Record<EduStatus, { label: string; color: string; icon: JSX.Element }> = {
    completed: {
        label: "Completado",
        color: "bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border-emerald-400/30",
        icon: <CheckCircle className="w-3.5 h-3.5" />,
    },
    "in-progress": {
        label: "En progreso",
        color: "bg-cyan-500/20 text-cyan-700 dark:text-cyan-300 border-cyan-400/30",
        icon: <Clock className="w-3.5 h-3.5" />,
    },
};

// ---------- Card ----------
function EducationCard({ item }: { item: EducationItem }) {
    const [isExpanded, setIsExpanded] = useState(false);
    const [showAllSkills, setShowAllSkills] = useState(false);

    const visibleSkills = showAllSkills ? item.skills : item.skills.slice(0, 4);
    const hasMoreSkills = item.skills.length > 4;

    return (
        <article className="bg-white dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 dark:border-white/10 hover:border-cyan-400/30 hover:shadow-2xl transition-all duration-300">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                <div className="flex items-start gap-3 flex-1 min-w-0">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                        <GraduationCap className="w-5 h-5 text-white" />
                    </div>
                    <div className="min-w-0">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white truncate">
                            {item.institution}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{item.subtitle}</p>
                    </div>
                </div>

                <div className="flex flex-col items-start sm:items-end gap-1.5 flex-shrink-0">
                    <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${STATUS_CONFIG[item.status].color}`}
                    >
                        {STATUS_CONFIG[item.status].icon}
                        {STATUS_CONFIG[item.status].label}
                    </span>
                    <div className="flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-400">
                        <Calendar className="w-3.5 h-3.5" />
                        <span className="font-medium">{item.period}</span>
                    </div>
                </div>
            </div>

            {/* Degree */}
            <h4 className="text-base font-semibold text-cyan-700 dark:text-cyan-300 mb-3">{item.degree}</h4>

            {/* Description */}
            <p className={`text-gray-700 dark:text-gray-300 leading-relaxed mb-4 ${isExpanded ? "" : "line-clamp-2"}`}>
                {item.description}
            </p>

            {/* Duration */}
            <div className="flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-400 mb-4">
                <Clock className="w-3.5 h-3.5" />
                <span>Duración: {item.duration}</span>
            </div>

            {/* Skills + Highlights */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
                <div>
                    <h5 className="text-xs font-semibold text-cyan-700 dark:text-cyan-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                        <Code className="w-3.5 h-3.5" />
                        Habilidades
                    </h5>
                    <div className="flex flex-wrap gap-1.5">
                        {visibleSkills.map((s) => (
                            <span
                                key={s}
                                className="px-2 py-1 bg-gray-900/5 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-800 dark:text-gray-200 rounded text-xs"
                            >
                                {s}
                            </span>
                        ))}
                        {hasMoreSkills && (
                            <button
                                onClick={() => setShowAllSkills(!showAllSkills)}
                                className="px-2 py-1 bg-gray-900/5 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-cyan-700 dark:text-cyan-300 hover:text-cyan-800 dark:hover:text-cyan-200 rounded text-xs font-medium transition"
                            >
                                {showAllSkills ? "Ver menos" : `+${item.skills.length - 4}`}
                            </button>
                        )}
                    </div>
                </div>

                {item.highlights.length > 0 && (
                    <div>
                        <h5 className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                            <Star className="w-3.5 h-3.5" />
                            Destacado
                        </h5>
                        <ul className="space-y-1">
                            {item.highlights.map((h) => (
                                <li key={h} className="flex items-start gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 flex-shrink-0" />
                                    <span className="text-xs text-gray-700 dark:text-gray-300">{h}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>

            {/* Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-gray-200 dark:border-white/10">
                <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="text-sm text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 font-medium flex items-center gap-1 transition"
                    aria-expanded={isExpanded}
                >
                    {isExpanded ? "Ver menos" : "Ver más"}
                    <ChevronRight
                        className={`w-4 h-4 transition-transform ${isExpanded ? "rotate-90" : ""}`}
                    />
                </button>

                {item.certificateUrl && (
                    <a
                        href={item.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/30 rounded-lg text-xs font-medium text-emerald-700 dark:text-emerald-300 transition"
                    >
                        <Award className="w-3.5 h-3.5" />
                        Ver certificado
                        <ExternalLink className="w-3 h-3 opacity-70" />
                    </a>
                )}
            </div>
        </article>
    );
}

// ---------- Página ----------
function Educacion() {
    return (
        <main className="min-h-screen bg-gradient-to-br from-gray-50 dark:from-gray-900 to-gray-100 dark:to-black py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
                    <div>
                        <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-3">
                            Educación &{" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 dark:from-cyan-400 to-purple-600 dark:to-purple-400">
                                Formación
                            </span>
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400 text-lg">
                            Trayectoria de aprendizaje continuo, formal y autodidacta.
                        </p>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                        {[
                            { value: `${COMPLETED}`, label: "Títulos / Cert.", color: "text-cyan-700 dark:text-cyan-300" },
                            { value: "3", label: "Años de formación", color: "text-purple-700 dark:text-purple-300" },
                            { value: `${UNIQUE_SKILLS}`, label: "Habilidades", color: "text-pink-700 dark:text-pink-300" },
                        ].map((s) => (
                            <div
                                key={s.label}
                                className="bg-white shadow-sm dark:shadow-none dark:bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 text-center border border-gray-200 dark:border-white/10 min-w-[90px]"
                            >
                                <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
                                <div className="text-xs text-gray-600 dark:text-gray-400 uppercase tracking-wider mt-1">
                                    {s.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </header>

                {/* Timeline + Sidebar */}
                <div className="flex flex-col lg:flex-row gap-8">
                    <div className="lg:w-2/3 space-y-6">
                        {EDUCATION.map((item) => (
                            <EducationCard key={`${item.institution}-${item.degree}`} item={item} />
                        ))}

                        {/* Aprendizaje autodidacta */}
                        <article className="bg-white shadow-sm dark:shadow-none dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 dark:border-white/10">
                            <div className="flex items-start gap-3 mb-4">
                                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center flex-shrink-0">
                                    <BookOpen className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">Aprendizaje continuo</h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        Complemento la formación formal con cursos, documentación y proyectos reales.
                                    </p>
                                </div>
                            </div>

                            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                                La mayor parte de mi stack actual (React, .NET 8, TypeScript, Next.js, Ionic, Tailwind)
                                lo he aprendido de forma autodidacta, aplicándolo en proyectos productivos durante los
                                últimos 7 años. Si necesitas ver evidencia concreta de aplicación, revisa la sección de{" "}
                                <span className="text-cyan-700 dark:text-cyan-300 font-semibold">experiencia</span> y los proyectos en{" "}
                                <span className="text-cyan-700 dark:text-cyan-300 font-semibold">producción</span>.
                            </p>

                            <div className="flex flex-wrap gap-2 mt-4">
                                {[
                                    "React", "TypeScript", ".NET 8", "SQL Server",
                                    "Next.js", "Ionic", "Tailwind CSS", "Node.js",
                                ].map((t) => (
                                    <span
                                        key={t}
                                        className="px-2.5 py-1 bg-gray-900/5 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-full text-xs text-gray-800 dark:text-gray-200"
                                    >
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </article>
                    </div>

                    {/* Sidebar */}
                    <aside className="lg:w-1/3">
                        <div className="sticky top-24 space-y-6">
                            {/* Niveles */}
                            <div className="bg-white shadow-sm dark:shadow-none dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-5 border border-gray-200 dark:border-white/10">
                                <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                                    <GraduationCap className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
                                    Niveles
                                </h3>
                                <ul className="space-y-2">
                                    {[
                                        { label: "Preparatoria Técnica", count: 1, color: "bg-cyan-400" },
                                        { label: "Certificaciones", count: 1, color: "bg-emerald-400" },
                                        { label: "Cursos autodidactas", count: "∞", color: "bg-purple-400" },
                                    ].map((n) => (
                                        <li key={n.label} className="flex items-center justify-between text-sm">
                                            <span className="text-gray-700 dark:text-gray-300">{n.label}</span>
                                            <span className="flex items-center gap-2">
                                                <span className={`w-2 h-2 rounded-full ${n.color}`} />
                                                <span className="font-semibold text-gray-900 dark:text-white">{n.count}</span>
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* CTA CV */}
                            <div className="bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-2xl p-5 border border-gray-200 dark:border-white/10">
                                <h3 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                                    <Award className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
                                    Currículum completo
                                </h3>
                                <p className="text-gray-700 dark:text-gray-300 text-sm mb-4">
                                    Descarga el detalle de mi formación, experiencia y stack tecnológico.
                                </p>
                                <a
                                    href={CV_PATH}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Ver CV completo en PDF"
                                    className="inline-flex items-center justify-center gap-2 w-full px-4 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold rounded-lg hover:from-cyan-600 hover:to-purple-700 transition-all duration-300"
                                >
                                    <SvgPdf className="w-5 h-5 fill-white drop-shadow-lg group-hover:scale-110 transition-transform duration-300" />  
                                    Ver CV
                                </a>
                            </div>
                        </div>
                    </aside>
                </div>

                {/* Reconocimiento */}
                <section className="mt-16">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                        Reconocimiento{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 dark:from-cyan-400 to-purple-600 dark:to-purple-400">
                            destacado
                        </span>
                    </h2>

                    <div className="bg-white shadow-sm dark:shadow-none dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 dark:border-white/10 flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center flex-shrink-0">
                            <Trophy className="w-6 h-6 text-amber-700 dark:text-amber-300" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-gray-900 dark:text-white">
                                2° lugar — Concurso Estatal de Programación
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">CECyTE B.C. · 2020</p>
                            <p className="text-sm text-gray-700 dark:text-gray-300 mt-2">
                                Sistema checador autónomo para estudiantes y profesores con notificaciones SMS a padres
                                y gestión de asistencia. Desarrollado en Java con MySQL.
                            </p>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}

export default Educacion;
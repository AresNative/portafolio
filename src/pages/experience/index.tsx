import { useState } from "react";
import {
    Download, Calendar, Code, Briefcase, ChevronDown, Award,
    Clock, MapPin, ExternalLink, GraduationCap, Trophy,
} from "lucide-react";
import { calculateExperience } from "../home";
import { SvgPdf } from "../../assets/pdf";

// --- Config compartida (mantener en sync con Home) ---
const CAREER_START = new Date(2019, 2, 1); // marzo 2019 (primer empleo — CV)
const CV_PATH = "/cv-2026.html";
const YEARS_OF_EXPERIENCE = calculateExperience(CAREER_START);

// ---------- Tipos ----------
type ExpType = "full-time" | "contract" | "academic";

interface ExperienceItem {
    title: string;
    position: string;
    period: string;
    duration: string;
    location: string;
    description: string;
    technologies: string[];
    achievements: string[];
    links?: { label: string; url: string }[];
    recommendation?: { label: string; url: string };
    type: ExpType;
    current?: boolean;
}

// ---------- Datos (alineados con el CV) ----------
const EXPERIENCES: ExperienceItem[] = [
    {
        title: "Freelance",
        position: "Desarrollador Full-Stack Independiente",
        period: "Octubre 2026 – Actualidad",
        duration: "En curso",
        location: "Ensenada, B.C. · Remoto",
        description:
            "Desarrollo de aplicaciones web e interfaces con React, TypeScript y Tailwind CSS. Integración de APIs RESTful con soporte offline y múltiples servicios como STRIPE y CS Facturación. Auditorías de código y optimización de sistemas en React, .NET 8 y SQL Server.",
        technologies: [
            "React", "TypeScript", ".NET 8", "SQL Server", "Redux",
            "React Hook Form", "Tailwind CSS", "Vercel", "Firebase", "Stripe",
        ],
        achievements: [
            "−67 % en tiempo de espera para facturación y entrega de productos",
            "Implementación de Redux y React Hook Form en flujos críticos",
            "+30 % de rendimiento general tras auditoría y optimización",
        ],
        links: [{ label: "Ver sitio", url: "https://siga-xi-lovat.vercel.app/" }],
        type: "contract",
        current: true,
    },
    {
        title: "Mercado Liz",
        position: "Full-Stack Developer",
        period: "Octubre 2024 – Octubre 2026",
        duration: "2 años",
        location: "Ensenada, B.C.",
        description:
            "Arquitectura y desarrollo del ecosistema digital interno. Migración de sistemas heredados hacia tecnologías modernas y gestión de bases de datos SQL Server.",
        technologies: [
            "React", ".NET 8", "TypeScript", "SQL Server", "Ionic",
            "Node.js", "Python", "Vercel", "Firebase",
        ],
        achievements: [
            "+25 % en eficiencia operativa y ventas digitales",
            "Sistema de monitoreo en tiempo real de ventas, compras e inventarios (.NET 8 + React)",
            "App móvil Pickup Liz publicada en Google Play (Ionic + React + .NET 8)",
        ],
        links: [
            { label: "mercadosliz.com", url: "https://mercadosliz.com" },
            { label: "Pick Up", url: "https://pick-up.mercadosliz.com/" },
            { label: "Admin", url: "https://admin.mercadosliz.com" },
        ],
        type: "full-time",
    },
    {
        title: "DevClimbers",
        position: "Front-End Developer",
        period: "Octubre 2023 – Julio 2024",
        duration: "10 meses",
        location: "Ensenada, B.C.",
        description:
            "Desarrollo de interfaces UI reutilizables con React y TypeScript. Implementación de capas de seguridad en cliente para una plataforma de subastas online.",
        technologies: ["React", "TypeScript", "Next.js", "Scrum"],
        achievements: [
            "0 incidencias críticas en producción durante el lanzamiento",
            "−20 % en tiempo de desarrollo por estandarización de componentes",
        ],
        links: [
            { label: "devclimbers.com", url: "https://devclimbers.com" },
            { label: "cttauctions.com", url: "https://www.cttauctions.com/" },
        ],
        type: "full-time",
    },
    {
        title: "Lennken Group",
        position: "Mobile Developer",
        period: "Agosto 2021 – Mayo 2023",
        duration: "1 año 9 meses",
        location: "Ciudad de México · Remoto",
        description:
            "Desarrollo de apps híbridas con Ionic, React y TypeScript. Integración de APIs RESTful con soporte offline para la app eXuryev.",
        technologies: ["Ionic", "React", "TypeScript", "Redux", "React Hook Form"],
        achievements: [
            "−40 % en costos de desarrollo móvil (iOS + Android simultáneo)",
            "Implementación de Redux y React Hook Form en flujos críticos",
        ],
        links: [{ label: "lennken.com", url: "https://lennken.com" }],
        recommendation: {
            label: "Recomendación",
            url: "./documents/carta_de_recomendacion_lennkengroup.pdf",
        },
        type: "full-time",
    },
    {
        title: "Momoxpam",
        position: "Mobile Developer",
        period: "Abril 2021 – Julio 2021",
        duration: "4 meses",
        location: "Ensenada, B.C. · Remoto",
        description:
            "Desarrollo de aplicación móvil híbrida con Ionic y React para venta y gestión de productos en una farmacia.",
        technologies: ["Ionic", "Angular", "TypeScript", "Firebase", "MongoDB"],
        achievements: [
            "+30 % en eficiencia operativa del negocio",
        ],
        type: "contract",
    },
    {
        title: "Factory 1",
        position: "Jr. Web Developer",
        period: "Marzo 2019 – Diciembre 2020",
        duration: "1 año 10 meses",
        location: "Ensenada, B.C.",
        description:
            "Desarrollo de módulos internos para control de calidad y diseño de bases de datos SQL Server para reportes.",
        technologies: ["PHP", "MySQL", "SQL Server"],
        achievements: [
            "−50 % en tiempo de procesamiento de datos",
            "Ahorro de 10 h/semana con automatización de documentos PDF y Excel",
            "Aplicación rigurosa de principios SOLID y POO",
        ],
        links: [{ label: "factory1fp.com", url: "https://factory1fp.com/" }],
        recommendation: {
            label: "Recomendación",
            url: "./documents/carta_de_recomendacion_factory.pdf",
        },
        type: "full-time",
    },
];

const FORMATION = [
    {
        title: "Carrera Técnica en Programación",
        school: "CECyTE B.C. — Ensenada",
        period: "2017 – 2020",
        note: "Título obtenido",
    },
];

const AWARDS = [
    {
        title: "2° lugar — Concurso Estatal de Programación",
        context: "CECyTE B.C.",
        description:
            "Sistema checador autónomo para estudiantes y profesores con notificaciones SMS a padres y gestión de asistencia.",
        year: "2020",
    },
];

// ---------- Configuración de badges por tipo ----------
const TYPE_CONFIG: Record<ExpType, { label: string; color: string }> = {
    "full-time": {
        label: "Tiempo completo",
        color: "bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-400/30",
    },
    contract: {
        label: "Contrato",
        color: "bg-purple-500/20 text-purple-700 dark:text-purple-300 border-purple-400/30",
    },
    academic: {
        label: "Académico",
        color: "bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-400/30",
    },
};

// ---------- Card ----------
function ExperienceCard({ exp }: { exp: ExperienceItem }) {
    const [isExpanded, setIsExpanded] = useState(false);
    const [showAllTech, setShowAllTech] = useState(false);

    const visibleTech = showAllTech ? exp.technologies : exp.technologies.slice(0, 5);
    const hasMoreTech = exp.technologies.length > 5;

    return (
        <div className="group relative">
            {/* Conector timeline */}
            <div className="absolute left-0 top-8 bottom-8 w-0.5 ml-6 bg-gradient-to-b from-cyan-400/40 via-purple-400/40 to-transparent" />

            {/* Punto timeline */}
            <div
                className={`absolute left-4 top-8 w-4 h-4 rounded-full ring-4 ring-gray-100 dark:ring-gray-900 z-10 ${exp.current
                    ? "bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.8)] animate-pulse"
                    : "bg-gradient-to-r from-cyan-400 to-purple-500"
                    }`}
            />

            <div className="ml-12 bg-white dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 dark:border-white/10 hover:border-cyan-400/30 hover:shadow-2xl transition-all duration-300">
                {/* Header */}
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-4">
                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                                <Briefcase className="w-5 h-5 text-white" />
                            </div>
                            <div className="min-w-0">
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white truncate">
                                    {exp.title}
                                </h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400">{exp.position}</p>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                            <span
                                className={`text-xs px-2 py-1 rounded-full border ${TYPE_CONFIG[exp.type].color}`}
                            >
                                {TYPE_CONFIG[exp.type].label}
                            </span>
                            {exp.current && (
                                <span className="inline-flex items-center gap-1 px-2 py-1 bg-emerald-500/20 border border-emerald-400/30 text-emerald-700 dark:text-emerald-300 text-xs font-medium rounded-full">
                                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                                    Actual
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Metadata */}
                    <div className="flex flex-col items-start lg:items-end gap-1.5 text-sm flex-shrink-0">
                        <div className="flex items-center gap-2 text-gray-800 dark:text-gray-200">
                            <Calendar className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                            <span className="font-medium">{exp.period}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                            <Clock className="w-4 h-4" />
                            <span>{exp.duration}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                            <MapPin className="w-4 h-4" />
                            <span>{exp.location}</span>
                        </div>
                    </div>
                </div>

                {/* Description */}
                <p
                    className={`text-gray-700 dark:text-gray-300 leading-relaxed mb-4 ${isExpanded ? "" : "line-clamp-2"
                        }`}
                >
                    {exp.description}
                </p>

                {/* Tech + Achievements */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
                    <div>
                        <h5 className="text-xs font-semibold text-cyan-700 dark:text-cyan-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                            <Code className="w-3.5 h-3.5" />
                            Tecnologías
                        </h5>
                        <div className="flex flex-wrap gap-1.5">
                            {visibleTech.map((tech) => (
                                <span
                                    key={tech}
                                    className="px-2 py-1 bg-gray-900/5 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-800 dark:text-gray-200 rounded text-xs"
                                >
                                    {tech}
                                </span>
                            ))}
                            {hasMoreTech && (
                                <button
                                    onClick={() => setShowAllTech(!showAllTech)}
                                    className="px-2 py-1 bg-gray-900/5 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-cyan-700 dark:text-cyan-300 hover:text-cyan-800 dark:hover:text-cyan-200 rounded text-xs font-medium transition"
                                >
                                    {showAllTech ? "Ver menos" : `+${exp.technologies.length - 5}`}
                                </button>
                            )}
                        </div>
                    </div>

                    <div>
                        <h5 className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                            <Award className="w-3.5 h-3.5" />
                            Logros
                        </h5>
                        <div className="space-y-1">
                            {exp.achievements.map((a) => (
                                <div key={a} className="flex items-start gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 flex-shrink-0" />
                                    <span className="text-xs text-gray-700 dark:text-gray-300">{a}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-gray-200 dark:border-white/10">
                    <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="text-sm text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 font-medium flex items-center gap-1 transition"
                        aria-expanded={isExpanded}
                    >
                        {isExpanded ? "Ver menos" : "Ver más detalles"}
                        <ChevronDown
                            className={`w-4 h-4 transition-transform ${isExpanded ? "rotate-180" : ""
                                }`}
                        />
                    </button>

                    <div className="flex flex-wrap items-center gap-2">
                        {exp.links?.map((link) => (
                            <a
                                key={link.url}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gray-900/5 dark:bg-white/5 hover:bg-gray-900/5 dark:hover:bg-white/10 border border-gray-200 dark:border-white/10 rounded-lg text-xs font-medium text-gray-800 dark:text-gray-200 transition"
                            >
                                <ExternalLink className="w-3.5 h-3.5" />
                                {link.label}
                            </a>
                        ))}
                        {exp.recommendation && (
                            <a
                                href={exp.recommendation.url}
                                download
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/30 rounded-lg text-xs font-medium text-emerald-700 dark:text-emerald-300 transition"
                            >
                                <Download className="w-3.5 h-3.5" />
                                {exp.recommendation.label}
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

// ---------- Vista principal ----------
function Experience() {
    return (
        <main className="min-h-screen bg-gradient-to-br from-gray-50 dark:from-gray-900 to-gray-100 dark:to-black py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <header className="mb-12">
                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
                        <div>
                            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-3">
                                Experiencia{" "}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 dark:from-cyan-400 to-purple-600 dark:to-purple-400">
                                    Profesional
                                </span>
                            </h1>
                            <p className="text-gray-600 dark:text-gray-400 text-lg">
                                +{YEARS_OF_EXPERIENCE} años transformando ideas en soluciones digitales
                            </p>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {[
                                { value: `+${YEARS_OF_EXPERIENCE}`, label: "Años", color: "text-cyan-700 dark:text-cyan-300" },
                                { value: "6", label: "Posiciones", color: "text-purple-700 dark:text-purple-300" },
                                { value: "25+", label: "Tecnologías", color: "text-pink-700 dark:text-pink-300" },
                                { value: "3", label: "Reconocimientos", color: "text-emerald-700 dark:text-emerald-300" },
                            ].map((s) => (
                                <div
                                    key={s.label}
                                    className="bg-white shadow-sm dark:shadow-none dark:bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 text-center border border-gray-200 dark:border-white/10"
                                >
                                    <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
                                    <div className="text-xs text-gray-600 dark:text-gray-400 uppercase tracking-wider mt-1">
                                        {s.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </header>

                {/* Timeline + Sidebar */}
                <div className="flex flex-col lg:flex-row gap-8">
                    <div className="lg:w-2/3">
                        <div className="space-y-6">
                            {EXPERIENCES.map((exp) => (
                                <ExperienceCard key={`${exp.title}-${exp.period}`} exp={exp} />
                            ))}
                        </div>
                    </div>

                    <aside className="lg:w-1/3">
                        <div className="sticky top-24 space-y-6">
                            {/* Especialidad */}
                            <div className="bg-white shadow-sm dark:shadow-none dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-5 border border-gray-200 dark:border-white/10">
                                <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                                    <Code className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
                                    Especialidad
                                </h3>
                                <div className="space-y-4">
                                    {[
                                        {
                                            label: "Diario",
                                            items: ["React", "TypeScript", "Next.js", ".NET 8", "SQL Server"],
                                            color: "bg-cyan-500/15 text-cyan-800 dark:text-cyan-200 border-cyan-400/30",
                                        },
                                        {
                                            label: "Recientes",
                                            items: ["Node.js", "Ionic", "MongoDB", "Firebase", "Python"],
                                            color: "bg-purple-500/15 text-purple-800 dark:text-purple-200 border-purple-400/30",
                                        },
                                        {
                                            label: "Legacy / Soporte",
                                            items: ["PHP", "Java", "MySQL"],
                                            color: "bg-amber-500/15 text-amber-800 dark:text-amber-200 border-amber-400/30",
                                        },
                                    ].map((group) => (
                                        <div key={group.label}>
                                            <p className="text-xs uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-2">
                                                {group.label}
                                            </p>
                                            <div className="flex flex-wrap gap-1.5">
                                                {group.items.map((tech) => (
                                                    <span
                                                        key={tech}
                                                        className={`px-2 py-0.5 rounded-full text-xs border ${group.color}`}
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Impacto */}
                            <div className="bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-2xl p-5 border border-gray-200 dark:border-white/10">
                                <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Impacto medible</h3>
                                <div className="space-y-3">
                                    {[
                                        { value: "−67%", label: "Tiempo de facturación (Freelance)", color: "text-cyan-700 dark:text-cyan-300" },
                                        { value: "+30%", label: "Rendimiento general (auditoría)", color: "text-purple-700 dark:text-purple-300" },
                                        { value: "+25%", label: "Ventas digitales (Mercado Liz)", color: "text-pink-700 dark:text-pink-300" },
                                        { value: "−40%", label: "Costos móviles (Lennken)", color: "text-emerald-700 dark:text-emerald-300" },
                                    ].map((m) => (
                                        <div key={m.label} className="flex items-baseline gap-3">
                                            <span className={`text-xl font-bold ${m.color}`}>{m.value}</span>
                                            <span className="text-xs text-gray-700 dark:text-gray-300 leading-tight">{m.label}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Descargar CV */}
                            <div className="bg-white shadow-sm dark:shadow-none dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-5 border border-gray-200 dark:border-white/10">
                                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">CV completo</h3>
                                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                                    Currículum detallado con tecnologías, logros y proyectos.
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

                {/* Formación & Reconocimientos */}
                <section className="mt-16">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                        Formación &{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 dark:from-cyan-400 to-purple-600 dark:to-purple-400">
                            Reconocimientos
                        </span>
                    </h2>

                    <div className="grid md:grid-cols-2 gap-4">
                        {FORMATION.map((f) => (
                            <div
                                key={f.title}
                                className="bg-white shadow-sm dark:shadow-none dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 dark:border-white/10 flex items-start gap-4"
                            >
                                <div className="w-12 h-12 rounded-xl bg-cyan-500/20 border border-cyan-400/30 flex items-center justify-center flex-shrink-0">
                                    <GraduationCap className="w-6 h-6 text-cyan-700 dark:text-cyan-300" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 dark:text-white">{f.title}</h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">{f.school}</p>
                                    <p className="text-xs text-cyan-700 dark:text-cyan-300 mt-1">
                                        {f.period} · {f.note}
                                    </p>
                                </div>
                            </div>
                        ))}

                        {AWARDS.map((a) => (
                            <div
                                key={a.title}
                                className="bg-white shadow-sm dark:shadow-none dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 dark:border-white/10 flex items-start gap-4"
                            >
                                <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center flex-shrink-0">
                                    <Trophy className="w-6 h-6 text-amber-700 dark:text-amber-300" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 dark:text-white">{a.title}</h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        {a.context} · {a.year}
                                    </p>
                                    <p className="text-xs text-gray-700 dark:text-gray-300 mt-1">{a.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Stack por categoría */}
                <section className="mt-16">
                    <div className="mb-6">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                            Stack{" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 dark:from-cyan-400 to-purple-600 dark:to-purple-400">
                                completo
                            </span>
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400">Tecnologías a lo largo de mi carrera</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                        {[
                            {
                                title: "Especialidad (diario)",
                                color: "border-cyan-400/30",
                                dot: "bg-cyan-400",
                                items: ["React", "TypeScript", "Next.js", ".NET 8", "SQL Server"],
                            },
                            {
                                title: "Flujo (recientes)",
                                color: "border-purple-400/30",
                                dot: "bg-purple-400",
                                items: ["Node.js", "Ionic", "MongoDB", "Firebase", "Python"],
                            },
                            {
                                title: "Legacy / Soporte",
                                color: "border-amber-400/30",
                                dot: "bg-amber-400",
                                items: ["PHP", "Java", "MySQL"],
                            },
                        ].map((group) => (
                            <div
                                key={group.title}
                                className={`bg-white shadow-sm dark:shadow-none dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-5 border ${group.color}`}
                            >
                                <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-3 flex items-center gap-2">
                                    <span className={`w-2.5 h-2.5 rounded-full ${group.dot}`} />
                                    {group.title}
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {group.items.map((t) => (
                                        <span
                                            key={t}
                                            className="px-2.5 py-1 bg-gray-900/5 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-full text-xs text-gray-800 dark:text-gray-200"
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </main>
    );
}

export default Experience;

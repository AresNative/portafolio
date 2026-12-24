import { SvgMail } from "../../assets/mail";
import { SvgPdf } from "../../assets/pdf";
import { Link } from "react-router-dom"; // Añadido para accesos rápidos
// ---------- Configuración del perfil ----------
// Cambia aquí y toda la página se actualiza.
const PROFILE = {
    birthDate: new Date(2002, 11, 20), // 20 dic 2002
    careerStart: new Date(2019, 2, 1), // mar 2019 — inicio en desarrollo (ajústalo si prefieres mar 2019)
    email: "juanerpgr@gmail.com",
    cvPath: "/cv-2026.html",
} as const;

function calculateAge(birthDate: Date): number {
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) age--;
    return age;
}

function calculateExperience(startDate: Date): number {
    const today = new Date();
    let years = today.getFullYear() - startDate.getFullYear();
    const monthDiff = today.getMonth() - startDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < startDate.getDate())) years--;
    return years;
}

// Calculado una sola vez (evita flash de "0 años" y useEffect innecesario)
const AGE = calculateAge(PROFILE.birthDate);
const EXPERIENCE = calculateExperience(PROFILE.careerStart);

function Home() {
    return (
        <main className="w-full min-h-screen bg-gradient-to-br from-gray-50 dark:from-gray-900 to-gray-100 dark:to-black p-4">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 auto-rows-auto">

                    {/* ================= HERO ================= */}
                    <section className="lg:col-span-2 lg:row-span-2">
                        <div className="bg-gradient-to-br from-indigo-50 dark:from-indigo-900/80 to-purple-100 dark:to-purple-900/80 rounded-3xl p-8 h-full backdrop-blur-sm border border-gray-200 dark:border-white/10 shadow-2xl">
                            <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
                                <div className="relative flex-shrink-0">
                                    <div className="w-48 h-48 rounded-3xl overflow-hidden border-4 border-gray-300 dark:border-white/20 shadow-xl">
                                        <img
                                            src="perfil.jpeg"
                                            alt="Juan José Eusebio Rodríguez, Full-Stack Developer"
                                            className="w-full h-full object-cover"
                                            loading="eager"
                                        />
                                    </div>
                                    <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-800 dark:text-emerald-200 text-xs font-medium backdrop-blur whitespace-nowrap">
                                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                                        Disponible para proyectos
                                    </span>
                                </div>

                                <div className="flex-1 text-center md:text-left">
                                    <p className="text-sm uppercase tracking-widest text-cyan-700/80 dark:text-cyan-300/80 font-semibold mb-2">
                                        Full-Stack Developer · +{EXPERIENCE} años
                                    </p>

                                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 leading-tight">
                                        Hola 👋 Soy{" "}
                                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 dark:from-cyan-400 to-purple-600 dark:to-purple-400">
                                            Juan José
                                        </span>
                                    </h1>

                                    <p className="text-gray-800 dark:text-gray-200 text-lg leading-relaxed">
                                        Construyo aplicaciones web{" "}
                                        <span className="text-cyan-700 dark:text-cyan-300 font-semibold">escalables</span> y
                                        optimizo sistemas heredados. Combino un front-end sólido en{" "}
                                        <span className="text-purple-700 dark:text-purple-300 font-semibold">React / TypeScript</span>{" "}
                                        con bases de back-end en{" "}
                                        <span className="text-pink-700 dark:text-pink-300 font-semibold">.NET 8 / SQL Server</span>{" "}
                                        para entregar soluciones orientadas a la{" "}
                                        <span className="text-yellow-700 dark:text-yellow-300 font-semibold">reducción de costos</span>{" "}
                                        y la mejora del rendimiento.
                                    </p>

                                    <div className="flex flex-wrap justify-center md:justify-start gap-2 mt-5">
                                        {["React", "TypeScript", ".NET 8", "SQL Server", "Next.js", "Ionic"].map((t) => (
                                            <span
                                                key={t}
                                                className="px-3 py-1 rounded-full bg-gray-900/5 dark:bg-white/10 border border-gray-200 dark:border-white/10 text-sm text-gray-800 dark:text-gray-100"
                                            >
                                                {t}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="grid grid-cols-2 gap-4 mt-6 max-w-md mx-auto md:mx-0">
                                        {/* <div>
                                            <p className="text-2xl md:text-3xl font-bold text-cyan-700 dark:text-cyan-300">+{EXPERIENCE}</p>
                                            <p className="text-xs text-gray-600 dark:text-gray-400 uppercase tracking-wider">Años exp.</p>
                                        </div> */}
                                        <div>
                                            <p className="text-2xl md:text-3xl font-bold text-purple-700 dark:text-purple-300">−67%</p>
                                            <p className="text-xs text-gray-600 dark:text-gray-400 uppercase tracking-wider">Tiempo facturas</p>
                                        </div>
                                        <div>
                                            <p className="text-2xl md:text-3xl font-bold text-pink-700 dark:text-pink-300">+30%</p>
                                            <p className="text-xs text-gray-600 dark:text-gray-400 uppercase tracking-wider">Rendimiento</p>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-7">
                                        <a
                                            href="#stack"
                                            aria-label="Ver stack tecnológico"
                                            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-semibold shadow-lg hover:shadow-2xl hover:scale-105 transition"
                                        >
                                            Ver stack
                                        </a>
                                        <a
                                            href={`mailto:${PROFILE.email}`}
                                            aria-label="Enviar correo"
                                            className="px-5 py-2.5 rounded-xl bg-gray-900/5 dark:bg-white/10 border border-gray-300 dark:border-white/20 text-gray-900 dark:text-white font-semibold hover:bg-gray-900/10 dark:hover:bg-white/20 transition"
                                        >
                                            Contacto
                                        </a>
                                        <a
                                            href={PROFILE.cvPath}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label="Ver CV completo en PDF"
                                            className="px-5 py-2.5 rounded-xl text-gray-800 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white font-semibold transition underline-offset-4 hover:underline"
                                        >
                                            Ver CV →
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* ================= EDAD ================= */}
                    <section>
                        <div className="bg-gradient-to-br from-rose-500/90 to-pink-600/90 rounded-3xl p-8 h-full flex flex-col items-center justify-center text-center backdrop-blur-sm border border-white/10 shadow-xl hover:scale-[1.02] transition-transform duration-300">
                            <h3 className="text-white/90 text-lg font-semibold mb-2 tracking-wider">EDAD</h3>
                            <div className="text-white text-7xl md:text-8xl font-bold mb-2 drop-shadow-lg">
                                {AGE}
                            </div>
                            <div className="text-white/80 font-bold text-lg tracking-wider">AÑOS</div>
                        </div>
                    </section>

                    {/* ================= EMAIL ================= */}
                    <section className="group">
                        <a
                            href={`mailto:${PROFILE.email}`}
                            aria-label={`Enviar correo a ${PROFILE.email}`}
                            className="block h-full"
                        >
                            <div className="bg-gradient-to-br from-blue-500/90 to-cyan-600/90 rounded-3xl p-8 h-full flex flex-col items-center justify-center text-center backdrop-blur-sm border border-white/10 shadow-xl hover:scale-[1.02] hover:rotate-[-2deg] transition-all duration-300">
                                <SvgMail className="w-32 h-32 fill-white drop-shadow-lg group-hover:scale-110 transition-transform duration-300" />
                                <p className="text-white font-semibold mt-4 text-lg">Contáctame</p>
                                <p className="text-white/80 text-xs break-all mt-1">{PROFILE.email}</p>
                            </div>
                        </a>
                    </section>

                    {/* ================= PASIÓN ================= */}
                    <section className="lg:col-span-2 rounded-3xl border border-black/10">
                        <div
                            className="relative rounded-3xl overflow-hidden h-full min-h-[220px] border border-black/10 shadow-xl group"
                            style={{
                                backgroundImage: `url('/img/coding.gif')`,
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                            }}
                        >
                            {/* Overlay con gradiente + blur para mayor legibilidad y profundidad */}
                            <div className="absolute inset-0 bg-gradient-to-br from-black/75 via-black/60 to-purple-900/50 backdrop-blur-sm group-hover:from-black/85 group-hover:via-black/70 group-hover:to-purple-900/60 transition-all duration-500" />

                            <div className="relative z-10 p-8 md:p-12 h-full flex flex-col justify-center">
                                {/* Eyebrow / etiqueta superior */}
                                <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-cyan-300/90 font-semibold mb-4">
                                    <span className="w-8 h-px bg-gradient-to-r from-cyan-400 to-transparent" />
                                    Filosofía de trabajo
                                </span>

                                {/* Copy principal con énfasis tipográfico */}
                                <p className="text-white text-xl md:text-xl leading-relaxed max-w-2xl">
                                    Me apasiona transformar ideas en{" "}
                                    <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-purple-300">
                                        productos digitales
                                    </span>
                                    : acompaño cada proyecto desde la concepción inicial hasta la
                                    planificación estratégica de su ejecución, cuidando cada detalle del proceso.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* ================= EXPERIENCIA (color diferenciado) ================= */}
                    <section>
                        <div className="bg-gradient-to-br from-amber-500/90 to-orange-600/90 rounded-3xl p-8 h-full flex flex-col items-center justify-center text-center backdrop-blur-sm border border-white/10 shadow-xl hover:scale-[1.02] transition-transform duration-300">
                            <h3 className="text-white/90 text-lg font-semibold mb-2 tracking-wider">EXPERIENCIA</h3>
                            <div className="text-white text-7xl md:text-8xl font-bold mb-2 drop-shadow-lg">
                                {EXPERIENCE}
                            </div>
                            <div className="text-white/80 font-bold text-lg tracking-wider">AÑOS</div>
                        </div>
                    </section>

                    {/* ================= ACCESOS RÁPIDOS ================= */}
                    <section className="lg:col-span-3">
                        <div className="bg-white dark:bg-gray-800/50 backdrop-blur-sm rounded-3xl p-8 border border-gray-200 dark:border-white/10 shadow-xl">
                            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2 text-center">
                                Accesos Rápidos
                            </h2>
                            <p className="text-gray-600 dark:text-gray-400 text-sm text-center mb-8">
                                Explora las secciones principales de mi portfolio.
                            </p>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <Link
                                    to="/experience"
                                    aria-label="Ir a la sección de experiencia"
                                    className="group flex flex-col items-center justify-center p-6 rounded-2xl bg-gradient-to-br from-amber-500/10 to-orange-600/10 dark:from-amber-500/20 dark:to-orange-600/20 border border-amber-500/30 hover:from-amber-500/20 hover:to-orange-600/20 dark:hover:from-amber-500/30 dark:hover:to-orange-600/30 hover:scale-105 hover:shadow-xl transition-all duration-300"
                                >
                                    <span className="text-4xl mb-3 group-hover:scale-110 transition-transform">💼</span>
                                    <span className="text-gray-900 dark:text-white font-semibold">Experiencia</span>
                                    <span className="text-xs text-gray-600 dark:text-gray-400 mt-1">Mi trayectoria</span>
                                </Link>

                                <Link
                                    to="/educacion"
                                    aria-label="Ir a la sección de educación"
                                    className="group flex flex-col items-center justify-center p-6 rounded-2xl bg-gradient-to-br from-blue-500/10 to-cyan-600/10 dark:from-blue-500/20 dark:to-cyan-600/20 border border-blue-500/30 hover:from-blue-500/20 hover:to-cyan-600/20 dark:hover:from-blue-500/30 dark:hover:to-cyan-600/30 hover:scale-105 hover:shadow-xl transition-all duration-300"
                                >
                                    <span className="text-4xl mb-3 group-hover:scale-110 transition-transform">🎓</span>
                                    <span className="text-gray-900 dark:text-white font-semibold">Educación</span>
                                    <span className="text-xs text-gray-600 dark:text-gray-400 mt-1">Formación académica</span>
                                </Link>

                                <Link
                                    to="/code"
                                    aria-label="Ir al portfolio de código"
                                    className="group flex flex-col items-center justify-center p-6 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-teal-600/10 dark:from-emerald-500/20 dark:to-teal-600/20 border border-emerald-500/30 hover:from-emerald-500/20 hover:to-teal-600/20 dark:hover:from-emerald-500/30 dark:hover:to-teal-600/30 hover:scale-105 hover:shadow-xl transition-all duration-300"
                                >
                                    <span className="text-4xl mb-3 group-hover:scale-110 transition-transform">💻</span>
                                    <span className="text-gray-900 dark:text-white font-semibold">Código</span>
                                    <span className="text-xs text-gray-600 dark:text-gray-400 mt-1">Proyectos</span>
                                </Link>

                                <Link
                                    to="/blog"
                                    aria-label="Ir al blog"
                                    className="group flex flex-col items-center justify-center p-6 rounded-2xl bg-gradient-to-br from-purple-500/10 to-pink-600/10 dark:from-purple-500/20 dark:to-pink-600/20 border border-purple-500/30 hover:from-purple-500/20 hover:to-pink-600/20 dark:hover:from-purple-500/30 dark:hover:to-pink-600/30 hover:scale-105 hover:shadow-xl transition-all duration-300"
                                >
                                    <span className="text-4xl mb-3 group-hover:scale-110 transition-transform">📝</span>
                                    <span className="text-gray-900 dark:text-white font-semibold">Blog</span>
                                    <span className="text-xs text-gray-600 dark:text-gray-400 mt-1">Artículos y notas</span>
                                </Link>
                            </div>
                        </div>
                    </section>
                    {/* ================= CV ================= */}
                    <section className="group">
                        <a
                            href={PROFILE.cvPath}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Ver CV completo en PDF"
                            className="block h-full"
                        >
                            <div className="bg-gradient-to-br from-blue-500/90 to-cyan-600/90 rounded-3xl p-8 h-full flex flex-col items-center justify-center text-center backdrop-blur-sm border border-white/10 shadow-xl hover:scale-[1.02] hover:rotate-[-2deg] transition-all duration-300">
                                <SvgPdf className="w-32 h-32 fill-white drop-shadow-lg group-hover:scale-110 transition-transform duration-300" />
                                <p className="text-white font-semibold mt-4 text-lg">Ver CV</p>
                            </div>
                        </a>
                    </section>

                    
                    {/* ================= STACK ================= */}
                    <section id="stack" className="lg:col-span-2 scroll-mt-6">
                        <div className="bg-white dark:bg-gray-800/50 backdrop-blur-sm rounded-3xl p-8 border border-gray-200 dark:border-white/10 shadow-xl">
                            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 text-center">Stack Tecnológico</h2>
                            <p className="text-gray-600 dark:text-gray-400 text-sm text-center mb-8">
                                Herramientas que uso a diario para construir y optimizar productos.
                            </p>

                            <div className="space-y-8">
                                {/* Front-end */}
                                <div>
                                    <h3 className="text-xl font-semibold text-cyan-700 dark:text-cyan-300 mb-4 flex items-center">
                                        <span className="w-3 h-3 bg-cyan-400 rounded-full mr-2" />
                                        Front-end
                                    </h3>
                                    <div className="flex flex-wrap gap-4">
                                        {["html5", "javascript", "react", "redux", "typescript", "ionic", "nextjs", "angular", "reacthookform"].map((tech) => (
                                            <TechIcon key={tech} name={tech} />
                                        ))}
                                    </div>
                                </div>

                                {/* Estilos */}
                                <div>
                                    <h3 className="text-xl font-semibold text-purple-700 dark:text-purple-300 mb-4 flex items-center">
                                        <span className="w-3 h-3 bg-purple-400 rounded-full mr-2" />
                                        Estilos
                                    </h3>
                                    <div className="flex flex-wrap gap-4">
                                        {["css3", "sass", "bootstrap", "tailwindcss"].map((tech) => (
                                            <TechIcon key={tech} name={tech} />
                                        ))}
                                    </div>
                                </div>

                                {/* Back-end */}
                                <div>
                                    <h3 className="text-xl font-semibold text-pink-700 dark:text-pink-300 mb-4 flex items-center">
                                        <span className="w-3 h-3 bg-pink-400 rounded-full mr-2" />
                                        Back-end
                                    </h3>
                                    <div className="flex flex-wrap gap-4">
                                        {["java", "php", "apachecordova", "nodejs", "express", "dotnet"].map((tech) => (
                                            <TechIcon key={tech} name={tech} />
                                        ))}
                                    </div>
                                </div>

                                {/* Base de datos */}
                                <div>
                                    <h3 className="text-xl font-semibold text-yellow-700 dark:text-yellow-300 mb-4 flex items-center">
                                        <span className="w-3 h-3 bg-yellow-400 rounded-full mr-2" />
                                        Base de datos
                                    </h3>
                                    <div className="flex flex-wrap gap-4">
                                        {["firebase", "mysql", "microsoftsqlserver", "sqlite", "mongodb"].map((tech) => (
                                            <TechIcon key={tech} name={tech} />
                                        ))}
                                    </div>
                                </div>

                                {/* Herramientas */}
                                <div>
                                    <h3 className="text-xl font-semibold text-green-700 dark:text-green-300 mb-4 flex items-center">
                                        <span className="w-3 h-3 bg-green-400 rounded-full mr-2" />
                                        Herramientas
                                    </h3>
                                    <div className="flex flex-wrap gap-4">
                                        {["android", "vscode", "postman", "git", "github", "azure", "vercel", "jest", "stripe"].map((tech) => (
                                            <TechIcon key={tech} name={tech} />
                                        ))}
                                    </div>
                                </div>

                                {/* Tecnologías en práctica */}
                                <div>
                                    <h3 className="text-xl font-semibold text-orange-700 dark:text-orange-300 mb-4 flex items-center">
                                        <span className="w-3 h-3 bg-orange-400 rounded-full mr-2" />
                                        Tecnologías en práctica
                                    </h3>
                                    <div className="flex flex-wrap gap-4">
                                        {["csharp", "python"].map((tech) => (
                                            <TechIcon key={tech} name={tech} />
                                        ))}
                                    </div>
                                </div>

                                {/* Prácticas / metodologías */}
                                <div className="pt-2 border-t border-gray-200 dark:border-white/10">
                                    <p className="text-xs uppercase tracking-widest text-gray-600 dark:text-gray-400 mb-3 text-center">
                                        Metodologías y prácticas
                                    </p>
                                    <div className="flex flex-wrap justify-center gap-3">
                                        {["Scrum", "APIs RESTful", "CI/CD", "CS Facturación", "Testing (Jest)"].map((item) => (
                                            <span
                                                key={item}
                                                className="px-3 py-1 rounded-full bg-gray-900/5 dark:bg-white/10 border border-gray-200 dark:border-white/10 text-sm text-gray-800 dark:text-gray-200"
                                            >
                                                {item}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
}

// Componente auxiliar para iconos de tecnología
function TechIcon({ name }: { name: string }) {
    const techInfo: Record<string, { url: string; label: string }> = {
        html5: { url: "https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg", label: "HTML5" },
        javascript: { url: "https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg", label: "JavaScript" },
        react: { url: "https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg", label: "React" },
        redux: { url: "https://raw.githubusercontent.com/devicons/devicon/master/icons/redux/redux-original.svg", label: "Redux" },
        typescript: { url: "https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg", label: "TypeScript" },
        ionic: { url: "https://raw.githubusercontent.com/devicons/devicon/master/icons/ionic/ionic-original.svg", label: "Ionic" },
        css3: { url: "https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg", label: "CSS3" },
        sass: { url: "https://raw.githubusercontent.com/devicons/devicon/master/icons/sass/sass-original.svg", label: "Sass" },
        bootstrap: { url: "https://raw.githubusercontent.com/devicons/devicon/master/icons/bootstrap/bootstrap-original.svg", label: "Bootstrap" },
        tailwindcss: { url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg", label: "Tailwind CSS" },
        java: { url: "https://raw.githubusercontent.com/devicons/devicon/master/icons/java/java-original.svg", label: "Java" },
        php: { url: "https://raw.githubusercontent.com/devicons/devicon/master/icons/php/php-original.svg", label: "PHP" },
        apachecordova: { url: "https://www.vectorlogo.zone/logos/apache_cordova/apache_cordova-icon.svg", label: "Apache Cordova" },
        nodejs: { url: "https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg", label: "Node.js" },
        express: { url: "https://raw.githubusercontent.com/devicons/devicon/master/icons/express/express-original.svg", label: "Express" },
        firebase: { url: "https://www.vectorlogo.zone/logos/firebase/firebase-icon.svg", label: "Firebase" },
        mysql: { url: "https://raw.githubusercontent.com/devicons/devicon/master/icons/mysql/mysql-original.svg", label: "MySQL" },
        microsoftsqlserver: { url: "https://raw.githubusercontent.com/devicons/devicon/master/icons/microsoftsqlserver/microsoftsqlserver-plain.svg", label: "SQL Server" },
        sqlite: { url: "https://www.vectorlogo.zone/logos/sqlite/sqlite-icon.svg", label: "SQLite" },
        mongodb: { url: "https://raw.githubusercontent.com/devicons/devicon/master/icons/mongodb/mongodb-original.svg", label: "MongoDB" },
        android: { url: "https://raw.githubusercontent.com/devicons/devicon/master/icons/android/android-original.svg", label: "Android" },
        vscode: { url: "https://raw.githubusercontent.com/devicons/devicon/master/icons/vscode/vscode-original.svg", label: "VS Code" },
        postman: { url: "https://www.vectorlogo.zone/logos/getpostman/getpostman-icon.svg", label: "Postman" },
        git: { url: "https://raw.githubusercontent.com/devicons/devicon/master/icons/git/git-original.svg", label: "Git" },
        github: { url: "https://raw.githubusercontent.com/devicons/devicon/master/icons/github/github-original.svg", label: "GitHub" },
        azure: { url: "https://raw.githubusercontent.com/devicons/devicon/master/icons/azure/azure-original.svg", label: "Azure" },
        csharp: { url: "https://raw.githubusercontent.com/devicons/devicon/master/icons/csharp/csharp-original.svg", label: "C#" },
        python: { url: "https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg", label: "Python" },
        nextjs: { url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg", label: "Next.js" },
        angular: { url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/angular/angular-original.svg", label: "Angular" },
        reacthookform: { url: "https://cdn.simpleicons.org/reacthookform/EC5990", label: "React Hook Form" },
        dotnet: { url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dot-net/dot-net-original.svg", label: ".NET 8" },
        vercel: { url: "https://cdn.simpleicons.org/vercel/FFFFFF", label: "Vercel" },
        jest: { url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jest/jest-plain.svg", label: "Jest" },
        stripe: { url: "https://cdn.simpleicons.org/stripe/635BFF", label: "Stripe" },
    };

    const info = techInfo[name] || { url: "", label: name };

    return (
        <div
            className="group relative"
            role="img"
            aria-label={info.label}
            title={info.label}
        >
            <div className="w-16 h-16 rounded-xl bg-gray-100 dark:bg-gray-900/50 backdrop-blur-sm border border-gray-200 dark:border-white/10 flex items-center justify-center shadow-lg group-hover:shadow-2xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                <img
                    src={info.url}
                    alt={info.label}
                    loading="lazy"
                    decoding="async"
                    className="w-10 h-10 object-contain filter group-hover:brightness-125 transition-all duration-300"
                />
            </div>
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-900/90 px-3 py-1 rounded-full text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap z-10 pointer-events-none">
                {info.label}
            </div>
        </div>
    );
}

export default Home;
export { calculateExperience };
"use client";

import React, { useEffect, useState } from "react";

type Category = "Barchasi" | "Full-Stack" | "Frontend" | "Backend";

interface Project {
  id: string;
  number: string;
  title: string;
  category: Exclude<Category, "Barchasi">;
  shortDesc: string;
  fullDesc: string;
  highlights: string[];
  stack: string[];
  accentColor: string;
}

const PROFILE = {
  name: "Sa’dullayev A’zam",
  shortMark: "A’ZAM.DEV",
  role: "Full-Stack Dasturchi",
  location: "O‘zbekiston",
  githubUsername: "uzdevazam-cmd",
  githubUrl: "https://github.com/uzdevazam-cmd",
  email: "uz.dev.azam@gmail.com",
  bioHeadline:
    "Kuchli backend arxitekturasi asosida dadil va zamonaviy veb-interfeyslar yarataman.",
  bioParagraphs: [
    "Men Sa’dullayev A’zam — O‘zbekistonda faoliyat yurituvchi, zamonaviy veb-texnologiyalarga ixtisoslashgan Full-Stack Dasturchiman. G‘oyalarni tezkor, qulay va vizual jihatdan ajralib turadigan veb-ilovalarga aylantirishga qiziqaman.",
    "Asosiy texnologik to‘plamim frontendda React, Next.js, TypeScript va Tailwind CSS, backendda esa Node.js, PostgreSQL hamda RESTful API tizimlaridan iborat. Har bir loyihada toza kod yozish va foydalanuvchi tajribasiga alohida e’tibor beraman.",
  ],
};

const SKILLS = [
  {
    group: "Frontend Mahorati",
    accent: "border-[#d9f99d] text-[#d9f99d]",
    items: [
      "React.js",
      "Next.js (App Router)",
      "TypeScript",
      "Tailwind CSS",
      "HTML5 va Zamonaviy CSS",
      "Moslashuvchan UI Dizayn",
    ],
  },
  {
    group: "Backend va API",
    accent: "border-[#ff4d00] text-[#ff4d00]",
    items: [
      "Node.js",
      "Express.js",
      "RESTful API Arxitekturasi",
      "JWT Avtorizatsiya",
      "WebSockets",
      "Server-Side Rendering",
    ],
  },
  {
    group: "Ma’lumotlar Bazasi va Vositalar",
    accent: "border-[#38bdf8] text-[#38bdf8]",
    items: [
      "PostgreSQL",
      "Prisma ORM",
      "MongoDB",
      "Git va GitHub",
      "Docker (Asoslari)",
      "Vercel / Netlify Deploy",
    ],
  },
];

const PROJECTS: Project[] = [
  {
    id: "silkroad-market",
    number: "01",
    title: "SilkRoad Market — Elektron Tijorat",
    category: "Full-Stack",
    shortDesc:
      "Tezkor mahsulot filtrlash, saqlanuvchi savatcha va admin boshqaruv paneliga ega zamonaviy onlayn do‘kon platformasi.",
    fullDesc:
      "Mahalliy va xalqaro sotuvchilar uchun mo‘ljallangan to‘liq full-stack elektron tijorat tizimi. Ko‘p valyutali narxlash (UZS/USD), xavfsiz avtorizatsiya va ombor qoldiqlarini real vaqtda yangilash imkoniyatini beradi.",
    highlights: [
      "Tezkor yuklanish va SEO uchun Next.js App Router yordamida serverda generatsiya qilingan katalog",
      "Buyurtmalarni kuzatish va mahsulotlarni boshqarish uchun himoyalangan admin paneli",
      "Prisma ORM orqali ishonchli boshqariladigan PostgreSQL ma’lumotlar bazasi",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma"],
    accentColor: "#d9f99d",
  },
  {
    id: "edutrack-lms",
    number: "02",
    title: "EduTrack — Ta’lim Platformasi",
    category: "Full-Stack",
    shortDesc:
      "Talabalar dars jarayonini kuzatadigan, vazifalarni topshiradigan va ustozlardan izoh oladigan interaktiv o‘quv tizimi.",
    fullDesc:
      "O‘quvchilar va o‘qituvchilar o‘rtasidagi ish jarayonini soddalashtirish uchun yaratilgan. Foydalanuvchilar haftalik modullarni tartiblashi, loyiha havolalarini yuklashi va o‘zlashtirish ko‘rsatkichlarini vizual grafiklarda ko‘rishi mumkin.",
    highlights: [
      "Talaba va Ustoz rollari uchun alohida huquqlar tizimi (RBAC)",
      "Node.js va Express asosida JWT xavfsizligi bilan qurilgan REST API",
      "Uzoq vaqt o‘qish va ishlash uchun qulay, chalg‘itmaydigan qorong‘u interfeys",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    accentColor: "#ff4d00",
  },
  {
    id: "tashkent-pulse",
    number: "03",
    title: "Tashkent Pulse — Tadbirlar Gidi",
    category: "Frontend",
    shortDesc:
      "Dadil tipografiya, toifa bo‘yicha filtrlash va sevimlilarga saqlash funksiyasiga ega madaniy hamda IT tadbirlar ilovasi.",
    fullDesc:
      "Texnologik uchrashuvlar, ko‘rgazmalar va kreativ maskanlarni yorituvchi badiiy frontend loyiha. Asosiy e’tibor ifodali tipografiya, moslashuvchan CSS Grid tuzilmasi va tezkor mijoz tomoni filtratsiyasiga qaratilgan.",
    highlights: [
      "Tadbirlar va manzillar bo‘yicha kechikishsiz tezkor qidiruv va filtrlash",
      "Tanlangan tadbirlarni brauzerning localStorage xotirasida saqlash",
      "Tailwind CSS yordamida Mobile-First tamoyilida yaratilgan moslashuvchan dizayn",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    accentColor: "#38bdf8",
  },
  {
    id: "taskforge-api",
    number: "04",
    title: "TaskForge — Jamoaviy Ish API",
    category: "Backend",
    shortDesc:
      "Jamoa vazifalarini avtomatlashtirish, so‘rovlarni cheklash (rate limiting) va rollar tizimiga ega tezkor backend dvigateli.",
    fullDesc:
      "Bir vaqtning o‘zida ko‘plab foydalanuvchilar ishlaydigan jamoaviy muhitlar uchun loyihalashtirilgan backend arxitekturasi. Xatoliklarni tizimli boshqarish, ma’lumotlarni tekshirish va API hujjatlashtirishni o‘z ichiga oladi.",
    highlights: [
      "Qat’iy tiplangan TypeScript tilida toza MVC arxitekturasi asosida yozilgan",
      "bcrypt yordamida parollarni shifrlash va JWT tokenlar bilan xavfsiz sessiyalar",
      "Docker Compose orqali konteynerlashtirilgan ma’lumotlar bazasi muhiti",
    ],
    stack: ["Node.js", "TypeScript", "PostgreSQL", "Docker", "REST API"],
    accentColor: "#e879f9",
  },
];

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState<Category>("Barchasi");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const filteredProjects =
    activeFilter === "Barchasi"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-[#09090b] bg-grain relative">
      {/* Yuqori Navigatsiya */}
      <header className="sticky top-0 z-40 border-b border-white/15 bg-[#09090b]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-4">
          {/* Logo + Navigatsiya yonma-yon */}
          <div className="flex items-center gap-6 lg:gap-10 min-w-0">
            <a
              href="#"
              className="font-display font-extrabold text-lg sm:text-xl tracking-tight flex items-center gap-2 shrink-0 whitespace-nowrap"
            >
              <span className="inline-block w-3 h-3 bg-[#d9f99d]" />
              {PROFILE.shortMark}
            </a>

            <nav className="hidden md:flex items-center gap-3.5 lg:gap-6 xl:gap-8 font-mono-code text-[11px] xl:text-xs uppercase tracking-wide xl:tracking-widest whitespace-nowrap">
              <a href="#work" className="text-zinc-400 hover:text-[#d9f99d] transition-colors">
                01. Loyihalar
              </a>
              <a href="#about" className="text-zinc-400 hover:text-[#d9f99d] transition-colors">
                02. Men haqimda
              </a>
              <a href="#skills" className="text-zinc-400 hover:text-[#d9f99d] transition-colors">
                03. Ko‘nikmalar
              </a>
              <a href="#contact" className="text-zinc-400 hover:text-[#d9f99d] transition-colors">
                04. Bog‘lanish
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 border-2 border-[#fafaf9] bg-[#09090b] text-xs font-mono-code uppercase tracking-wider font-bold whitespace-nowrap hover:bg-[#d9f99d] hover:text-[#09090b] hover:border-[#d9f99d] transition-all"
            >
              <GitHubIcon className="w-4 h-4" />
              <span>GitHub</span>
            </a>

            <button
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Menyuni ochish"
              className="md:hidden px-3 py-2 border-2 border-white/30 text-xs font-mono-code uppercase tracking-wider text-zinc-200 hover:border-[#d9f99d] hover:text-[#d9f99d] cursor-pointer"
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {/* Faqat kichik telefon ekranlari uchun menyu */}
        {menuOpen && (
          <nav className="md:hidden border-t border-white/15 bg-[#111115] px-5 py-5 flex flex-col gap-4 font-mono-code text-xs uppercase tracking-widest">
            <a
              href="#work"
              onClick={() => setMenuOpen(false)}
              className="text-zinc-300 hover:text-[#d9f99d]"
            >
              01. Loyihalar
            </a>
            <a
              href="#about"
              onClick={() => setMenuOpen(false)}
              className="text-zinc-300 hover:text-[#d9f99d]"
            >
              02. Men haqimda
            </a>
            <a
              href="#skills"
              onClick={() => setMenuOpen(false)}
              className="text-zinc-300 hover:text-[#d9f99d]"
            >
              03. Ko‘nikmalar
            </a>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="text-zinc-300 hover:text-[#d9f99d]"
            >
              04. Bog‘lanish
            </a>
          </nav>
        )}
      </header>

      {/* Asosiy Hero Qismi */}
      <section className="relative pt-16 pb-20 sm:pt-24 sm:pb-28 border-b border-white/15 overflow-hidden">
        <div className="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full bg-[#ff4d00]/15 blur-[120px]" />
        <div className="pointer-events-none absolute bottom-0 left-10 w-80 h-80 rounded-full bg-[#d9f99d]/10 blur-[120px]" />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
          <div className="flex flex-wrap items-center gap-3 mb-8">
            <span className="inline-flex items-center gap-2 px-3 py-1 border border-[#d9f99d]/50 bg-[#d9f99d]/10 text-[#d9f99d] font-mono-code text-xs uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-[#d9f99d] animate-pulse" />
              Loyihalar uchun ochiq
            </span>
            <span className="px-3 py-1 border border-white/20 text-zinc-400 font-mono-code text-xs uppercase tracking-widest">
              {PROFILE.role} // {PROFILE.location}
            </span>
          </div>

          <h1 className="font-display font-extrabold uppercase leading-[0.98] tracking-tighter text-[clamp(2rem,7.2vw,6.2rem)] mb-8">
            <span className="block text-[#fafaf9]">SA’DULLAYEV</span>
            <span className="block text-[#d9f99d]">A’ZAM</span>
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <p className="lg:col-span-7 text-lg sm:text-2xl text-zinc-300 font-medium leading-snug max-w-2xl">
              {PROFILE.bioHeadline}
            </p>

            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-4">
              <a
                href="#work"
                className="px-7 py-4 bg-[#d9f99d] text-[#09090b] font-display font-bold uppercase tracking-wide text-sm border-2 border-[#d9f99d] shadow-[5px_5px_0px_#fafaf9] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[8px_8px_0px_#ff4d00] transition-all"
              >
                Loyihalarni ko‘rish ↓
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-4 bg-[#09090b] text-[#fafaf9] font-display font-bold uppercase tracking-wide text-sm border-2 border-white/30 hover:border-[#d9f99d] hover:text-[#d9f99d] transition-all flex items-center gap-2"
              >
                <GitHubIcon className="w-4 h-4" />
                GitHub profilim
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Harakatlanuvchi Yozuv Lentasi */}
      <div className="border-b border-white/15 bg-[#d9f99d] text-[#09090b] py-3 overflow-hidden select-none">
        <div className="animate-marquee font-display font-extrabold uppercase tracking-wider text-sm sm:text-base">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center gap-8 pr-8">
              <span>FULL-STACK DASTURLASH</span>
              <span>✦</span>
              <span>REACT VA NEXT.JS</span>
              <span>✦</span>
              <span>TAILWIND CSS</span>
              <span>✦</span>
              <span>TYPESCRIPT</span>
              <span>✦</span>
              <span>NODE.JS VA POSTGRESQL</span>
              <span>✦</span>
              <span>KREATIV MUHANDISLIK</span>
              <span>✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* Loyihalar Bo'limi */}
      <section id="work" className="py-20 sm:py-28 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="font-mono-code text-xs uppercase tracking-widest text-[#ff4d00] mb-3">
                01 // Tanlangan ishlar
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl uppercase tracking-tight">
                Tanlangan Loyihalar.
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(["Barchasi", "Full-Stack", "Frontend", "Backend"] as Category[]).map(
                (cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveFilter(cat)}
                    className={`px-4 py-2 font-mono-code text-xs uppercase tracking-wider border transition-all cursor-pointer ${
                      activeFilter === cat
                        ? "bg-[#fafaf9] text-[#09090b] border-[#fafaf9] font-bold"
                        : "bg-transparent text-zinc-400 border-white/20 hover:border-white/60 hover:text-white"
                    }`}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group relative border-2 border-white/20 bg-[#111115] p-6 sm:p-8 flex flex-col justify-between transition-all duration-200 hover:-translate-x-1 hover:-translate-y-1 hover:border-[#fafaf9] hover:shadow-[8px_8px_0px_#d9f99d]"
              >
                <div>
                  <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                    <span
                      className="font-display font-extrabold text-3xl"
                      style={{ color: project.accentColor }}
                    >
                      /{project.number}
                    </span>
                    <span className="font-mono-code text-xs uppercase tracking-widest px-3 py-1 border border-white/15 text-zinc-300">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-2xl sm:text-3xl mb-3 group-hover:text-[#d9f99d] transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-zinc-400 leading-relaxed mb-6">
                    {project.shortDesc}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-code text-xs px-2.5 py-1 bg-white/5 border border-white/10 text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-white/10 font-mono-code text-xs uppercase tracking-wider font-bold">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="text-[#d9f99d] hover:underline cursor-pointer"
                    >
                      Batafsil ko‘rish ↗
                    </button>

                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-zinc-300 hover:text-[#fafaf9] transition-colors"
                    >
                      <GitHubIcon className="w-4 h-4" />
                      GitHub profil
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Men Haqimda Bo'limi */}
      <section id="about" className="py-20 sm:py-28 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6">
            <p className="font-mono-code text-xs uppercase tracking-widest text-[#d9f99d] mb-3">
              02 // Kod ortidagi g‘oya
            </p>
            <h2 className="font-display font-extrabold text-[1.6rem] sm:text-4xl lg:text-[2rem] xl:text-[2.65rem] uppercase tracking-tight leading-[1.05] mb-6">
              Shakl va <br />
              <span className="text-[#ff4d00]">Funksionallik.</span>
            </h2>

            <div className="border-2 border-white/20 p-6 bg-[#111115] shadow-[6px_6px_0px_#ff4d00] mt-8">
              <p className="font-mono-code text-xs uppercase tracking-widest text-zinc-400 mb-2">
                Dasturchi Tamoyili
              </p>
              <p className="font-display text-xl font-bold leading-snug">
                “Ichkarida toza API. Tashqarida esa unutilmas interfeys.”
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6 text-lg text-zinc-300 leading-relaxed">
            {PROFILE.bioParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6">
              <div className="border border-white/15 p-4 bg-white/[0.02]">
                <div className="font-display font-extrabold text-3xl text-[#d9f99d]">
                  To‘liq
                </div>
                <div className="font-mono-code text-xs uppercase text-zinc-400 mt-1">
                  Full-Stack Yondashuv
                </div>
              </div>
              <div className="border border-white/15 p-4 bg-white/[0.02]">
                <div className="font-display font-extrabold text-3xl text-[#ff4d00]">
                  100%
                </div>
                <div className="font-mono-code text-xs uppercase text-zinc-400 mt-1">
                  Moslashuvchan UI
                </div>
              </div>
              <div className="border border-white/15 p-4 bg-white/[0.02] col-span-2 sm:col-span-1">
                <div className="font-display font-extrabold text-3xl text-[#38bdf8]">
                  Next.js
                </div>
                <div className="font-mono-code text-xs uppercase text-zinc-400 mt-1">
                  Asosiy Freymvork
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ko'nikmalar Bo'limi */}
      <section id="skills" className="py-20 sm:py-28 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <p className="font-mono-code text-xs uppercase tracking-widest text-[#38bdf8] mb-3">
            03 // Texnik Arsenal
          </p>
          <h2 className="font-display font-extrabold text-[1.65rem] sm:text-4xl md:text-5xl uppercase tracking-tight mb-12">
            Ko‘nikmalar va Texnologiyalar
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SKILLS.map((category) => (
              <div
                key={category.group}
                className="border-2 border-white/15 bg-[#111115] p-6 sm:p-8"
              >
                <h3
                  className={`font-display font-bold text-xl uppercase pb-3 mb-6 border-b-2 ${category.accent}`}
                >
                  {category.group}
                </h3>
                <ul className="space-y-3">
                  {category.items.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center gap-3 text-zinc-300 font-mono-code text-sm"
                    >
                      <span className="w-1.5 h-1.5 bg-white/50" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GitHub va Bog'lanish Bo'limi */}
      <section id="contact" className="py-24 sm:py-32">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <div className="border-2 border-[#fafaf9] bg-[#111115] p-8 sm:p-14 shadow-[10px_10px_0px_#d9f99d] text-center">
            <p className="font-mono-code text-xs uppercase tracking-widest text-[#d9f99d] mb-4">
              04 // Bog‘lanish
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl uppercase tracking-tight mb-6">
              Dadil G‘oyangiz Bormi? <br />
              Birga Quramiz.
            </h2>
            <p className="text-zinc-400 max-w-xl mx-auto mb-10 text-lg">
              Loyihalarimni ko‘rish uchun GitHub profilimga o‘ting yoki veb-dasturlash va hamkorlik masalalarida to‘g‘ridan-to‘g‘ri elektron pochta orqali bog‘laning.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-[#d9f99d] text-[#09090b] font-display font-bold uppercase tracking-wide text-sm border-2 border-[#d9f99d] hover:bg-[#ff4d00] hover:border-[#ff4d00] hover:text-white transition-all inline-flex items-center gap-2"
              >
                <GitHubIcon className="w-5 h-5" />
                github.com/{PROFILE.githubUsername}
              </a>

              <button
                onClick={handleCopyEmail}
                className="px-8 py-4 bg-transparent text-[#fafaf9] font-display font-bold uppercase tracking-wide text-sm border-2 border-white/30 hover:border-[#d9f99d] hover:text-[#d9f99d] transition-all cursor-pointer"
              >
                {copied ? "✓ Email nusxalandi!" : PROFILE.email}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Pastki Qism (Footer) */}
      <footer className="border-t border-white/15 py-8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono-code text-xs text-zinc-500 uppercase tracking-wider">
          <p>
            © 2026 {PROFILE.name}. Next.js va Tailwind CSS’da yaratilgan.
          </p>
          <div className="flex items-center gap-6">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#d9f99d] transition-colors"
            >
              GitHub ↗
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="hover:text-[#d9f99d] transition-colors"
            >
              Email ↗
            </a>
          </div>
        </div>
      </footer>

      {/* Loyiha Tafsilotlari Modali */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto border-2 border-[#fafaf9] bg-[#111115] p-6 sm:p-10 shadow-[10px_10px_0px_#d9f99d] relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/15">
              <span
                className="font-mono-code text-xs uppercase tracking-widest px-3 py-1 border border-white/20"
                style={{ color: selectedProject.accentColor }}
              >
                Loyiha /{selectedProject.number} — {selectedProject.category}
              </span>
              <button
                onClick={() => setSelectedProject(null)}
                className="font-mono-code text-xs uppercase px-3 py-1.5 border border-white/20 hover:bg-[#ff4d00] hover:border-[#ff4d00] hover:text-white transition-colors cursor-pointer"
              >
                Yopish [ESC]
              </button>
            </div>

            <h3 className="font-display font-extrabold text-2xl sm:text-4xl mb-4">
              {selectedProject.title}
            </h3>

            <p className="text-zinc-300 leading-relaxed mb-6">
              {selectedProject.fullDesc}
            </p>

            <div className="mb-6">
              <h4 className="font-mono-code text-xs uppercase tracking-widest text-[#d9f99d] mb-3">
                Asosiy Arxitektura Yechimlari
              </h4>
              <ul className="space-y-2.5 text-sm text-zinc-300">
                {selectedProject.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="text-[#ff4d00] font-bold">→</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2 mb-8">
              {selectedProject.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono-code text-xs px-2.5 py-1 bg-white/5 border border-white/15 text-zinc-200"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 pt-4 border-t border-white/15">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 bg-[#d9f99d] text-[#09090b] font-display font-bold uppercase text-xs tracking-wider inline-flex items-center gap-2 hover:bg-[#ff4d00] hover:text-white transition-colors"
              >
                <GitHubIcon className="w-4 h-4" />
                GitHub’ga o‘tish ({PROFILE.githubUsername})
              </a>
              <button
                onClick={() => setSelectedProject(null)}
                className="px-5 py-3 border border-white/25 font-mono-code uppercase text-xs tracking-wider text-zinc-300 hover:border-white cursor-pointer"
              >
                Loyihalarga qaytish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function GitHubIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}
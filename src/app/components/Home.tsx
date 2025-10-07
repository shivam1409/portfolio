"use client";

import Image from "next/image";
import BackgroundFX from "../components/BackgroundFX";
import { FaGithub, FaLinkedin, FaInstagram, FaFacebook } from "react-icons/fa";

type Skill = { name: string; level: number; note?: string };
type Project = { title: string; blurb: string; tags: string[]; href?: string };

const LINKS = {
  github: "https://github.com/shivam1409",
  linkedin: "https://www.linkedin.com/in/shivam-shekhar-215401184",
  instagram: "https://www.instagram.com/shivam_shekhar1409/",
  facebook: "https://www.facebook.com/shivam.shekhar.790",
  email:  "mailto:shivamshekhar1409@gmail.com",
  resume: "https://drive.google.com/file/d/1BVbECnNucp1rOiC3bzmbWZgDWanKYN4X/view?usp=drive_link", // or a Google Drive URL
};

const skills: Record<string, Skill[]> = {
  Core: [
    { name: "JavaScript / TypeScript", level: 90 },
    { name: "React / Next.js (App Router)", level: 88 },
    { name: "CSS / Tailwind", level: 85 },
  ],
  "Backend & Data": [
    { name: "Node.js / APIs", level: 82 },
    { name: "SQL / Prisma", level: 72 },
    { name: "Python (pandas / numpy)", level: 70 },
  ],
  "ML / DS": [
    { name: "Scikit-learn / EDA", level: 68 },
    { name: "Data Viz", level: 65 },
  ],
};

const projects: Project[] = [
  {
    title: "Personal Portfolio",
    blurb:
      "A polished, responsive portfolio with sections, skills and projects.",
    tags: ["Next.js", "Tailwind", "Vercel"],
    href: "#",
  },
  {
    title: "Movie Recommender",
    blurb:
      "Content-based recommendations from metadata and simple embeddings.",
    tags: ["Python", "pandas", "sklearn"],
    href: "#",
  },
  {
    title: "Notes API",
    blurb: "CRUD REST API with JWT auth and Postgres.",
    tags: ["Node.js", "Prisma", "JWT"],
    href: "#",
  },
];

export default function Home(): JSX.Element {
  return (
    <div className="relative min-h-screen bg-black text-white bg-grain bg-vignette">
      {/* Animated background */}
      <BackgroundFX variant="stars" />
      {/* Optional soft color wash */}
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(60%_40%_at_50%_0%,rgba(59,130,246,0.08),transparent_60%)]" />

      {/* Top Nav */}
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#home" className="font-semibold tracking-tight">
            Portfolio
          </a>
          <div className="flex gap-6 text-sm">
            {[
              ["Home", "#home"],
              ["About", "#about"],
              ["Education", "#education"],
              ["Projects", "#projects"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="text-slate-300 hover:text-white"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <header
        id="home"
        className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 py-16 md:grid-cols-2 md:py-24"
      >
        <div className="space-y-5">
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-yellow-400 to-rose-400 bg-clip-text text-transparent">
              Shivam Shekhar
            </span>
          </h1>
          <h2 className="text-2xl font-semibold text-emerald-400">
            I&apos;m into Data Science &amp; Full-Stack Development
          </h2>
          <p className="max-w-prose text-slate-300">
            Master of Computer Applications (MCA) from Manipal University Jaipur :-:
             a NAAC A+ accredited institution known for its excellence in technology and innovation
            <span className="opacity-75">
              {" "}
              — following a Bachelor’s in Computer Applications from Patliputra University, Bihar.
            </span>
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href={LINKS.email}
              className="rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-5 py-2.5 text-sm font-medium shadow-[0_0_20px_rgba(168,85,247,0.35)] hover:opacity-95"
            >
              Message Me
            </a>
            <a
              href={LINKS.resume}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-purple-400/60 px-5 py-2.5 text-sm font-medium text-purple-200 hover:bg-purple-500/10"
            >
              Download Resume
            </a>
          </div>

          <div className="mt-3 flex gap-6 text-2xl">
            <a
              href={LINKS.github}
              target="_blank"
              rel="noreferrer"
              className="transition hover:scale-110 hover:text-white"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href={LINKS.linkedin}
              target="_blank"
              rel="noreferrer"
              className="transition hover:scale-110 hover:text-white"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a
              href={LINKS.instagram}
              target="_blank"
              rel="noreferrer"
              className="transition hover:scale-110 hover:text-white"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>
            <a
              href={LINKS.facebook}
              target="_blank"
              rel="noreferrer"
              className="transition hover:scale-110 hover:text-white"
              aria-label="Facebook"
            >
              <FaFacebook />
            </a>
          </div>
        </div>

        {/* Photo with animated ring */}
        <div className="flex justify-center md:justify-end">
          <div className="relative h-64 w-64 md:h-80 md:w-80">
            <div className="absolute -inset-[2px] rounded-3xl bg-[conic-gradient(from_0deg,theme(colors.indigo.500),theme(colors.pink.500),theme(colors.indigo.500))] opacity-30 animate-[spin_10s_linear_infinite]" />
            <div className="relative h-full w-full overflow-hidden rounded-3xl border border-white/10 bg-black shadow-2xl">
              <Image
                src="/profile.jpg"
                alt="Shivam Shekhar"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6">
        {/* About */}
        <section id="about" className="scroll-mt-24 py-12 md:py-16">
          <h3 className="mb-4 text-2xl font-semibold tracking-tight">About</h3>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-slate-300">
            I build data-driven web apps end-to-end — clean UIs, fast APIs, and
            measurable outcomes. I enjoy learning fast, shipping faster, and
            writing readable code that scales.
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="scroll-mt-24 py-12 md:py-16">
          <h3 className="mb-6 text-2xl font-semibold tracking-tight">Skills</h3>
          <div className="grid gap-6 md:grid-cols-2">
            {Object.entries(skills).map(([group, items]) => (
              <div
                key={group}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
              >
                <div className="mb-4 text-base font-medium">{group}</div>
                <div className="space-y-5">
                  {items.map((s) => (
                    <div key={s.name}>
                      <div className="mb-1 flex items-end justify-between">
                        <span className="text-slate-200">{s.name}</span>
                        <span className="text-xs text-slate-400">
                          {s.level}%
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-white/10">
                        <div
                          className="h-2 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400"
                          style={{ width: `${s.level}%` }}
                        />
                      </div>
                      {s.note && (
                        <div className="mt-1 text-xs text-slate-400">
                          {s.note}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section id="education" className="scroll-mt-24 py-12 md:py-16">
          <h3 className="mb-6 text-2xl font-semibold tracking-tight">
            Education
          </h3>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <div className="text-lg font-medium">
              Bachelor of Computer Application
            </div>
            <div className="text-slate-300">Patliputra University, Bihar</div>
            <div className="mt-2 text-sm text-slate-400 italic">
              The oldest university of Bihar
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="scroll-mt-24 py-12 md:py-16">
          <h3 className="mb-6 text-2xl font-semibold tracking-tight">
            Projects
          </h3>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <article
                key={p.title}
                className="group h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-transform hover:-translate-y-1"
              >
                <h4 className="text-lg font-semibold">{p.title}</h4>
                <p className="mt-2 text-slate-300">{p.blurb}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                {p.href && (
                  <a
                    href={p.href}
                    className="mt-4 inline-block text-sm text-indigo-300 underline-offset-4 hover:underline"
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Project →
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-24 py-12 md:py-16">
          <h3 className="mb-4 text-2xl font-semibold tracking-tight">Contact</h3>
          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:flex-row md:items-center">
            <div>
              <div className="text-lg font-medium">Let’s build something.</div>
              <p className="mt-1 max-w-prose text-slate-300">
                Open to internships, collaborations, and full-stack/DS roles.
              </p>
            </div>
            <div className="flex gap-3">
              <a
                href={LINKS.email}
                className="rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-5 py-2.5 text-sm font-medium shadow-[0_0_20px_rgba(168,85,247,0.35)] hover:opacity-95"
              >
                Email Me
              </a>
              <a
                href={LINKS.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-purple-400/60 px-5 py-2.5 text-sm font-medium text-purple-200 hover:bg-purple-500/10"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 text-center text-sm text-slate-400">
        © {new Date().getFullYear()} Shivam Shekhar • Built with Next.js + Tailwind
      </footer>
    </div>
  );
}

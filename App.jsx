import React from "react";
import { Github, Linkedin, Mail, ExternalLink, Download, MapPin, Phone, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

// --- Editable profile data ---
const PROFILE = {
  name: "Karunakar Gudipudi",
  role: "Senior .NET Full‑Stack Developer · AWS Cloud",
  tagline: "Building secure, scalable services with .NET, Angular, and AWS.",
  location: "Columbus, OH, USA",
  email: "karunakar@example.com",
  phone: "+1 (555) 123-4567",
  github: "https://github.com/yourusername",
  linkedin: "https://www.linkedin.com/in/yourprofile/",
  resumeUrl: "/assets/Karunakar_Gudipudi_Resume.pdf", // replace with your PDF path or GDrive link
};

const SKILLS = [
  {
    category: "Backend",
    items: [".NET 8/.NET Core", "C#", "ASP.NET Web API", "Entity Framework", "LINQ", "WCF"]
  },
  {
    category: "Frontend",
    items: ["Angular 15+", "TypeScript", "HTML5", "CSS3", "RxJS", "NgRx"]
  },
  {
    category: "Cloud & DevOps",
    items: ["AWS (EC2, S3, Lambda, API Gateway)", "Docker", "CI/CD (GitHub Actions, Jenkins)", "SonarQube"]
  },
  {
    category: "Data",
    items: ["MS SQL Server", "DynamoDB", "PostgreSQL", "Redis"]
  },
  {
    category: "Practices",
    items: ["DDD & Clean Architecture", "CQRS/MediatR", "REST", "Agile/Scrum", "TDD/xUnit/NUnit"]
  }
];

const PROJECTS = [
  {
    title: "Core Banking Modernization — First Citizens Bank",
    summary: "Re‑platformed monolithic services into microservices using .NET 8, CQRS, and Clean Architecture; reduced transaction latency by ~40% and improved resiliency.",
    tech: [".NET 8", "Web API", "CQRS", "MediatR", "SQL Server", "Azure AD"],
    links: {
      demo: "#",
      repo: "#"
    },
    image: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?q=80&w=1600&auto=format&fit=crop"
  },
  {
    title: "Payments & SWIFT Integration — HSBC",
    summary: "Built high‑throughput payment processing APIs with SWIFT MT message parsing/validation and idempotent retries; improved STP rates and auditability.",
    tech: [".NET Core", "Web API", "Kafka", "MS SQL", "SWIFT"],
    links: { demo: "#", repo: "#" },
    image: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?q=80&w=1600&auto=format&fit=crop"
  },
  {
    title: "Content Workflow & Alfresco Integration — Elsevier",
    summary: "Customized Alfresco for document lifecycles and built Angular admin UI; automated ingestion/metadata with durable queues.",
    tech: ["Angular", ".NET Web API", "Alfresco", "Docker"],
    links: { demo: "#", repo: "#" },
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1600&auto=format&fit=crop"
  },
  {
    title: "Fraud Analytics & Alerting — FIS",
    summary: "Implemented rule‑based risk scoring with real‑time alerts via Kafka streams; dashboards with role‑based access.",
    tech: [".NET", "Kafka", "Angular", "PostgreSQL", "Grafana"],
    links: { demo: "#", repo: "#" },
    image: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1600&auto=format&fit=crop"
  }
];

const CERTS = [
  { name: "AWS Certified Developer – Associate", year: "2024", url: "#" },
  { name: "Microsoft Certified: Azure Developer Associate", year: "2023", url: "#" }
];

const EXPERIENCE = [
  {
    company: "First Citizens Bank",
    role: ".NET Senior Developer",
    period: "2023 – Present",
    bullets: [
      "Designed RESTful microservices with CQRS/MediatR and centralized observability.",
      "Hardened authN/authZ with OAuth2/JWT and granular RBAC; implemented rate limiting and idempotency.",
      "Led migration playbooks, blue/green deploys, and canary releases via GitHub Actions."
    ]
  },
  {
    company: "HSBC",
    role: ".NET Developer",
    period: "2021 – 2023",
    bullets: [
      "Developed payment APIs with SWIFT validations and reconciliations.",
      "Implemented retry, circuit breaker, and outbox patterns for reliability.",
      "Optimized queries and indexing, cutting report generation time by ~60%."
    ]
  },
  {
    company: "Elsevier / FIS (Consulting)",
    role: "Full‑Stack Engineer",
    period: "2018 – 2021",
    bullets: [
      "Customized Alfresco workflows; built Angular admin portals.",
      "Created Kafka‑backed data pipelines and fraud alerting modules.",
      "Containerized services with Docker; improved developer onboarding."
    ]
  }
];

// --- UI helpers ---
const Section = ({ id, title, children }) => (
  <section id={id} className="scroll-mt-24 py-16 sm:py-20">
    <div className="max-w-6xl mx-auto px-4">
      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-6 flex items-center gap-2">
        <ChevronRight className="w-6 h-6" /> {title}
      </h2>
      {children}
    </div>
  </section>
);

const Pill = ({ children }) => (
  <span className="text-xs font-medium px-2.5 py-1 rounded-full border bg-white/40 backdrop-blur border-gray-200">
    {children}
  </span>
);

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-white text-gray-900">
      {/* NAV */}
      <header className="sticky top-0 z-40 border-b bg-white/70 backdrop-blur">
        <nav className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
          <a href="#home" className="font-semibold">{PROFILE.name}</a>
          <div className="hidden sm:flex items-center gap-6 text-sm">
            <a href="#about" className="hover:opacity-70">About</a>
            <a href="#skills" className="hover:opacity-70">Skills</a>
            <a href="#projects" className="hover:opacity-70">Projects</a>
            <a href="#certs" className="hover:opacity-70">Certifications</a>
            <a href="#experience" className="hover:opacity-70">Experience</a>
            <a href="#contact" className="hover:opacity-70">Contact</a>
            <a
              href={PROFILE.resumeUrl}
              className="inline-flex items-center gap-2 rounded-2xl border px-3 py-1.5 hover:bg-gray-50"
              target="_blank" rel="noreferrer"
            >
              <Download className="w-4 h-4" /> Resume
            </a>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section id="home" className="pt-14 sm:pt-20">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              {PROFILE.role}
            </h1>
            <p className="mt-4 text-lg text-gray-600">{PROFILE.tagline}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={PROFILE.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-2xl border px-3 py-2 hover:bg-gray-50">
                <Github className="w-4 h-4"/> GitHub
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-2xl border px-3 py-2 hover:bg-gray-50">
                <Linkedin className="w-4 h-4"/> LinkedIn
              </a>
              <a href={`mailto:${PROFILE.email}`} className="inline-flex items-center gap-2 rounded-2xl border px-3 py-2 hover:bg-gray-50">
                <Mail className="w-4 h-4"/> Email
              </a>
              <a href="#projects" className="inline-flex items-center gap-2 rounded-2xl border px-3 py-2 hover:bg-gray-900 hover:text-white">
                <ExternalLink className="w-4 h-4"/> View Projects
              </a>
            </div>
            <div className="mt-6 flex items-center gap-4 text-sm text-gray-500">
              <span className="inline-flex items-center gap-1"><MapPin className="w-4 h-4"/> {PROFILE.location}</span>
              <span className="inline-flex items-center gap-1"><Phone className="w-4 h-4"/> {PROFILE.phone}</span>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="relative aspect-[4/3] rounded-3xl border bg-gradient-to-br from-gray-100 via-white to-gray-100 overflow-hidden shadow-sm">
              <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 opacity-40">
                {Array.from({ length: 36 }).map((_, i) => (
                  <div key={i} className="border border-gray-200/70" />
                ))}
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center px-6">
                  <p className="text-sm uppercase tracking-widest text-gray-500">Portfolio</p>
                  <p className="mt-2 text-xl font-semibold">Projects, skills, and certifications in one place</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT */}
      <Section id="about" title="About Me">
        <div className="prose max-w-none">
          <p className="text-gray-700 text-lg leading-relaxed">
            Senior .NET full‑stack developer with 11+ years delivering cloud‑ready, enterprise applications across banking, payments, and publishing. I specialize in
            scalable microservices, high‑quality APIs, and clean, maintainable front‑ends with Angular. I enjoy building teams around strong engineering practices
            (Clean Architecture, TDD, CI/CD) and solving performance, reliability, and security challenges.
          </p>
        </div>
      </Section>

      {/* SKILLS */}
      <Section id="skills" title="Skills & Tools">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILLS.map((group) => (
            <div key={group.category} className="rounded-3xl border p-5 shadow-sm bg-white">
              <h3 className="font-semibold mb-3">{group.category}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (<Pill key={item}>{item}</Pill>))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* PROJECTS */}
      <Section id="projects" title="Featured Projects">
        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map((p) => (
            <motion.article key={p.title} whileHover={{ y: -3 }} className="rounded-3xl overflow-hidden border bg-white shadow-sm">
              <div className="aspect-[16/9] overflow-hidden">
                <img src={p.image} alt={p.title} className="w-full h-full object-cover"/>
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-lg">{p.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{p.summary}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.tech.map((t) => (<Pill key={t}>{t}</Pill>))}
                </div>
                <div className="mt-4 flex items-center gap-3 text-sm">
                  <a href={p.links.demo} className="inline-flex items-center gap-1 hover:underline" target="_blank" rel="noreferrer">
                    <ExternalLink className="w-4 h-4"/> Live / Demo
                  </a>
                  <a href={p.links.repo} className="inline-flex items-center gap-1 hover:underline" target="_blank" rel="noreferrer">
                    <Github className="w-4 h-4"/> Code
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </Section>

      {/* CERTIFICATIONS */}
      <Section id="certs" title="Certifications">
        <ul className="grid sm:grid-cols-2 gap-4">
          {CERTS.map(c => (
            <li key={c.name} className="rounded-2xl border p-4 bg-white flex items-center justify-between">
              <div>
                <p className="font-medium">{c.name}</p>
                <p className="text-sm text-gray-500">Issued {c.year}</p>
              </div>
              <a className="text-sm inline-flex items-center gap-1 hover:underline" href={c.url} target="_blank" rel="noreferrer">
                Verify <ExternalLink className="w-4 h-4"/>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      {/* EXPERIENCE */}
      <Section id="experience" title="Experience">
        <div className="space-y-4">
          {EXPERIENCE.map((job) => (
            <div key={job.company} className="rounded-2xl border bg-white p-5">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <p className="font-semibold">{job.role} · {job.company}</p>
                <p className="text-sm text-gray-500">{job.period}</p>
              </div>
              <ul className="mt-3 list-disc pl-5 space-y-1.5 text-gray-700">
                {job.bullets.map((b, i) => (<li key={i}>{b}</li>))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* CONTACT */}
      <Section id="contact" title="Contact">
        <div className="rounded-3xl border bg-white p-6 grid md:grid-cols-2 gap-6 items-center">
          <div>
            <p className="text-lg text-gray-700">Interested in working together or want a copy of my resume? Reach out and I'll respond quickly.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href={`mailto:${PROFILE.email}`} className="inline-flex items-center gap-2 rounded-2xl border px-3 py-2 hover:bg-gray-50">
                <Mail className="w-4 h-4"/> {PROFILE.email}
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-2xl border px-3 py-2 hover:bg-gray-50">
                <Linkedin className="w-4 h-4"/> LinkedIn
              </a>
            </div>
          </div>
          <form className="space-y-3">
            <div>
              <label className="text-sm">Name</label>
              <input className="mt-1 w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-gray-300" placeholder="Your name" />
            </div>
            <div>
              <label className="text-sm">Email</label>
              <input type="email" className="mt-1 w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-gray-300" placeholder="you@example.com" />
            </div>
            <div>
              <label className="text-sm">Message</label>
              <textarea rows={4} className="mt-1 w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-gray-300" placeholder="Tell me about your project…" />
            </div>
            <button type="button" className="w-full rounded-xl border px-3 py-2 hover:bg-gray-900 hover:text-white">Send</button>
            <p className="text-xs text-gray-500">This demo form does not send emails. Replace with Formspree/Netlify forms.</p>
          </form>
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="py-10 border-t bg-white">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-600">
          <p>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href={PROFILE.github} className="inline-flex items-center gap-1 hover:underline" target="_blank" rel="noreferrer"><Github className="w-4 h-4"/> GitHub</a>
            <a href={PROFILE.linkedin} className="inline-flex items-center gap-1 hover:underline" target="_blank" rel="noreferrer"><Linkedin className="w-4 h-4"/> LinkedIn</a>
            <a href={`mailto:${PROFILE.email}`} className="inline-flex items-center gap-1 hover:underline"><Mail className="w-4 h-4"/> Email</a>
          </div>
        </div>
      </footer>
    </div>
  );
}


"use client";

import { useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { NoiseCanvas } from "@/components/NoiseCanvas";
import { ScrambleText } from "@/components/ScrambleText";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const HERO_ROLES = ["Full-stack", "Designer", "Developer", "Automation"];

type StackCategory = "All" | "Languages" | "Frontend & Mobile" | "Backend & Data" | "Tools";

interface StackGroup {
  category: Exclude<StackCategory, "All">;
  items: string[];
}

const STACK_GROUPS: StackGroup[] = [
  {
    category: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "HTML", "CSS", "SQL"],
  },
  {
    category: "Frontend & Mobile",
    items: ["Next.js", "React", "React Native", "Expo", "Tailwind CSS", "shadcn/ui"],
  },
  {
    category: "Backend & Data",
    items: ["FastAPI", "WebSockets", "REST APIs", "Supabase", "PostgreSQL", "Cassandra", "Firebase"],
  },
  {
    category: "Tools",
    items: ["Docker", "Vercel", "Git / GitHub", "n8n", "Botpress", "Drizzle Studio", "React Hook Form", "Zod"],
  },
];

interface ThoughtItem {
  title: string;
  meta: string;
  date: string;
  orb: string;
  details?: string[];
  tags?: string[];
  award?: string;
  publication?: string;
}

const THOUGHTS: ThoughtItem[] = [
  {
    title: "Production Tracking and Feedback System for Factory Operation",
    meta: "JAAFR Vol. 4, Issue 2",
    publication: "Published in JAAFR Vol. 4, Issue 2 (ISSN 2984-889X), Feb 2026.",
    date: "Feb 2026",
    orb: "orb-indigo",
    details: [
      "Research paper on a real-time production tracking platform for modular factory environments.",
      "System integrates IoT sensor feeds, CCTV analytics, and AI-driven defect reporting into a single unified dashboard.",
      "Covers architecture decisions around distributed stream processing with Kafka, Cassandra time-series storage, and Redis caching.",
    ],
    tags: ["IoT", "Kafka", "AI Vision", "YOLO", "Research"],
  },
  {
    title: "Low-Code Networking AI Bot with Retrieval-Augmented Generation",
    meta: "Botpress · RAG",
    date: "Feb 2025",
    orb: "ribbed-slate",
    details: [
      "Built a no-code Botpress chatbot that uses RAG to answer targeted networking and troubleshooting questions.",
      "Structured a knowledge base of networking documentation so the bot retrieves precise, context-aware answers.",
      "Submitted to and demonstrated at the Vidyalankar RAG AI Competition, winning the top medal.",
    ],
    tags: ["Botpress", "RAG", "Networking", "No-Code", "LLM"],
    award: "Won medal at Vidyalankar in the RAG AI Competition (2025).",
  },
];

export default function HomePage() {
  useScrollReveal();
  const [activeThought, setActiveThought] = useState<ThoughtItem | null>(null);
  const [activeStack, setActiveStack] = useState<StackCategory>("All");

  return (
    <>
      <header className="pill-nav-wrap">
        <nav className="pill-nav" aria-label="Primary">
          <a href="#top" className="pill-nav__brand" aria-label="marvel. home">
            marvel.
          </a>
          <ul className="pill-nav__links">
            <li>
              <a href="#top" className="pill-nav__link pill-nav__link--active">
                Home
              </a>
            </li>
            <li>
              <a href="#work" className="pill-nav__link">
                Work
              </a>
            </li>
            <li>
              <a href="#writing" className="pill-nav__link">
                Writing
              </a>
            </li>
            <li>
              <a href="#stats" className="pill-nav__link">
                Resume
              </a>
            </li>
          </ul>
          <a
            href="mailto:prathameshspjadhav@gmail.com"
            className="pill-nav__cta"
          >
            Say hi
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero-stage" aria-labelledby="hero-title">
          <div className="hero-stage__glow" aria-hidden="true" />
          <NoiseCanvas />

          <div className="container hero-stage__inner" data-reveal>
            <h1 id="hero-title" className="hero-stage__title">
              <ScrambleText
                words={HERO_ROLES}
                delay={250}
                intervalMs={2600}
              />
              <br />
              <span className="serif-italic">systems</span> &amp; products.
            </h1>
            <p className="hero-stage__lead">
              Prathamesh Jadhav, shipping Next.js apps, Go services, and AI
              pipelines.
            </p>
            <div className="hero-stage__actions">
              <a href="#work" className="pill-btn pill-btn--light">
                See works
              </a>
              <a
                href="mailto:prathameshspjadhav@gmail.com"
                className="pill-btn pill-btn--outline"
              >
                Reach out
              </a>
            </div>
          </div>

          <a href="#work" className="scroll-cue" aria-label="Scroll to selected work">
            <span>Scroll</span>
            <span className="scroll-cue__line" aria-hidden="true" />
          </a>
        </section>

        <section id="work" className="band-section" aria-labelledby="work-title">
          <div className="container">
            <div className="section-header" data-reveal>
              <div>
                <h2 id="work-title" className="section-title">
                  Featured <span className="serif-italic">projects</span>
                </h2>
                <p className="section-sub">
                  A selection of systems built from concept to launch.
                </p>
              </div>
              <a
                href="https://github.com/Marvel1005"
                target="_blank"
                rel="noopener noreferrer"
                className="pill-btn pill-btn--outline"
              >
                View all work
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>

            <FeaturedProjects />
          </div>
        </section>

        <section
          id="writing"
          className="band-section"
          aria-labelledby="writing-title"
        >
          <div className="container">
            <div className="section-header" data-reveal>
              <div>
                <h2 id="writing-title" className="section-title">
                  Blog &amp; <span className="serif-italic">research</span>
                </h2>
                <p className="section-sub">
                  Published writing and experiments.
                </p>
              </div>
            </div>

            <div className="thought-list">
              {THOUGHTS.map((item, idx) => (
                <button
                  key={item.title}
                  type="button"
                  className="thought-row"
                  data-reveal
                  data-reveal-delay={String(idx * 70)}
                  onClick={() => setActiveThought(item)}
                  aria-label={`Read more about ${item.title}`}
                >
                  <span
                    className={`thought-row__orb shader-orb--${item.orb}`}
                    aria-hidden="true"
                  />
                  <span className="thought-row__title">{item.title}</span>
                  <span className="thought-row__meta">
                    <span>{item.meta}</span>
                    <span className="num">{item.date}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section
          id="stack"
          className="band-section"
          aria-labelledby="stack-title"
        >
          <div className="container">
            <div className="section-header" data-reveal>
              <div>
                <h2 id="stack-title" className="section-title">
                  Stack &amp; <span className="serif-italic">craft</span>
                </h2>
                <p className="section-sub">
                  Core technologies across web, mobile, and distributed systems.
                </p>
              </div>
              <div className="stack-tabs" role="tablist" aria-label="Filter stack">
                {(["All", "Languages", "Frontend & Mobile", "Backend & Data", "Tools"] as StackCategory[]).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={activeStack === tab}
                    className={`stack-tab ${activeStack === tab ? "stack-tab--active" : ""}`}
                    onClick={() => setActiveStack(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="stack-grid" data-reveal>
              {STACK_GROUPS.filter(
                (group) => activeStack === "All" || group.category === activeStack
              ).map((group) => (
                <article key={group.category} className="stack-card">
                  <div className="stack-card__head">
                    <h3 className="stack-card__title">{group.category}</h3>
                    <span className="num stack-card__count">
                      {group.items.length}
                    </span>
                  </div>
                  <ul className="stack-card__items">
                    {group.items.map((item) => (
                      <li key={item} className="tag-pill">
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="stats" className="stats-section" aria-label="Key milestones">
          <div className="container stats-grid" data-reveal>
            <div className="stat-item">
              <p className="stat-item__value num">90.71%</p>
              <p className="stat-item__label">Diploma aggregate, Vidyalankar</p>
            </div>
            <div className="stat-item">
              <p className="stat-item__value num">4+</p>
              <p className="stat-item__label">Shipped systems and bots</p>
            </div>
            <div className="stat-item">
              <p className="stat-item__value num">2026</p>
              <p className="stat-item__label">JAAFR ISSN 2984-889X paper</p>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="marquee-footer">
        <div className="marquee-wrap" aria-hidden="true">
          <div className="marquee-track">
            <span>
              Building the future · Full-stack · IoT &amp; AI · Distributed
              systems ·&nbsp;
            </span>
            <span>
              Building the future · Full-stack · IoT &amp; AI · Distributed
              systems ·&nbsp;
            </span>
          </div>
        </div>

        <div className="container marquee-footer__cta" data-reveal>
          <a
            href="mailto:prathameshspjadhav@gmail.com"
            className="pill-btn pill-btn--light pill-btn--lg"
          >
            prathameshspjadhav@gmail.com
          </a>
        </div>

        <div className="container footer-bar">
          <ul className="footer-bar__links">
            <li>
              <a
                href="https://github.com/Marvel1005"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href="https://linkedin.com/in/prathamesh-jadhav-1526402b0"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href="https://lunaraa.prathamesh.xyz"
                target="_blank"
                rel="noopener noreferrer"
              >
                Lunara
              </a>
            </li>
            <li>
              <a href="tel:+919082570975" className="num">
                +91 9082570975
              </a>
            </li>
          </ul>
          <p className="footer-bar__status">
            <span className="status-dot" aria-hidden="true" />
            Available for internships
          </p>
        </div>
      </footer>

      {/* Thought / Blog detail modal */}
      {activeThought && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="thought-modal-title"
          onClick={() => setActiveThought(null)}
        >
          <div
            className="modal-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-panel__head">
              <div>
                <p className="modal-panel__eyebrow">
                  {activeThought.meta} · {activeThought.date}
                </p>
                <h3 id="thought-modal-title" className="modal-panel__title">
                  {activeThought.title}
                </h3>
              </div>
              <button
                type="button"
                className="modal-panel__close"
                onClick={() => setActiveThought(null)}
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-panel__body">
              {activeThought.publication && (
                <p className="modal-panel__publication">
                  {activeThought.publication}
                </p>
              )}
              {activeThought.details && (
                <ul className="modal-panel__list">
                  {activeThought.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              )}
              {activeThought.tags && (
                <ul className="modal-panel__tags" aria-label="Tags">
                  {activeThought.tags.map((t) => (
                    <li key={t} className="tag-pill">{t}</li>
                  ))}
                </ul>
              )}
              {activeThought.award && (
                <p className="modal-panel__award">
                  <svg
                    className="modal-panel__award-icon"
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="8" r="6" />
                    <path d="M8.56 2.9A7 7 0 0 0 5.07 7.5" />
                    <path d="M15.44 2.9A7 7 0 0 1 18.93 7.5" />
                    <path d="M8 14v7l4-2 4 2v-7" />
                  </svg>
                  {activeThought.award}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

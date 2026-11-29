"use client";

import { useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { TiltCard } from "@/components/TiltCard";

export interface ProjectItem {
  id: string;
  label: string;
  title: string;
  context: string;
  period: string;
  summary: string;
  details: string[];
  stack: string[];
  variant: "orb-indigo" | "ribbed-slate" | "orb-bronze" | "cone-steel";
  liveUrl?: string;
  image?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "lunara",
    label: "Lunara",
    title: "Lunara: Cycle & Wellness Platform",
    context: "Full-Stack Product",
    period: "2025–2026",
    summary:
      "Cycle tracking and RLS partner sharing.",
    details: [
      "Enforced strict data privacy with Supabase Row-Level Security (RLS) policies for partner-scoped reads.",
      "Crafted fluid mobile-first interactions using Next.js, TypeScript, Tailwind CSS, and Framer Motion.",
    ],
    stack: ["Next.js", "TypeScript", "Supabase RLS", "Tailwind CSS", "Framer Motion"],
    variant: "orb-indigo",
    liveUrl: "https://lunaraa.prathamesh.xyz",
    image: "/images/screens/screen-home-phone.png",
  },
  {
    id: "factory-vision",
    label: "Factory Vision",
    title: "Factory Monitoring & Inspection System",
    context: "Final-Year IoT & AI",
    period: "2025–2026",
    summary:
      "Real-time IoT, live CCTV feeds, and YOLO analytics.",
    details: [
      "Real-time Dashboard: monitor overall factory efficiency and total tub inspections via live WebSocket updates.",
      "Live CCTV Feed: JWT-authenticated streams for Packaging Line, Loading Dock, Assembly, and QC Station.",
      "AI Analytics Search: O(1) detection search with brand-specific quantity tracking and automated PDF reports (Expo Print & Sharing).",
      "Unified Factory Chat & Biometric Security: WebSocket staff/admin channel with FaceID and Fingerprint authentication.",
      "Backend split across Go/Gin and Python/FastAPI (YOLO inspection) with Kafka, Cassandra, and Redis.",
    ],
    stack: [
      "React Native",
      "Expo SDK 55",
      "Expo Router",
      "TypeScript",
      "WebSockets",
      "Go / Gin",
      "FastAPI",
      "YOLO",
      "Kafka",
    ],
    variant: "ribbed-slate",
  },
  {
    id: "projex",
    label: "Projex",
    title: "Projex at Hertzsoft Technologies",
    context: "SWE Intern",
    period: "Jun–Aug 2025",
    summary:
      "Task dashboards shipped in Agile sprints.",
    details: [
      "Built dynamic dashboards, project and task views, and to-do workflows in Next.js, React, TypeScript, and shadcn/ui.",
      "Implemented validated forms with React Hook Form and Zod, wired to authenticated Supabase/PostgreSQL queries.",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "shadcn/ui", "Zod", "Vercel"],
    variant: "orb-bronze",
  },
  {
    id: "lynx-ai",
    label: "Lynx & RAG",
    title: "Lynx Discord AI & Networking RAG",
    context: "AI & Bots",
    period: "2024–2025",
    summary:
      "Discord AI bot and networking RAG assistant.",
    details: [
      "Designed Lynx command handlers in JavaScript with Drizzle Studio schema inspection during Buildspace.",
      "Built a Botpress RAG knowledge base that won a medal at the Vidyalankar RAG AI Competition (2025).",
    ],
    stack: ["JavaScript", "Discord API", "Drizzle Studio", "Botpress", "RAG"],
    variant: "cone-steel",
  },
  {
    id: "cashlens",
    label: "CashLens",
    title: "CashLens: Mobile Finance & Analytics",
    context: "Mobile App · Expo",
    period: "2026",
    summary:
      "Offline-first React Native finance tracker with SQLite, Firebase sync, and charts.",
    details: [
      "Built with Expo SDK 55, React Native 0.83, TypeScript, and React Navigation (stack & bottom tabs).",
      "Offline-first local persistence via Expo SQLite and AsyncStorage, paired with NetInfo connectivity detection and Firebase sync.",
      "Interactive spending charts using React Native Chart Kit, SVG, Reanimated, and Gesture Handler.",
      "State management with Zustand, file export via Expo File System & Sharing, and unit tests with Jest & React Native Testing Library.",
    ],
    stack: [
      "React Native",
      "Expo SDK 55",
      "TypeScript",
      "Zustand",
      "Expo SQLite",
      "Firebase",
      "Chart Kit",
      "Reanimated",
    ],
    variant: "orb-indigo",
  },
];

export function FeaturedProjects() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  return (
    <>
      <div className="bento-grid">
        {PROJECTS.map((project, idx) => (
          <div
            key={project.id}
            className={`bento-slot bento-slot--${idx}`}
            data-reveal
            data-reveal-delay={String(idx * 80)}
          >
            <TiltCard className="bento-tilt">
              <article className={`shader-card shader-card--${project.variant}`}>
                <div className="shader-card__meta">
                  <span>{project.context}</span>
                  <span className="num">{project.period}</span>
                </div>

                {project.image ? (
                  <div className="shader-card__body shader-card__body--split">
                    <div>
                      <h3 className="shader-card__title">{project.label}</h3>
                      <p className="shader-card__desc">{project.summary}</p>
                    </div>
                    <img
                      src={project.image}
                      alt="Lunara mobile sign-in screen"
                      width={780}
                      height={1688}
                      className="shader-card__thumb"
                      fetchPriority="high"
                    />
                  </div>
                ) : (
                  <div className="shader-card__body">
                    <h3 className="shader-card__title">{project.label}</h3>
                    <p className="shader-card__desc">{project.summary}</p>
                  </div>
                )}

                <div className="shader-card__footer">
                  <ul className="shader-card__tags" aria-label="Stack">
                    {project.stack.slice(0, 2).map((tech) => (
                      <li key={tech} className="tag-pill">
                        {tech}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className="pill-btn pill-btn--light shader-card__btn"
                    onClick={() => setSelected(project)}
                  >
                    View <span className="serif-italic">{project.label}</span>
                  </button>
                </div>
              </article>
            </TiltCard>
          </div>
        ))}
      </div>

      {selected && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={() => setSelected(null)}
        >
          <div
            className="modal-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-panel__head">
              <div>
                <p className="modal-panel__eyebrow">
                  {selected.context} · {selected.period}
                </p>
                <h3 id="modal-title" className="modal-panel__title">
                  {selected.title}
                </h3>
              </div>
              <button
                type="button"
                className="modal-panel__close"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-panel__body">
              <p className="modal-panel__summary">{selected.summary}</p>
              <ul className="modal-panel__list">
                {selected.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <ul className="modal-panel__tags" aria-label="Technologies used">
                {selected.stack.map((tech) => (
                  <li key={tech} className="tag-pill">
                    {tech}
                  </li>
                ))}
              </ul>
              {selected.liveUrl && (
                <div className="modal-panel__actions">
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pill-btn pill-btn--light"
                  >
                    Open live app
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface WorkItem {
  id: string;
  title: string;
  context: string;
  period: string;
  summary: string;
  details: string[];
  stack: string[];
}

const WORK_ITEMS: WorkItem[] = [
  {
    id: "factory-monitoring",
    title: "Factory Monitoring & Inspection System",
    context: "Final-Year Project",
    period: "2025–2026",
    summary:
      "Real-time industrial platform combining Raspberry Pi camera feeds, YOLO defect detection, and multi-channel CCTV.",
    details: [
      "Built a React Native (Expo) mobile client backed by WebSockets and JWT-authenticated APIs.",
      "Split backend services between Go/Gin (auth, camera access) and Python/FastAPI (YOLO inspection), backed by Cassandra, Redis, and Kafka via Docker Compose.",
    ],
    stack: ["Go / Gin", "Python / FastAPI", "YOLO", "React Native", "Kafka", "Cassandra", "Redis"],
  },
  {
    id: "projex-hertzsoft",
    title: "Projex — Hertzsoft Technologies",
    context: "Software Development Intern",
    period: "Jun–Aug 2025",
    summary:
      "Internal project and task management platform shipped in Agile sprints and deployed on Vercel.",
    details: [
      "Built dynamic dashboards, project and task views, and to-do workflows in Next.js, React, TypeScript, and shadcn/ui.",
      "Implemented validated forms with React Hook Form and Zod, wired to authenticated Supabase/PostgreSQL queries.",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "shadcn/ui", "Zod", "Vercel"],
  },
  {
    id: "lynx-discord",
    title: "Lynx — Discord AI Chatbot",
    context: "Buildspace",
    period: "2024",
    summary:
      "JavaScript Discord bot with interactive slash commands and AI-generated responses.",
    details: [
      "Designed command handlers and response pipelines in JavaScript, using Drizzle Studio for schema inspection during development.",
    ],
    stack: ["JavaScript", "Discord API", "Drizzle Studio"],
  },
  {
    id: "networking-rag",
    title: "Low-Code Networking AI Bot",
    context: "RAG Assistant",
    period: "Feb 2025",
    summary:
      "Retrieval-Augmented Generation chatbot in Botpress for task-focused networking queries.",
    details: [
      "Structured a networking knowledge base in Botpress to retrieve relevant documentation and answer targeted troubleshooting questions.",
    ],
    stack: ["Botpress", "RAG"],
  },
];

export function WorkIndex() {
  const [openId, setOpenId] = useState<string>("");

  return (
    <div className="set" role="region" aria-label="Selected projects and internship">
      {WORK_ITEMS.map((item) => {
        const isOpen = openId === item.id;
        return (
          <article key={item.id} className="work-row">
            <button
              type="button"
              className="work-row__trigger"
              aria-expanded={isOpen}
              aria-controls={`panel-${item.id}`}
              onClick={() => setOpenId(isOpen ? "" : item.id)}
            >
              <span className="work-row__title">{item.title}</span>
              <span className="work-row__meta">
                <span>{item.context}</span>
                <span className="num">{item.period}</span>
              </span>
              <ChevronDown
                size={18}
                className="work-row__chevron"
                aria-hidden="true"
              />
            </button>

            {isOpen && (
              <div id={`panel-${item.id}`} className="work-row__panel">
                <div className="work-row__body">
                  <p className="work-row__summary">{item.summary}</p>
                  <ul className="work-row__details">
                    {item.details.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                  <ul className="work-row__tags" aria-label="Technologies used">
                    {item.stack.map((tech) => (
                      <li key={tech} className="tag">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}

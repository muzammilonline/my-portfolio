import {
  siDocker,
  siGit,
  siGsap,
  siJavascript,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siReact,
  siTailwindcss,
  siTypescript,
} from "simple-icons";

export type Skill = {
  id: string;
  name: string;
  /** One-line capability focus shown in the Skills section. */
  focus: string;
  /** 24×24 SVG path data. */
  path: string;
  /** Brand color tuned for a dark background. */
  color: string;
};

// Custom glyph (simple-icons has no generic "AI agents" mark): node graph with a spark.
const AGENT_PATH =
  "M12 2a2 2 0 0 1 1 3.73V7h4a3 3 0 0 1 3 3v1.27a2 2 0 1 1 0 3.46V16a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-1.27a2 2 0 1 1 0-3.46V10a3 3 0 0 1 3-3h4V5.73A2 2 0 0 1 12 2Zm-3 9a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm6 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z";

export const skills: Skill[] = [
  { id: "nextjs", name: "Next.js", focus: "App Router, server components and static-first rendering for fast, SEO-ready sites.", path: siNextdotjs.path, color: "#ffffff" },
  { id: "javascript", name: "JavaScript", focus: "Modern ES features, async patterns and DOM performance without the framework crutch.", path: siJavascript.path, color: `#${siJavascript.hex}` },
  { id: "react", name: "React", focus: "Composable component architecture, hooks and render-efficient UI state.", path: siReact.path, color: `#${siReact.hex}` },
  { id: "tailwind", name: "Tailwind CSS", focus: "Design-token driven, responsive interfaces built quickly and kept consistent.", path: siTailwindcss.path, color: `#${siTailwindcss.hex}` },
  { id: "typescript", name: "TypeScript", focus: "Strict, end-to-end types that catch bugs before they ship.", path: siTypescript.path, color: `#${siTypescript.hex}` },
  { id: "nodejs", name: "Node.js", focus: "REST APIs, background jobs and server logic that scale cleanly.", path: siNodedotjs.path, color: `#${siNodedotjs.hex}` },
  { id: "ai-agents", name: "AI Agents", focus: "LLM agents with tool use, retrieval and multi-step workflows wired into real products.", path: AGENT_PATH, color: "#a78bfa" },
  { id: "git", name: "Git", focus: "Clean branching, readable history and smooth team collaboration.", path: siGit.path, color: `#${siGit.hex}` },
  { id: "postgresql", name: "PostgreSQL", focus: "Relational schema design, indexing and queries that stay fast as data grows.", path: siPostgresql.path, color: "#6b8fe8" },
  { id: "gsap", name: "GSAP", focus: "Scroll-driven, 60fps motion design with timelines and ScrollTrigger.", path: siGsap.path, color: `#${siGsap.hex}` },
  { id: "docker", name: "Docker", focus: "Reproducible containers from local dev to production deploys.", path: siDocker.path, color: `#${siDocker.hex}` },
];

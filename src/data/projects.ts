// PLACEHOLDER projects: replace with real details later.
export type Project = {
  slug: string;
  title: string;
  summary: string;
  stack: string[];
  href?: string; // live URL
  repo?: string; // source URL
  image?: string; // /public path, 16:10
};

export const projects: Project[] = [
  {
    slug: "agentdesk",
    title: "AgentDesk",
    summary:
      "An AI support agent that triages tickets, retrieves answers from docs and drafts replies with human review. It cut median response time in testing.",
    stack: ["Next.js", "TypeScript", "AI Agents", "PostgreSQL"],
  },
  {
    slug: "pulseboard",
    title: "PulseBoard",
    summary:
      "A real-time analytics dashboard with streaming charts, role-based access and a Dockerized Node.js API.",
    stack: ["React", "Node.js", "PostgreSQL", "Docker"],
  },
  {
    slug: "motionkit",
    title: "MotionKit",
    summary:
      "A scroll-driven product landing page with GSAP timelines and pinned sections. It holds 60fps on mid-range mobile.",
    stack: ["Next.js", "GSAP", "Tailwind CSS"],
  },
];
